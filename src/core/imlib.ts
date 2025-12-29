import {
  init, addEventListener, Events, connect, IAsyncRes,
  getCurrentUserId, disconnect,
} from '@rongcloud/imlib-next';
import { currentUser } from '../context';
import Message from '../components/message/message';
import { MessageType } from '../enums';

const appkey: string = import.meta.env.VITE_APPKEY;
const navigators: string = import.meta.env.VITE_NAVIGATORS;
export const initIMLib = () => {
  init({
    appkey,
    navigators: navigators ? navigators.split(',') : [],
  });

  // 监听 IMLib 事件
  addEventListener(Events.CONNECTED, () => { });
  addEventListener(Events.DISCONNECT, () => { });
  addEventListener(Events.SUSPEND, () => { });
  addEventListener(Events.CONNECTING, () => { });
}

export const connectSocket = (): Promise<IAsyncRes<{
  userId: string;
}>> => {
  const token = currentUser.value?.token;
  if (!token) {
    Message({type: MessageType.ERROR, message: '连接 token 无效'});
    return Promise.resolve({
      code: -1,
      data: undefined
    })
  }
  return connect(token);
}

export const disConnect = async () => {
  if (!getCurrentUserId()) return
  await disconnect();
}
