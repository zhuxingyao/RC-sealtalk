<script setup lang="ts">
import { ref, getCurrentInstance } from 'vue';
import Dialog from './dialog/dialog.vue';
import Message from './message/message';
import { userFind } from '../utils/services/user';
import { friendshipInvite } from '../utils/services/friendship';
import type {
  IUserFind
} from '../interfaces/IResponse';
import { InviteActive, MessageType } from '../enums';

import { EVENTS } from '../events';

const eventBus = getCurrentInstance()?.appContext.config.globalProperties.$eventBus

const props = defineProps({
  isDialog: {
    type: Boolean,
    default: false,
  }
});

const emit = defineEmits(['hideDialog']);

const step = ref<number>(1);
const formData2AddUser = ref({
  region: '86',
  phone: '',
  apply: '',
})
const result2UserFind = ref<IUserFind>()

/** 根据手机号查用户信息 */
const handleNext = async () => {
  if(!formData2AddUser.value.phone) return
  const { code, result } = await userFind({
    region: '86',
    phone: formData2AddUser.value.phone
  })
  if(code === 200 || code === 404 ) {
    result2UserFind.value = result
    step.value = 2
  }
}

/** 返回上一步 */
const handlePrev = () => {
  resetData();
  step.value = 1
}

/** 发送好友申请 */
const handleConfim = async () => {
  if(!result2UserFind.value) return
  const { code, result, msg } = await friendshipInvite({
    friendId: result2UserFind.value.id,
    message: formData2AddUser.value.apply,
  })
  if (code !== 200 || !result) return Message({ type: MessageType.ERROR, message: `${msg}, code: ${code}`});
  const { action } = result
  switch(action) {
    case InviteActive.ADDED:
      handleHideDialog()
      break;
    case InviteActive.NONE:
      Message({ type: MessageType.WARN, message: '请求发送失败, 您在对方黑名单中' });
      break;
    case InviteActive.SENT:
      const friendData = {
        displayName: "",
        message: "",
        status: 10,
        updatedAt: new Date(Date.now()).toISOString(),
        updatedTime: Date.now(),
        user: {
          gender: "male",
          portraitUri: result2UserFind.value.portraitUri,
          id: result2UserFind.value.id,
          nickname: result2UserFind.value.nickname,
          phone: formData2AddUser.value.phone,
          region: '86',
          stAccount: ''
        }
      }
      eventBus.emit(EVENTS.ADD_FRIEND, friendData)
      Message({ type: MessageType.SUCCESS, message: '请求发送成功' });
      handleHideDialog()
      break;
    case InviteActive.ADDDIRECTLY:
      handleHideDialog()
      break;
  }
}

/** 关闭对话框 */
const handleHideDialog = () => {
  resetData();
  emit('hideDialog', false);
}

/** 重置数据 */
const resetData = () => {
  step.value = 1;
  result2UserFind.value = undefined;
  formData2AddUser.value = {
    region: '86',
    phone: '',
    apply: '',
  }
}
</script>

<template>
  <Dialog :is-dialog="props.isDialog" @hide-dialog="handleHideDialog">
    <template #header>
      <h1 class="dialog-title">添加好友</h1>
    </template>
    <template #body>
      <div class="rong-add-user">
        <!-- step1 查询用户 -->
        <div v-if="step === 1" class="step1">
          <input v-model="formData2AddUser.phone" type="text" placeholder="请输入手机号">
          <p></p>
        </div>
        <!-- step2 添加用户 -->
        <div v-if="step === 2" class="step2">
          <p v-if="!result2UserFind?.id">抱歉！没有找到该用户</p>
          <div v-else class="rong-add-user-apply">
            <div class="user-info">
              <p>用户信息：</p>
              <img :src="result2UserFind.portraitUri" alt="头像">
              <span>{{ result2UserFind.nickname }}</span>
            </div>
            <p style="padding-top: 10px;">发送添加朋友申请:</p>
            <textarea v-model="formData2AddUser.apply" class="rong-textarea" rows="10"></textarea>
          </div>
        </div>
      </div>
    </template>
    <template #footer>
      <button v-if="step === 1" :class="{'rong-btn-disable': !formData2AddUser.phone}" @click="handleNext">下一步</button>
      <button v-if="step === 1" @click="handleHideDialog">取消</button>
      <button v-if="step === 2" :class="{ 'disable': !result2UserFind?.id}" @click="handleConfim">确认</button>
      <button v-if="step === 2" @click="handlePrev">上一步</button>
    </template>
  </Dialog>
</template>

<style scoped lang="scss">
@import '../assets/style/variables';
.rong-add-user {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: scroll;
  input {
    border: 1px solid #dcdfe6;
  }
  .step2 {
    p {
      font-size: 14px;
      margin: 10px 0;
    }
    .rong-add-user-apply {
      .user-info {
        display: flex;
        align-items: center;
        padding-bottom: 10px;
        border-bottom: 1px solid $base-border-color;
        img {
          margin-right: 5px;
          border-radius: 50%;
          width: 30px;
          height: 30px;
        }
      }

      .rong-textarea {
        border-color: $base-border-color;
        border-radius: 4px;
        padding: 5px;
        resize: none;
        width: 100%;
        box-sizing: border-box;
      }
    }
  }
}

.disable {
  cursor: not-allowed;
}
</style>