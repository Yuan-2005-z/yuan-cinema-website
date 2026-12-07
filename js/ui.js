/**
 * ui.js - 全站通用界面脚本
 * 功能：① 导航栏登录态渲染 ② 移动端汉堡菜单 ③ Toast 轻提示
 *       ④ 回到顶部 ⑤ 元素滚动入场动画 ⑥ 导航栏滚动收缩 ⑦ 数字滚动
 */
(function () {                                                                  // 立即执行函数，内部方法不暴露
    'use strict';                                                               // 严格模式

    // ==================== Toast 轻提示 ====================
    let toastTimer = null;                                                      // 保存定时器，连续提示时重置

    /**
     * 显示一条轻提示，替代 alert，不打断页面流程
     * @param {string} message 提示文字
     * @param {string} type success | error | info
     */
    function toast(message, type) {                                             // 定义提示方法
        let box = document.getElementById('uiToast');                           // 先找现成的提示容器

        if (!box) {                                                             // 没有就创建一个
            box = document.createElement('div');                                // 新建 div
            box.id = 'uiToast';                                                 // 记住 id 方便复用
            box.className = 'ui-toast';                                         // 基础样式类
            document.body.appendChild(box);                                     // 挂到页面里
        }                                                                       // 结束创建

        box.className = 'ui-toast ui-toast-' + (type || 'info') + ' show';       // 按类型换色并显示
        box.textContent = message;                                              // 写入提示文字

        clearTimeout(toastTimer);                                               // 清掉上一条的定时器
        toastTimer = setTimeout(function () {                                   // 两秒后自动收起
            box.classList.remove('show');                                       // 移除显示类
        }, 2200);                                                               // 停留 2.2 秒
    }                                                                           // 结束提示方法

    // ==================== 导航栏：登录态 ====================
    /**
     * 按登录状态重绘导航右侧区域
     */
    function renderNavUser() {                                                  // 定义导航渲染方法
        const box = document.querySelector('.nav-user');                        // 找到导航右侧容器
        if (!box) return;                                                       // 页面没这个节点就跳过

        const user = Store.currentUser();                                       // 取当前登录用户

        if (!user) {                                                            // 未登录
            const page = location.pathname.split('/').pop() || 'index.html';     // 当前页面文件名，用于高亮
            box.innerHTML =                                                     // 渲染登录/注册两个按钮
                '<a href="login.html"' + (page === 'login.html' ? ' class="active"' : '') + '>登录</a>' +  // 登录按钮，在登录页高亮
                '<a href="register.html"' + (page === 'register.html' ? ' class="active"' : '') + '>注册</a>';  // 注册按钮，在注册页高亮
            return;                                                             // 结束未登录分支
        }                                                                       // 结束判断

        // 已登录：显示头像、用户名和下拉菜单
        box.innerHTML =                                                         // 开始渲染已登录结构
            '<div class="nav-user-box">' +                                      // 外层容器，悬停展开下拉
                '<span class="nav-avatar">' + user.name.charAt(0).toUpperCase() + '</span>' +  // 头像用名字首字
                '<span class="nav-username">' + user.name + '</span>' +         // 显示完整用户名
                '<div class="nav-dropdown">' +                                  // 下拉菜单开始
                    '<a href="favorites.html">我的收藏</a>' +                    // 收藏入口
                    '<a href="review.html">写影评</a>' +                         // 影评入口
                    '<a href="javascript:;" data-action="logout">退出登录</a>' +  // 退出入口
                '</div>' +                                                      // 下拉菜单结束
            '</div>';                                                           // 已登录结构结束

        box.querySelector('[data-action="logout"]').addEventListener('click', function () {  // 绑定退出事件
            Store.logout();                                                     // 清空登录态
            toast('已退出登录', 'info');                                          // 提示已退出
            setTimeout(function () { location.reload(); }, 600);                // 稍等后刷新，让导航恢复未登录
        });                                                                     // 结束退出监听
    }                                                                           // 结束导航渲染方法

    // ==================== 导航栏：移动端菜单 ====================
    /**
     * 插入汉堡按钮并处理展开收起
     */
    function initMobileMenu() {                                                 // 定义移动菜单初始化
        const nav = document.querySelector('.navbar');                          // 导航栏
        const container = document.querySelector('.nav-container');             // 导航内容容器
        const menu = document.querySelector('.nav-menu');                       // 导航链接列表
        if (!nav || !container || !menu) return;                                // 三个节点缺一不可

        const btn = document.createElement('button');                           // 动态创建汉堡按钮
        btn.className = 'nav-toggle';                                           // 样式类
        btn.type = 'button';                                                    // 明确类型，避免触发提交
        btn.setAttribute('aria-label', '展开导航菜单');                          // 无障碍说明
        btn.innerHTML = '<span></span><span></span><span></span>';              // 三条横线
        container.appendChild(btn);                                            // 挂到导航容器末尾

        btn.addEventListener('click', function () {                             // 点击切换展开状态
            const opened = nav.classList.toggle('menu-open');                   // 切换类并拿到当前状态
            btn.setAttribute('aria-expanded', opened ? 'true' : 'false');       // 同步无障碍状态
        });                                                                     // 结束点击处理

        menu.addEventListener('click', function (e) {                           // 点击菜单项后自动收起
            if (e.target.tagName === 'A') {                                     // 只有点到链接才收
                nav.classList.remove('menu-open');                              // 移除展开类
            }                                                                   // 结束判断
        });                                                                     // 结束菜单监听

        window.addEventListener('resize', function () {                          // 窗口放大回桌面尺寸时
            if (window.innerWidth > 768) {                                      // 超过移动端断点
                nav.classList.remove('menu-open');                              // 强制收起，避免样式错乱
            }                                                                   // 结束判断
        });                                                                     // 结束尺寸监听
    }                                                                           // 结束初始化

    // ==================== 回到顶部 ====================
    /**
     * 滚动超过一定距离后显示按钮，点击平滑回到顶部
     */
    function initBackToTop() {                                                  // 定义回到顶部初始化
        const btn = document.getElementById('backToTop');                       // 找到按钮
        if (!btn) return;                                                       // 没有就跳过

        window.addEventListener('scroll', function () {                          // 监听页面滚动
            btn.classList.toggle('show', window.pageYOffset > 300);             // 超过 300px 才显示
        });                                                                     // 结束滚动监听

        btn.addEventListener('click', function () {                             // 点击回到顶部
            window.scrollTo({ top: 0, behavior: 'smooth' });                    // 平滑滚动到顶部
        });                                                                     // 结束点击监听
    }                                                                           // 结束初始化

    // ==================== 导航栏滚动状态 ====================
    /**
     * 向下滚动后让导航变矮一些
     */
    function initNavScroll() {                                                  // 定义导航滚动初始化
        const nav = document.querySelector('.navbar');                          // 找到导航栏
        if (!nav) return;                                                       // 没有就跳过

        window.addEventListener('scroll', function () {                          // 监听滚动
            nav.classList.toggle('scrolled', window.pageYOffset > 60);          // 超过 60px 加收缩类
        });                                                                     // 结束监听
    }                                                                           // 结束初始化

    // ==================== 滚动入场动画 ====================
    /**
     * 元素进入视口后再显示，避免一打开就全部堆出来
     */
    function initReveal() {                                                     // 定义入场动画初始化
        const items = document.querySelectorAll('.reveal');                     // 取出所有带 reveal 类的元素
        if (!items.length) return;                                              // 没有就跳过

        if (!('IntersectionObserver' in window)) {                              // 老浏览器不支持观察器
            items.forEach(function (el) { el.classList.add('revealed'); });     // 直接全部显示，保证内容可见
            return;                                                             // 结束降级分支
        }                                                                       // 结束判断

        const observer = new IntersectionObserver(function (entries) {           // 创建视口观察器
            entries.forEach(function (entry) {                                  // 遍历变化的元素
                if (entry.isIntersecting) {                                     // 进入视口了
                    entry.target.classList.add('revealed');                     // 加类触发过渡
                    observer.unobserve(entry.target);                           // 只播一次，之后不再观察
                }                                                               // 结束判断
            });                                                                 // 结束遍历
        }, { threshold: 0.15 });                                                // 露出 15% 就开始

        items.forEach(function (el) { observer.observe(el); });                 // 逐个开始观察
    }                                                                           // 结束初始化

    // ==================== 数字滚动 ====================
    /**
     * 统计数字从 0 增长到目标值
     */
    function initCounters() {                                                   // 定义数字滚动初始化
        const nums = document.querySelectorAll('[data-count]');                 // 取出所有带目标值的数字
        if (!nums.length) return;                                               // 没有就跳过

        const run = function (el) {                                             // 单个数字的动画
            const target = Number(el.dataset.count);                            // 目标值
            const duration = 1200;                                              // 动画总时长（毫秒）
            const start = performance.now();                                    // 起始时间

            const step = function (now) {                                       // 每一帧的处理
                const progress = Math.min((now - start) / duration, 1);         // 进度，最大 1
                const eased = 1 - Math.pow(1 - progress, 3);                    // easeOutCubic 缓动，末尾更自然
                el.textContent = Math.round(target * eased);                    // 写入当前值
                if (progress < 1) requestAnimationFrame(step);                  // 没结束就继续下一帧
            };                                                                  // 结束单帧函数
            requestAnimationFrame(step);                                        // 启动动画
        };                                                                      // 结束单个数字动画

        if (!('IntersectionObserver' in window)) {                              // 不支持观察器时
            nums.forEach(function (el) { el.textContent = el.dataset.count; }); // 直接显示最终值
            return;                                                             // 结束降级分支
        }                                                                       // 结束判断

        const observer = new IntersectionObserver(function (entries) {           // 创建观察器
            entries.forEach(function (entry) {                                  // 遍历变化的数字
                if (entry.isIntersecting) {                                     // 出现在视口里
                    run(entry.target);                                          // 播放增长动画
                    observer.unobserve(entry.target);                           // 只播一次
                }                                                               // 结束判断
            });                                                                 // 结束遍历
        }, { threshold: 0.4 });                                                 // 露出 40% 才播放

        nums.forEach(function (el) { observer.observe(el); });                  // 逐个开始观察
    }                                                                           // 结束初始化

    // ==================== 初始化 ====================
    document.addEventListener('DOMContentLoaded', function () {                 // 等结构解析完成再操作 DOM
        renderNavUser();                                                        // 渲染登录态
        initMobileMenu();                                                       // 初始化移动菜单
        initBackToTop();                                                        // 初始化回到顶部
        initNavScroll();                                                        // 初始化导航收缩
        initReveal();                                                           // 初始化滚动入场
        initCounters();                                                         // 初始化数字滚动
    });                                                                         // 结束初始化监听

    window.UI = { toast: toast };                                               // 对外只暴露提示方法
})();                                                                            // 立即执行
