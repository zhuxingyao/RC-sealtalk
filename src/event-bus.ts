import { App, Plugin } from 'vue';
// 定义全局事件总线
class EventBus {
  private listeners: { [eventName: string]: Function[] } = {};

  // 订阅事件
  public on(eventName: string, callback: Function): void {
    if (!this.listeners[eventName]) {
      this.listeners[eventName] = [];
    }
    this.listeners[eventName].push(callback);
  }

  // 取消订阅事件
  public off(eventName: string, callback: Function): void {
    const eventListeners = this.listeners[eventName];
    if (eventListeners) {
      this.listeners[eventName] = eventListeners.filter(listener => listener !== callback);
    }
  }

  // 发布事件
  public emit(eventName: string, ...args: any[]): void {
    const eventListeners = this.listeners[eventName];
    if (eventListeners) {
      eventListeners.forEach((listener) => {
        listener(...args);
      });
    }
  }
}

// 创建全局事件总线插件
const eventBusPlugin: Plugin = {
  install(app: App) {
    const eventBus = new EventBus();

    app.config.globalProperties.$eventBus = {
      on: eventBus.on.bind(eventBus),
      off: eventBus.off.bind(eventBus),
      emit: eventBus.emit.bind(eventBus)
    };
  },
};

export default eventBusPlugin;  