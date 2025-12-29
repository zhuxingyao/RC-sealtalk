import { InviteActive, RelationStatus } from '../enums'
export interface IPicCode {
  /** id */
  picCodeId: string
  /** base64 格式，使用时需带上前缀 */
  picCode: string
}

export interface IVerifyCodeRegister {
  /** 用户昵称 */
  nickName: string
  /** 用户 id */
  id: string
  /** 用户 token */
  token: string
  /** 手机号 */
  phone: string
}

export interface IUserFind {
  /** 用户昵称 */
  nickname: string
  /** 用户 id */
  id: string
  /** 用户头像地址 */
  portraitUri: string
}


export interface IInvite {
  action: InviteActive
}

export interface IUser {
  /** 用户 id */
  id: string
  /** 昵称 */
  nickname: string
  /** 手机号区域区分 */
  region: string
  /** 手机号 */
  phone: string
  /** 头像 */
  portraitUri: string
  /** 性别 */
  gender: string
  /** SealTalk 号 */
  stAccount: string
}
export interface IFriendshipAll {
  /** 好友备注 */
  displayName: string
  /** 请求加好友描述 */
  message: string
  /** 好友关系状态 10: 请求, 11: 被请求, 20: 同意, 21: 忽略, 30: 被删除 */
  status: RelationStatus
  /** 最后一次好友状态修改时间 */
  updatedAt: string
  updatedTime: string
  /** 加好友请求发起方用户信息 */
  user: IUser
}

export interface IGroupCreate {
  /** 群组 id */
  id: string
  /** status: 1 为已加入, 2 为等待管理员同意, 3 为等待被邀请者同意 */
  userStatus: { id: string, status: number }[]
}

export interface IGroup {
  id: string
  name: string
  portraitUri: string
  creatorId: string
  memberCount: number
  maxMemberCount: number
  memberProtection: number
  createdAt: string
  updatedAt: string
  updatedTime: number
  createdTime: number
}
export interface IUserFavgroups {
  /** 群组列表 */
  list: IGroup[]
  total: number
  limit: string
  offset: string
}

export interface IGroupMembers {
  groupNickname: string
  /** 1 为成员, 0 为群主, 2 为管理员 */
  role: number
  createdAt: string
  updatedAt: string
  updatedTime: number
  createdTime: number
  user: IUser
}

export interface IFriendshipProfile {
  /** 好友备注 */
  displayName: string
  user: {
    /** 用户 id */
    id: string
    /** 昵称 */
    nickname: string
    /** 手机号区域区分 */
    region: string
    /** 手机号 */
    phone: string
    /** 头像 */
    portraitUri: string
  }
}