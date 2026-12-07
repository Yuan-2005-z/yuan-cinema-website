/**
 * store.js - 本地数据层（Web Storage API）
 * 功能：统一封装 localStorage 的读写，供全站共用
 * 存储内容：注册用户、当前登录用户、收藏列表、我的评分、我的影评
 */
const Store = (function () {                                                     // 用立即执行函数包住内部方法，只对外暴露接口
    'use strict';                                                                // 严格模式

    // ==================== 存储键名 ====================
    const KEY = {                                                                // 所有键统一加前缀，避免与同域下其他页面冲突
        users: 'yuan_users',                                                     // 注册用户列表
        current: 'yuan_current_user',                                            // 当前登录用户
        favorites: 'yuan_favorites',                                             // 收藏的影片 id
        ratings: 'yuan_ratings',                                                 // 我给每部影片打的分
        reviews: 'yuan_reviews'                                                  // 我发布的影评
    };                                                                           // 键名表结束

    // ==================== 基础读写 ====================
    /**
     * 读取 JSON 数据，异常或不存在时返回默认值
     * @param {string} key 存储键
     * @param {*} fallback 默认值
     */
    function read(key, fallback) {                                               // 定义读取方法
        try {                                                                    // 读取可能抛错，包一层
            const raw = localStorage.getItem(key);                               // 取出原始字符串
            if (raw === null) return fallback;                                   // 没有这个键就返回默认值
            return JSON.parse(raw);                                              // 解析成对象或数组
        } catch (e) {                                                            // 解析失败说明数据被外部改坏
            console.warn('[Store] 读取失败：' + key, e);                          // 打印警告但不让整页崩掉
            return fallback;                                                     // 仍然返回默认值
        }                                                                        // 结束异常处理
    }                                                                            // 结束读取方法

    /**
     * 写入 JSON 数据
     * @returns {boolean} 写入成功返回 true
     */
    function write(key, value) {                                                 // 定义写入方法
        try {                                                                    // 隐私模式下写入可能失败
            localStorage.setItem(key, JSON.stringify(value));                    // 序列化后写入
            return true;                                                         // 写入成功
        } catch (e) {                                                            // 捕获容量或权限异常
            console.warn('[Store] 写入失败：' + key, e);                          // 打印警告
            return false;                                                        // 告知调用方失败
        }                                                                        // 结束异常处理
    }                                                                            // 结束写入方法

    /**
     * 简单散列，避免把明文密码直接写进 localStorage
     * 说明：这不是加密，只是课程演示用的混淆处理
     */
    function hash(text) {                                                        // 定义散列函数
        let h = 5381;                                                            // djb2 算法的初始值
        for (let i = 0; i < text.length; i++) {                                  // 逐字符累加
            h = ((h << 5) + h + text.charCodeAt(i)) >>> 0;                       // 左移五次再叠加字符码，>>>0 保持无符号
        }                                                                        // 结束循环
        return h.toString(16);                                                   // 转成十六进制字符串
    }                                                                            // 结束散列函数

    // ==================== 用户相关 ====================
    /**
     * 取出全部注册用户
     */
    function getUsers() {                                                        // 定义取用户列表的方法
        const list = read(KEY.users, []);                                        // 读不到就给空数组
        return Array.isArray(list) ? list : [];                                  // 类型不对也回退成数组
    }                                                                            // 结束方法

    /**
     * 用户名是否已被注册（不区分大小写）
     * @param {string} name 待检查的用户名
     */
    function hasUser(name) {                                                     // 定义重名检查方法
        const target = String(name).toLowerCase();                               // 统一转小写再比
        return getUsers().some(function (u) {                                    // 只要有一个匹配就算存在
            return u.name.toLowerCase() === target;                              // 用户名忽略大小写比较
        });                                                                      // 返回比较结果
    }                                                                            // 结束方法

    /**
     * 注册新用户
     * @returns {{ok:boolean, msg:string}} 结果与提示语
     */
    function register(name, password, phone) {                                   // 定义注册方法
        if (hasUser(name)) {                                                     // 先查重名
            return { ok: false, msg: '该用户名已被注册' };                        // 重名直接返回失败
        }                                                                        // 结束判断

        const users = getUsers();                                                // 取出已有用户
        users.push({                                                             // 追加一条新用户记录
            name: name,                                                          // 用户名原文
            pwd: hash(password),                                                 // 密码只存散列值
            phone: phone,                                                        // 手机号
            time: new Date().toLocaleString('zh-CN')                             // 注册时间
        });                                                                      // 结束追加
        write(KEY.users, users);                                                 // 写回本地存储

        return { ok: true, msg: '注册成功' };                                     // 返回成功
    }                                                                            // 结束注册方法

    /**
     * 登录校验，成功后写入当前用户
     * @param {string} name 用户名
     * @param {string} password 密码
     * @param {boolean} remember 是否勾选"记住我"
     */
    function login(name, password, remember) {                                   // 定义登录方法
        const user = getUsers().find(function (u) {                              // 按用户名查找账号
            return u.name.toLowerCase() === String(name).toLowerCase();          // 忽略大小写
        });                                                                      // 结束查找

        if (!user) return { ok: false, msg: '用户不存在，请先注册' };              // 账号不存在
        if (user.pwd !== hash(password)) return { ok: false, msg: '密码错误，请重新输入' };  // 密码对不上

        const session = { name: user.name, loginAt: Date.now() };                // 组装登录态对象

        if (remember) {                                                          // 勾了"记住我"
            write(KEY.current, session);                                         // 存进 localStorage，关浏览器也在
            try { sessionStorage.removeItem(KEY.current); } catch (e) {}         // 顺手清掉临时存储，避免两份
        } else {                                                                 // 没勾"记住我"
            try {                                                                // 临时存储也可能不可用
                sessionStorage.setItem(KEY.current, JSON.stringify(session));    // 只存当前会话
            } catch (e) {}                                                       // 失败也不影响这次登录
            try { localStorage.removeItem(KEY.current); } catch (e) {}           // 清掉上次的持久登录态
        }                                                                        // 结束分支

        return { ok: true, msg: '登录成功', user: session };                      // 返回成功与用户信息
    }                                                                            // 结束登录方法

    /**
     * 取当前登录用户
     * @returns {object|null} 未登录返回 null
     */
    function currentUser() {                                                     // 定义取当前用户的方法
        const local = read(KEY.current, null);                                   // 先看持久存储
        if (local) return local;                                                 // 有就直接返回

        try {                                                                    // 再看当前会话
            const raw = sessionStorage.getItem(KEY.current);                     // 读出原始字符串
            return raw ? JSON.parse(raw) : null;                                 // 解析后返回，没有则 null
        } catch (e) {                                                            // 解析失败
            return null;                                                         // 当作未登录处理
        }                                                                        // 结束异常处理
    }                                                                            // 结束方法

    /**
     * 退出登录，两处存储都清空
     */
    function logout() {                                                          // 定义退出方法
        try { localStorage.removeItem(KEY.current); } catch (e) {}               // 清持久登录态
        try { sessionStorage.removeItem(KEY.current); } catch (e) {}             // 清会话登录态
    }                                                                            // 结束方法

    /**
     * 需要登录的操作统一走这里
     * @returns {boolean} 已登录返回 true；未登录时跳登录页并带上回跳地址
     */
    function requireLogin() {                                                    // 定义登录守卫
        if (currentUser()) return true;                                           // 已登录直接放行

        const back = location.pathname.split('/').pop() + location.search;       // 记下当前页面与参数
        location.href = 'login.html?redirect=' + encodeURIComponent(back);       // 跳登录页并带上回跳地址
        return false;                                                            // 告知调用方已中断
    }                                                                            // 结束守卫

    // ==================== 收藏 ====================
    /**
     * 取收藏的影片 id 列表
     */
    function getFavorites() {                                                    // 定义取收藏方法
        const list = read(KEY.favorites, []);                                    // 读不到给空数组
        return Array.isArray(list) ? list : [];                                  // 类型不对也回退
    }                                                                            // 结束方法

    /**
     * 某部影片是否已收藏
     */
    function isFavorite(id) {                                                    // 定义判断方法
        return getFavorites().indexOf(Number(id)) > -1;                          // 在数组里能查到即已收藏
    }                                                                            // 结束方法

    /**
     * 切换收藏状态
     * @returns {boolean} 切换后是否处于已收藏状态
     */
    function toggleFavorite(id) {                                                // 定义切换方法
        const movieId = Number(id);                                              // 统一成数字
        const list = getFavorites();                                             // 取当前收藏
        const index = list.indexOf(movieId);                                     // 找它在数组里的位置

        if (index > -1) {                                                        // 已收藏
            list.splice(index, 1);                                               // 从数组移除
        } else {                                                                 // 未收藏
            list.unshift(movieId);                                               // 新收藏放到最前面
        }                                                                        // 结束分支

        write(KEY.favorites, list);                                              // 写回本地存储
        return index === -1;                                                     // 返回切换后的状态
    }                                                                            // 结束方法

    // ==================== 评分 ====================
    /**
     * 取全部评分记录，形如 {"1": 4}
     */
    function getRatings() {                                                      // 定义取评分方法
        return read(KEY.ratings, {});                                            // 读不到给空对象
    }                                                                            // 结束方法

    /**
     * 取某部影片我打的分
     */
    function getRating(id) {                                                     // 定义取单部评分方法
        return Number(getRatings()[id] || 0);                                    // 没打过分返回 0
    }                                                                            // 结束方法

    /**
     * 保存某部影片的评分
     */
    function setRating(id, score) {                                              // 定义保存评分方法
        const ratings = getRatings();                                            // 取出全部评分
        ratings[id] = Number(score);                                             // 覆盖这一部
        write(KEY.ratings, ratings);                                             // 写回本地存储
    }                                                                            // 结束方法

    // ==================== 我的影评 ====================
    /**
     * 取我发布的全部影评
     */
    function getReviews() {                                                      // 定义取影评方法
        const list = read(KEY.reviews, []);                                      // 读不到给空数组
        return Array.isArray(list) ? list : [];                                  // 类型不对也回退
    }                                                                            // 结束方法

    /**
     * 新增一条影评
     * @returns {object} 补全了 id 与日期后的影评对象
     */
    function addReview(review) {                                                 // 定义新增影评方法
        const list = getReviews();                                               // 取已有影评
        const item = Object.assign({                                             // 把传入内容与默认字段合并
            id: 'r_' + Date.now(),                                               // 用时间戳生成唯一 id
            time: new Date().toLocaleDateString('zh-CN')                         // 当天日期
        }, review);                                                              // 传入的字段优先生效
        list.unshift(item);                                                      // 新影评排最前面
        write(KEY.reviews, list);                                                // 写回本地存储
        return item;                                                             // 返回新影评
    }                                                                            // 结束方法

    /**
     * 取某部影片下我写的影评
     */
    function reviewsOfMovie(movieId) {                                           // 定义筛选方法
        return getReviews().filter(function (r) {                                // 遍历我的影评
            return Number(r.movieId) === Number(movieId);                        // 只留这部影片的
        });                                                                      // 返回筛选结果
    }                                                                            // 结束方法

    /**
     * 删除一条影评
     */
    function removeReview(id) {                                                  // 定义删除方法
        const rest = getReviews().filter(function (r) {                          // 过滤掉目标 id
            return r.id !== id;                                                  // 其他都保留
        });                                                                      // 结束过滤
        write(KEY.reviews, rest);                                                // 写回本地存储
    }                                                                            // 结束方法

    // ==================== 对外接口 ====================
    return {                                                                     // 只暴露下面这些方法
        hash: hash,                                                              // 散列函数
        hasUser: hasUser,                                                        // 重名检查
        register: register,                                                      // 注册
        login: login,                                                            // 登录
        logout: logout,                                                          // 退出
        currentUser: currentUser,                                                // 当前用户
        requireLogin: requireLogin,                                              // 登录守卫
        getFavorites: getFavorites,                                              // 取收藏
        isFavorite: isFavorite,                                                  // 是否已收藏
        toggleFavorite: toggleFavorite,                                          // 切换收藏
        getRating: getRating,                                                    // 取单部评分
        setRating: setRating,                                                    // 保存评分
        getReviews: getReviews,                                                  // 取影评
        addReview: addReview,                                                    // 新增影评
        reviewsOfMovie: reviewsOfMovie,                                          // 按影片筛影评
        removeReview: removeReview                                               // 删除影评
    };                                                                           // 接口表结束
})();                                                                            // 立即执行并赋值给 Store
