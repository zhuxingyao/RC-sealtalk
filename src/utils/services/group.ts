import { request, ApiResponse } from '../request';
import type {
  IParamsGroupCreate, IParamsGroupFav, 
} from '../../interfaces/IParams'
import type {
  IGroupCreate, IGroupMembers, IGroup,
} from '../../interfaces/IResponse'

/**
 * 创建群组
 * @param params 
 * @returns 
 */
export function groupCreate(params: IParamsGroupCreate): Promise<ApiResponse<IGroupCreate>> {
  return request('/group/create', 'POST', params);
}

/**
 * 保存群组至通讯录
 * @param params 
 * @returns 
 */
export function groupFav(params: IParamsGroupFav): Promise<ApiResponse<undefined>> {
  return request('/group/fav', 'POST', params);
}

/**
 * 获取群成员列表
 * @param params 
 * @returns 
 */
export function groupIdMembers(params: { id: string }): Promise<ApiResponse<IGroupMembers[]>> {
  return request('/group/:id/members', 'GET', params);
}

/**
 * 获取群信息
 * @param params 
 * @returns 
 */
export function groupById(params: { id: string }): Promise<ApiResponse<IGroup>> {
  return request('/group/:id', 'GET', params);
}
