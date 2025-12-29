<script setup lang="ts">
// import { defineProps, defineEmits } from 'vue';
import { ref } from "vue";

const props = defineProps({
  isDialog: {
    type: Boolean,
    defalt: false,
  }
})

const emit = defineEmits(['hide-dialog'])

</script>

<template>
  <transition name="rong-dialog-fade">
    <div class="rong-dialog" v-show="props.isDialog" @click="emit('hide-dialog', false)">
      <div class="rong-dialog-wrapper" @click="(event) => event.stopPropagation()">
        <div class="rong-dialog-header">
          <slot name="header"></slot>
        </div>
        <div class="rong-dialog-body">
          <slot name="body"></slot>
        </div>
        <div class="rong-dialog-footer">
          <slot name="footer"></slot>
        </div>
      </div>
    </div>
  </transition>

</template>

<style lang="scss">
.rong-dialog-fade-enter-from,
.rong-dialog-fade-enter-to {
  opacity: 0;
}

.rong-dialog {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 9;
  height: 100%;
  background-color: rgba($color: #000000, $alpha: .5);
  overflow: auto;
  display: flex;
  justify-content: center;
  align-items: center;
  transition: .1s;

  .rong-dialog-wrapper {
    display: flex;
    flex-direction: column;
    width: 50%;
    min-height: 200px;
    max-height: 90%;
    overflow: hidden;
    background-color: #ffffff;
    border-radius: 12px;
    padding: 30px;
    box-sizing: border-box;

    .rong-dialog-header {
      margin-bottom: 20px;
      h1 {
        font-size: 16px;
        font-weight: bold;
      }
    }

    .rong-dialog-body {
      margin-bottom: 20px;
      flex: 1;
      display: flex;
      overflow: hidden;
    }

    .rong-dialog-footer {
      display: flex;
      flex-direction: row-reverse;

      button {
        margin-left: 20px;
      }
    }
  }
}
</style>