# 大事件后台管理系统（Vue3-big-event-admin）

基于 **Vue 3 + Vite + Element Plus** 构建的大事件内容管理后台，包含文章管理、文章分类、个人中心等模块，全量使用组合式 API（`<script setup>`）开发。

## 功能特性

- **登录 / 注册**：完整的表单校验，登录状态持久化
- **路由守卫**：未登录访问任意页面自动跳转到登录页
- **文章分类管理**：分类的增删改查，带表单校验与删除确认
- **文章管理**
  - 文章列表分页展示，支持按分类、发布状态筛选与重置
  - 抽屉式新增 / 编辑文章
  - Quill 富文本编辑器编辑正文
  - 文章封面上传与本地预览
  - 发布 / 存草稿、删除文章
- **个人中心**：修改基本资料、更换头像、重置密码（修改后自动退出登录）
- **统一请求封装**：自动携带 token、统一错误提示、401 自动退出登录
- **Element Plus**：组件按需自动导入、图标全局注册、中文语言包

## 技术栈

| 分类 | 技术 | 版本 |
| --- | --- | --- |
| 框架 | Vue | ^3.5.42 |
| 构建工具 | Vite | ^8.2.2 |
| 路由 | Vue Router | ^5.3.1 |
| 状态管理 | Pinia + pinia-plugin-persistedstate | ^4.0.3 / ^4.7.1 |
| UI 组件库 | Element Plus | ^2.14.8 |
| 富文本编辑器 | @vueup/vue-quill | ^1.5.5 |
| 网络请求 | Axios | ^1.21.1 |
| 样式 | Sass (SCSS) | ^1.108.2 |
| 代码规范 | ESLint + Oxlint + Prettier + Husky + lint-staged | - |

## 环境要求

- Node.js `^22.18.0 || >=24.12.0`（见 `package.json` 的 `engines` 字段）
- 包管理器：pnpm（仓库包含 `pnpm-lock.yaml`）

## 快速开始

```sh
# 1. 安装依赖
pnpm install

# 2. 启动开发服务器（默认 http://localhost:5173）
pnpm dev

# 3. 构建生产环境产物（输出到 dist/）
pnpm build

# 4. 本地预览构建产物
pnpm preview
```

> 登录页支持注册新账号，可直接在页面上「注册」后登录。

### 常用脚本

| 命令 | 说明 |
| --- | --- |
| `pnpm dev` | 启动开发服务器（热更新） |
| `pnpm build` | 构建生产环境产物到 `dist/` |
| `pnpm preview` | 预览生产构建产物 |
| `pnpm lint` | 依次执行 Oxlint 与 ESLint 并自动修复 |
| `pnpm format` | 使用 Prettier 格式化 `src/` |
| `pnpm lint-staged` | 仅检查暂存区文件，由 pre-commit 钩子自动执行 |

## 接口与环境配置

开发环境通过 Vite 代理转发请求，避免跨域：

```js
// vite.config.js
server: {
  proxy: {
    '/api': {
      target: 'https://big-event-vue-api-t.itheima.net',
      changeOrigin: true,
      rewrite: (path) => path.replace(/^\/api/, ''),
    },
  },
}
```

请求实例会根据环境动态切换 `baseURL`（`src/utils/request.js`）：

- **开发环境**：`/api`，由 Vite 代理转发到目标服务器
- **生产环境**：读取环境变量 `VITE_API_BASE_URL`，未配置时回退到 `http://big-event-vue-api-t.itheima.net`

如需在构建时指定接口地址，在项目根目录新建 `.env.production`（Vite 会自动加载）：

```sh
VITE_API_BASE_URL=https://big-event-vue-api-t.itheima.net
```

## 项目结构

```text
Vue3-big-event-admin
├─ public/                     # 静态资源（favicon 等）
├─ src/
│  ├─ api/                     # 接口封装
│  │  ├─ article.js            # 文章分类、文章的增删改查接口
│  │  └─ user.js               # 注册、登录、用户信息、头像、密码接口
│  ├─ assets/                  # 图片与全局样式
│  │  └─ main.scss             # 全局样式
│  ├─ components/
│  │  └─ PageContainel.vue     # 通用页面卡片容器（标题 + extra 插槽）
│  ├─ router/
│  │  └─ index.js              # 路由配置与登录守卫
│  ├─ stores/
│  │  ├─ index.js              # Pinia 实例与持久化插件
│  │  └─ modules/user.js       # 用户模块：token、用户信息
│  ├─ utils/
│  │  ├─ request.js            # Axios 实例、请求/响应拦截器
│  │  └─ format.js             # 时间格式化（dayjs）
│  ├─ views/
│  │  ├─ article/
│  │  │  ├─ ArticleManage.vue  # 文章管理
│  │  │  ├─ ArticleChannel.vue # 文章分类
│  │  │  └─ components/
│  │  │     ├─ ArticleEdit.vue    # 文章新增/编辑抽屉
│  │  │     ├─ ChannelEdit.vue    # 分类新增/编辑弹窗
│  │  │     └─ ChannelSelect.vue  # 分类下拉选择（v-model 封装）
│  │  ├─ layout/
│  │  │  └─ LayoutContainer.vue # 后台主布局（侧边栏 + 顶栏）
│  │  ├─ login/
│  │  │  └─ LoginPage.vue       # 登录 / 注册页
│  │  └─ user/
│  │     ├─ UserProfile.vue     # 基本资料
│  │     ├─ UserAvatar.vue      # 更换头像
│  │     └─ UserPassword.vue    # 重置密码
│  ├─ App.vue                   # 根组件（Element Plus 中文语言包）
│  └─ main.js                   # 应用入口
├─ index.html
├─ vite.config.js               # Vite 配置（别名、代理、自动导入）
├─ package.json
└─ eslint.config.js / .oxlintrc.json / .prettierrc.json
```

## 页面路由

| 路径 | 页面 | 说明 |
| --- | --- | --- |
| `/login` | `LoginPage.vue` | 登录 / 注册 |
| `/` | `LayoutContainer.vue` | 主布局，默认重定向到 `/article/manage` |
| `/article/manage` | `ArticleManage.vue` | 文章管理 |
| `/article/channel` | `ArticleChannel.vue` | 文章分类 |
| `/user/profile` | `UserProfile.vue` | 基本资料 |
| `/user/avatar` | `UserAvatar.vue` | 更换头像 |
| `/user/password` | `UserPassword.vue` | 重置密码 |

除 `/login` 外，所有页面均为布局页的嵌套子路由。路由守卫位于 `src/router/index.js`：没有 token 且访问非登录页时，一律重定向到 `/login`。

## 核心实现说明

### 请求封装（`src/utils/request.js`）

- 请求拦截器自动在 `Authorization` 请求头中携带 token
- 响应拦截器统一处理业务码：`code !== 0` 时提示错误并 reject
- 遇到 HTTP 401 时自动清除 token 并跳转登录页

### 状态管理（`src/stores/modules/user.js`）

- 使用 Pinia 组合式写法管理 `token` 与 `user`
- 通过 `pinia-plugin-persistedstate` 持久化到 `localStorage`，刷新页面不丢失登录状态

### 组件自动导入

- `unplugin-auto-import` + `unplugin-vue-components` 配合 `ElementPlusResolver` 按需引入 Element Plus
- Element Plus 图标在 `main.js` 中全局注册，中文语言包在 `App.vue` 中通过 `el-config-provider` 配置

### 代码规范

- Prettier：无分号、单引号、每行最多 100 字符
- 提交前由 Husky 触发 lint-staged，对暂存区的 `js/ts/vue` 文件执行 ESLint 修复
- `.editorconfig` 统一缩进为 2 空格、LF 换行

## 开发环境建议

- 编辑器：VS Code + [Vue (Official)](https://marketplace.visualstudio.com/items?itemName=Vue.volar) 扩展（并禁用 Vetur）
- 浏览器调试：Vue.js Devtools（项目已集成 `vite-plugin-vue-devtools`）

## 常见问题

1. **接口报错 / 401**：确认开发服务器已启动且代理生效；401 表示 token 失效，重新登录即可。
2. **生产环境请求地址不对**：检查 `.env.production` 中的 `VITE_API_BASE_URL` 是否配置。
3. **依赖安装失败**：确认 Node.js 版本满足 `^22.18.0 || >=24.12.0`，并使用 pnpm 安装。
