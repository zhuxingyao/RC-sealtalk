<script setup lang="ts">
</script>

<template>
<div class="rong-collapse">
  <slot />
</div>
</template>

<style lang="scss">
@import '../../assets/style/variables';

.rong-collapse {
  // border-bottom: 1px solid $base-border-color;
  // border-top: 1px solid $base-border-color;
  flex: 1;
  overflow: scroll;
  padding: 0 10px;
}
</style>