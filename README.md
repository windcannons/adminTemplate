# Admin Template

一个基于 Vue3、Vite、TypeScript、NaiveUI、Pinia 与 UnoCSS 的后台管理模板，已完成初始化，保留了常用示例代码，可直接用于新项目开发。

## 环境要求

- Node.js >= 20.19.0
- pnpm >= 10.5.0

## 快速开始

```bash
# 首次运行前复制环境变量
cp .env.example .env

# 安装依赖
pnpm i

# 启动开发环境（test 模式）
pnpm dev

# 启动开发环境（prod 模式）
pnpm dev:prod

# 类型检查
pnpm typecheck

# 代码检查
pnpm lint

# 构建
pnpm build
```

## 已保留的示例

- 登录：账号密码登录、验证码登录、注册、重置密码、绑定微信
- 首页看板：统计卡片、图表、项目动态
- 系统管理：用户管理、角色管理、菜单管理、用户详情
- 请求示例：全局错误处理、Token 过期刷新、重复错误提示
- 异常页：403、404、500
- 个人中心、外链页面

## 演示账号

| 角色 | 用户名 | 密码 |
| --- | --- | --- |
| 超级管理员 | Super | 123456 |
| 管理员 | Admin | 123456 |
| 普通用户 | User | 123456 |

## 目录结构

```text
├── build                # 构建配置与插件
├── packages             # 工作区内的基础能力包
├── public               # 静态资源
├── src
│   ├── assets           # 图片与本地图标
│   ├── components       # 通用组件
│   ├── constants        # 常量
│   ├── enum             # 枚举
│   ├── hooks            # 组合式函数
│   ├── layouts          # 布局
│   ├── locales          # 国际化
│   ├── plugins          # 插件初始化
│   ├── router           # 路由
│   ├── service          # 请求与接口
│   ├── store            # Pinia 状态
│   ├── styles           # 样式
│   ├── theme            # 主题配置
│   ├── typings          # 类型声明
│   ├── utils            # 工具函数
│   └── views            # 页面
├── index.html
├── package.json
├── tsconfig.json
├── uno.config.ts
└── vite.config.ts
```

## 配置说明

- 环境变量统一在 `.env`、`.env.test`、`.env.prod` 中维护。
- 路由由 `@elegant-router/vue` 根据 `src/views` 目录自动生成，生成结果位于 `src/router/elegant`。
- 请求封装位于 `src/service`，可根据后端接口规范调整 `VITE_SERVICE_SUCCESS_CODE` 等配置。

## 说明

项目基于 MIT 协议开源，可在保留版权信息的前提下自由使用与修改。
