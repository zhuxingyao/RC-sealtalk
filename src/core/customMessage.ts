import { currentUser } from '../context';
import type { RCKitApplication } from '@rongcloud/global-im-uikit';

export const STGrpNtfMessage = (kitApp: RCKitApplication) => {
  return kitApp.registerMessageType('ST:GrpNtf', {
    isCounted: false,
    isPersited: true,
    isStatusMessage: false,
    searchProps: ['content'],
    digest: (message) => {
      // message 为消息对象，可以用于读取消息内容
      // language 为当前使用的语言环境，如 `zh_CN`、`en_US` 等
      let msg = '为定义的群组信息'
      if (message.content.operation === 'Create') {
        const user = currentUser.value?.nickName === message.content.data.operatorNickname ? '你' : message.content.data.operatorNickname
        msg = `${user} 创建了群组`
      }
      return msg;
    },
  });
}