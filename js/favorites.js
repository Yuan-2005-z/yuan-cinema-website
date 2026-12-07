/**
 * favorites.js - 我的收藏页
 * 功能：① 读取本地收藏并渲染 ② 卡片内取消收藏 ③ 清空全部收藏
 */
(function () {                                                                  // 立即执行函数，隔离内部变量
    'use strict';                                                               // 严格模式

    // ==================== 需要的 DOM 节点 ====================
    const listEl = document.getElementById('favList');                          // 收藏卡片列表容器
    const emptyEl = document.getElementById('favEmpty');                        // 空状态提示块
    const countEl = document.getElementById('favCount');                        // 页头的收藏数量
    const emptyText = document.getElementById('emptyText');                     // 空状态里的说明文字
    const clearBtn = document.getElementById('clearFav');                       // 清空收藏按钮

    // ==================== 数据读取 ====================
    /**
     * 按收藏顺序取出影片数据
     * @returns {Array} 影片对象数组，已下架的 id 会被过滤
     */
    function favoriteMovies() {                                                 // 定义取收藏影片的方法
        const ids = Store.getFavorites();                                       // 从本地存储读出收藏的 id 数组
        const movies = ids.map(function (id) {                                  // 把 id 逐个换成影片对象
            return getMovieById(id);                                            // 查 data.js 里的影片数据
        });                                                                     // 结束映射
        return movies.filter(function (m) {                                     // 过滤掉查不到的影片
            return !!m;                                                         // 能查到对象就保留
        });                                                                     // 返回过滤后的结果
    }                                                                           // 结束方法定义

    // ==================== 渲染 ====================
    /**
     * 渲染收藏列表与空状态
     */
    function render() {                                                         // 定义渲染方法
        const list = favoriteMovies();                                          // 取当前收藏的影片
        const hasLogin = !!Store.currentUser();                                 // 是否已登录，用于区分空状态文案

        countEl.textContent = list.length;                                      // 更新页头数量

        listEl.innerHTML = list.map(function (movie) {                          // 逐部影片生成卡片 HTML
            return '' +                                                         // 开始拼接字符串
                '<div class="movie-item" onclick="location.href=\'detail.html?id=' + movie.id + '\'">' +  // 卡片整体点击进详情
                    '<div class="movie-item-poster" style="background-image: url(\'' + movie.poster + '\');">' +  // 海报作为背景图
                        '<span class="score-badge">' + movie.score.toFixed(1) + '</span>' +  // 右上角评分
                        '<button type="button" class="fav-btn is-fav" data-id="' + movie.id + '" title="取消收藏">♥</button>' +  // 已是收藏状态的心形按钮
                    '</div>' +                                                  // 海报容器结束
                    '<div class="movie-item-info">' +                           // 卡片文字区开始
                        '<div class="movie-item-title">' + movie.title + '</div>' +  // 片名
                        '<div class="movie-item-meta">' + movie.year + ' / ' + movie.genre + ' / ' + movie.region + '</div>' +  // 年份/类型/地区
                        '<div class="movie-item-desc">' + movie.desc + '</div>' +  // 一句话简介
                    '</div>' +                                                  // 文字区结束
                '</div>';                                                       // 卡片结束
        }).join('');                                                            // 数组合并成一段 HTML

        if (list.length > 0) {                                                  // 有收藏时
            emptyEl.hidden = true;                                              // 隐藏空状态
            clearBtn.style.display = '';                                        // 显示清空按钮
        } else {                                                                // 没有收藏时
            emptyEl.hidden = false;                                             // 显示空状态
            emptyText.textContent = hasLogin                                    // 已登录与未登录给不同引导
                ? '还没有收藏任何影片，去片库挑几部吧'                            // 已登录的文案
                : '登录后可查看你收藏的影片';                                     // 未登录的文案
            clearBtn.style.display = 'none';                                    // 隐藏清空按钮
        }                                                                       // 结束分支
    }                                                                           // 结束渲染方法

    // ==================== 取消收藏 ====================
    listEl.addEventListener('click', function (e) {                             // 用事件委托监听卡片区域点击
        const btn = e.target.closest('.fav-btn');                               // 判断点的是不是心形按钮
        if (!btn) return;                                                       // 不是就直接返回，交给卡片跳转

        e.stopPropagation();                                                    // 阻止冒泡，避免同时触发卡片跳转
        Store.toggleFavorite(btn.dataset.id);                                   // 把该影片从收藏里移出
        UI.toast('已取消收藏', 'info');                                          // 轻提示告知结果
        render();                                                               // 重新渲染列表
    });                                                                         // 结束点击监听

    // ==================== 清空收藏 ====================
    clearBtn.addEventListener('click', function () {                            // 监听清空按钮
        const ids = Store.getFavorites();                                       // 先取出全部收藏 id
        if (!ids.length) return;                                                // 本来就没有，直接返回

        ids.forEach(function (id) {                                             // 逐个取消收藏
            Store.toggleFavorite(id);                                           // 切换状态即删除
        });                                                                     // 结束遍历

        render();                                                               // 重新渲染成空状态
        UI.toast('收藏已清空', 'info');                                          // 提示已清空
    });                                                                         // 结束监听

    // ==================== 初始化 ====================
    render();                                                                   // 页面打开先渲染一次
})();                                                                           // 立即执行
