/**
 * movies.js - 电影列表页
 * 功能：① 关键词搜索（防抖 + 命中高亮） ② 类型/地区筛选 ③ 三种排序
 *       ④ 结果计数与空状态 ⑤ 卡片快捷收藏（写入本地存储）
 */
(function () {                                                                   // 立即执行函数，隔离变量
    'use strict';                                                                // 严格模式

    // ==================== 页面状态 ====================
    const state = {                                                              // 所有筛选条件集中放一处
        genre: 'all',                                                            // 类型，默认全部
        region: 'all',                                                           // 地区，默认全部
        sort: 'hot',                                                             // 排序方式，默认热门
        keyword: ''                                                              // 搜索关键词
    };                                                                           // 状态对象结束

    // ==================== DOM 引用 ====================
    const listEl = document.getElementById('movieList');                         // 卡片列表容器
    const emptyEl = document.getElementById('emptyState');                       // 空状态块
    const countEl = document.getElementById('resultCount');                      // 结果数量
    const searchInput = document.getElementById('searchInput');                   // 搜索输入框
    const searchClear = document.getElementById('searchClear');                   // 清空按钮

    // ==================== 工具函数 ====================
    /**
     * 转义 HTML，避免片名里的特殊字符破坏结构
     */
    function escapeHtml(str) {                                                   // 定义转义方法
        return String(str)                                                       // 先转成字符串
            .replace(/&/g, '&amp;')                                              // 转义与符号
            .replace(/</g, '&lt;')                                               // 转义左尖括号
            .replace(/>/g, '&gt;')                                               // 转义右尖括号
            .replace(/"/g, '&quot;');                                            // 转义双引号
    }                                                                            // 结束转义方法

    /**
     * 关键词高亮
     * @param {string} text 原始文本
     * @param {string} keyword 关键词
     */
    function highlight(text, keyword) {                                          // 定义高亮方法
        const safe = escapeHtml(text);                                           // 先转义，防止注入
        if (!keyword) return safe;                                               // 没有关键词直接返回原文

        const pattern = keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');          // 把正则元字符转义，避免报错
        return safe.replace(new RegExp(pattern, 'gi'), function (match) {        // 忽略大小写全局替换
            return '<em class="hit">' + match + '</em>';                         // 命中的部分包上高亮标签
        });                                                                      // 返回替换结果
    }                                                                            // 结束高亮方法

    // ==================== 查询 ====================
    /**
     * 按当前条件筛选并排序
     * @returns {Array} 结果数组
     */
    function query() {                                                           // 定义查询方法
        const kw = state.keyword.trim().toLowerCase();                           // 关键词去空格转小写

        const result = MOVIE_DATA.filter(function (movie) {                      // 先筛选
            if (state.genre !== 'all' && movie.genreKey !== state.genre) return false;   // 类型不符就排除
            if (state.region !== 'all' && movie.regionKey !== state.region) return false; // 地区不符就排除
            if (!kw) return true;                                                // 没关键词则全部保留

            const haystack = [                                                   // 拼一个可搜索的大字符串
                movie.title, movie.genre, movie.region,                          // 片名、类型、地区
                movie.director, movie.actors, movie.desc                         // 导演、演员、简介
            ].join(' ').toLowerCase();                                           // 用空格连起来并转小写

            return haystack.indexOf(kw) > -1;                                     // 包含关键词即命中
        });                                                                      // 结束筛选

        if (state.sort === 'rating') {                                           // 按评分排
            result.sort(function (a, b) { return b.score - a.score; });          // 分数高的在前
        } else if (state.sort === 'time') {                                      // 按年份排
            result.sort(function (a, b) {                                        // 年份新的在前
                return b.year - a.year || b.hot - a.hot;                         // 同年份时热度高的在前
            });                                                                  // 结束排序
        } else {                                                                 // 默认按热度
            result.sort(function (a, b) { return b.hot - a.hot; });              // 热度高的在前
        }                                                                        // 结束分支

        return result;                                                           // 返回结果
    }                                                                            // 结束查询方法

    // ==================== 渲染 ====================
    /**
     * 把查询结果画到页面上
     */
    function render() {                                                          // 定义渲染方法
        const list = query();                                                    // 取结果
        const kw = state.keyword.trim();                                         // 取关键词用于高亮

        countEl.textContent = list.length;                                       // 更新数量
        emptyEl.hidden = list.length > 0;                                        // 有结果就隐藏空状态

        listEl.innerHTML = list.map(function (movie) {                           // 逐部生成卡片
            const faved = Store.isFavorite(movie.id);                            // 这部是否已收藏

            return '' +                                                          // 开始拼接
                '<div class="movie-item" onclick="location.href=\'detail.html?id=' + movie.id + '\'">' +  // 卡片点击进详情
                    '<div class="movie-item-poster" style="background-image: url(\'' + movie.poster + '\');">' +  // 海报背景
                        '<span class="score-badge">' + movie.score.toFixed(1) + '</span>' +  // 评分角标
                        '<button type="button" class="fav-btn' + (faved ? ' is-fav' : '') + '" ' +  // 收藏按钮，已收藏加状态类
                                'data-id="' + movie.id + '" title="' + (faved ? '取消收藏' : '收藏') + '">' +  // 记录影片 id 与提示语
                            (faved ? '♥' : '♡') +                                // 已收藏显示实心
                        '</button>' +                                            // 按钮结束
                    '</div>' +                                                   // 海报容器结束
                    '<div class="movie-item-info">' +                            // 文字区开始
                        '<div class="movie-item-title">' + highlight(movie.title, kw) + '</div>' +  // 片名，带高亮
                        '<div class="movie-item-meta">' + movie.year + ' / ' +   // 年份
                            GENRE_NAMES[movie.genreKey] + ' / ' + REGION_NAMES[movie.regionKey] +  // 类型与地区
                        '</div>' +                                               // 元信息结束
                        '<div class="movie-item-desc">' + highlight(movie.desc, kw) + '</div>' +  // 简介，带高亮
                    '</div>' +                                                   // 文字区结束
                '</div>';                                                        // 卡片结束
        }).join('');                                                             // 合并成一段 HTML
    }                                                                            // 结束渲染方法

    // ==================== 收藏按钮 ====================
    listEl.addEventListener('click', function (e) {                              // 事件委托，避免每次渲染都绑定
        const btn = e.target.closest('.fav-btn');                                // 判断是否点在收藏按钮上
        if (!btn) return;                                                        // 不是就交给卡片跳转

        e.stopPropagation();                                                     // 阻止冒泡，避免同时跳详情
        if (!Store.requireLogin()) return;                                       // 未登录先跳登录页

        const id = Number(btn.dataset.id);                                       // 取出影片 id
        const faved = Store.toggleFavorite(id);                                  // 切换收藏并拿到新状态

        btn.classList.toggle('is-fav', faved);                                   // 同步按钮样式
        btn.textContent = faved ? '♥' : '♡';                                     // 同步图标
        btn.title = faved ? '取消收藏' : '收藏';                                  // 同步提示语
        UI.toast(faved ? '已加入收藏' : '已取消收藏', faved ? 'success' : 'info');  // 提示结果
    });                                                                          // 结束委托监听

    // ==================== 筛选栏 ====================
    document.querySelectorAll('.filter-option').forEach(function (option) {      // 遍历所有筛选项
        option.addEventListener('click', function () {                            // 点击某一项
            const type = this.parentElement.dataset.type;                        // 父元素记着这是哪一组（类型/地区/排序）
            const value = this.dataset.value;                                    // 当前选项的值

            this.parentElement.querySelectorAll('.filter-option').forEach(function (opt) {  // 同组其他选项
                opt.classList.remove('active');                                   // 取消高亮
            });                                                                   // 结束遍历
            this.classList.add('active');                                         // 当前项高亮

            state[type] = value;                                                  // 更新对应筛选条件
            render();                                                             // 重新渲染
        });                                                                       // 结束点击处理
    });                                                                           // 结束遍历

    // ==================== 搜索 ====================
    let debounceTimer = null;                                                     // 防抖定时器

    /**
     * 读取输入框内容并刷新列表
     */
    function onSearch() {                                                        // 定义搜索处理
        state.keyword = searchInput.value;                                       // 同步关键词到状态
        searchClear.classList.toggle('show', state.keyword.length > 0);           // 有内容才显示清空按钮
        render();                                                                // 刷新列表
    }                                                                            // 结束处理

    searchInput.addEventListener('input', function () {                          // 输入时
        clearTimeout(debounceTimer);                                             // 清掉上一次的等待
        debounceTimer = setTimeout(onSearch, 250);                               // 停顿 250ms 再查，避免每敲一个字就渲染
    });                                                                          // 结束监听

    searchInput.addEventListener('keydown', function (e) {                       // 键盘事件
        if (e.key === 'Enter') {                                                 // 回车立刻搜索
            clearTimeout(debounceTimer);                                         // 取消等待
            onSearch();                                                          // 立即执行
        }                                                                        // 结束判断
    });                                                                          // 结束监听

    searchClear.addEventListener('click', function () {                          // 点清空按钮
        searchInput.value = '';                                                  // 清掉输入内容
        state.keyword = '';                                                      // 同步状态
        searchClear.classList.remove('show');                                    // 隐藏清空按钮
        searchInput.focus();                                                     // 光标放回输入框
        render();                                                                // 重新渲染
    });                                                                          // 结束监听

    // ==================== 重置 ====================
    document.getElementById('resetFilter').addEventListener('click', function () {  // 空状态里的重置按钮
        state.genre = 'all';                                                     // 类型回到全部
        state.region = 'all';                                                    // 地区回到全部
        state.sort = 'hot';                                                      // 排序回到热门
        state.keyword = '';                                                      // 清空关键词
        searchInput.value = '';                                                  // 清空输入框
        searchClear.classList.remove('show');                                    // 隐藏清空按钮

        document.querySelectorAll('.filter-options').forEach(function (group) {  // 遍历三组筛选项
            group.querySelectorAll('.filter-option').forEach(function (opt) {    // 遍历组内选项
                opt.classList.toggle('active',                                   // 只让"全部"和"热门"高亮
                    opt.dataset.value === 'all' || opt.dataset.value === 'hot'); // 匹配默认值
            });                                                                  // 结束内层遍历
        });                                                                      // 结束外层遍历

        render();                                                                // 重新渲染
    });                                                                          // 结束监听

    // ==================== URL 参数 ====================
    /**
     * 支持从首页分类入口带参数进入，例如 movies.html?genre=scifi
     */
    (function applyUrlParams() {                                                 // 立即执行，页面打开就跑
        const params = new URLSearchParams(location.search);                     // 取地址栏参数
        const genre = params.get('genre');                                       // 只看 genre
        if (!genre) return;                                                      // 没有就保持默认

        const target = document.querySelector(                                   // 找到对应的类型按钮
            '.filter-options[data-type="genre"] .filter-option[data-value="' + genre + '"]'  // 选择器：类型组里值匹配的选项
        );                                                                       // 选择器结束
        if (!target) return;                                                     // 参数值不存在就不处理

        document.querySelectorAll('.filter-options[data-type="genre"] .filter-option')  // 取出类型组全部选项
            .forEach(function (opt) { opt.classList.remove('active'); });        // 先全部取消高亮
        target.classList.add('active');                                          // 高亮目标项
        state.genre = genre;                                                     // 同步到状态
    })();                                                                        // 立即执行

    render();                                                                    // 页面打开先渲染一次
})();                                                                            // 立即执行
