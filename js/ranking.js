/**
 * ranking.js - 排行榜页
 * 功能：① 评分 / 热度 / 新片三种榜单切换 ② Tab 滑块定位
 *       ③ 排名奖牌配色 ④ 数值进度条动画 ⑤ 列表逐条入场
 */
(function () {                                                                   // 立即执行函数，避免全局污染
    'use strict';                                                                // 严格模式

    // ==================== DOM 引用 ====================
    const listEl = document.getElementById('rankList');                          // 榜单列表容器
    const tabs = document.querySelectorAll('.rank-tab');                         // 三个榜单标签
    const slider = document.getElementById('rankSlider');                        // 标签底部滑块

    let currentType = 'score';                                                   // 当前榜单类型，默认评分榜

    // ==================== 数据排序 ====================
    /**
     * 根据当前榜单类型返回排序后的影片
     * @returns {Array} 排序后的新数组（不改动原数据）
     */
    function sortedList() {                                                      // 定义取排序数据的方法
        const list = MOVIE_DATA.slice();                                         // 复制一份，避免 sort 改乱源数据

        if (currentType === 'score') {                                           // 评分榜
            list.sort(function (a, b) { return b.score - a.score; });            // 按评分从高到低
        } else if (currentType === 'hot') {                                      // 热度榜
            list.sort(function (a, b) { return b.hot - a.hot; });                // 按热度从高到低
        } else {                                                                 // 新片榜
            list.sort(function (a, b) {                                          // 先按年份再按热度
                return b.year - a.year || b.hot - a.hot;                         // 同年份时热度高的在前
            });                                                                  // 结束排序
        }                                                                        // 结束分支

        return list.slice(0, 20);                                                // 每个榜单只取前 20 名，页面不至于过长
    }                                                                            // 结束方法

    // ==================== 滑块定位 ====================
    /**
     * 让高亮滑块对准当前选中的标签
     * @param {HTMLElement} tab 选中的标签节点
     */
    function moveSlider(tab) {                                                   // 定义移动滑块的方法
        if (!slider || !tab) return;                                             // 节点缺失时直接跳过

        slider.style.width = tab.offsetWidth + 'px';                             // 滑块宽度与标签一致
        slider.style.transform = 'translateX(' + tab.offsetLeft + 'px)';         // 水平平移到标签位置
    }                                                                            // 结束方法

    // ==================== 渲染榜单 ====================
    /**
     * 按当前类型生成整份榜单
     */
    function render() {                                                          // 定义渲染方法
        const list = sortedList();                                               // 取排序后的数据

        listEl.innerHTML = list.map(function (movie, index) {                    // 逐部影片生成条目
            const rank = index + 1;                                              // 名次从 1 开始
            const medal = rank <= 3 ? ' top-' + rank : '';                       // 前三名加奖牌样式类

            let percent;                                                         // 进度条百分比
            let valueText;                                                       // 右侧显示的数值
            let labelText;                                                       // 数值下方的说明

            if (currentType === 'hot') {                                         // 热度榜用热度值
                percent = movie.hot;                                             // 热度本身就是 0-100 的百分比
                valueText = movie.hot;                                           // 右侧显示热度
                labelText = '热度';                                               // 标签写"热度"
            } else {                                                             // 评分榜与新片榜用评分
                percent = (movie.score / 10) * 100;                              // 10 分制换算成百分比
                valueText = movie.score.toFixed(1);                              // 保留一位小数
                labelText = '评分';                                               // 标签写"评分"
            }                                                                    // 结束分支

            return '' +                                                          // 开始拼接条目 HTML
                '<div class="rank-item' + medal + '" style="animation-delay:' + (index * 40) + 'ms" ' +  // 逐条延迟入场
                     'onclick="location.href=\'detail.html?id=' + movie.id + '\'">' +  // 点击进入影片详情
                    '<div class="rank-number">' + rank + '</div>' +               // 左侧名次
                    '<div class="rank-poster" style="background-image: url(\'' + movie.poster + '\')"></div>' +  // 影片海报
                    '<div class="rank-info">' +                                   // 中间信息区
                        '<div class="rank-title">' + movie.title + '</div>' +     // 片名
                        '<div class="rank-meta">' + movie.year + ' / ' + movie.genre + ' / ' + movie.region + '</div>' +  // 年份/类型/地区
                        '<div class="rank-bar"><span style="width:' + percent.toFixed(1) + '%"></span></div>' +  // 数值进度条
                    '</div>' +                                                    // 信息区结束
                    '<div class="rank-score">' +                                  // 右侧数值区
                        '<div class="rank-score-num">' + valueText + '</div>' +   // 数值
                        '<div class="rank-score-label">' + labelText + '</div>' + // 数值说明
                    '</div>' +                                                    // 数值区结束
                '</div>';                                                        // 条目结束
        }).join('');                                                             // 合并成一段 HTML
    }                                                                            // 结束渲染方法

    // ==================== 标签切换 ====================
    tabs.forEach(function (tab) {                                                // 遍历三个标签
        tab.addEventListener('click', function () {                              // 绑定点击事件
            tabs.forEach(function (t) { t.classList.remove('active'); });        // 先清掉所有高亮
            this.classList.add('active');                                        // 给当前标签加高亮
            currentType = this.dataset.type;                                     // 记录当前榜单类型
            moveSlider(this);                                                    // 滑块跟到当前位置
            render();                                                            // 重新渲染榜单
        });                                                                      // 结束点击处理
    });                                                                          // 结束遍历

    // ==================== 窗口尺寸变化 ====================
    window.addEventListener('resize', function () {                              // 窗口大小改变时
        moveSlider(document.querySelector('.rank-tab.active'));                  // 重新对齐滑块，避免错位
    });                                                                          // 结束监听

    // ==================== 初始化 ====================
    render();                                                                    // 先渲染榜单
    moveSlider(document.querySelector('.rank-tab.active'));                      // 初始化滑块位置

    window.addEventListener('load', function () {                                // 等字体加载完成后
        moveSlider(document.querySelector('.rank-tab.active'));                  // 再校正一次宽度
    });                                                                          // 结束监听
})();                                                                            // 立即执行
