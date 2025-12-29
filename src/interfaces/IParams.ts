export interface IParamsSendCodeYP {
  /** 国际电话区号 86 */
  region: string
  /** 手机号 */
  phone: string
  /** 图片验证码id */
  picCodeId: string
  /** 图片验证码 */
  picCode: string
}

export interface IParamsVerifyCodeRegister {
  /** 国际电话区号 86 */
  region: string
  /** 手机号 */
  phone: string
  /** 验证码，由 /user/send_code_yp 方法发送到手机上 */
  code: string
}

export interface IParamsUserFind {
  /** 国际电话区号 86 */
  region: string
  /** 手机号 */
  phone: string
}

export interface IParamsInvite {
  /** 好友 Id */
  friendId: string,
  /** 申请 */
  message?: string
}

export interface IParamsGroupCreate {
  /** 群名称 */
  name: string
  /** 群成员 Id 列表, 包含创建者 Id */
  memberIds: string[]
  /** 群头像 */
  portraitUri?: string
}

export interface IParamsGroupFav {
  /** 群组 id */
  groupId: string
}