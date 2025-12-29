<script setup lang="ts">
import { onBeforeMount, ref, computed, onMounted, onUnmounted, getCurrentInstance } from 'vue';
import { useRouter } from 'vue-router';
import {
  ConversationType, ErrorCode,
} from '@rongcloud/imlib-next';
import Collapse from './collapse/collapse.vue';
import CollapseItem from './collapse/collapseItem.vue';

import { formatTimestamp} from '../utils'

import { friendshipAll, friendshipIgnore, friendshipAgree } from '../utils/services/friendship';
import { userFavgroups } from '../utils/services/user';
import { groupIdMembers } from '../utils/services/group';
import type { IFriendshipAll, IGroup, IGroupMembers, IUser } from '../interfaces/IResponse';
import { RelationStatus } from '../enums';

import { openConversation } from '../core/imkit';
import { EVENTS } from '../events';

const eventBus = getCurrentInstance()?.appContext.config.globalProperties.$eventBus
const router = useRouter();
const friendshipAllResult = ref<IFriendshipAll[]>([]);
const friends = computed(() => friendshipAllResult.value.filter((item) => item.status === RelationStatus.AGREE));
const newFriends = computed(() => friendshipAllResult.value.filter((item) => {
  const status = [RelationStatus.IGNORE, RelationStatus.BE_REQUESTED, RelationStatus.REQUEST];
  return status.includes(item.status);
}));
const groupList = ref<IGroup[]>([]);
const selectUser = ref<IFriendshipAll>();
const selectGroup = ref<IGroup>();
const indexActive = ref<number>();
const tagActive = ref<string>();
const groupMembers = ref<IGroupMembers[]>([])

/** 查看用户信息 */
const handleOpenUserDetails = (value: IFriendshipAll, index: number, tag: string) => {
  indexActive.value = index;
  tagActive.value = tag;
  selectUser.value =value
}

/** 查看群信息 */
const handleOpenGroupDetails = async (value: IGroup, index: number, tag: string) => {
  const { code, result } = await groupIdMembers({ id: value.id });
  if (code !== 200 || !result) return
  groupMembers.value = result;
  indexActive.value = index;
  tagActive.value = tag;
  selectGroup.value = value
}

/** 发送消息 - 打开新会话 */
const handleOpenConversation = async (targetId: string, type: ConversationType) => {
  const { code } = await openConversation(type, targetId);
  if (code !== ErrorCode.SUCCESS) return
  router.push({ name: 'chat' })
}



/** 处理加好友请求 */
const handleFriendsRequest = async (val: IFriendshipAll, type: string) => {
  let status: number = val.status;
  if (type === 'agree') {
    const { code } = await friendshipAgree(val.user.id);
    if (code !== 200) return;
    status = RelationStatus.AGREE;
  } else {
    const { code } = await friendshipIgnore(val.user.id);
    if (code !== 200) return;
    status = RelationStatus.IGNORE;
  }
  
  /** 修改详情页面的用户状态 */
  selectUser.value!.status = status;
  /** 修改内存太用户状态 */
  const index = friendshipAllResult.value.findIndex((item) => item.user.id === val.user.id)
  friendshipAllResult.value[index].status = status;
}

onBeforeMount(async () => {
  const { code, result } = await friendshipAll();
  if(code === 200) {
    friendshipAllResult.value = result || []
  };

  const { code: code1, result: result1 } = await userFavgroups();
  if(code1 === 200) {
    groupList.value = result1?.list || []
  }
})

const handleAddFriendEvent = (data: any) => {
  if (!data) return
  const index = friendshipAllResult.value.findIndex((item) => item.user.id === data.user.id);
  if (index >= 0) return
  friendshipAllResult.value.push(data)
}

onMounted(() => {
  eventBus.on(EVENTS.ADD_FRIEND, handleAddFriendEvent);
});

onUnmounted(() => {
  eventBus.off(EVENTS.ADD_FRIEND, handleAddFriendEvent);
})

</script>

<template>
  <div class="rong-contacts">
    <div class="rong-contacts-list">
      <!-- 搜索框 -->
      <div class="rong-search">
        <input class="rong-input-search" type="text" placeholder="搜索">
      </div>
      <!-- 折叠组件 -->
      <Collapse>
        <CollapseItem :length="newFriends.length">
          <template #header>
            <h2>新的朋友</h2>
          </template>
          <ul class="rong-collapse-item-ul">
            <li class="rong-collapse-item-li" :class="{'is-active': index === indexActive && tagActive === 'newFriend'}"
              v-for="(item, index) in newFriends" @click="handleOpenUserDetails(item, index, 'newFriend')" :key="`newFriend-${index}`">
              <div class="rong-user">
                <img v-img-placeholder:user="item.user.portraitUri" alt="头像">
                <span>{{ item.user.nickname }}</span>
              </div>
              <!-- <span class="notify" v-if="item.status === 20">已通过</span> -->
              <span class="notify" v-if="item.status === 11">好友请求</span>
              <span class="notify" v-if="item.status === 21">已忽略</span>
              <span class="notify" v-if="item.status === 10">等待对方验证</span>
            </li>
          </ul>
        </CollapseItem>
        <CollapseItem :length="groupList.length">
          <template #header>
            <h2>群组</h2>
          </template>
          <ul class="rong-collapse-item-ul">
            <li class="rong-collapse-item-li" :class="{'is-active': index === indexActive && tagActive === 'group'}"
             v-for="item,index in groupList" @click="handleOpenGroupDetails(item, index, 'group')" :key="`group-${index}`">
              <div class="rong-user">
                <img v-img-placeholder:group="item.portraitUri" alt="头像">
                <span>{{ item.name }}</span>
              </div>
            </li>
          </ul>
        </CollapseItem>
        <CollapseItem :length="friends.length">
          <template #header>
            <h2>联系人</h2>
          </template>
          <ul class="rong-collapse-item-ul">
            <li class="rong-collapse-item-li" :class="{'is-active': index === indexActive && tagActive === 'friend'}"
             v-for="item,index in friends" @click="handleOpenUserDetails(item, index, 'friend')" :key="`friend-${index}`">
              <div class="rong-user">
                <img v-img-placeholder:user="item.user.portraitUri" alt="头像">
                <span>{{ item.user.nickname }}</span>
              </div>
            </li>
          </ul>
        </CollapseItem>
      </Collapse>
    </div>
    <!-- 通讯录 item 详情  -->
    <div v-if="selectGroup || selectUser" class="rong-contacts-details">
      <div v-if="selectUser && tagActive !== 'group'" class="rong-contacts-details-user">
        <div class="content">
          <div class="content-item">
            <div class="content-item-left">
              <img v-img-placeholder:user="selectUser.user.portraitUri" alt="头像">
            </div>
            <div class="content-item-right">
              <h3 class="name">{{ selectUser.user.nickname }}</h3>
              <p class="fong-small">地区: 中国</p>
            </div>
          </div>
        </div>
        <div class="content" v-if="selectUser.status === RelationStatus.BE_REQUESTED">
          <div class="content-item">
            <div class="content-item-left">
              <span>打招呼</span>
            </div>
            <div class="content-item-right">
              <span>{{ selectUser.message }}</span>
            </div>
          </div>
        </div>
        <div class="content">
          <div class="content-item">
            <div class="content-item-left">
              <span>性别</span>
            </div>
            <div class="content-item-right">
              <span>{{ selectUser.user.gender === 'male'? '男' : '女' }}</span>
            </div>
          </div>
          <div class="content-item">
            <div class="content-item-left">
              <span>手机号</span>
            </div>
            <div class="content-item-right">
              <span>{{  selectUser.user.phone }}</span>
            </div>
          </div>
        </div>
        <div class="btns">
          <button v-if="selectUser.status === RelationStatus.BE_REQUESTED" @click="handleFriendsRequest(selectUser, 'agree')">通过验证</button>
          <button v-if="selectUser.status === RelationStatus.AGREE" @click="handleOpenConversation(selectUser.user.id, ConversationType.PRIVATE)">发送消息</button>
          <button v-if="selectUser.status === RelationStatus.BE_REQUESTED" @click="handleFriendsRequest(selectUser, 'ignore')">忽略</button>
        </div>
      </div>
      <div v-if="selectGroup && tagActive === 'group'" class="rong-contacts-details-group">
        <div class="content">
          <div class="content-item">
            <div class="content-item-left">
              <img v-img-placeholder:user="selectGroup.portraitUri" alt="头像">
            </div>
            <div class="content-item-right">
              <h3 class="name">{{ selectGroup.name }}</h3>
              <p class="fong-small">群创建时间: {{ formatTimestamp(selectGroup.createdTime) }}</p>
            </div>
          </div>
        </div>
        <div class="content">
          <div class="content-item">
            <div class="content-item-left">
              <span>群成员人数</span>
            </div>
            <div class="content-item-right">
              <span>{{ selectGroup.memberCount }}</span>
            </div>
          </div>
        </div>
        <div class="rong-group-members">
          <div class="content" v-for="item in groupMembers" :key="item.user.id">
            <div class="content-item">
              <div class="content-item-left">
                <img style="width: 40px; height: 40px;" v-img-placeholder:user="item.user.portraitUri" alt="头像">
              </div>
              <div class="content-item-right">
                <span style="margin: 0 5px 5px 0; display: inline-block;">{{ item.user.nickname }}</span>
                <span class="fong-small" v-if="item.role == 0"> (群主)</span>
                <span class="fong-small" v-if="item.role == 2"> (群管理)</span>
                <p class="fong-small">{{ item.user.phone }}</p>
              </div>
            </div>
          </div>
        </div>
        <div class="btns">
          <button @click="handleOpenConversation(selectGroup.id, ConversationType.GROUP)">发起群聊</button>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss">
@import '../assets/style/variables';

.rong-contacts {
  display: flex;
  height: 100%;

  .rong-contacts-list {
    display: flex;
    flex-direction: column;
    min-width: 312px;
    width: 20%;
    height: 100%;
    border-right: 1px solid $base-border-color;
    overflow: hidden;
    .rong-search{
      margin: 0 10px;
      padding: 10px 0;
      border-bottom: 1px solid $base-border-color;
    }
    .rong-input-search {
      border: 1px solid $base-border-color;
    }
  }

  .rong-contacts-details {
    flex: 1;
    display: flex;
    justify-content: center;
    .rong-contacts-details-user, .rong-contacts-details-group {
      padding: 50px;
      border-radius: 4px;
      background-color: #ffffff;
      width: 50%;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      .content {
        padding: 10px 0;
        border-bottom: 1px solid #ccc;
        font-size: 14px;
        .content-item {
          display: flex;
          padding: 5px 0;
          .content-item-left {
            width: 20%;
            margin-right: 20px;
            img {
              width: 60px;
              height: 60px;
            }
          }
          .content-item-right {
            flex: 1;
            .name {
              font-size: 18px;
              font-weight: bold;
              padding: 10px 0;
            }
            .fong-small {
              font-size: 12px;
              color: $secondary-text;
            }
          }
        }
      }
      .btns {
        margin-top: 20px;
      }
    }
    .rong-group-members {
      max-height: 400px;
      overflow-y: scroll;
    }

    .btns {
      display: flex;
      justify-content: center;
      
      button {
        margin: 10px;
      }
    }
  }

  .rong-collapse-item-ul {
    // padding-bottom: 5px;
    .rong-collapse-item-li {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 5px;
      cursor: pointer;
      border-radius: 4px;
      margin: 5px 0;
      &:hover {
        background-color: $info-color-5;
      }
      &.is-active {
        background-color: $info-color-5;
      }
      .notify {
        font-size: 12px;
      }
      .rong-user {
        display: flex;
        justify-content: center;
        align-items: center;
        img {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          margin-right: 10px;
        }
      }
    }
  }
}
</style>