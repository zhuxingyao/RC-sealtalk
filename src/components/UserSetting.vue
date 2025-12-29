<script setup lang="ts">
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router'; 
import { userSetNickname, userSetGender, userLogout } from '../utils/services/user';
import { currentUserDetails, currentUser } from '../context';
import Dialog from './dialog/dialog.vue';
import Message from '../components/message/message';
import { MessageType } from '../enums';
import { updateUserProfile } from '../core/imkit';

const router = useRouter();

const props = defineProps({
  isDialog: {
    type: Boolean,
    default: false,
  }
});
const emit = defineEmits(['hideDialog']);

const isNameChange = ref<boolean>(false);
const isGenderChange = ref<boolean>(false);


const handleUserNameChange = (event: Event) => {
  isNameChange.value = currentUserDetails.value?.nickname != (event.target as HTMLInputElement).value
}

const handleUserGenderChange = (event: Event) => {
  isGenderChange.value = currentUserDetails.value?.gender != (event.target as HTMLInputElement).value
}
/** 修改用户信息 */
const handleSaveUserInfo = async (type: string) => {
  if (type === 'name' && userFormDate.value.name && currentUserDetails.value) {
    const { code } = await userSetNickname(userFormDate.value.name);
    if (code !== 200) return Message({ type: MessageType.ERROR, message: `${type} 设置失败, code: ${code}` });
    isNameChange.value = false;
    currentUserDetails.value.nickname = userFormDate.value.name;
    updateUserProfile({
      userId: currentUserDetails.value.id,
      name: currentUserDetails.value.nickname,
    });

  }
  if (type === 'gender' && userFormDate.value.gender && currentUserDetails.value) {
    const { code } = await userSetGender(userFormDate.value.gender);
    if (code !== 200) return Message({ type: MessageType.ERROR, message: `${type} 设置失败, code: ${code}` });
    isGenderChange.value = false;
    currentUserDetails.value.gender = userFormDate.value.gender;
  }
  type === 'name' ? isNameChange.value = false : isGenderChange.value = false
}
/** 取消用户信息设置，将值还原 */
const handleCancelUserInfo = (type: string) => {
  if (type === 'name' && userFormDate.value.name != currentUserDetails.value?.nickname) {
    userFormDate.value.name = currentUserDetails.value?.nickname
    isNameChange.value = false 
  } else if (type === 'gender' && userFormDate.value.gender != currentUserDetails.value?.gender) {
    userFormDate.value.gender = currentUserDetails.value?.gender
    isGenderChange.value = false
  }
}
/** 退出登入 */
const handleLogout = async() => {
  const { code } = await userLogout();
  if (code !== 200) return;
  emit('hideDialog', false);
  currentUser.value = undefined;
  localStorage.removeItem('RC-SEALTALK-USER');
  router.push({ name: 'login' });
}

const userFormDate = computed(() => ({
  name: currentUserDetails.value?.nickname,
  gender: currentUserDetails.value?.gender,
  region: currentUserDetails.value?.region,
  phone: currentUserDetails.value?.phone,
  portraitUri: currentUserDetails.value?.portraitUri,
}))

</script>

<template>
  <Dialog :is-dialog="props.isDialog" @hide-dialog="emit('hideDialog', false)">
    <template #header>
      <h1 class="dialog-title">账号设置</h1>
    </template>
    <template #body>
      <div class="rong-user-container">
        <div class="rong-user-nav">
          <ul class="rong-user-nav-ul">
            <li class="rong-user-nav-li active">用户资料</li>
            <!-- <li class="rong-user-nav-li">黑名单列表</li> -->
          </ul>
        </div>
        <div class="rong-user-content">
          <h1 class="rong-user-profile-h1">用户资料</h1>
          <!-- 设置头像 -->
          <div class="rong-user-profile">
            <div class="rong-user-profile-item">
              <h2 class="title">头像</h2>
              <div class="content">
                <img class="rong-user-portrait" v-img-placeholder:user="userFormDate.portraitUri" alt="头像">
              </div>
            </div>
          </div>
          <!-- 设置名称 -->
          <div class="rong-user-profile">
            <div class="rong-user-profile-item">
              <h2 class="title">名称</h2>
              <div class="content">
                <input @input="handleUserNameChange($event)" type="text" v-model="userFormDate.name" placeholder="名称">
              </div>
            </div>
            <div v-if="isNameChange" class="rong-user-profile-change">
              <button @click="handleSaveUserInfo('name')">保存</button>
              <button class="rong-info-btn" @click="handleCancelUserInfo('name')">取消</button>
            </div>
          </div>
          <!-- 设置性别 -->
          <div class="rong-user-profile">
            <div class="rong-user-profile-item">
              <h2 class="title">性别</h2>
              <div class="content">
                <select @change="handleUserGenderChange($event)"  v-model="userFormDate.gender">
                  <option value="male">男性</option>
                  <option value="female">女性</option>
                </select>
                <!-- <input @input="handleUserGenderChange($event)" type="text" v-model="userFormDate.gender" placeholder="性别"> -->
              </div>
            </div>
            <div v-if="isGenderChange" class="rong-user-profile-change">
              <button @click="handleSaveUserInfo('gender')">保存</button>
              <button class="rong-info-btn" @click="handleCancelUserInfo('gender')">取消</button>
            </div>
          </div>
          <!-- 区号 -->
          <div class="rong-user-profile">
            <div class="rong-user-profile-item">
              <h2 class="title">区号</h2>
              <div class="content">
                <p>{{ userFormDate.region }}</p>
              </div>
            </div>
          </div>
          <!-- 手机号 -->
          <div class="rong-user-profile">
            <div class="rong-user-profile-item">
              <h2 class="title">手机号</h2>
              <div class="content">
                <p>{{ userFormDate.phone }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </template>
    <template #footer>
      <button class="rong-danger-btn" @click="handleLogout">退出登入</button>
    </template>
  </Dialog>
</template>

<style scoped lang="scss">
@import '../assets/style/variables.scss';

.rong-user-container {
  flex: 1;
  display: flex;
  background-color: #fff;
  overflow: hidden;
}
.rong-user-nav {
  width: 20%;
  height: 100%;
  box-sizing: border-box;
  .rong-user-nav-ul {
    .rong-user-nav-li {
      padding: 5px 10px;
      border-radius: 4px;
      font-size: 12px;
      text-align: center;
      cursor: pointer;
      &.active {
        background-color: $info-color-5;
      }
      &:hover {
        background-color: $info-color-5;
      }
    }
  }
}
.rong-user-content {
  flex: 1;
  padding: 0 10px;
  overflow: scroll;
  .rong-user-profile-h1 {
      font-size: 16px;
      font-weight: bold;
      margin-bottom: 15px;
    }
  .rong-user-profile {
    border: 1px solid #dcdfe6;
    border-radius: 4px;
    margin-bottom: 10px;
    .rong-user-profile-item {
      display: flex;
      align-items: center;
      .title {
        width: 30%;
        padding-left: 15px;
        font-size: 14px;
        font-weight: bold;
      }
      .content {
        padding: 15px;
        flex: 1;
        input {
          border: 1px solid $base-border-color;
        }
      }
    }
    .rong-user-profile-change {
      background-color: $info-color-5;
      padding: 5px 15px;
      display: flex;
      flex-direction: row-reverse;
      button {
        margin-left: 20px;
      }
    }
  }
}
</style>