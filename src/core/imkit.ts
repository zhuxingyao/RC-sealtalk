import {
  installPlugin,
  ConversationType,
} from '@rongcloud/imlib-next';
import { RCKitInstaller, RCKitCommand, RCKitEvents } from '@rongcloud/global-im-uikit';
import type { IRCKitUserProfile, RCKitApplication, IRCKitCachedMessage, RCKitEvent } from '@rongcloud/global-im-uikit'

import { hooks } from './hooks'
import { MessageType } from '@rongcloud/engine';
import { STGrpNtfMessage } from './customMessage';

let kitApp: RCKitApplication | null;

/** 初始化 IMKit */
export const initIMKit = (): RCKitApplication | null => {
  kitApp = installPlugin(RCKitInstaller, { language: 'zh_CN', hooks });
  initCommandSwitch();
  initListener();
  initRegisterMessage();
  return kitApp
}

/** 获取 IMKit 实例 */
export const getKitApp = (): RCKitApplication | null => {
  return kitApp
}

/** 初始化 imkit 预设开关 */
const initCommandSwitch = (): void => {
  if (!kitApp) return
  /** 滚动至消息列表最底部展示最新消息 */
  kitApp.setCommandSwitch(RCKitCommand.FOCUS_ON_LATEST_MESSAGE, true);
  /** 显示消息的已读状态, 消息气泡中将仅展示消息的发送状态 */
  kitApp.setCommandSwitch(RCKitCommand.SHOW_MESSAGE_STATE, false);
  /** 支持群聊内 @ 全部成员功能 */
  kitApp.setCommandSwitch(RCKitCommand.AT_ALL, true);
}

/** 下载链接事件回调 */
const DOWNLOAD_LINK_EVENT = (evt: RCKitEvent<'DOWNLOAD_LINK_EVENT', IRCKitCachedMessage>) => {
  const { content } = evt.data;
  const url = content?.sightUrl || content?.imageUri || content?.remoteUrl || content.fileUrl;
  if (url){
    window.open(url);
  }
}

/** 注册事件监听 */
const initListener = (): void => {
  if (!kitApp) return
  kitApp.addEventListener(RCKitEvents.DOWNLOAD_LINK_EVENT, DOWNLOAD_LINK_EVENT);
}

/** 注册自定义消息 */
const initRegisterMessage = (): void => {
  if (!kitApp) return
  STGrpNtfMessage(kitApp);
}

/** 打开会话 */
export const openConversation = async (conversationType: ConversationType, targetId: string): Promise<{
  code: number;
}> => {
  if (!kitApp) return { code: -1 }
  return await kitApp.openConversation({ conversationType, targetId });
}

/** 修改用户信息 */
export const updateUserProfile = (val: IRCKitUserProfile) => {
  if (!kitApp) return
  kitApp.updateUserProfile(val);
}
