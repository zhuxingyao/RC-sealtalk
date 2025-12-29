<script setup lang="ts">
import { ref } from 'vue';
const props = defineProps({
  length: {
    type: Number,
    default: 0,
  }
})
const isActive = ref<boolean>(true);

const beforeEnter = (el: Element) => {
  (el as HTMLElement).style.height = '0';
};

const enter = (el: Element) => {
  const dom = el as HTMLElement;
  dom.style.height = 'auto';
  dom.style.overflow = 'hidden';
  const height = window.getComputedStyle(el).height;
  dom.style.height = '0';
  // 使用 setTimeout 将高度设置为实际内容的高度，以触发动画效果
  setTimeout(() => {
    dom.style.height = height;
  }, 0);
};

const beforeLeave = (el: Element) => {
  const dom = el as HTMLElement;
  dom.style.height = window.getComputedStyle(el).height;
  dom.style.overflow = 'hidden';
};

const leave = (el: Element) => {
  (el as HTMLElement).style.height = '0';
};

const handleChangeActive = () => isActive.value = !isActive.value;
</script>

<template>
<div class="rong-collapse-itme" :class="{'is-active': props.length <= 0}">
  <div class="rong-collapse-itme-title" :class="{'is-active': isActive, 'border-color': props.length <= 0}" @click="handleChangeActive">
    <slot name="header"></slot>
    <i class="rong-collapse-item-icon"></i>
  </div>
  <transition name="rong-collapse" @before-enter="beforeEnter" @enter="enter" @before-leave="beforeLeave" @leave="leave">
    <div v-show="isActive" class="rong-collapse-itme-body">
      <slot />
    </div>
  </transition>
</div>
</template>

<style lang="scss">
@import '../../assets/style/variables';

.rong-collapse-itme {
  border-bottom: 1px solid $base-border-color;
  &.is-active {
    border-bottom-color: transparent;
  }
  .rong-collapse-itme-title {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-bottom: 1px solid transparent;
    transition: border-bottom-color .3s;
    height: 48px;
    &.is-active {
      border-bottom-color: $base-border-color;
      .rong-collapse-item-icon {
        transform: rotate(90deg);
      }
    }
    &.border-color {
      border-bottom-color: $base-border-color !important;
    }
    .rong-collapse-item-icon {
      width: 13px;
      height: 13px;
      background: url('../../assets/images/icon-arrow.svg');
      transition: .3s;
    }
  }
  .rong-collapse-itme-body {
    height: auto;
    transition: height 0.3s ease-in-out, border-bottom-color .3s;
    overflow: hidden;
  }
}
</style>
