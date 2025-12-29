<script setup lang="ts">
import { computed, ref, onMounted, onUnmounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import AddUser from "./AddUser.vue";
import CreatGroup from './CreatGroup.vue';
import UserSetting from './UserSetting.vue';

import { currentUserDetails } from '../context';

const router = useRouter();
const route = useRoute();

const defaltName = route.name?.toString() || 'chat'
/** 菜单切换 */
const active = computed(() => route.name);
/** 菜单扩展显示 */
const isExtend =  ref<boolean>(false);
/** 创建群组弹框显示 */
const isDialog2Group = ref<boolean>(false);
/** 添加好友弹框显示 */
const isDialog2AddUser = ref<boolean>(false);
/** 用户账号设置弹框显示 */
const isDialog2UserSetting = ref<boolean>(false);

const navList = [
  // { name: 'user'},
  { name: 'chat'},
  { name: 'contacts'},
]

/** 路由跳转 */
const handleNavClick = (name: string) => {
  // active.value = name;
  router.push({ name });
}

const handleUserClick = () => {
  isDialog2UserSetting.value = true;
}

/** 隐藏扩展弹框 */
const hideExtend = () => isExtend.value = false;
/** 关闭创建群组弹框 */
const hideDialog2Group = (val: boolean) => isDialog2Group.value = val;
/** 关闭添加好友弹框 */
const hideDialog2AddUser = (val: boolean) => isDialog2AddUser.value = val;
/** 关闭用户账号设置弹框 */
const hideDialog2UserSetting = (val: boolean) => isDialog2UserSetting.value = val;

onMounted(() => {
  window.addEventListener('click', hideExtend);
})

onUnmounted(() => {
  window.removeEventListener('click', hideExtend);
})
</script>

<template>
  <div class="rong-nav">
    <!-- 菜单内容 -->
    <nav class="rong-nav-content">
      <div class="rong-nav-item" @click="handleUserClick">
        <img v-if="currentUserDetails" class="user-portrait" v-img-placeholder:user="currentUserDetails?.portraitUri" alt="头像">
      </div>
      <div class="rong-nav-item" :class="{ 'active': active === item.name }" v-for="item in navList" @click="handleNavClick(item.name)">
        <div class="rong-bg-img" :class="item.name"></div>
      </div>
    </nav>
    <!-- 菜单扩展 -->
    <div class="rong-nav-extend" @click.stop="isExtend = !isExtend" >
      <img src="../assets/images/icon-add.svg" alt="扩展">
      <transition name="rong-nav-extend-fade">
        <ul class="rong-nav-extend-ul" v-show="isExtend">
          <li class="rong-nav-extend-li" @click="isDialog2Group = !isDialog2Group">创建群组</li>
          <li class="rong-nav-extend-li" @click="isDialog2AddUser = !isDialog2AddUser">添加好友</li>
        </ul>
      </transition>
    </div>
  </div>
  <!-- 添加好友 -->
  <AddUser v-if="isDialog2AddUser" :is-dialog="isDialog2AddUser" @hide-dialog="hideDialog2AddUser"></AddUser>
  <!-- 创建群组 -->
  <CreatGroup v-if="isDialog2Group" :is-dialog="isDialog2Group" @hide-dialog="hideDialog2Group"></CreatGroup>
  <!-- 用户账号设置 -->
  <UserSetting v-if="isDialog2UserSetting" :is-dialog="isDialog2UserSetting" @hide-dialog="hideDialog2UserSetting"></UserSetting>
</template>

<style lang="scss">
@import '../assets/style/variables.scss';

.rong-nav-extend-fade-enter-from,
.rong-nav-extend-fade-leave-to {
  opacity: 0;
}

.rong-nav {
  display: flex;
  flex-direction: column;
  width: 80px;
  height: 100%;
  background-color: $page-background;
  user-select: none;

  .rong-nav-content {
    flex: 1;
  }

  .rong-nav-item,.rong-nav-extend {
    display: flex;
    justify-content: center;
    align-items: center;
    margin-bottom: 10px;
    height: 70px;
    cursor: pointer;
  }

  .rong-nav-item {
    transition: .3s;
    .user-portrait {
      width: 50px;
      height: 50px;
      border-radius: 50%;
    }
    .rong-bg-img {
      width: 36px;
      height: 36px;
      background-repeat: no-repeat;
      background-size: cover;
      &.chat {
        background-image: url('../assets/images/icon-chat.svg');
      }
      &.contacts {
        background-image: url('../assets/images/icon-contacts.svg');
      }
    }
    
    &:hover,&.active {
      background-color: $primary-color;
      .rong-bg-img {
        &.chat {
          background-image: url('../assets/images/icon-chat-active.svg');
        }
        &.contacts {
          background-image: url('../assets/images/icon-contacts-active.svg');
        }
      }
    }
  }

  .rong-nav-extend {
    position: relative;

    .rong-nav-extend-ul {
      position: absolute;
      left: 80px;
      top: -70px;
      background: #ffffff;
      border-radius: 4px;
      box-shadow: 0 0 15px 3px rgba(100, 102, 109, 0.19);
      width: 140px;
      transition: .5s;
      z-index: 9;

      .rong-nav-extend-li {
        height: 60px;
        display: flex;
        justify-content: center;
        align-items: center;
        transition: .5s;

        &:hover {
          background: #f2f8ff;
        }
      }
    }
  }
}
</style>