# yuan影院 · 电影推荐平台

<p align="center">
  <img src="docs/screenshots/01-index.png" alt="yuan影院首页" width="100%">
</p>

<p align="center">
  <img alt="HTML5" src="https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white">
  <img alt="CSS3" src="https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white">
  <img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-ES6-F7DF1E?logo=javascript&logoColor=black">
  <img alt="localStorage" src="https://img.shields.io/badge/Storage-localStorage-4CAF50">
  <img alt="No Build" src="https://img.shields.io/badge/build-none-6f42c1">
</p>

Web 前端开发课程设计 · 纯静态电影推荐网站

- **无需后端**：所有页面由 HTML + CSS + 原生 JavaScript 构成，双击 `index.html` 即可运行
- **无需构建**：没有 npm、打包器或框架，浏览器直接打开源码
- **本地数据**：注册用户、登录态、收藏、评分、影评统一存放在浏览器 `localStorage`
- **内置数据源**：38 部影片的完整资料（海报、剧照、简介、演职员、内置影评）

---

## 界面预览

以下为网站每个页面的实际运行截图，按导航顺序排列。

### 首页

<img src="docs/screenshots/01-index.png" alt="首页" width="100%">

全屏轮播 Banner、平台数据看板、按类型找片、热门推荐与高分榜单。

### 电影列表

<img src="docs/screenshots/02-movies.png" alt="电影列表" width="100%">

38 部影片，支持类型、地区、排序三种筛选条件与片名 / 导演 / 演员关键词搜索。

### 排行榜

<img src="docs/screenshots/03-ranking.png" alt="排行榜" width="100%">

热度榜与评分榜双榜单，前三名使用特殊样式突出展示。

### 电影详情

<img src="docs/screenshots/04-detail.png" alt="电影详情" width="100%">

海报、评分、上映信息、剧情简介、导演与主演，支持剧照切换、收藏、星级评分和影评展示。

### 写影评

<img src="docs/screenshots/05-review.png" alt="写影评" width="100%">

选择影片、10 分制打分、填写影评内容并发布。

### 我的收藏

<img src="docs/screenshots/06-favorites.png" alt="我的收藏" width="100%">

收藏影片卡片列表，支持取消收藏与一键清空，数据保存在浏览器本地。

### 登录

<img src="docs/screenshots/07-login.png" alt="登录" width="100%">

用户名与密码登录，支持「记住我」；登录态由 localStorage / sessionStorage 管理。

### 注册

<img src="docs/screenshots/08-register.png" alt="注册" width="100%">

用户名、手机号、密码与确认密码校验，注册成功后密码以散列形式保存在本地。

---

## 一、功能清单

| 模块 | 功能 |
|------|------|
| 首页 | 全屏轮播 Banner、平台数据看板、按类型找片、热门推荐、高分榜单 |
| 电影列表 | 38 部影片；类型 / 地区 / 排序（热门、评分、最新）多条件筛选；片名、导演、演员关键词搜索 |
| 排行榜 | 热度榜与评分榜双榜单，前三名特殊样式 |
| 电影详情 | 海报、评分、上映年份、类型、地区、剧情简介、导演与主演；剧照缩略图切换 |
| 评分与影评 | 10 分制星级打分；快速发表影评；展示内置影评与用户影评 |
| 我的收藏 | 收藏 / 取消收藏；收藏列表持久化；一键清空 |
| 用户系统 | 注册、登录、退出；用户名查重；密码散列后存储；支持「记住我」 |
| 响应式布局 | 桌面端与移动端自适应导航、卡片栅格与 Banner |

---

## 二、页面与源码

| 页面 | 文件 | 说明 |
|------|------|------|
| 首页 | `index.html` + `js/index.js` | 轮播、数据看板、分类入口、推荐位 |
| 电影列表 | `movies.html` + `js/movies.js` | 搜索、筛选、排序、卡片渲染 |
| 排行榜 | `ranking.html` + `js/ranking.js` | 热度榜 / 评分榜 |
| 电影详情 | `detail.html` + `js/detail.js` | 按 URL `id` 取影片，剧照切换、评分、收藏、影评 |
| 写影评 | `review.html` + `js/review.js` | 选片、打分、发布影评 |
| 我的收藏 | `favorites.html` + `js/favorites.js` | 读取本地收藏并渲染 |
| 登录 / 注册 | `login.html` / `register.html` + `js/auth.js` | 表单校验、登录态写入、密码显示切换 |

公共模块：

- `js/data.js` — 全站唯一电影数据源（38 部影片，含内置影评）
- `js/store.js` — localStorage 数据层：用户、登录态、收藏、评分、影评
- `js/ui.js` — 导航登录态渲染、通用 UI 行为
- `js/common.js` — 公共工具函数

---

## 三、目录结构

```
yuan影院网站/
├── index.html              首页
├── movies.html             电影列表
├── ranking.html            排行榜
├── detail.html             电影详情
├── review.html             写影评
├── favorites.html          我的收藏
├── login.html              登录
├── register.html           注册
├── css/                    8 个页面级样式 + 公共样式
├── js/                     数据层、存储层、页面逻辑
├── images/                 海报、剧照、Banner、Logo、宣传视频
└── docs/screenshots/       README 界面截图
```

---

## 四、快速运行

### 方式一：直接打开

双击 `index.html`，浏览器即可打开首页。所有功能（登录、收藏、影评）都依赖浏览器本地存储，不需要服务器。

### 方式二：本地静态服务器（推荐）

```bash
cd yuan影院网站
python -m http.server 5500
```

浏览器访问 <http://127.0.0.1:5500>。

> 使用 `file://` 直接打开时，部分浏览器会限制 `localStorage` 或视频自动播放；用本地服务器访问体验更完整。

### 使用流程

1. 打开「注册」创建账号（用户名 3-20 位，密码 6-16 位）
2. 登录后浏览「电影列表」，按类型 / 地区 / 排序筛选
3. 进入任意电影详情页，点「收藏」或「写影评」
4. 在「我的收藏」查看收藏结果，在详情页查看自己发布的影评

---

## 五、实现说明

1. **单一数据源**：`js/data.js` 用 `MOVIE_DATA` 数组维护全部影片，列表、排行、详情、收藏页共用，避免多处重复。
2. **存储封装**：`js/store.js` 用立即执行函数暴露 `Store` 接口，统一处理 JSON 读写与异常，键名统一加 `yuan_` 前缀。
3. **密码不落明文**：注册时对密码做散列后写入 `localStorage`，登录时比较散列值；这是前端演示方案，真实项目应由后端校验。
4. **登录态双存储**：勾选「记住我」写入 `localStorage`，否则只写入 `sessionStorage`，关闭浏览器即失效。
5. **无框架渲染**：页面数据由原生 DOM API 渲染，模板字符串 + 事件委托，便于课程设计讲解每一行代码。

---

## 六、说明

- 本项目为 Web 前端课程设计，所有用户数据仅保存在当前浏览器，清除浏览器数据后会重置。
- 影片海报、剧照与宣传视频仅用于课程演示，版权归原片方所有。
- 项目不依赖任何第三方库，离线可运行。
