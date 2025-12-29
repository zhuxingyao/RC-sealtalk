import { createVNode, render, shallowReactive } from 'vue';
import type { ComponentInternalInstance, VNode } from 'vue'
import MessageConstructor from './message.vue';

interface MessageHandler {
  /**
   * @description close the Message
   */
  close: () => void
}

export type MessageContext = {
  id: string
  vnode: VNode
  handler: MessageHandler
  vm: ComponentInternalInstance
}

export const instances: MessageContext[] = shallowReactive([])

let seed = 1

/**
 * 获取最后一条 message 当前的底部距离
 * @param id 
 * @returns 
 */
export const getLastOffset = (id: string): number => {
  const idx = instances.findIndex((instance) => instance.id === id)
  let prev: MessageContext | undefined
  if (idx > 0) {
    prev = instances[idx - 1]
  }
  if (!prev) return 0
  return prev.vm.exposed!.bottom.value
}

export const getOffsetOrSpace = (id: string, offset: number) => {
  const idx = instances.findIndex((instance) => instance.id === id)
  return idx > 0 ? 20 : offset
}

/**
 * 当 message 动画执行到 leave 时，从数组中去掉该消息
 * @param instance 
 * @returns 
 */
const closeMessage = (instance: MessageContext) => {
  const idx = instances.indexOf(instance)
  if (idx === -1) return

  instances.splice(idx, 1)
  const { handler } = instance
  handler.close()
}

/**
 * 创建 message 并将其添加到 body 中
 * @param option 
 * @returns 
 */
const createMessage = (option: { message: string, type: string }): MessageContext => {
  const id = `message_${seed++}`;
  const container = document.createElement('div');
  const props = {
    ...option,
    id,
    duration: 3000,
    offset: 16,
    onClose: () => {
      closeMessage(instance)
    },
    onDestroy: () => {
      render(null, container);
    }
  }
  const vnode = createVNode(
    MessageConstructor,
    props,
  );
  render(vnode, container);

  document.body.appendChild(container.firstElementChild!)

  const vm = vnode.component!

  const handler = {
    // instead of calling the onClose function directly, setting this value so that we can have the full lifecycle
    // for out component, so that all closing steps will not be skipped.
    close: () => {
      vm.exposed!.visible.value = false
    },
  }
  const instance: MessageContext = {
    id,
    vnode,
    vm,
    handler,
  }
  return instance
}

const Message = (option: { message: string, type: string }): MessageHandler => {
  const instance = createMessage(option)

  instances.push(instance)

  // 返回 handler，方便后续是否扩展主动关闭 message 展示
  return instance.handler
}

export default Message