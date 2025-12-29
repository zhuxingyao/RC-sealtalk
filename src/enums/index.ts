export enum MessageType {
  SUCCESS = 'success',
  WARN = 'warn',
  ERROR = 'error',
  INFO = 'info',
}

export enum InviteActive {
  /** 在对方黑名单中 */
  NONE = 'None',
  /** 已添加 */
  ADDED = 'Added',
  /** 请求已发送 */
  SENT = 'Sent',
  /** 直接添加对方 */
  ADDDIRECTLY = 'AddDirectly',
}

export enum RelationStatus {
  /** 请求 */
  REQUEST = 10,
  /** 被请求 */
  BE_REQUESTED = 11,
  /** 同意 */
  AGREE = 20,
  /** 忽略 */
  IGNORE = 21,
  /** 被删除 */
  BE_DELETED = 30
}