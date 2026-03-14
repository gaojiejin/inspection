# 新能源场站全时空运维管控系统 — 前端项目结构报告

> 本文档供快速了解项目、交接开发或在 GPT 等 AI 中作为上下文使用。阅读后可掌握：技术栈、目录职责、路由与菜单、页面与组件关系、数据流及扩展方式。

---

## 一、项目概览

- **项目名称**：inspection（新能源场站全时空运维管控系统）
- **技术栈**：Vue 2 + Vue Router + Element UI + Axios
- **构建工具**：Vue CLI 5
- **运行方式**：`npm run serve` / `yarn serve`，打包：`npm run build` / `yarn build`
- **当前状态**：纯前端演示，登录与业务数据来自本地 JSON（`mock-system-data.json`），无后端接口调用

---

## 二、根目录与配置文件

| 文件/目录 | 作用 |
|-----------|------|
| `package.json` | 依赖与脚本：Vue、Vue Router、Element UI、Axios；脚本 `serve` / `build` / `lint` |
| `vue.config.js` | Vue CLI 配置：转译依赖、关闭 lint 保存、关闭并行等 |
| `babel.config.js` | Babel 配置，配合 Vue CLI 做 ES 转译 |
| `jsconfig.json` | 编辑器/IDE 的路径别名等配置，便于 `@/` 解析 |
| `public/index.html` | 单页入口 HTML，包含 `<div id="app">`，打包时注入资源 |
| `mock-system-data.json` | **核心数据源**：应用标题、登录账号、菜单结构、各页面配置（指标、表格列、筛选、面板等），被 `src/utils/portal.js` 引用 |
| `README.md` | 项目说明（若有） |

---

## 三、源码目录结构（src/）

```
src/
├── main.js                 # 应用入口
├── App.vue                 # 根组件，仅渲染 <router-view />
├── assets/                 # 静态资源
│   ├── styles/
│   │   └── portal-pages.css   # 门户通用样式（页面、表格、表单、按钮等）
│   └── login/                  # 登录页图片（如 background.avif, drone.jpg 等）
├── router/
│   └── index.js            # 路由定义 + 鉴权守卫
├── utils/
│   └── portal.js           # 门户工具：配置、登录、会话、导航记忆
├── components/             # 可复用组件
│   ├── ParentView/
│   │   └── index.vue       # 多级菜单占位，仅 <router-view />
│   └── portal/             # 门户相关组件
│       ├── PortalHeader.vue
│       ├── PortalSidebar.vue
│       ├── PortalTopbar.vue
│       ├── PortalPageRenderer.vue
│       ├── PortalRoutePage.vue
│       ├── pages/
│       │   └── PortalTablePage.vue
│       └── common/
│           ├── PortalMetricGrid.vue
│           ├── PortalPanel.vue
│           ├── PortalPageHeader.vue
│           ├── PortalStatusTag.vue
│           ├── PortalMapStage.vue
│           ├── PortalMiniChart.vue
│           └── PortalVideoWall.vue
└── views/                  # 页面视图
    ├── login.vue           # 登录页
    ├── Portal.vue          # 门户入口（仅挂载布局）
    └── portal/
        └── index.vue       # 门户布局（Header + Sidebar + 主内容区）
        └── digital-station/...   # 数字场站
        └── smart-inspection/...  # 智能巡视
        └── smart-recognition/... # 智能识别
        └── alarm-management/...  # 告警管理
        └── maintenance-management/...
        └── device-management/...
        └── resource-management/...
        └── system-management/...
```

---

## 四、入口与整体流程

### 4.1 入口：main.js

- 引入 Vue、App、router、ElementUI 及样式、`portal-pages.css`
- `Vue.use(ElementUI)`
- 挂载：`new Vue({ router, render: h => h(App) }).$mount('#app')`

### 4.2 根组件：App.vue

- 只渲染 `<router-view />`，无侧栏/顶栏
- 全局样式：深色背景 `#04172f`、字体、盒模型、表单继承等

### 4.3 路由与鉴权：router/index.js

- **模式**：`hash`
- **路由表**：
  - `/` → 根据是否登录重定向到门户或 `/login`
  - `/login` → 登录页
  - `/portal` → 门户布局（Layout），子路由为 `portalRoutes`
  - `*` → 同上重定向逻辑
- **portalRoutes**：多级嵌套（顶层菜单 → 二级菜单 → 叶子页面），叶子对应 `views/portal/...` 下的具体页面组件。
- **鉴权**：`beforeEach` 中若 `meta.requiresAuth` 且无会话则跳转 `/login`；已登录访问 `/login` 则跳转到门户默认页。
- **默认门户页**：由 `utils/portal.js` 的 `getNavPreference()` 记忆的上次路径，或固定回退路径（如智能巡视-无人机-巡视任务）。

**关系小结**：  
`main.js` → `App.vue` → `router` 决定显示登录页或门户；门户由 `Layout`（即 `views/portal/index.vue`）提供 Header + Sidebar + 主内容区的 `<router-view />`，主内容区再根据子路由渲染具体业务页面。

---

## 五、门户布局与导航

### 5.1 Portal.vue

- 仅作为门户“入口”视图，内部只渲染 `<portal-layout-view />`（即 `views/portal/index.vue`）。

### 5.2 门户布局：views/portal/index.vue（PortalLayoutView）

- **职责**：整页布局、顶部导航、侧栏、主内容区、会话与导航记忆。
- **结构**：
  - `portal-header`：品牌、顶层菜单、用户信息、全屏、退出
  - `portal-sidebar`：当前顶层下的二级菜单（可折叠），以及三级页面链接
  - `main.portal-content`：`<router-view />`，即当前路由对应的业务页面
- **数据来源**：
  - 应用标题等：`getPortalConfig()`（来自 mock-system-data.json 的 app）
  - 用户：`getSession()`（localStorage）
  - 菜单结构：从 `router.options.routes` 中取 `/portal` 的 children（即 portalRoutes），再根据当前 `$route.matched` 得到“当前顶层 / 当前二级 / 当前叶子”。
- **关键方法**：
  - `handleTopMenuSelect`、`handlePageSelect`：跳转到对应路由
  - `toggleSection`：侧栏二级折叠/展开
  - `syncRouteState`：根据当前路由展开侧栏并 `saveNavPreference`（记忆上次访问路径）
  - `handleLogout`：`clearSession()` 后跳转登录

### 5.3 ParentView（components/ParentView/index.vue）

- 多级路由的中间层：只渲染 `<router-view />`，用于实现“顶层 → 二级 → 叶子”的嵌套，本身不显示 UI。

### 5.4 布局相关组件

| 组件 | 作用 |
|------|------|
| **PortalHeader.vue** | 顶栏：Logo、标题、顶层菜单按钮、用户信息、全屏、退出；emit：select-top-menu, toggle-sidebar, toggle-fullscreen, logout |
| **PortalSidebar.vue** | 侧栏：二级分组（可折叠）、三级页面链接；高亮当前页；emit：toggle-section, select-page |
| **PortalTopbar.vue** | 当前未在布局中使用（已注释），可用于面包屑、通知、时间等 |

---

## 六、工具与数据：utils/portal.js

- **配置**：`getPortalConfig()` 返回 mock-system-data.json 整份数据（含 app、auth、topMenus、pages）。
- **页面配置**：`getPageConfig(pageId, fallback)` 从 `portalData.pages[pageId]` 取页面配置；若无则用 `fallback` 生成占位页（用于 PortalPageRenderer / PortalRoutePage）。
- **登录**：`authenticateUser(username, password)` 在 `portalData.auth.users` 中校验，演示账号见 JSON（如 q / 123456）。
- **会话**：`getSession` / `saveSession` / `clearSession` / `hasSession`，使用 localStorage（key 来自 `auth.storageKey`）。
- **导航记忆**：`getNavPreference` / `saveNavPreference`，用于登录后或刷新后回到上次访问的叶子页。

**关系**：登录页、布局页、以及“按 pageId 驱动”的页面都会依赖这些方法；mock-system-data.json 是当前唯一数据源。

---

## 七、页面渲染的两种模式

### 7.1 模式一：自定义布局页（手写 Vue 模板）

- **代表**：`views/portal/digital-station/station-hub/station-overview/index.vue`（场站态势）。
- **特点**：自己写 template，使用门户通用组件拼装。
- **常用组件**：
  - `PortalPageHeader`：页面标题、副标题、操作按钮
  - `PortalMetricGrid`：指标卡片
  - `PortalPanel`：带标题的面板容器
  - `PortalMapStage`：地图/场站示意图
  - `PortalStatusTag`：状态标签
- **数据**：组件内 `data()` 或后续接 API，与 mock-system-data.json 的 `pages` 无直接绑定。

### 7.2 模式二：表格/列表页（PortalTablePage + 页面级 page 配置）

- **代表**：无人机巡视任务、告警中心、工单、用户管理等列表页。
- **特点**：视图文件只维护一个 `page` 对象（badge、title、subtitle、metrics、filters、columns、rows、insights、detailTitle 等），用 `<portal-table-page :badge="page.badge" ... />` 渲染。
- **数据**：目前多为页面内联的 `page` 对象；部分结构可与 mock-system-data.json 的 `pages[pageId]` 对齐，便于以后改为从 `getPageConfig(pageId)` 或接口拉取。

**PortalTablePage.vue** 提供：

- 页面头（标题、副标题、主操作）
- 指标区（metrics）
- 筛选区（filters：输入框、下拉、日期范围）+ 查询/重置
- 表格（columns + rows，支持状态列、行内操作按钮）
- 右侧/底部洞察区（insights）
- 行操作（如“查看”）弹出详情对话框（detailTitle + 表格列转详情字段）

**PortalPageRenderer.vue**：按 `page` 配置渲染“概览”（指标+面板）或“表格”（筛选+表格+详情），内部也支持 filters/table。当前项目里**叶子路由并未使用** PortalRoutePage（即没有“只传 pageId 就渲染 getPageConfig 的页面”），而是每个叶子对应一个具体 view，view 内要么自定义布局要么使用 PortalTablePage。

**PortalRoutePage.vue**：接收 `pageId`，用 `getPageConfig(pageId)` 取配置并交给 `PortalPageRenderer` 渲染；适合“路由与 pageId 一一对应且完全由 JSON 驱动”的页面，本项目中未在路由里使用。

---

## 八、门户通用小组件（components/portal/common/）

| 组件 | 作用 |
|------|------|
| **PortalPageHeader** | 页面级标题、副标题、可选插槽 actions（按钮组） |
| **PortalMetricGrid** | 指标卡片网格，展示 label、value、unit 等 |
| **PortalPanel** | 带 title/subtitle 的卡片容器，插槽放内容 |
| **PortalStatusTag** | 状态标签，支持 type（success/warning/info 等） |
| **PortalMapStage** | 场站/地图示意，可接收 markers 等 |
| **PortalMiniChart** | 迷你图表（若已用） |
| **PortalVideoWall** | 视频墙（若已用） |

这些组件被“自定义布局页”和 PortalTablePage 等共同使用，保证风格统一。

---

## 九、路由与菜单对应表（便于查页面文件）

路由为多级：`/portal / {顶层} / {二级} / {叶子}`，以下为**叶子 path 与视图文件**的对应关系（便于快速定位到 `src/views/portal/...` 下的 `index.vue`）。

| 顶层 | 二级 | 叶子 path | 视图路径（views/portal/...） |
|------|------|-----------|------------------------------|
| 数字场站 | 场站总览 | station-overview | digital-station/station-hub/station-overview/index.vue |
| 数字场站 | 场站总览 | station-devices | digital-station/station-hub/station-devices/index.vue |
| 智能巡视 | 无人机巡视 | inspection-plan | smart-inspection/uav-inspection/inspection-plan/index.vue |
| 智能巡视 | 无人机巡视 | inspection-task | smart-inspection/uav-inspection/inspection-task/index.vue |
| 智能巡视 | 四足机器狗巡视 | quadruped-plan | smart-inspection/quadruped-inspection/quadruped-plan/index.vue |
| 智能巡视 | 四足机器狗巡视 | quadruped-task | smart-inspection/quadruped-inspection/quadruped-task/index.vue |
| 智能巡视 | 轨道机器人巡视 | rail-plan | smart-inspection/rail-inspection/rail-plan/index.vue |
| 智能巡视 | 轨道机器人巡视 | rail-task | smart-inspection/rail-inspection/rail-task/index.vue |
| 智能巡视 | 人工巡视 | manual-plan | smart-inspection/manual-inspection/manual-plan/index.vue |
| 智能巡视 | 人工巡视 | manual-task | smart-inspection/manual-inspection/manual-task/index.vue |
| 智能巡视 | 实时巡视 | live-watch | smart-inspection/realtime-inspection/live-watch/index.vue |
| 智能巡视 | 实时巡视 | replay-center | smart-inspection/realtime-inspection/replay-center/index.vue |
| 智能识别 | 图像识别 | defect-recognition | smart-recognition/image-recognition/defect-recognition/index.vue |
| 智能识别 | 图像识别 | model-strategy | smart-recognition/image-recognition/model-strategy/index.vue |
| 告警管理 | 告警中心 | alarm-center | alarm-management/alarm-center-group/alarm-center/index.vue |
| 告警管理 | 告警中心 | rule-center | alarm-management/alarm-center-group/rule-center/index.vue |
| 运维管理 | 工单中心 | work-orders | maintenance-management/order-center/work-orders/index.vue |
| 运维管理 | 工单中心 | maintenance-plan | maintenance-management/order-center/maintenance-plan/index.vue |
| 设备管理 | 设备台账 | device-ledger | device-management/device-center/device-ledger/index.vue |
| 设备管理 | 设备台账 | spare-overview | device-management/device-center/spare-overview/index.vue |
| 资源管理 | 资源中心 | resource-files | resource-management/resource-center/resource-files/index.vue |
| 资源管理 | 资源中心 | personnel-schedule | resource-management/resource-center/personnel-schedule/index.vue |
| 系统管理 | 权限中心 | user-center | system-management/system-center/user-center/index.vue |
| 系统管理 | 权限中心 | role-strategy | system-management/system-center/role-strategy/index.vue |

---

## 十、登录页：views/login.vue

- **功能**：用户名/密码、登录按钮、演示账号提示、下载根证书入口（当前仅提示）。
- **逻辑**：`authenticateUser` 校验 → `saveSession` 存用户 → `$router.replace('/portal')`。
- **样式**：深色科技风、背景图、简单动效（如鼠标跟随），与门户风格一致。

---

## 十一、数据流与扩展建议

### 11.1 当前数据流

1. **配置与静态数据**：mock-system-data.json → `utils/portal.js`（getPortalConfig、getPageConfig、auth.users）。
2. **会话**：登录后写入 localStorage，布局和路由守卫读取。
3. **导航记忆**：布局在路由变化时调用 saveNavPreference，下次进入门户时 resolveDefaultPortalPath 使用。
4. **列表/表格页**：各 view 内定义 `page` 对象，传给 PortalTablePage；尚未从 getPageConfig 或接口拉取。

### 11.2 后续开发可怎么做

- **接后端**：在 `utils` 或新建 `api/` 中封装 axios，在具体 view 或 store 中请求接口，替换或补充当前内联 `page` 与 mock 数据。
- **统一页面配置**：若希望更多页面由配置驱动，可让部分路由对应“只带 pageId 的容器组件”，容器内使用 PortalRoutePage + getPageConfig；或继续当前方式，但把 `page` 改为从 getPageConfig(pageId) 或接口获取。
- **权限**：可在路由守卫或布局中根据 getSession() 的 role 过滤 portalRoutes 或隐藏菜单项。
- **新页面**：在 router 的 portalRoutes 中按“顶层 → 二级 → 叶子”增加配置，并在 `views/portal/...` 下新建对应 `index.vue`（自定义布局或使用 PortalTablePage）。

---

## 十二、文件职责速查（按类型）

- **入口与根**：main.js、App.vue、public/index.html  
- **路由与鉴权**：router/index.js  
- **门户布局**：Portal.vue、views/portal/index.vue、ParentView  
- **顶栏/侧栏**：PortalHeader、PortalSidebar、PortalTopbar（未用）  
- **页面渲染**：PortalTablePage（列表/表格）、PortalPageRenderer（配置化概览/表）、PortalRoutePage（按 pageId 驱动，当前未在路由中使用）  
- **通用 UI**：PortalPageHeader、PortalMetricGrid、PortalPanel、PortalStatusTag、PortalMapStage 等  
- **工具与数据**：utils/portal.js、mock-system-data.json  
- **样式**：assets/styles/portal-pages.css、各组件 scoped 样式  
- **登录**：views/login.vue  

---

把本文档交给 GPT 或新成员时，可附带说明：  
“这是 Vue 2 + Element UI 的门户项目，路由是 hash 模式，菜单为三层结构，业务页分‘自定义布局’和‘PortalTablePage+page 配置’两种；当前无后端，数据来自 mock-system-data.json 和组件内联。”

如需对某个具体页面或组件做“如何改/如何接接口”的步骤说明，可以在本报告基础上按文件名和章节再细化。
