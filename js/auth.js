/**
 * auth.js - 登录页与注册页
 * 功能：① 密码显示切换 ② 登录非空校验与账号验证
 *       ③ 注册逐项实时校验（用户名重复、密码强度、手机号格式、协议勾选）
 *       ④ 登录成功后按 redirect 参数回跳
 */
(function () {                                                                   // 立即执行函数，两个页面共用一份脚本
    'use strict';                                                                // 严格模式

    /** 简写取节点 */
    const $ = function (id) { return document.getElementById(id); };              // 定义取节点方法

    // ==================== 密码显示切换 ====================
    document.querySelectorAll('.pwd-toggle').forEach(function (btn) {            // 遍历所有小眼睛按钮
        btn.addEventListener('click', function () {                              // 点击切换
            const input = $(this.dataset.target);                                // data-target 指向对应输入框
            if (!input) return;                                                  // 找不到就跳过

            const isPwd = input.type === 'password';                             // 当前是不是密文
            input.type = isPwd ? 'text' : 'password';                            // 明文与密文互换
            this.textContent = isPwd ? '🙈' : '👁';                               // 图标同步变化
            this.title = isPwd ? '隐藏密码' : '显示密码';                          // 提示语同步
        });                                                                      // 结束点击处理
    });                                                                          // 结束遍历

    // ==================== 通用校验工具 ====================
    /**
     * 设置某个输入框的错误提示与边框状态
     * @param {HTMLElement} input 输入框
     * @param {HTMLElement} errorEl 提示节点
     * @param {string} message 错误文字，空串表示清除
     */
    function setError(input, errorEl, message) {                                 // 定义设置错误的方法
        if (errorEl) {                                                           // 提示节点存在
            errorEl.textContent = message || '';                                 // 写入或清空文字
        }                                                                        // 结束判断
        if (input) {                                                             // 输入框存在
            const filled = input.value.trim() !== '';                            // 是否已填内容
            input.classList.toggle('is-error', !!message);                       // 有错误加红边
            input.classList.toggle('is-ok', !message && filled);                 // 无错误且已填加绿边
        }                                                                        // 结束判断
    }                                                                            // 结束方法

    /**
     * 抖动动画，提示用户注意
     */
    function shake(el) {                                                         // 定义抖动方法
        if (!el) return;                                                         // 元素不存在就跳过
        el.classList.remove('shake');                                            // 先移除，保证能重播
        void el.offsetWidth;                                                     // 强制重排
        el.classList.add('shake');                                               // 再加回触发动画
    }                                                                            // 结束方法

    // ==================== 登录 ====================
    const loginForm = $('loginForm');                                            // 登录表单（其他页面没有）

    if (loginForm) {                                                             // 只有登录页才执行
        const userInput = $('loginUser');                                        // 用户名输入框
        const pwdInput = $('loginPwd');                                          // 密码输入框
        const userError = $('loginUserError');                                   // 用户名错误提示
        const pwdError = $('loginPwdError');                                     // 密码错误提示

        userInput.addEventListener('input', function () {                        // 输入时
            setError(this, userError, '');                                       // 清掉旧错误
        });                                                                      // 结束监听

        pwdInput.addEventListener('input', function () {                         // 密码输入时
            setError(this, pwdError, '');                                        // 清掉旧错误
        });                                                                      // 结束监听

        $('forgotLink').addEventListener('click', function () {                  // 点"忘记密码"
            UI.toast('本演示不提供找回功能，可重新注册一个账号', 'info');           // 本地演示没有后端，给出引导
        });                                                                      // 结束监听

        loginForm.addEventListener('submit', function (e) {                      // 提交登录
            e.preventDefault();                                                  // 阻止页面刷新

            const name = userInput.value.trim();                                 // 取用户名
            const pwd = pwdInput.value;                                          // 取密码（不去空格，密码可能含空格）
            let valid = true;                                                    // 校验标记

            if (!name) {                                                         // 用户名为空
                setError(userInput, userError, '请输入用户名');                   // 提示必填
                shake(userInput);                                                // 抖一下
                valid = false;                                                   // 不通过
            } else {                                                             // 用户名已填
                setError(userInput, userError, '');                              // 清除提示
            }                                                                    // 结束判断

            if (!pwd) {                                                          // 密码为空
                setError(pwdInput, pwdError, '请输入密码');                       // 提示必填
                shake(pwdInput);                                                 // 抖一下
                valid = false;                                                   // 不通过
            } else if (pwd.length < 6) {                                         // 密码太短
                setError(pwdInput, pwdError, '密码至少 6 位');                    // 提示长度
                shake(pwdInput);                                                 // 抖一下
                valid = false;                                                   // 不通过
            } else {                                                             // 密码合格
                setError(pwdInput, pwdError, '');                                // 清除提示
            }                                                                    // 结束判断

            if (!valid) return;                                                  // 有错就停在原地

            const result = Store.login(name, pwd, $('rememberMe').checked);      // 校验账号密码

            if (!result.ok) {                                                    // 登录失败
                if (result.msg.indexOf('不存在') > -1) {                          // 账号不存在
                    setError(userInput, userError, result.msg);                  // 错误显示在用户名下
                    shake(userInput);                                            // 抖用户名
                    userInput.focus();                                           // 光标定位过去
                } else {                                                         // 密码错误
                    setError(pwdInput, pwdError, result.msg);                    // 错误显示在密码下
                    shake(pwdInput);                                             // 抖密码框
                    pwdInput.focus();                                            // 光标定位过去
                }                                                                // 结束判断
                return;                                                          // 中断
            }                                                                    // 结束判断

            UI.toast('登录成功，欢迎回来，' + result.user.name, 'success');        // 提示成功

            const redirect = new URLSearchParams(location.search).get('redirect');  // 取回跳地址
            const isSafe = redirect && !/^https?:/i.test(redirect);               // 只接受站内相对路径
            const target = isSafe ? redirect : 'index.html';                      // 安全则回跳，否则回首页

            setTimeout(function () {                                             // 稍等一下让提示显示
                location.href = target;                                          // 页面跳转
            }, 600);                                                             // 延迟 600ms
        });                                                                      // 结束提交监听
    }                                                                            // 结束登录分支

    // ==================== 注册 ====================
    const registerForm = $('registerForm');                                      // 注册表单（其他页面没有）

    if (registerForm) {                                                          // 只有注册页才执行
        const userInput = $('regUser');                                          // 用户名输入框
        const pwdInput = $('regPwd');                                            // 密码输入框
        const pwd2Input = $('regPwd2');                                          // 确认密码输入框
        const phoneInput = $('regPhone');                                        // 手机号输入框
        const agreeBox = $('agreeTerms');                                        // 协议勾选框

        const userError = $('regUserError');                                     // 用户名错误提示
        const pwdError = $('regPwdError');                                       // 密码错误提示
        const pwd2Error = $('regPwd2Error');                                     // 确认密码错误提示
        const phoneError = $('regPhoneError');                                   // 手机号错误提示
        const agreeError = $('agreeError');                                      // 协议错误提示

        const userMark = $('regUserMark');                                       // 用户名右侧对勾/叉
        const phoneMark = $('regPhoneMark');                                     // 手机号右侧对勾/叉
        const strengthBars = document.querySelectorAll('#pwdStrength .bar');     // 密码强度三段条
        const strengthText = $('pwdStrengthText');                               // 强度文字

        /**
         * 校验用户名：格式 + 是否已被注册
         * @param {boolean} showEmpty 为空时是否提示
         * @returns {boolean} 通过返回 true
         */
        function checkUser(showEmpty) {                                          // 定义用户名校验
            const value = userInput.value.trim();                                // 取输入值

            if (!value) {                                                        // 为空
                if (showEmpty) {                                                 // 需要提示时
                    setError(userInput, userError, '请输入用户名');               // 提示必填
                    userMark.textContent = '';                                   // 清掉右侧标记
                }                                                                // 结束判断
                return false;                                                    // 不通过
            }                                                                    // 结束判断

            if (!/^\w{3,16}$/.test(value)) {                                     // 只允许字母数字下划线，3-16 位
                setError(userInput, userError, '用户名需为 3-16 位字母、数字或下划线');  // 提示格式
                userMark.textContent = '✕';                                       // 显示叉
                userMark.className = 'field-mark mark-bad';                       // 红色样式
                return false;                                                    // 不通过
            }                                                                    // 结束判断

            if (Store.hasUser(value)) {                                          // 已经被别人注册
                setError(userInput, userError, '该用户名已被注册，换一个试试');     // 提示重名
                userMark.textContent = '✕';                                       // 显示叉
                userMark.className = 'field-mark mark-bad';                       // 红色样式
                return false;                                                    // 不通过
            }                                                                    // 结束判断

            setError(userInput, userError, '');                                  // 全部通过，清除提示
            userMark.textContent = '✓';                                           // 显示对勾
            userMark.className = 'field-mark mark-ok';                            // 绿色样式
            return true;                                                         // 通过
        }                                                                        // 结束用户名校验

        /**
         * 计算密码强度
         * 规则：足够长、字母数字混合、含符号或超长，各算一项
         * @returns {number} 0-3
         */
        function pwdStrength(pwd) {                                              // 定义强度计算
            if (!pwd) return 0;                                                  // 空密码算 0

            let score = 0;                                                       // 初始分
            if (pwd.length >= 8) score++;                                        // 长度达标加一分
            if (/[a-zA-Z]/.test(pwd) && /\d/.test(pwd)) score++;                 // 字母数字混合加一分
            if (/[^a-zA-Z0-9]/.test(pwd) || pwd.length >= 12) score++;           // 含符号或特别长加一分
            return Math.min(score, 3);                                           // 最多三分
        }                                                                        // 结束强度计算

        /**
         * 把强度画到三段条上
         */
        function paintStrength() {                                               // 定义强度绘制
            const level = pwdStrength(pwdInput.value);                           // 当前强度
            const colors = ['#e94560', '#f6c23e', '#2ecc71'];                    // 弱中强三色
            const labels = ['强度：弱', '强度：中', '强度：强'];                    // 对应文字

            strengthBars.forEach(function (bar, index) {                         // 遍历三段条
                bar.style.background = index < level ? colors[level - 1] : '#e8e8ee';  // 达到的颜色，其余灰
            });                                                                  // 结束遍历

            if (!pwdInput.value) {                                               // 还没输入
                strengthText.textContent = '未输入';                              // 显示未输入
                strengthText.style.color = '#999';                               // 灰色
            } else {                                                             // 已输入
                strengthText.textContent = labels[level - 1] || labels[0];       // 显示强度文字
                strengthText.style.color = colors[Math.max(level - 1, 0)];       // 文字与条同色
            }                                                                    // 结束判断
        }                                                                        // 结束强度绘制

        /**
         * 校验密码长度
         */
        function checkPwd(showEmpty) {                                           // 定义密码校验
            const value = pwdInput.value;                                        // 取密码

            if (!value) {                                                        // 为空
                if (showEmpty) setError(pwdInput, pwdError, '请输入密码');        // 需要时提示
                return false;                                                    // 不通过
            }                                                                    // 结束判断

            if (value.length < 6 || value.length > 16) {                         // 长度不在范围内
                setError(pwdInput, pwdError, '密码长度为 6-16 位');               // 提示长度
                return false;                                                    // 不通过
            }                                                                    // 结束判断

            setError(pwdInput, pwdError, '');                                    // 通过，清除提示
            return true;                                                         // 返回通过
        }                                                                        // 结束密码校验

        /**
         * 校验两次密码是否一致
         */
        function checkPwd2(showEmpty) {                                          // 定义确认密码校验
            const value = pwd2Input.value;                                       // 取确认密码

            if (!value) {                                                        // 为空
                if (showEmpty) setError(pwd2Input, pwd2Error, '请再次输入密码');  // 需要时提示
                return false;                                                    // 不通过
            }                                                                    // 结束判断

            if (value !== pwdInput.value) {                                      // 与上面不一致
                setError(pwd2Input, pwd2Error, '两次输入的密码不一致');            // 提示不一致
                return false;                                                    // 不通过
            }                                                                    // 结束判断

            setError(pwd2Input, pwd2Error, '');                                  // 通过
            return true;                                                         // 返回通过
        }                                                                        // 结束校验

        /**
         * 校验手机号格式
         */
        function checkPhone(showEmpty) {                                         // 定义手机号校验
            const value = phoneInput.value.trim();                               // 取手机号

            if (!value) {                                                        // 为空
                if (showEmpty) {                                                 // 需要提示时
                    setError(phoneInput, phoneError, '请输入手机号');             // 提示必填
                    phoneMark.textContent = '';                                  // 清掉标记
                }                                                                // 结束判断
                return false;                                                    // 不通过
            }                                                                    // 结束判断

            if (!/^1[3-9]\d{9}$/.test(value)) {                                  // 1 开头、第二位 3-9、共 11 位
                setError(phoneInput, phoneError, '请输入正确的 11 位手机号');      // 提示格式
                phoneMark.textContent = '✕';                                     // 显示叉
                phoneMark.className = 'field-mark mark-bad';                     // 红色样式
                return false;                                                    // 不通过
            }                                                                    // 结束判断

            setError(phoneInput, phoneError, '');                                // 通过
            phoneMark.textContent = '✓';                                          // 显示对勾
            phoneMark.className = 'field-mark mark-ok';                          // 绿色样式
            return true;                                                         // 返回通过
        }                                                                        // 结束校验

        // 实时校验：输入时轻量提示，失焦时完整校验
        userInput.addEventListener('input', function () { checkUser(false); });  // 输入时不弹空值提示
        userInput.addEventListener('blur', function () { checkUser(true); });    // 失焦时完整校验

        pwdInput.addEventListener('input', function () {                         // 密码输入时
            paintStrength();                                                     // 更新强度条
            checkPwd(false);                                                     // 顺带校验长度
            if (pwd2Input.value) checkPwd2(false);                               // 确认密码已填则同步比对
        });                                                                      // 结束监听
        pwdInput.addEventListener('blur', function () { checkPwd(true); });      // 失焦完整校验

        pwd2Input.addEventListener('input', function () { checkPwd2(false); });  // 确认密码输入时比对
        pwd2Input.addEventListener('blur', function () { checkPwd2(true); });    // 失焦完整校验

        phoneInput.addEventListener('input', function () {                       // 手机号输入时
            this.value = this.value.replace(/\D/g, '');                          // 只保留数字，防止输入法带入符号
            checkPhone(false);                                                   // 顺带校验格式
        });                                                                      // 结束监听
        phoneInput.addEventListener('blur', function () { checkPhone(true); });  // 失焦完整校验

        agreeBox.addEventListener('change', function () {                         // 勾选协议时
            if (this.checked) agreeError.textContent = '';                       // 勾上就清掉提示
        });                                                                      // 结束监听

        document.querySelector('.inline-link').addEventListener('click', function () {  // 点用户协议
            UI.toast('本作品为课程设计演示，不收集任何真实个人信息', 'info');       // 给出说明
        });                                                                      // 结束监听

        registerForm.addEventListener('submit', function (e) {                    // 提交注册
            e.preventDefault();                                                  // 阻止刷新

            const okUser = checkUser(true);                                      // 校用户名
            const okPwd = checkPwd(true);                                        // 校密码
            const okPwd2 = checkPwd2(true);                                      // 校确认密码
            const okPhone = checkPhone(true);                                    // 校手机号

            let okAgree = true;                                                  // 协议标记
            if (!agreeBox.checked) {                                             // 没勾协议
                agreeError.textContent = '请先阅读并同意用户协议';                  // 提示勾选
                okAgree = false;                                                 // 不通过
            } else {                                                             // 已勾选
                agreeError.textContent = '';                                     // 清除提示
            }                                                                    // 结束判断

            if (!okUser) { shake(userInput); userInput.focus(); return; }         // 用户名不过，聚焦并中断
            if (!okPwd) { shake(pwdInput); pwdInput.focus(); return; }            // 密码不过
            if (!okPwd2) { shake(pwd2Input); pwd2Input.focus(); return; }         // 确认密码不过
            if (!okPhone) { shake(phoneInput); phoneInput.focus(); return; }      // 手机号不过
            if (!okAgree) return;                                                // 协议不过

            const name = userInput.value.trim();                                 // 取用户名
            const pwd = pwdInput.value;                                          // 取密码
            const phone = phoneInput.value.trim();                               // 取手机号

            const result = Store.register(name, pwd, phone);                     // 写入本地用户表
            if (!result.ok) {                                                    // 失败（比如刚好重名）
                setError(userInput, userError, result.msg);                      // 提示到用户名下
                shake(userInput);                                                // 抖一下
                return;                                                          // 中断
            }                                                                    // 结束判断

            Store.login(name, pwd, true);                                        // 注册成功后直接登录
            UI.toast('注册成功，正在进入首页…', 'success');                        // 提示成功

            setTimeout(function () {                                             // 稍等让提示显示
                location.href = 'index.html';                                    // 跳首页
            }, 900);                                                             // 延迟 900ms
        });                                                                      // 结束提交监听

        paintStrength();                                                         // 初始化强度条
    }                                                                            // 结束注册分支
})();                                                                            // 立即执行
