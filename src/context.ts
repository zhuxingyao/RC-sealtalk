import { ref } from 'vue';
import type { IUser, IVerifyCodeRegister } from './interfaces/IResponse';

const userCache = JSON.parse(localStorage.getItem('RC-SEALTALK-USER') || '{}')

export const currentUser = ref<IVerifyCodeRegister | undefined>(userCache);

export const currentUserDetails = ref<IUser>();

/** 设置当前登录的用户信息 */
export const handleSetCurrentUser = async (data: IVerifyCodeRegister) => {
  // const { code, result } = await userById({ id: data.id })
  currentUser.value = data;
  localStorage.setItem('RC-SEALTALK-USER', JSON.stringify(data));

}

