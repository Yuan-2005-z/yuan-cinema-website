/**
 * review.js - 写影评页
 * 功能：① 影片下拉动态生成 ② 星级评分 ③ 字数统计 ④ 实时预览
 *       ⑤ 提交前逐项验证并本地保存 ⑥ 我的影评列表与删除
 */
(function () {                                                                   // 立即执行函数，隔离变量
    'use strict';                                                                // 严格模式

    /** 简写取节点 */
    const $ = function (id) { return document.getElementById(id); };              // 定义取节点方法

    // ==================== DOM 引用 ====================
    const form = $('reviewForm');                                                // 整张表单
    const movieSelect = $('movieSelect');                                        // 影片下拉
    const titleInput = $('reviewTitle');                                         // 标题输入框
    const contentInput = $('reviewContent');                                     // 正文输入框
    const nicknameInput = $('nickname');                                         // 昵称输入框
    const starOptions = document.querySelectorAll('#starSelect .star-option');   // 五颗星

    let selectedRating = 0;                                                      // 当前选中的星数

    // ==================== 工具函数 ====================
    /**
     * 转义用户输入
     */
    function escapeHtml(str) {                                                   // 定义转义方法
        return String(str)                                                       // 转成字符串
            .replace(/&/g, '&amp;')                                              // 转义与符号
            .replace(/</g, '&lt;')                                               // 转义左尖括号
            .replace(/>/g, '&gt;')                                               // 转义右尖括号
            .replace(/"/g, '&quot;');                                            // 转义双引号
    }                                                                            // 结束方法

    /**
     * 把星数转成五颗星字符串
     */
    function starText(value) {                                                   // 定义换星方法
        const on = '★★★★★'.slice(0, value);                                     // 实心部分
        const off = '☆☆☆☆☆'.slice(0, 5 - value);                                // 空心部分
        return on + off;                                                         // 拼成五颗
    }                                                                            // 结束方法

    /**
     * 星数对应的评语
     */
    function ratingWord(value) {                                                 // 定义评语方法
        const words = ['', '很差', '较差', '一般', '推荐', '力荐'];               // 1-5 星对应文案
        return words[value] || '';                                               // 越界时返回空串
    }                                                                            // 结束方法

    // ==================== 影片下拉 ====================
    MOVIE_DATA.forEach(function (movie) {                                        // 遍历全部影片
        const option = document.createElement('option');                         // 新建一个选项
        option.value = movie.id;                                                 // 值用影片 id
        option.textContent = movie.title + '（' + movie.year + '）';              // 显示片名与年份
        movieSelect.appendChild(option);                                         // 加进下拉
    });                                                                          // 结束遍历

    const urlMovie = new URLSearchParams(location.search).get('movie');          // 地址栏里的 movie 参数
    if (urlMovie && getMovieById(urlMovie)) {                                    // 参数存在且是有效影片
        movieSelect.value = urlMovie;                                            // 自动选中该影片
    }                                                                            // 结束判断

    // ==================== 星级选择 ====================
    starOptions.forEach(function (star) {                                        // 遍历五颗星
        star.addEventListener('click', function () {                             // 点击选分
            selectedRating = Number(this.dataset.value);                         // 记录星数
            starOptions.forEach(function (s, index) {                            // 重新点亮
                s.classList.toggle('active', index < selectedRating);            // 小于选中数的点亮
            });                                                                  // 结束遍历
            $('ratingLabel').textContent = selectedRating + ' 星 · ' + ratingWord(selectedRating);  // 更新文字
            $('ratingError').textContent = '';                                   // 清掉错误提示
            updatePreview();                                                     // 同步预览
        });                                                                      // 结束点击处理
    });                                                                          // 结束遍历

    // ==================== 字数统计 ====================
    contentInput.addEventListener('input', function () {                         // 正文输入时
        if (this.value.length > 500) {                                           // 超过 500 字
            this.value = this.value.slice(0, 500);                               // 截断
        }                                                                        // 结束判断
        $('wordCount').textContent = this.value.length;                          // 更新字数
        $('contentError').textContent = '';                                      // 清掉错误提示
        updatePreview();                                                         // 同步预览
    });                                                                          // 结束监听

    titleInput.addEventListener('input', function () {                           // 标题输入时
        $('titleError').textContent = '';                                        // 清掉错误提示
        updatePreview();                                                         // 同步预览
    });                                                                          // 结束监听

    nicknameInput.addEventListener('input', function () {                        // 昵称输入时
        $('nicknameError').textContent = '';                                     // 清掉错误提示
        updatePreview();                                                         // 同步预览
    });                                                                          // 结束监听

    movieSelect.addEventListener('change', updatePreview);                       // 换影片时刷新预览

    // ==================== 实时预览 ====================
    /**
     * 把表单内容同步到右侧预览卡片
     */
    function updatePreview() {                                                   // 定义预览方法
        const nickname = nicknameInput.value.trim() || '你的昵称';                // 昵称为空时用占位文案
        const movie = getMovieById(movieSelect.value);                           // 查当前选中的影片

        $('previewName').textContent = nickname;                                 // 预览里的昵称
        $('previewAvatar').textContent = nickname.charAt(0);                     // 头像取首字
        $('previewMovie').textContent = movie ? movie.title : '未选择影片';        // 影片名或提示
        $('previewScore').textContent = selectedRating ? starText(selectedRating) : '☆☆☆☆☆';  // 星星
        $('previewScore').classList.toggle('is-empty', !selectedRating);          // 未打分时星星用灰色
        $('previewTitle').textContent = titleInput.value.trim() || '影评标题会显示在这里';  // 标题或占位
        $('previewContent').textContent =                                        // 预览正文
            contentInput.value.trim() || '开始输入影评内容，这里会同步预览发布后的样子……';  // 空内容给提示
    }                                                                            // 结束预览方法

    // ==================== 提交 ====================
    form.addEventListener('submit', function (e) {                               // 表单提交
        e.preventDefault();                                                      // 阻止默认跳转
        let valid = true;                                                        // 校验标记

        if (!movieSelect.value) {                                                // 没选影片
            $('movieError').textContent = '请选择一部电影';                        // 提示选片
            valid = false;                                                       // 不通过
        } else {                                                                 // 选了影片
            $('movieError').textContent = '';                                    // 清掉提示
        }                                                                        // 结束判断

        const title = titleInput.value.trim();                                   // 取标题
        if (!title) {                                                            // 标题为空
            $('titleError').textContent = '请输入影评标题';                        // 提示必填
            valid = false;                                                       // 不通过
        } else if (title.length < 5) {                                           // 标题太短
            $('titleError').textContent = '标题至少 5 个字';                       // 提示长度
            valid = false;                                                       // 不通过
        } else {                                                                 // 标题合格
            $('titleError').textContent = '';                                    // 清掉提示
        }                                                                        // 结束判断

        if (!selectedRating) {                                                   // 没打分
            $('ratingError').textContent = '请点击星星打分';                       // 提示打分
            valid = false;                                                       // 不通过
        }                                                                        // 结束判断

        const content = contentInput.value.trim();                               // 取正文
        if (!content) {                                                          // 正文为空
            $('contentError').textContent = '影评内容不能为空';                    // 提示必填
            valid = false;                                                       // 不通过
        } else if (content.length < 20) {                                        // 正文太短
            $('contentError').textContent = '影评内容至少 20 个字，当前 ' + content.length + ' 字';  // 提示当前字数
            valid = false;                                                       // 不通过
        } else {                                                                 // 正文合格
            $('contentError').textContent = '';                                  // 清掉提示
        }                                                                        // 结束判断

        const nickname = nicknameInput.value.trim();                             // 取昵称
        if (!nickname) {                                                         // 昵称为空
            $('nicknameError').textContent = '请输入昵称';                        // 提示必填
            valid = false;                                                       // 不通过
        } else if (nickname.length < 2) {                                        // 昵称太短
            $('nicknameError').textContent = '昵称至少 2 个字';                    // 提示长度
            valid = false;                                                       // 不通过
        } else {                                                                 // 昵称合格
            $('nicknameError').textContent = '';                                 // 清掉提示
        }                                                                        // 结束判断

        if (!valid) {                                                            // 任何一项没通过
            const firstError = form.querySelector('.error-msg:not(:empty)');     // 找第一个有内容的错误提示
            if (firstError) {                                                    // 找到了
                firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });  // 滚到视野中间
            }                                                                    // 结束判断
            return;                                                              // 中断提交
        }                                                                        // 结束判断

        const movie = getMovieById(movieSelect.value);                           // 取选中的影片对象

        Store.addReview({                                                        // 保存影评到本地
            movieId: movie.id,                                                   // 归属影片
            movieTitle: movie.title,                                             // 影片名
            title: title,                                                        // 影评标题
            user: nickname,                                                      // 作者昵称
            rating: selectedRating,                                              // 星级
            content: content                                                     // 正文
        });                                                                      // 结束保存

        UI.toast('影评发布成功', 'success');                                       // 提示成功

        form.reset();                                                            // 清空表单
        nicknameInput.value = nickname;                                          // 昵称保留，方便连续写多条
        selectedRating = 0;                                                      // 星数归零
        starOptions.forEach(function (s) { s.classList.remove('active'); });     // 星星熄灭
        $('ratingLabel').textContent = '未选择';                                  // 重置评分文字
        $('wordCount').textContent = '0';                                        // 字数归零
        updatePreview();                                                         // 刷新预览

        renderMyReviews();                                                       // 刷新我的影评列表

        setTimeout(function () {                                                 // 稍等一下再滚动
            document.getElementById('myReviewList')                              // 找到我的影评区
                .scrollIntoView({ behavior: 'smooth', block: 'start' });         // 滚过去让用户看到
        }, 200);                                                                 // 延迟 200ms
    });                                                                          // 结束提交监听

    // ==================== 我的影评 ====================
    /**
     * 渲染本地保存的全部影评
     */
    function renderMyReviews() {                                                 // 定义渲染方法
        const list = Store.getReviews();                                         // 取出全部影评
        $('myReviewCount').textContent = list.length + ' 条';                     // 更新数量

        if (!list.length) {                                                      // 一条都没有
            $('myReviewList').innerHTML = '<p class="review-empty">还没有发布过影评，填写上方表单试试。</p>';  // 显示引导
            return;                                                              // 结束方法
        }                                                                        // 结束判断

        $('myReviewList').innerHTML = list.map(function (r) {                    // 逐条生成
            return '' +                                                          // 开始拼接
                '<div class="my-review-item">' +                                 // 条目容器
                    '<div class="mr-head">' +                                    // 头部开始
                        '<a class="mr-movie" href="detail.html?id=' + r.movieId + '">' +  // 影片链接
                            escapeHtml(r.movieTitle || '未知影片') +              // 影片名
                        '</a>' +                                                 // 链接结束
                        '<span class="mr-score">' + starText(r.rating) + '</span>' +  // 星级
                        '<span class="mr-time">' + escapeHtml(r.time) + '</span>' +   // 日期
                        '<button type="button" class="mr-del" data-id="' + r.id + '">删除</button>' +  // 删除按钮
                    '</div>' +                                                   // 头部结束
                    '<h4 class="mr-title">' + escapeHtml(r.title || '（无标题）') + '</h4>' +  // 影评标题
                    '<p class="mr-content">' + escapeHtml(r.content) + '</p>' +  // 正文
                '</div>';                                                        // 条目结束
        }).join('');                                                             // 合并成 HTML
    }                                                                            // 结束方法

    $('myReviewList').addEventListener('click', function (e) {                   // 删除用事件委托
        const btn = e.target.closest('.mr-del');                                 // 判断是否点到删除
        if (!btn) return;                                                        // 不是就忽略

        Store.removeReview(btn.dataset.id);                                      // 从本地删掉
        renderMyReviews();                                                       // 重新渲染
        UI.toast('已删除', 'info');                                               // 提示
    });                                                                          // 结束监听

    // ==================== 初始化 ====================
    const user = Store.currentUser();                                            // 取当前登录用户
    if (user) {                                                                  // 已登录
        nicknameInput.value = user.name;                                         // 昵称自动填用户名
    }                                                                            // 结束判断

    $('resetBtn').addEventListener('click', function () {                        // 点"重新填写"
        setTimeout(function () {                                                 // 等浏览器先重置表单
            selectedRating = 0;                                                  // 星数归零
            starOptions.forEach(function (s) { s.classList.remove('active'); }); // 星星熄灭
            $('ratingLabel').textContent = '未选择';                              // 重置评分文字
            $('wordCount').textContent = '0';                                    // 字数归零
            ['movieError', 'titleError', 'ratingError', 'contentError', 'nicknameError']  // 五个错误提示 id
                .forEach(function (id) { $(id).textContent = ''; });             // 逐个清空
            updatePreview();                                                     // 刷新预览
        }, 0);                                                                   // 延迟 0ms，排到重置之后
    });                                                                          // 结束监听

    updatePreview();                                                             // 初始化预览
    renderMyReviews();                                                           // 初始化我的影评列表
})();                                                                            // 立即执行
