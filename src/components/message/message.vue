<template>
<transition 
  name="rong-message-fade"
  @before-leave="onClose"
  @after-leave="$emit('destroy')"
>
  <div 
    :id="id" 
    class="rong-message"
    :style="customStyle"
    :class="type"
    v-show="visible" 
    @mouseenter="clearTimer" 
    @mouseleave="startTimer"
  >
    <p class="text">{{ message }}</p>
  </div>
</transition>
</template>

<script setup lang="ts">
import { onMounted, ref, computed } from 'vue';
import type { CSSProperties, PropType } from 'vue'
import { getLastOffset, getOffsetOrSpace } from './message'

const props = defineProps({
  message: {
    type: String,
    default: ''
  },
  type: {
    type: String,
    default: 'warn'
  },
  id: {
    type: String,
    default: ''
  },
  duration: {
    type: Number,
    default: 3000,
  },
  onClose: {
    type: Function as PropType<() => void>,
    required: false,
  },
  offset: {
    type: Number,
    default: 16,
  },
});

const lastOffset = computed(() => getLastOffset(props.id));

const offset = computed(
  () => getOffsetOrSpace(props.id, props.offset) + lastOffset.value
)

const height = ref(50);
const bottom = computed((): number => (height.value + offset.value));

const visible = ref(false);

let timer: any

/**
 * 定时将 message 隐藏，配合动画展示
 */
function startTimer() {
  timer = setTimeout(() => {
    close()
  }, props.duration)
}

function clearTimer() {
  if (!timer) return;
  clearTimeout(timer)
}

function close() {
  visible.value = false
}

const customStyle = computed<CSSProperties>(() => ({
  top: `${offset.value}px`,
  zIndex: props.id.split('_')[1] + 100
}))

// 组件模板渲染成功后触发
onMounted(() => {
  startTimer()
  visible.value = true
})

defineExpose({
  visible,
  bottom,
  close,
})
</script>

<style lang="scss">
@import '../../assets/style/variables.scss';

.rong-message-fade-enter-from,
.rong-message-fade-leave-to {
  opacity: 0;
  transform: translate(-50%, -100%);
  z-index: 9999;
}

.rong-message {
  position: fixed;
  left: 50%;
  top: 20px;
  transform: translateX(-50%);
  transition: opacity 0.3s, transform 0.4s, top 0.4s;
  width: fit-content;
  box-sizing: border-box;
  border: 1px solid $info-color-5;
  padding: 15px 19px;
  background: $info-color-6;
  border-radius: 4px;
  display: flex;
  align-items: center;
  z-index: 9999;
  .text {
    color: $info-color;
    overflow-wrap: break-word;
    font-size: 14px;
  }
  &.success {
    background-color: $success-color-6;
    border-color: $success-color-5;
    .text {
      color: $success-color;
    }
  }
  &.warn {
    background-color: $warning-color-6;
    border-color: $warning-color-5;
    .text {
      color: $warning-color;
    }
  }
  &.error {
    background-color: $danger-color-6;
    border-color: $danger-color-5;
    .text {
      color: $danger-color;
    }
  }
}
</style>