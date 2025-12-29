import { request, ApiResponse } from '../request';
import type {
  IParamsSendCodeYP, IParamsVerifyCodeRegister, IParamsUserFind
} from '../../interfaces/IParams'
import type {
  IPicCode, IVerifyCodeRegister, IUserFind, IUserFavgroups, IUser
} from '../../interfaces/IResponse'

/**
 * 获取图片验证码
 * @returns IPicCode
 */
export function userPicCode(): Promise<ApiResponse<IPicCode>> {
  return request('/user/pic_code', 'GET');
}

/**
 * 向手机发送验证码(使用云片服务)
 * @param params IParamsSendCodeYP
 * @returns 
 * @description 测试环境，服务端不会真实下发短信，调用接口后，验证码直接输入 9999 即可
 */
export function userSendCodeYP(params: IParamsSendCodeYP): Promise<ApiResponse<undefined>> {
  return request('/user/send_code_yp', 'POST', params);
}

/**
 * 验证验证码即注册登录
 * @param params 
 * @returns 
 */
export function userVerifyCodeRegister(params: IParamsVerifyCodeRegister): Promise<ApiResponse<IVerifyCodeRegister>> {
  return request('/user/verify_code_register', 'POST', params);
}

/**
 * 根据手机号查询用户信息
 * @param params 
 * @returns 
 */
export function userFind(params: IParamsUserFind): Promise<ApiResponse<IUserFind>> {
  return request('/user/find/:region/:phone', 'GET', params);
}

/**
 * 获取通讯录群组
 * @returns 
 * @description 不传参数默认获取通讯录下所有群组
 */
export function userFavgroups(): Promise<ApiResponse<IUserFavgroups>> {
  return request('/user/favgroups', 'GET');
}

/**
 * 获取用户信息
 * @param params 
 * @returns 
 */
export function userById(params: { id: string }): Promise<ApiResponse<IUser>> {
  return request('/user/:id', 'GET', params);
}

/**
 * 设置当前用户的昵称
 * @param nickname 
 * @returns 
 */
export function userSetNickname(nickname: string): Promise<ApiResponse<undefined>> {
  return request('/user/set_nickname', 'POST', { nickname });
}

/**
 * 设置当前用户头像地址
 * @param portraitUri 
 * @returns 
 */
export function userSetPortraitUri(portraitUri: string): Promise<ApiResponse<undefined>> {
  return request('/user/set_portrait_uri', 'POST', { portraitUri });
}

/**
 * 设置用户性别
 * @param gender 
 * @returns 
 */
export function userSetGender(gender: string): Promise<ApiResponse<undefined>> {
  return request('/user/set_gender', 'POST', { gender });
}

/** 当前用户注销 */
export function userLogout(): Promise<ApiResponse<undefined>> {
  return request('/user/logout', 'POST');
}