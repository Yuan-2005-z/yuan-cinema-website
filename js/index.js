/**
 * index.js - 首页交互
 * 功能：① 轮播（自动播放 + 左右按钮 + 指示器 + 进度条 + 悬停暂停 + 键盘/滑动切换）
 *       ② 音频播放器的波形动画
 */
(function () {                                                                   // 立即执行函数，避免全局污染
    'use strict';                                                                // 严格模式

    // ==================== 轮播需要的节点 ====================
    const slides = document.querySelectorAll('.banner-slide');                    // 所有轮播图
    const dotsBox = document.getElementById('bannerDots');                        // 指示器容器
    const progress = document.getElementById('bannerProgress');                   // 底部进度条
    const banner = document.getElementById('banner');                             // 轮播整体区域
    const DURATION = 4000;                                                        // 每张停留时间，需与 CSS 进度条动画一致

    let current = 0;                                                              // 当前显示第几张
    let timer = null;                                                             // 自动播放定时器

    // ==================== 指示器 ====================
    slides.forEach(function (_, index) {                                          // 按图片数量生成小圆点
        const dot = document.createElement('div');                                // 新建一个圆点
        dot.className = 'banner-dot' + (index === 0 ? ' active' : '');            // 第一张默认高亮
        dot.addEventListener('click', function () {                               // 点击圆点切换
            goTo(index);                                                          // 跳到对应图片
            restart();                                                            // 重新开始计时
        });                                                                       // 结束点击处理
        dotsBox.appendChild(dot);                                                 // 挂到指示器容器
    });                                                                           // 结束生成

    const dots = dotsBox.children;                                                // 取出全部圆点，后面按下标操作

    // ==================== 切换逻辑 ====================
    /**
     * 切换到指定序号的轮播图
     * @param {number} index 目标序号
     */
    function goTo(index) {                                                        // 定义切换方法
        slides[current].classList.remove('active');                               // 去掉旧图的显示类
        dots[current].classList.remove('active');                                 // 旧圆点取消高亮

        current = index;                                                          // 记录新序号
        slides[current].classList.add('active');                                  // 新图显示
        dots[current].classList.add('active');                                    // 新圆点高亮

        restartProgress();                                                        // 进度条从头开始
    }                                                                             // 结束切换方法

    /**
     * 重启底部进度条动画
     * 先移除动画类再强制重排，浏览器才会重新播放
     */
    function restartProgress() {                                                  // 定义进度条重启
        if (!progress) return;                                                    // 元素不存在就跳过
        progress.classList.remove('running');                                     // 先移除动画类
        void progress.offsetWidth;                                                // 读取宽度触发重排，让动画可重播
        progress.classList.add('running');                                        // 再加回动画类
    }                                                                             // 结束方法

    function next() {                                                             // 下一张
        goTo((current + 1) % slides.length);                                      // 到最后一张后回到第一张
    }                                                                             // 结束方法

    function prev() {                                                             // 上一张
        goTo((current - 1 + slides.length) % slides.length);                      // 第一张往前回到最后一张
    }                                                                             // 结束方法

    function start() {                                                            // 启动自动播放
        stop();                                                                   // 先清掉旧的定时器，避免叠加
        timer = setInterval(next, DURATION);                                      // 按固定间隔切下一张
        restartProgress();                                                        // 同步重置进度条
    }                                                                             // 结束启动方法

    function stop() {                                                             // 停止自动播放
        clearInterval(timer);                                                     // 清除定时器
        timer = null;                                                             // 置空便于判断
    }                                                                             // 结束停止方法

    function restart() {                                                          // 重新开始
        start();                                                                  // 直接重启定时器
    }                                                                             // 结束方法

    // ==================== 对外暴露 ====================
    window.changeSlide = function (direction) {                                   // 供 HTML 上的左右按钮调用
        if (direction > 0) {                                                      // 传正数
            next();                                                               // 切下一张
        } else {                                                                  // 传负数
            prev();                                                               // 切上一张
        }                                                                         // 结束判断
        start();                                                                  // 手动切换后重新计时
    };                                                                            // 结束暴露

    // ==================== 悬停暂停 ====================
    if (banner) {                                                                 // 轮播区域存在时
        banner.addEventListener('mouseenter', function () {                       // 鼠标移入
            stop();                                                               // 停掉自动播放
            if (progress) progress.style.animationPlayState = 'paused';           // 进度条也暂停
        });                                                                       // 结束移入处理

        banner.addEventListener('mouseleave', function () {                       // 鼠标移出
            start();                                                              // 恢复自动播放
            if (progress) progress.style.animationPlayState = 'running';          // 进度条继续跑
        });                                                                       // 结束移出处理
    }                                                                             // 结束判断

    // ==================== 键盘切换 ====================
    document.addEventListener('keydown', function (e) {                           // 监听按键
        if (e.key === 'ArrowLeft') {                                              // 左方向键
            prev();                                                               // 切上一张
            start();                                                              // 重新计时
        } else if (e.key === 'ArrowRight') {                                      // 右方向键
            next();                                                               // 切下一张
            start();                                                              // 重新计时
        }                                                                         // 结束判断
    });                                                                           // 结束监听

    // ==================== 触摸滑动 ====================
    let touchStartX = 0;                                                          // 记录手指按下时的横坐标

    if (banner) {                                                                 // 轮播区域存在时
        banner.addEventListener('touchstart', function (e) {                      // 手指按下
            touchStartX = e.changedTouches[0].clientX;                            // 记下起点
        }, { passive: true });                                                    // passive 提升滚动性能

        banner.addEventListener('touchend', function (e) {                        // 手指离开
            const delta = e.changedTouches[0].clientX - touchStartX;              // 算出横向位移
            if (Math.abs(delta) < 40) return;                                     // 位移太小当作点击，不切换

            if (delta < 0) {                                                      // 向左滑
                next();                                                           // 看下一张
            } else {                                                              // 向右滑
                prev();                                                           // 看上一张
            }                                                                     // 结束判断
            start();                                                              // 重新计时
        }, { passive: true });                                                    // passive 同上
    }                                                                             // 结束判断

    // ==================== 后台暂停 ====================
    document.addEventListener('visibilitychange', function () {                    // 监听页面可见性
        if (document.hidden) {                                                    // 切到后台
            stop();                                                               // 停掉定时器，省资源
        } else {                                                                  // 回到前台
            start();                                                              // 继续播放
        }                                                                         // 结束判断
    });                                                                           // 结束监听

    start();                                                                      // 页面加载后立即开始轮播

    // ==================== 正在热映 ====================
    /**
     * 按热度取前 5 部渲染成卡片
     * 影片数据来自 data.js，加片后首页自动更新
     */
    function renderHotMovies() {                                                  // 定义渲染方法
        const box = document.getElementById('hotMovies');                          // 热映容器
        if (!box) return;                                                          // 没有该容器就跳过

        const list = MOVIE_DATA.slice()                                            // 复制一份，避免打乱源数据
            .sort(function (a, b) { return b.hot - a.hot; })                       // 热度从高到低
            .slice(0, 5);                                                          // 只取前五部

        box.innerHTML = list.map(function (movie) {                                // 逐部生成卡片
            return '' +                                                            // 开始拼接
                '<div class="movie-card" onclick="location.href=\'detail.html?id=' + movie.id + '\'">' +  // 整卡点击进详情
                    '<div class="movie-poster" style="background-image: url(\'' + movie.poster + '\');">' +  // 海报背景
                        '<span class="score">' + movie.score.toFixed(1) + '</span>' +   // 右上角评分
                        '<span class="poster-hover">查看详情</span>' +              // 悬停浮现的提示
                    '</div>' +                                                      // 海报结束
                    '<h3 class="movie-title">' + movie.title + '</h3>' +            // 片名
                    '<p class="movie-info">' + movie.genre + ' / ' + movie.year + '</p>' +  // 类型与年份
                '</div>';                                                           // 卡片结束
        }).join('');                                                                // 合并成一段 HTML
    }                                                                               // 结束渲染方法

    renderHotMovies();                                                              // 立即渲染首页热映
})();                                                                             // 立即执行
