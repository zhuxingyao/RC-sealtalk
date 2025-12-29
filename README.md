# Sealtalk

基于融云 Global IM UIKit 实现的 IM Demo。

## 工程目录结构说明
```
.
.
├── README.md                  // README 文档
├── dist                       // Demo 测试工程打包输出目录
├── package.json               // 包声明
├── public                     // 静态资源
├── env_files                  // 环境配置文件
├── src                        // 源码目录
│   ├── assets                 // 图片、样式 资源
│   ├── core                   // imlib & imkit 核心能力
│   ├── utils                  // 常用工具
│       ├── services           // 服务端接口汇总
│       └── request.ts         // fetch 封装
│   ├── enums                  // 枚举定义
│   ├── main.ts
│   ├── context.ts             // 为多组件提供共享数据
│   ├── directive.ts           // 自定义指令
│   ├── router.ts              // 路由配置
│   ├── interface              // ts 接口定义
│   └── components             // 组件
│       ├── collapse           // 折叠组件
│       ├── dialog             // 对话框组件
│       └── message            // 消息提示组件 
├── tsconfig.json
├── tsconfig.node.json
└── vite.config.ts
```

## 脚本说明
* `npm run dev` - 启动调试服务
* `npm run build` - 打包 Demo 工程，输出至 dist 目录。使用 `.env.prod` 配置，对应生产环境

## 注意
需要先把不同环境 `.env.dev`, `.env.prod` 的变量配置好

// 请求服务地址
**VITE_API_BASE_URL = ''**

// appkey
**VITE_APPKEY = ''**

// navi 如果是多个地址，请使用逗号隔开，公有云用户可默认不填
**VITE_NAVIGATORS = ''**


## 工程分支说明
* develop - 已明确下版本携带的内容，等待回归测试
* master - 已发布版本，对应正式环境
