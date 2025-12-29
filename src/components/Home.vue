<script setup lang="ts">
import { onBeforeMount } from 'vue'
import { ErrorCode } from '@rongcloud/imlib-next';
import { userById } from '../utils/services/user';
import { currentUserDetails, currentUser } from '../context';

import Nav from './Nav.vue';
import { connectSocket } from '../core/imlib';
import Message from './message/message';
import { MessageType } from '../enums';

onBeforeMount(async() => {
  const { code, data } = await connectSocket();
  if (code !== ErrorCode.SUCCESS || !data) return Message({ type: MessageType.ERROR, message: `IM 连接失败: ${code}` })
  const { code: code1, result } = await userById({ id: data.userId});
  if(code1 === 200 && result) {
    result.phone = result.phone || currentUser.value?.phone || ''
    currentUserDetails.value = result;
  }
})
</script>

<template>
<div class="rong-home">
  <!-- 菜单 -->
  <Nav></Nav>
  <!-- 内容 -->
  <div class="rong-home-wrapper">
    <router-view></router-view>
  </div>

</div>
</template>

<style lang="scss">
.rong-home {
  width: 100%;
  height: 100%;
  display: flex;

  .rong-home-wrapper {
    flex: 1;
    overflow: hidden;
  }
}

</style>