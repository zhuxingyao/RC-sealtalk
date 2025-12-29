import { request, ApiResponse } from '../request';
import type {
  IParamsInvite
} from '../../interfaces/IParams'
import type {
  IInvite, IFriendshipAll, IFriendshipProfile
} from '../../interfaces/IResponse'

/**
 * 添加好友
 * @param params 
 * @returns 
 */
export function friendshipInvite(params: IParamsInvite): Promise<ApiResponse<IInvite>> {
  return request('/friendship/invite', 'POST', params);
}

/**
 * 获取好友列表
 * @returns 
 */
export function friendshipAll(): Promise<ApiResponse<IFriendshipAll[]>> {
  return request('/friendship/all', 'GET');
}

/** 
 * 忽略好友请求
 */
export function friendshipIgnore(id: string): Promise<ApiResponse<{ active: string }>> {
  return request('/friendship/ignore', 'POST', { friendId: id });
}

/** 
 * 同意好友请求
 */
export function friendshipAgree(id: string): Promise<ApiResponse<{ active: string }>> {
  return request('/friendship/agree', 'POST', { friendId: id });
}

/** 
 * 删除好友
 */
export function friendshipDelete(id: string): Promise<ApiResponse<undefined>> {
  return request('/friendship/delete', 'POST', { friendId: id });
}

/** 
 * 获取好友信息
 */
export function friendshipIdProfile(id: string): Promise<ApiResponse<IFriendshipProfile>> {
  return request('/friendship/:id/profile', 'GET', { id });
}