import { DirectiveBinding } from 'vue';
import ImageFailed from './assets/images/img-failed.svg?raw';
import GroupPortrait from './assets/images/group-portrait.svg?raw';
import UserPortrait from './assets/images/user-portrait.svg?raw';
/**
 * 自定图片占位指令
 * @description 当加载远端图片失败或者加载中时使用默认图片
 */
export const imgPlaceholderDirective = {
  mounted(el: HTMLElement, binding: DirectiveBinding<string>) {
    const imageUrl = binding.value;
    let defaultImageUrl = URL.createObjectURL(new Blob([ImageFailed], { type: 'image/svg+xml' }));
    if (binding.arg === 'group') {
      defaultImageUrl = URL.createObjectURL(new Blob([GroupPortrait], { type: 'image/svg+xml' }));
    } else if (binding.arg === 'user') {
      defaultImageUrl = URL.createObjectURL(new Blob([UserPortrait], { type: 'image/svg+xml' }));
    }

    // 设置图片加载中的占位图
    el.setAttribute('src', defaultImageUrl);

    // 创建一个新的图片元素
    const img = new Image();

    // 监听图片加载成功事件
    img.onload = () => {
      el.setAttribute('src', imageUrl);
    };

    // 监听图片加载失败事件
    img.onerror = () => {
      el.setAttribute('src', defaultImageUrl);
    };

    // 设置图片的原始地址
    img.src = imageUrl;
  },
};