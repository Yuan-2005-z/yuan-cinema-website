/**
 * detail.js - 电影详情页
 * 功能：① 按 URL 参数加载影片 ② 剧照切换 ③ 星级评分（本地保存）
 *       ④ 收藏（本地保存） ⑤ 影评列表 + 快速发表 + 删除 ⑥ 相关推荐
 */
(function () {                                                                   // 立即执行函数，避免全局污染
    'use strict';                                                                // 严格模式

    // ==================== 取当前影片 ====================
    const params = new URLSearchParams(location.search);                         // 解析地址栏参数
    const movieId = Number(params.get('id')) || 1;                               // 取 id，没有则默认第 1 部
    const movie = getMovieById(movieId) || MOVIE_DATA[0];                        // 查数据，查不到回退第一部

    /** 简写取节点，省得每次都写 document.getElementById */
    const $ = function (id) { return document.getElementById(id); };              // 定义取节点方法

    let myRating = 0;                                                            // 我在评分区选的分
    let quickRating = 0;                                                         // 我在快速发表里选的分

    // ==================== 工具函数 ====================
    /**
     * 转义用户输入，避免 HTML 注入
     */
    function escapeHtml(str) {                                                   // 定义转义方法
        return String(str)                                                       // 转成字符串
            .replace(/&/g, '&amp;')                                              // 转义与符号
            .replace(/</g, '&lt;')                                               // 转义左尖括号
            .replace(/>/g, '&gt;')                                               // 转义右尖括号
            .replace(/"/g, '&quot;');                                            // 转义双引号
    }                                                                            // 结束方法

    /**
     * 根据用户名生成固定头像色，同名同色
     * @param {string} name 用户名
     */
    function avatarColor(name) {                                                 // 定义取色方法
        const colors = ['#667eea', '#f5576c', '#38b2ac', '#ed8936', '#9f7aea', '#4299e1'];  // 候选色板
        let sum = 0;                                                             // 字符码累加值
        for (let i = 0; i < name.length; i++) {                                  // 逐字符累加
            sum += name.charCodeAt(i);                                           // 加上字符码
        }                                                                        // 结束循环
        return colors[sum % colors.length];                                      // 取模选色，保证同名同色
    }                                                                            // 结束方法

    /**
     * 把 0-10 分换算成 5 星字符串
     * @param {number} score 10 分制评分
     */
    function starsOf(score) {                                                    // 定义换算方法
        const full = Math.round(score / 2);                                      // 10 分制除以 2 得到星数
        const on = '★★★★★'.slice(0, full);                                      // 实心星
        const off = '☆☆☆☆☆'.slice(0, 5 - full);                                 // 空心星补齐
        return on + off;                                                         // 拼成五颗星
    }                                                                            // 结束方法

    // ==================== 渲染影片信息 ====================
    /**
     * 把影片数据填进页面
     */
    function renderMovie() {                                                     // 定义渲染方法
        document.title = movie.title + ' - yuan影院';                             // 改浏览器标题
        $('crumbTitle').textContent = movie.title;                               // 面包屑最后一级

        const poster = $('mainPoster');                                          // 主海报节点
        poster.style.backgroundImage = 'url("' + movie.poster + '")';            // 设置海报图
        poster.style.backgroundSize = 'cover';                                   // 铺满且不拉伸
        poster.style.backgroundPosition = 'center';                              // 居中裁剪
        $('scoreBig').textContent = movie.score.toFixed(1);                      // 海报上的大号评分

        $('thumbList').innerHTML = movie.thumbs.map(function (thumb, index) {     // 生成剧照缩略图
            const active = index === 0 ? ' active' : '';                          // 第一张默认选中
            return '<div class="thumb' + active + '" ' +                          // 缩略图容器
                   'style="background-image: url(\'' + thumb + '\')" ' +          // 背景图
                   'data-src="' + thumb + '"></div>';                             // 记录原图地址供点击切换
        }).join('');                                                             // 合并成 HTML

        $('detailTitle').textContent = movie.title;                              // 标题
        $('detailMeta').innerHTML =                                              // 元信息（年份、类型、地区、评分）
            '<span>' + movie.year + '</span>' +                                  // 年份
            '<span>' + movie.genre + '</span>' +                                 // 类型
            '<span>' + movie.region + '</span>' +                                // 地区
            '<span class="meta-score">评分 ' + movie.score.toFixed(1) + '</span>';  // 评分单独配色
        $('detailDesc').textContent = movie.desc;                                // 简介
        $('detailDirector').innerHTML = '<strong>导演：</strong>' + movie.director;  // 导演
        $('detailActors').innerHTML = '<strong>主演：</strong>' + movie.actors;    // 主演

        bindThumbs();                                                            // 绑定缩略图点击
    }                                                                            // 结束渲染方法

    /**
     * 缩略图点击后切换主海报
     */
    function bindThumbs() {                                                      // 定义绑定方法
        const thumbs = document.querySelectorAll('.thumb');                      // 所有缩略图
        const poster = $('mainPoster');                                          // 主海报

        thumbs.forEach(function (thumb) {                                        // 逐个绑定
            thumb.addEventListener('click', function () {                        // 点击事件
                thumbs.forEach(function (t) { t.classList.remove('active'); });  // 取消其他选中
                this.classList.add('active');                                    // 当前选中
                poster.style.backgroundImage = 'url("' + this.dataset.src + '")';  // 换成对应大图
            });                                                                  // 结束点击处理
        });                                                                      // 结束遍历
    }                                                                            // 结束方法

    // ==================== 星级评分 ====================
    const ratingStars = document.querySelectorAll('#starRating .star');          // 评分区的五颗星
    const ratingText = $('ratingText');                                          // 评分文字说明

    /**
     * 按分数点亮星星
     */
    function paintRating(count) {                                                // 定义点亮方法
        ratingStars.forEach(function (star, index) {                             // 遍历每颗星
            star.classList.toggle('active', index < count);                      // 序号小于分数就点亮
        });                                                                      // 结束遍历
    }                                                                            // 结束方法

    /**
     * 把分数翻译成文字
     */
    function ratingWord(value) {                                                 // 定义文案方法
        const words = ['', '很差', '较差', '一般', '推荐', '力荐'];               // 1-5 星对应的评语
        return '你的评分：' + value + ' 星 · ' + words[value];                     // 拼成一句提示
    }                                                                            // 结束方法

    ratingStars.forEach(function (star) {                                        // 遍历五颗星
        star.addEventListener('mouseenter', function () {                        // 鼠标移入预览
            paintRating(Number(this.dataset.value));                             // 按悬停位置点亮
        });                                                                      // 结束移入处理

        star.addEventListener('click', function () {                             // 点击确认评分
            if (!Store.requireLogin()) return;                                   // 未登录先跳登录页

            myRating = Number(this.dataset.value);                               // 记录分数
            Store.setRating(movie.id, myRating);                                 // 保存到本地
            paintRating(myRating);                                               // 点亮星星
            ratingText.textContent = ratingWord(myRating);                        // 更新文字
            UI.toast('已评 ' + myRating + ' 星', 'success');                      // 轻提示
        });                                                                      // 结束点击处理
    });                                                                          // 结束遍历

    $('starRating').addEventListener('mouseleave', function () {                 // 鼠标离开评分区
        paintRating(myRating);                                                   // 回到已保存的分数
    });                                                                          // 结束监听

    // ==================== 收藏 ====================
    const favBtn = $('btnFavorite');                                             // 收藏按钮

    /**
     * 按本地记录刷新收藏按钮外观
     */
    function paintFavorite() {                                                   // 定义刷新方法
        const faved = Store.isFavorite(movie.id);                                // 当前是否已收藏
        favBtn.classList.toggle('active', faved);                                // 切换按钮样式
        favBtn.textContent = faved ? '♥ 已收藏' : '♡ 收藏';                      // 切换文字与图标
    }                                                                            // 结束方法

    favBtn.addEventListener('click', function () {                               // 点击收藏
        if (!Store.requireLogin()) return;                                       // 未登录先跳登录页

        const faved = Store.toggleFavorite(movie.id);                            // 切换状态
        paintFavorite();                                                         // 刷新按钮
        UI.toast(faved ? '已加入我的收藏' : '已取消收藏', faved ? 'success' : 'info');  // 提示结果
    });                                                                          // 结束监听

    // ==================== 跳到快速发表 ====================
    $('btnGoReview').addEventListener('click', function () {                     // 点"写影评"按钮
        document.querySelector('.quick-review').scrollIntoView({                 // 滚动到右侧表单
            behavior: 'smooth',                                                  // 平滑滚动
            block: 'center'                                                      // 垂直居中
        });                                                                      // 结束滚动调用
        setTimeout(function () { $('quickContent').focus(); }, 400);             // 滚动结束后聚焦输入框
    });                                                                          // 结束监听

    // ==================== 影评列表 ====================
    /**
     * 把内置影评与我的影评合并渲染
     */
    function renderReviews() {                                                   // 定义渲染方法
        const mine = Store.reviewsOfMovie(movie.id).map(function (r) {            // 取出我写过的影评
            return {                                                             // 统一成展示用结构
                id: r.id,                                                        // 影评 id，用于删除
                user: r.user,                                                    // 作者
                time: r.time,                                                    // 日期
                score: r.rating * 2,                                             // 5 星制换算成 10 分制
                content: r.content,                                              // 正文
                own: true                                                        // 标记是我写的
            };                                                                   // 结构结束
        });                                                                      // 结束映射

        const builtin = movie.reviews.map(function (r) {                         // 内置影评也转成同一结构
            return {                                                             // 展示用结构
                id: '',                                                          // 内置影评不能删，id 留空
                user: r.user,                                                    // 作者
                time: r.time,                                                    // 日期
                score: r.score,                                                  // 已经是 10 分制
                content: r.content,                                              // 正文
                own: false                                                       // 不是我的
            };                                                                   // 结构结束
        });                                                                      // 结束映射

        const list = mine.concat(builtin);                                       // 我的排前面
        $('reviewCount').textContent = list.length + ' 条';                       // 更新数量

        if (!list.length) {                                                      // 一条都没有
            $('reviewList').innerHTML = '<p class="review-empty">还没有影评，来写第一条吧。</p>';  // 显示引导
            return;                                                              // 结束方法
        }                                                                        // 结束判断

        $('reviewList').innerHTML = list.map(function (r) {                      // 逐条生成影评
            const ownClass = r.own ? ' is-own' : '';                             // 我的影评加特殊样式
            const ownTag = r.own ? '<em class="own-tag">我的影评</em>' : '';      // 我的影评加标签
            const delBtn = r.own ? '<button type="button" class="review-del" data-id="' + r.id + '">删除</button>' : '';  // 只有我能删

            return '' +                                                          // 开始拼接
                '<div class="review-item' + ownClass + '">' +                    // 影评卡片
                    '<div class="review-header">' +                              // 头部开始
                        '<div class="review-avatar" style="background:' + avatarColor(r.user) + '">' +  // 头像底色
                            escapeHtml(r.user.charAt(0)) +                       // 头像文字取首字
                        '</div>' +                                               // 头像结束
                        '<div class="review-user">' +                            // 作者信息开始
                            '<span class="review-name">' + escapeHtml(r.user) + ownTag +  // 名字与标签
                            '</span>' +                                          // 名字结束
                            '<span class="review-time">' + escapeHtml(r.time) + '</span>' +  // 日期
                        '</div>' +                                               // 作者信息结束
                        '<div class="review-score">' + starsOf(r.score) + ' ' + Number(r.score).toFixed(1) + '</div>' +  // 星星与分数
                    '</div>' +                                                   // 头部结束
                    '<p class="review-content">' + escapeHtml(r.content) + '</p>' +  // 正文
                    delBtn +                                                     // 删除按钮（只有自己的有）
                '</div>';                                                        // 卡片结束
        }).join('');                                                             // 合并成 HTML
    }                                                                            // 结束渲染方法

    $('reviewList').addEventListener('click', function (e) {                     // 删除按钮用事件委托
        const btn = e.target.closest('.review-del');                             // 判断点到的是不是删除
        if (!btn) return;                                                        // 不是就忽略

        Store.removeReview(btn.dataset.id);                                      // 从本地存储删掉
        renderReviews();                                                         // 重新渲染
        UI.toast('已删除这条影评', 'info');                                        // 提示
    });                                                                          // 结束监听

    // ==================== 快速发表 ====================
    const quickStars = document.querySelectorAll('#quickStars .star-option');   // 表单里的五颗星
    const quickContent = $('quickContent');                                      // 影评输入框

    quickStars.forEach(function (star) {                                         // 遍历五颗星
        star.addEventListener('click', function () {                             // 点击选分
            quickRating = Number(this.dataset.value);                            // 记录分数
            quickStars.forEach(function (s, index) {                             // 重新点亮
                s.classList.toggle('active', index < quickRating);               // 小于分数的点亮
            });                                                                  // 结束遍历
            $('quickRatingError').textContent = '';                              // 清掉错误提示
        });                                                                      // 结束点击处理
    });                                                                          // 结束遍历

    quickContent.addEventListener('input', function () {                         // 输入时统计字数
        if (this.value.length > 300) {                                           // 超过上限
            this.value = this.value.slice(0, 300);                               // 直接截断
        }                                                                        // 结束判断
        $('quickCount').textContent = this.value.length;                         // 更新已输入字数
        $('quickContentError').textContent = '';                                 // 清掉错误提示
    });                                                                          // 结束监听

    $('quickReviewForm').addEventListener('submit', function (e) {               // 提交表单
        e.preventDefault();                                                      // 阻止默认刷新

        const content = quickContent.value.trim();                               // 取正文并去空格
        let valid = true;                                                        // 校验标记

        if (!quickRating) {                                                      // 没选分
            $('quickRatingError').textContent = '请先选择评分';                    // 提示选分
            valid = false;                                                       // 标记不通过
        }                                                                        // 结束判断

        if (!content) {                                                          // 内容为空
            $('quickContentError').textContent = '影评内容不能为空';                // 提示为空
            valid = false;                                                       // 不通过
        } else if (content.length < 10) {                                        // 内容太短
            $('quickContentError').textContent = '影评内容至少 10 个字';            // 提示长度
            valid = false;                                                       // 不通过
        }                                                                        // 结束判断

        if (!valid) return;                                                      // 有错就停在原地

        if (!Store.requireLogin()) return;                                       // 未登录先跳登录页

        const user = Store.currentUser();                                        // 取当前用户
        Store.addReview({                                                        // 保存影评
            movieId: movie.id,                                                   // 归属影片
            movieTitle: movie.title,                                             // 影片名，列表页要用
            user: user.name,                                                     // 作者
            rating: quickRating,                                                 // 星级
            content: content                                                     // 正文
        });                                                                      // 结束保存

        this.reset();                                                            // 清空表单
        quickRating = 0;                                                         // 分数归零
        quickStars.forEach(function (s) { s.classList.remove('active'); });      // 星星熄灭
        $('quickCount').textContent = '0';                                       // 字数归零

        renderReviews();                                                         // 刷新影评列表
        UI.toast('影评发表成功', 'success');                                       // 提示成功
    });                                                                          // 结束提交监听

    if (!Store.currentUser()) {                                                  // 未登录时
        $('loginTip').hidden = false;                                            // 显示"提交会跳登录"的说明
    } else {                                                                     // 已登录时
        $('loginTip').hidden = true;                                             // 隐藏该说明
    }                                                                            // 结束判断

    // ==================== 相关推荐 ====================
    /**
     * 同类型优先，不够用高分影片补齐
     */
    function renderRelated() {                                                   // 定义渲染方法
        const sameGenre = MOVIE_DATA.filter(function (m) {                        // 先找同类型
            return m.id !== movie.id && m.genreKey === movie.genreKey;            // 排除自己
        });                                                                      // 结束筛选

        const others = MOVIE_DATA                                                 // 再找其他类型
            .filter(function (m) {                                               // 过滤
                return m.id !== movie.id && m.genreKey !== movie.genreKey;        // 排除自己和同类型
            })                                                                   // 结束过滤
            .sort(function (a, b) { return b.score - a.score; });                 // 按评分从高到低

        const list = sameGenre.concat(others).slice(0, 4);                       // 合并后取前四部

        $('relatedList').innerHTML = list.map(function (m) {                     // 逐部生成卡片
            return '' +                                                          // 开始拼接
                '<a class="related-card" href="detail.html?id=' + m.id + '">' +  // 整卡是链接
                    '<div class="related-poster" style="background-image:url(\'' + m.poster + '\')">' +  // 海报
                        '<span class="related-score">' + m.score.toFixed(1) + '</span>' +  // 评分
                    '</div>' +                                                   // 海报结束
                    '<span class="related-title">' + escapeHtml(m.title) + '</span>' +  // 片名
                    '<span class="related-meta">' + m.year + ' / ' + m.genre + '</span>' +  // 年份与类型
                '</a>';                                                          // 卡片结束
        }).join('');                                                             // 合并成 HTML
    }                                                                            // 结束方法

    // ==================== 在线观看 ====================
    /**
     * 平台清单：只存官方搜索页的前缀，点击后跳到站内搜索结果
     * 用搜索页而不是具体播放地址，避免片源下架后链接失效
     */
    const PLATFORMS = [                                                          // 支持的平台列表
        { name: '哔哩哔哩', cls: 'bili', tip: 'B站正版片库', url: 'https://search.bilibili.com/all?keyword=' },  // B站搜索
        { name: '腾讯视频', cls: 'tx', tip: '腾讯视频', url: 'https://v.qq.com/x/search/?q=' },                  // 腾讯视频搜索
        { name: '爱奇艺', cls: 'iqiyi', tip: '爱奇艺', url: 'https://so.iqiyi.com/so/q_' },                      // 爱奇艺搜索
        { name: '优酷', cls: 'youku', tip: '优酷', url: 'https://so.youku.com/search_video/q_' }                // 优酷搜索
    ];                                                                           // 平台列表结束

    /**
     * 按当前片名生成各平台入口按钮
     */
    function renderWatch() {                                                     // 定义渲染方法
        const box = $('watchLinks');                                             // 观看按钮容器
        if (!box) return;                                                        // 没有容器就跳过

        const keyword = encodeURIComponent(movie.title);                         // 片名做 URL 编码，处理中文与符号

        box.innerHTML = PLATFORMS.map(function (p) {                             // 逐个平台生成按钮
            return '' +                                                          // 开始拼接
                '<a class="watch-btn watch-' + p.cls + '" ' +                    // 平台专属配色类
                   'href="' + p.url + keyword + '" ' +                           // 搜索页地址 + 片名
                   'target="_blank" rel="noopener noreferrer">' +                // 新窗口打开，避免钓鱼跳转
                    '<span class="watch-name">' + p.name + '</span>' +           // 平台名
                    '<span class="watch-sub">' + p.tip + '</span>' +             // 平台说明
                '</a>';                                                          // 按钮结束
        }).join('');                                                             // 合并成一段 HTML
    }                                                                            // 结束渲染方法

    // ==================== 初始化 ====================
    renderMovie();                                                               // 渲染影片信息
    renderReviews();                                                             // 渲染影评
    renderRelated();                                                             // 渲染推荐
    renderWatch();                                                               // 渲染在线观看入口

    myRating = Store.getRating(movie.id);                                        // 读回我之前的评分
    if (myRating) {                                                              // 打过就点亮
        paintRating(myRating);                                                   // 点亮星星
        ratingText.textContent = ratingWord(myRating);                            // 显示文字
    }                                                                            // 结束判断
    paintFavorite();                                                             // 同步收藏按钮状态
})();                                                                            // 立即执行
