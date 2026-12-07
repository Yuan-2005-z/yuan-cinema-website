/**
 * common.js - 全站公共脚本
 * 功能：导航栏当前页高亮、页脚年份自动更新
 * 说明：回到顶部与轻提示已统一放进 ui.js，这里不再重复绑定
 */
(function () {                                                              // 立即执行函数，避免变量污染全局
    'use strict';                                                           // 开启严格模式，提前暴露不规范写法

    // ==================== 导航栏当前页高亮 ====================
    const currentPage = location.pathname.split('/').pop() || 'index.html';  // 取当前页面文件名，根路径时回退到首页
    const navLinks = document.querySelectorAll('.nav-menu a');               // 取出导航栏所有链接

    navLinks.forEach(function (link) {                                      // 逐个遍历导航链接
        const href = link.getAttribute('href');                             // 读取该链接指向的文件名
        if (href === currentPage) {                                         // 与当前页面文件名一致说明是当前栏目
            link.classList.add('active');                                   // 加上高亮样式类
        }                                                                   // 结束判断
    });                                                                     // 结束遍历

    // ==================== 页脚年份 ====================
    const yearEl = document.getElementById('copyYear');                      // 找到页脚里的年份占位节点
    if (yearEl) {                                                           // 节点存在才处理，避免其他页面报错
        yearEl.textContent = new Date().getFullYear();                       // 写入当前年份，不用每年手改
    }                                                                       // 结束判断
})();                                                                       // 立即执行上面的函数
