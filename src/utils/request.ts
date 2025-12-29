import Message from "../components/message/message";
import { MessageType } from '../enums';
import { currentUser } from '../context';

export interface ApiResponse<T> {
  /**
   * 返回码说明：
   * 200: 验证成功
   * 1000: 验证码错误
   * 2000: 验证码过期
   */
  code: number;
  result?: T;
  msg?: string
}

const replaceParams = (url: string, params: any) => {
  for (const param in params) {
    const paramValue = params[param];
    url = url.replace(`:${param}`, paramValue);
  }
  return url;
}

export async function request<T>(
  url: string,
  method: string,
  params?: any,
  timeout = 30000,
): Promise<ApiResponse<T>> {
  const options: RequestInit = {
    method,
    mode: 'cors',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json;charset=utf-8'
    }
  }

  if (method.toLocaleLowerCase() === 'post') {
    options.body = JSON.stringify(params)
  }
  if (method.toLocaleLowerCase() === 'get') {
    url = replaceParams(url, params);
  }
  
  const baseUrl = import.meta.env.VITE_API_BASE_URL;
  // 本地环境 '^~/api' 会替换成 http://sealtalk-server-java.rongcloud.net:8080
  const host = baseUrl + url

  // 本地启动请求超时，默认 30s
  const timer = setTimeout(() => {
    clearTimeout(timer);
    Promise.resolve({ code: -1, msg: 'Request timeout'})
  }, timeout);

  const response = await fetch(host, options);
  let responseResult: {
    code: number;
    result?: T;
    msg?: string
  } = { code: 200 }
  clearTimeout(timer);
  if (!response.ok) {
    try {
      const { code, message, msg, result } = await response.json();
      responseResult = { code, msg: message || msg, result}
    } catch {
      responseResult = {
        code: response.status,
        msg: '请求失败',
      }
    }
    // 清空本地缓存，配合路由守卫重新登入
    if (Number(responseResult.code) === 1000 && responseResult.msg == 'Not loged in.' && currentUser.value) {
      currentUser.value = undefined;
      localStorage.removeItem('RC-SEALTALK-USER');
      // 返回登入页
      window.location.href = './'
    }
    /** 请求失败直接 message 提示 */
    // Message({ type: MessageType.ERROR, message: `${responseResult.msg}, code: ${responseResult.code}`});
    return responseResult
  }

  const date: {
    code: number
    result?: T
    msg?: string
    message?: string
  } = await response.json();
  responseResult = { code: date.code, msg: date.message || date.msg, result: date.result }
  // if (responseResult.code !== 200) {
  //   Message({ type: MessageType.ERROR, message: `${responseResult.msg}, code: ${responseResult.code}`});
  // }
  return responseResult
}