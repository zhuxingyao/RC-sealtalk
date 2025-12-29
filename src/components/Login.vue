<script setup lang="ts">
import { onBeforeMount, ref } from 'vue';
import { useRouter } from 'vue-router';
import { handleSetCurrentUser } from '../context';
import { userPicCode, userSendCodeYP, userVerifyCodeRegister } from '../utils/services/user';
import { validateFormData } from '../utils/validator';
import type { IRules } from '../utils/validator';
import type { IPicCode } from '../interfaces/IResponse';
import type { IParamsSendCodeYP }  from '../interfaces/IParams';
import { disConnect } from '../core/imlib';
import Message from '../components/message/message';
import { MessageType } from '../enums';



const router = useRouter();

/** 获取当前年份 */
const curYear = new Date().getFullYear();

/** 图片验证码, picCode 是 base64 格式，需要加上 data:image/jpg;base64 前缀 */
const verifyCode = ref<IPicCode>({
  picCode: '',
  picCodeId: '',
});

interface IFormData {
  region: string
  phone: string
  picCode: string
  code: string
}

const formData = ref<IFormData>({
  region: '86',
  phone: '',
  picCode: '',
  code: '',
})

const rules: IRules = {
  phone: [
    {
      required: true,
      message: '手机号必填',
    },{
      message: '手机格式填写错误',
      validator: (val: any) => /^1\d{10}$/.test(val)
    }
  ],
  picCode: [{ required: true, message: '图片验证码必填' }],
  code: [{ required: true, message: '短信验证码必填' }],
}

/** 验证失败集合 */
const errors = ref<{ [key: string]: string }>({})

/** input 输入框失去焦点时进行验证 */
const validateField = (field: keyof IFormData) => {
  const validationErrors = validateFormData({[field]: formData.value[field]}, { [field]: rules[field] });
  if (validationErrors[field]) {
    errors.value[field] = validationErrors[field];
  } else {
    delete errors.value[field];
  }
};

/** 刷新图片验证码 */
const refreshImageCode = async () => {
  countdown.value = 60;
  isStartTime.value = false;
  const { code, result } = await userPicCode();
  if (code === 200 && result) {
    verifyCode.value = result
  }
}

/** 是否开始计时 */
const isStartTime = ref<boolean>(false);

/** 初始倒计时时间为 60 秒 */
const countdown = ref(60);

/** 循环倒计时 */
const startCountdown = () => {
  isStartTime.value = true;
  let timer = setInterval(() => {
    countdown.value -= 1; // 每秒减少 1 秒

    if (countdown.value === 0) {
      clearInterval(timer); // 倒计时结束，清除定时器
      isStartTime.value = false;
      countdown.value = 60; // 重置计时
    }
  }, 1000);
};

/** 处理点击获取短信验证码 */
const handleGetMessageCode = async () => {
  if (isStartTime.value) return
  const param: IParamsSendCodeYP = {
    region: formData.value.region || '86',
    phone: formData.value.phone,
    picCode: formData.value.picCode,
    picCodeId: verifyCode.value.picCodeId
  }
  const newRules = {
    phone: rules.phone,
    picCode: rules.picCode,
  }
  const validationErrors = validateFormData(param, newRules);
  /** 验证不通过, 将结果添加到错误集合中 */
  if (Object.keys(validationErrors).length > 0) return errors.value = validationErrors;
  errors.value = {}; // 清空错误信息
  startCountdown();
  const { code, result, msg } = await userSendCodeYP(param);
  if (code !== 200) {
    Message({ type: MessageType.ERROR, message: `${msg}, code: ${code}`});
    refreshImageCode();
    return
  };
}

/** 处理点击登录 */
const handleLogin = async () => {
  const validationErrors = validateFormData(formData.value, rules);
  /** 验证不通过, 将结果添加到错误集合中 */
  if (Object.keys(validationErrors).length > 0) return errors.value = validationErrors;
  errors.value = {}; // 清空错误信息
  const { code, result, msg } = await userVerifyCodeRegister(formData.value);
  if (code !== 200) {
    Message({ type: MessageType.ERROR, message: `${msg}, code: ${code}`});
    refreshImageCode();
    return
  } 
  // 返回成功, 跳转 home
  if (result) {
    handleSetCurrentUser({ ...result, phone: formData.value.phone})
    router.push({ name: 'chat' });
  }
}

onBeforeMount(async () => {
  // 每次进入登入页面，需要断开 im 链接
  disConnect();

  const { code, result } = await userPicCode();
  if (code === 200 && result) {
    verifyCode.value = result
  }
})

</script>

<template>
<div class="rong-login">
  <!-- 登入主体 -->
  <div class="rong-login-body">
    <div class="content">
      <img class="sealImg" src="../assets/images/signBg.png" alt="seal">
      <!-- 表单 -->
      <div class="rong-form">
        <!-- 手机号 -->
        <div class="rong-form-item">
          <div class="rong-input_wrapper">
            <input v-model="formData.region" class="region" type="text" placeholder="+区号">
            <input v-model="formData.phone" @blur="validateField('phone')" type="text" placeholder="手机号">
          </div>
          <div class="rong-form-item_error" v-if="errors?.phone">{{ errors.phone }}</div>
        </div>
        <div class="rong-form-item">
          <div class="rong-input_wrapper">
            <input v-model="formData.picCode" @blur="validateField('picCode')" class="rong-input" type="text" placeholder="图片验证码">
            <img :src="`data:image/jpg;base64,${verifyCode.picCode}`" @click="refreshImageCode" class="rong-verify-code" alt="Image verification code">
          </div>
          <div class="rong-form-item_error" v-if="errors?.picCode">{{ errors.picCode }}</div>
        </div>
        <!-- 验证码 -->
        <div class="rong-form-item">
          <div class="rong-input_wrapper">
            <input v-model="formData.code" @blur="validateField('code')" class="rong-input" type="text" placeholder="短信验证码">
            <button class="rong-login-btn" style="flex: 1;" :class="{ 'rong-btn-disable': isStartTime }" @click="handleGetMessageCode" :disabled="isStartTime">{{ isStartTime ? `${countdown}s`: '获取短信验证码' }}</button>
          </div>
          <div class="rong-form-item_error" v-if="errors?.code">{{ errors.code }}</div>
        </div>
        <!-- 登录按钮 -->
        <div class="rong-form-item">
          <button class="rong-login-btn" style="width: 100%;" @click="handleLogin">登录</button>
        </div>
        <div class="rong-form-item">
          <p class="rong-login-tip">未注册的手机号通过手机号验证后将自动注册登录</p>
        </div>
      </div>
    </div>
  </div>
  <!-- 底部备案 -->
  <div class="rong-login-footer">
    <p>Copyright {{ curYear }} RongCloud &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;京ICP备15042119号-1</p>
  </div>
</div>
</template>

<style lang="scss">
@import '../assets/style/variables.scss';

.rong-login {
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  background-image: url('../assets/images/webBg.png');
  justify-content: center;

  .rong-login-body {
    flex: 1;
    display: flex;
    justify-content: center;
    align-items: center;
    .content {
      max-width: 1280px;
      display: flex;
      align-items: center;
    }
    .sealImg {
      width: 360px;
    }
  }

  .rong-login-footer {
    height: 20px;
    display: flex;
    justify-content: center;
    p {
      color: #fff;
      font-weight: bold;
      font-size: 14px;
    }
  }

  .rong-form {
    margin-left: 130px;
    .rong-form-item {
      margin-bottom: 25px;
      position: relative;

      .rong-input_wrapper {
        display: flex;
        .rong-input {
          margin-right: 5px;
          flex: 1;
        }
        .rong-verify-code {
          height: 32px;
          cursor: pointer;
        }
        .region {
          width: 30%;
          margin-right: 5px;
        }
      }

      .rong-form-item_error {
        position: absolute;
        top: 100%;
        left: 0;
        padding-top: 2px;
        background-color: $danger-color;
        color: #fff;
        font-size: 12px;
        padding: 2px 10px;
        margin-top: 4px;
        border-radius: 4px;
      }

      .rong-login-tip {
        font-size: 12px;
        // color: $regular-text;
        // padding: 2px;
      }
    }
  }
}
</style>