<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import { useRouter } from 'vue-router';
import { ConversationType, ErrorCode } from '@rongcloud/imlib-next';
import { friendshipAll } from '../utils/services/friendship';
import { groupCreate, groupFav } from '../utils/services/group';
import { openConversation } from '../core/imkit';
import { currentUser } from '../context'; 
import Message from '../components/message/message';
import { MessageType } from '../enums';
import Dialog from './dialog/dialog.vue';

import type { IFriendshipAll, IUser } from '../interfaces/IResponse';

const router = useRouter();

const props = defineProps({
  isDialog: {
    type: Boolean,
    default: false,
  }
});
const emit = defineEmits(['hideDialog']);

const friendshipList = ref<IFriendshipAll[]>();
const friendList = computed(() => friendshipList.value?.filter(item => item.status === 20 && item.user.nickname.includes(keyword.value)));
const selectedCheckboxes = ref<IUser[]>([]);
const keyword = ref<string>('');
const groupName = ref<string>('');
const isDisable = computed(() => !(groupName.value && selectedCheckboxes.value.length > 1))

/** 关闭弹框, 数据重置 */
const resetData = () => {
  keyword.value = '';
  groupName.value = '';
  selectedCheckboxes.value = [];
  friendshipList.value = [];
  emit('hideDialog', false)
}

const handleConfim = async () => {
  if(isDisable.value || !currentUser.value) return
  const memberIds = selectedCheckboxes.value.map(item => item.id);
  // 群成员 Id 列表, 包含创建者 Id
  memberIds.push(currentUser.value.id)
  const { code, result, msg } = await groupCreate({ name: groupName.value, memberIds });
  if(code !== 200 || !result) return Message({ type: MessageType.ERROR, message: `${msg}, code: ${code}`});
  /** 创建群组成功后，需将群组信息添加到通讯录中 */
  const { code: code1 } = await groupFav({ groupId: result.id });
  if (code1 !== 200) return;
  resetData();
  const { code: code3} = await openConversation(ConversationType.GROUP, result.id);
  if ( code3 !== ErrorCode.SUCCESS) return;
  router.push({ name: 'chat' });
}

onMounted(async () => {
  const { code, result, msg } =  await friendshipAll();
  if (code !== 200) return Message({ type: MessageType.ERROR, message: `${msg}, code: ${code}`});
  friendshipList.value = result
})

</script>

<template>
  <!-- 创建群组弹框 -->
  <Dialog :is-dialog="props.isDialog" @hide-dialog="resetData">
    <template #header>
      <h1 class="dialog-title">创建群组</h1>
    </template>
    <template #body>
      <div class="rong-group">
        <div class="rong-group-content">
          <div class="rong-group-search">
            <input type="text" placeholder="搜索" v-model="keyword">
            <ul class="rong-friend-list">
              <li class="rong-friend-item" v-for="item in friendList" :key="item.user.id">
                <input class="rong-checkbox" type="checkbox" v-model="selectedCheckboxes" :value="item.user">
                <img v-img-placeholder:user="item.user.portraitUri" alt="头像">
                <span>{{ item.user.nickname }}</span>
              </li>
            </ul>
          </div>
          <div class="rong-group-add">
            <p>已选: {{ selectedCheckboxes.length }} 人</p>
            <ul class="rong-friend-list">
              <li class="rong-friend-item" v-for="item in selectedCheckboxes" :key="item.id">
                <img v-img-placeholder:user="item.portraitUri" alt="头像">
                <span>{{ item.nickname }}</span>
              </li>
            </ul>
          </div>
        </div>
        <div class="rong-group-name">
          <h2>群名称:</h2>
          <input v-model="groupName" type="text" placeholder="输入群名称">
        </div>
      </div>
    </template>
    <template #footer>
      <button @click="handleConfim" :class="{'rong-btn-disable': isDisable}">确认</button>
      <button @click="resetData">取消</button>
    </template>
  </Dialog>
</template>

<style scoped lang="scss">
@import '../assets/style/variables';
.rong-group{
  flex: 1;
  display: flex;
  flex-direction: column;
}
.rong-group-content {
  border-radius: 10px;
  border: 1px solid #dcdfe6;
  display: flex;
  height: 200px;
  overflow: hidden;
  input {
    border: 1px solid #dcdfe6;
  }

  .rong-group-search,.rong-group-add {
    padding: 10px;
    flex: 1;
  }

  .rong-group-search {
    border-right: 1px solid #dcdfe6;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    height: 100%;
    box-sizing: border-box;
  }

  .rong-group-add {
    flex: 1;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    height: 100%;
    box-sizing: border-box;
    p {
      margin-bottom: 15px;
    }
  }
  .rong-friend-list {
    padding-top: 5px;
    flex: 1;
    overflow: scroll;
    .rong-friend-item {
      display: flex;
      align-items: center;
      padding: 5px;
      border-radius: 4px;
      cursor: pointer;
      &:hover {
        background-color: $info-color-5;
      }
      img {
        border-radius: 50%;
        width: 40px;
        height: 40px;
        margin: 0 10px;
      }
    }
  }
}
.rong-checkbox {
  width: 15px;
}

.rong-group-name {
  padding: 10px 0;
  input {
    border: 1px solid #dcdfe6;
  }
  h2 {
    padding: 5px 0;
    font-size: 14px;
  }
}
</style>