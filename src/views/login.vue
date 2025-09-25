<template>
    <div class="login">
        <el-row>
            <el-col :xs="24">
                <div class="tabs-login">
                    <h3 class="title">
                        <img alt="" src="@/assets/logo/login-top.png" />
                    </h3>
                    <el-tabs v-model="activeName" class="tabs" @tab-click="handleClick(activeName)">
                        <el-tab-pane :label="$t('login.989807-1')" name="first">
                            <el-form ref="loginForm" :model="loginForm" :rules="loginRules" class="login-form">
                                <el-form-item v-if="loginForm.bindId != null && false">
                                    <div class="alert-box-wrap">
                                        <div v-if="loginForm.bindId != null" class="alert-message-wrap">
                                            <i class="el-icon-warning" />
                                            {{ $t('login.989807-10') }}
                                        </div>
                                        <el-row>
                                            <el-col :span="10.5">
                                                <div v-if="loginForm.bindId != null" class="alert-message-wrap">
                                                    {{ $t('login.989807-11') }}
                                                </div>
                                            </el-col>
                                            <router-link
                                                v-if="loginForm.bindId != null"
                                                :to="{ path: '/register', query: this.$route.query }"
                                                style="margin-left: 10px; font-size: 14px; font-family: '微软雅黑'; color: rgba(41, 96, 197, 0.856)"
                                            >
                                                {{ $t('login.989807-12') }}
                                            </router-link>
                                        </el-row>
                                    </div>
                                </el-form-item>
                                <div style="margin-bottom: 10px; font-size: 14px; font-family: '微软雅黑'; color: #000000">
                                    {{ $t('login.989807-33') }}
                                </div>
                                <el-form-item prop="username">
                                    <el-input v-model="loginForm.username" type="text" auto-complete="off" :placeholder="$t('login.989807-4')">
                                        <svg-icon slot="prefix" icon-class="user" class="input-icon" />
                                    </el-input>
                                </el-form-item>
                                <el-form-item prop="password">
                                    <el-input v-model="loginForm.password" type="password" auto-complete="off" :placeholder="$t('login.989807-5')" @keyup.enter.native="handleLogin">
                                        <svg-icon slot="prefix" icon-class="password" class="input-icon" />
                                    </el-input>
                                </el-form-item>
                                <el-form-item v-if="captchaOnOff" prop="code">
                                    <el-input v-model="loginForm.code" :placeholder="$t('login.989807-6')" auto-complete="off" style="width: 66%" type="text" @keyup.enter.native="handleLogin">
                                        <svg-icon slot="prefix" icon-class="smscode" class="input-icon" />
                                    </el-input>
                                    <div class="login-code">
                                        <img :src="codeUrl" style="float: right" @click="getCode" />
                                    </div>
                                </el-form-item>

                                <el-form-item style="margin: 5px 0">
                                    <el-row>
                                        <el-checkbox v-model="loginForm.rememberMe" style="color: #000000">
                                            {{ $t('login.989807-7') }}
                                        </el-checkbox>
                                        <el-button v-if="loginForm.bindId == null" :wxloading="loading" style="color: #13ce66; margin-left: 15px" type="text" @click.native.prevent="weChatLogin">
                                            <svg-icon icon-class="wechat" />
                                            微信登录
                                        </el-button>

                                        <template v-if="false">
                                            <router-link v-if="!bindAccount" :to="{ path: '/register', query: this.$route.query }" style="float: right; font-size: 14px">注册账号</router-link>
                                            <router-link v-else :to="{ path: '/register', query: this.$route.query }" style="float: right">注册绑定账号</router-link>
                                        </template>
                                    </el-row>
                                </el-form-item>

                                <el-form-item style="width: 100%">
                                    <div style="margin-bottom: 10px">
                                        <el-button v-if="!bindAccount" :loading="loading" type="primary" style="width: 100%" @click.native.prevent="handleLogin">
                                            <span v-if="!loading">{{ $t('login.989807-3') }}</span>
                                            <span v-else>{{ $t('login.989807-13') }}</span>
                                        </el-button>
                                        <el-button v-else :loading="loading" type="primary" style="width: 100%" @click.native.prevent="handleBind">
                                            <span v-if="!loading">{{ $t('login.989807-15') }}</span>
                                            <span v-else>{{ $t('login.989807-16') }}</span>
                                        </el-button>
                                    </div>
                                </el-form-item>
                            </el-form>
                        </el-tab-pane>
                        <!--                    <el-tab-pane label="用户注册" name="yhzc">-->
                        <!--                      <el-form ref="registerForm" :model="registerForm" :rules="registerRules" class="login-form">-->
                        <!--                        <el-form-item prop="username">-->
                        <!--                          <el-input v-model="registerForm.username" auto-complete="off" placeholder="请输入账号"-->
                        <!--                                    type="text">-->
                        <!--                            <svg-icon slot="prefix" class="input-icon" icon-class="user"/>-->
                        <!--                          </el-input>-->
                        <!--                        </el-form-item>-->
                        <!--                        <el-form-item prop="phonenumber">-->
                        <!--                          <el-input v-model="registerForm.phonenumber" auto-complete="off" placeholder="请输入手机号码"-->
                        <!--                                    type="text"-->
                        <!--                                    @keyup.enter.native="submitForm">-->
                        <!--                            <svg-icon slot="prefix" class="input-icon" icon-class="phone"/>-->
                        <!--                          </el-input>-->
                        <!--                        </el-form-item>-->
                        <!--                        <el-form-item prop="password">-->
                        <!--                          <el-input v-model="registerForm.password" auto-complete="off" placeholder="请输入密码"-->
                        <!--                                    type="password"-->
                        <!--                                    @keyup.enter.native="submitForm">-->
                        <!--                            <svg-icon slot="prefix" class="input-icon" icon-class="password"/>-->
                        <!--                          </el-input>-->
                        <!--                        </el-form-item>-->
                        <!--                        <el-form-item prop="password">-->
                        <!--                          <el-input v-model="passwords" auto-complete="off" placeholder="请再次输入密码"-->
                        <!--                                    type="password"-->
                        <!--                                    @keyup.enter.native="submitForm">-->
                        <!--                            <svg-icon slot="prefix" class="input-icon" icon-class="password"/>-->
                        <!--                          </el-input>-->
                        <!--                        </el-form-item>-->
                        <!--                        <el-form-item v-if="captchaOnOff" prop="code">-->
                        <!--                          <el-input-->
                        <!--                              v-model="registerForm.code" auto-complete="off" placeholder="验证码" style="width: 66%;"-->
                        <!--                              type="text" @keyup.enter.native="submitForm">-->
                        <!--                            <svg-icon slot="prefix" class="input-icon" icon-class="smscode"/>-->
                        <!--                          </el-input>-->
                        <!--                          <div class="login-code">-->
                        <!--                            <img :src="codeUrlregister" style="float:right" @click="getCode"/>-->
                        <!--                          </div>-->
                        <!--                        </el-form-item>-->

                        <!--                        <el-form-item style="width: 100%">-->
                        <!--                          <div style="margin-bottom: 10px">-->
                        <!--                            <el-button :loading="loading" style="width: 100%" type="primary"-->
                        <!--                                       @click="submitForm()">-->
                        <!--                              <span v-if="!loading">注 册</span>-->
                        <!--                              <span v-else>注 册 中...</span>-->
                        <!--                            </el-button>-->
                        <!--                          </div>-->
                        <!--                        </el-form-item>-->
                        <!--                      </el-form>-->
                        <!--                    </el-tab-pane>-->
                        <el-tab-pane :label="$t('login.989807-2')" name="second">
                            <el-form ref="smsLoginForm" :model="smsLoginForm" :rules="smsRules" class="login-form">
                                <el-form-item></el-form-item>
                                <el-form-item prop="phonenumber">
                                    <el-input v-model="smsLoginForm.phonenumber" type="text" auto-complete="off" :placeholder="$t('login.989807-8')" @input="validatePhoneNumber">
                                        <svg-icon slot="prefix" icon-class="phone" class="input-icon" />
                                        <span v-if="isPhoneValid">{{ $t('login.989807-17') }}</span>
                                    </el-input>
                                </el-form-item>
                                <el-form-item prop="smsCode">
                                    <el-input v-model="smsLoginForm.smsCode" auto-complete="off" :placeholder="$t('login.989807-9')" type="text" style="width: 66%">
                                        <svg-icon slot="prefix" icon-class="smscode" class="input-icon" />
                                    </el-input>

                                    <div class="login-code">
                                        <el-button :disabled="this.smsLoginForm.phonenumber == '' || isDisabled" slot="append" style="float: right" type="success" @click.prevent="getSmsCode()">
                                            {{ buttonText }}
                                        </el-button>
                                    </div>
                                </el-form-item>
                                <el-form-item style="width: 100%">
                                    <div style="margin-bottom: 10px">
                                        <el-button type="primary" style="width: 100%" :smsLoading="loading" @click.native.prevent="handleSmsLogin">
                                            <span v-if="!loading">{{ $t('login.989807-3') }}</span>
                                            <span v-else>{{ $t('login.989807-13') }}</span>
                                        </el-button>
                                    </div>
                                </el-form-item>
                            </el-form>
                        </el-tab-pane>
                    </el-tabs>
                </div>
            </el-col>
        </el-row>
        <!--  底部  -->
        <div class="el-login-footer">
            <span>
                Copyright © 2023-2024
<!--                <a href="https://yanfankeji.com" target="_blank">宝临防爆</a>-->
                <a target="_blank">宝临防爆</a>
                All Rights Reserved.
            </span>
        </div>
    </div>
</template>

<script>
import 'element-ui/lib/theme-chalk/display.css';
import logo from '@/assets/logo/logo.png';
import { bindLogin, checkBindId, getCodeImg, getErrorMsg, getSmsLoginCaptcha, register, smsLogin, socialLogin } from '@/api/login';
import Cookies from 'js-cookie';
import { decrypt, encrypt } from '@/utils/jsencrypt';
import { setToken } from '@/utils/auth';
import Template from './notify/template/index.vue';
import '@riophae/vue-treeselect/dist/vue-treeselect.css';

export default {
    name: 'Login',
    components: { Template },
    data() {
        return {
            logo,
            codeUrl: '',
            codeUrlregister: '',
            loginForm: {
                username: '',
                password: '',
                rememberMe: false,
                code: '',
                uuid: '',
                bindId: '',
            },
            smsLoginForm: {
                phonenumber: '',
                smsCode: '',
                sourceType: 1,
            },
            //用户注册传递参数
            registerForm: {
                username: undefined,
                password: undefined,
                code: undefined,
                phonenumber: undefined,
                uuid: undefined,
            },
            //用户注册确认两次密码是否正确
            passwords: undefined,
            smsLoading: false,
            activeName: 'first',
            isPhoneValid: true, // 标记手机号码是否有效
            isDisabled: false, // 控制按钮状态
            countdownTimer: null, // 倒计时器对象
            buttonText: this.$t('login.989807-27'), // 按钮文本
            remainingSeconds: 60, // 剩余秒数
            waitTime: 61, // 获取验证码按钮失效时间
            loginRules: {
                username: [
                    {
                        required: true,
                        trigger: 'blur',
                        message: this.$t('login.989807-20'),
                    },
                ],
                password: [
                    {
                        required: true,
                        trigger: 'blur',
                        message: this.$t('login.989807-21'),
                    },
                ],
                code: [
                    {
                        required: true,
                        trigger: 'change',
                        message: this.$t('login.989807-22'),
                    },
                ],
            },
            smsRules: {
                phonenumber: [
                    { required: true, message: this.$t('login.989807-23'), trigger: 'blur' },
                    {
                        pattern: /^1[3|4|5|6|7|8|9][0-9]\d{8}$/,
                        message: this.$t('login.989807-24'),
                        trigger: 'blur',
                    },
                ],
                smsCode: [
                    {
                        required: true,
                        trigger: 'change',
                        message: this.$t('login.989807-25'),
                    },
                ],
            },
            registerRules: {
                username: [
                    {
                        required: true,
                        trigger: 'blur',
                        message: '请输入您的账号',
                    },
                ],
                password: [
                    {
                        required: true,
                        trigger: 'blur',
                        message: '请输入您的密码',
                    },
                ],
                phonenumber: [
                    { required: true, message: '手机号码不能为空', trigger: 'blur' },
                    {
                        pattern: /^1[3|4|5|6|7|8|9][0-9]\d{8}$/,
                        message: '请输入正确的手机号码',
                        trigger: 'blur',
                    },
                ],
                code: [
                    {
                        required: true,
                        trigger: 'change',
                        message: '请输入验证码',
                    },
                ],
            },
            loading: false,
            // 验证码开关
            captchaOnOff: true,
            bindAccount: false,
            // 注册开关
            register: true,
            redirect: undefined,
            fullLoading: null,
        };
    },
    watch: {
        $route: {
            handler: function (route) {
                this.redirect = route.query && route.query.redirect;
            },
            immediate: true,
        },
    },
    created() {
        const loginId = this.$route.query.loginId;
        console.log(this.$route.query);
        if (loginId === undefined || loginId === null) {
            this.checkBind();
            this.getCode();
            this.checkErrorMsg();
            this.getCookie();
        } else {
            this.redirectSocialLogin(loginId);
        }
    },
    beforeDestroy() {
        if (this.fullLoading) {
            this.fullLoading.close();
        }
    },
    methods: {
        handleClick(tab) {
            if (tab == 'first') {
                this.loading = false;
                if (this.captchaOnOff) {
                    this.loading = false;
                    this.getCode();
                }
            }
            if (tab == 'yhzc') {
                this.loading = false;
                if (this.captchaOnOff) {
                    this.loading = false;
                    this.getCoderegister();
                }
            }
        },
        //用户注册
        submitForm() {
            this.$refs.registerForm.validate(() => {
                this.loading = true;
                if (this.passwords != this.registerForm.password) {
                    this.$message.error('两次密码不同');
                    this.passwords = undefined;
                    this.registerForm = {};
                    this.loading = false;
                    if (this.captchaOnOff) {
                        this.loading = false;
                        this.getCoderegister();
                    }
                    return;
                }
                register(this.registerForm)
                    .then((res) => {
                        this.$message.success('注册成功，请登录');
                        //注册成功后面
                        this.loginForm.username = this.registerForm.username;
                        this.loginForm.password = this.registerForm.password;
                        this.activeName = 'first';
                        this.passwords = undefined;
                        this.registerForm = {};
                        this.handleClick(this.activeName);
                    })
                    .catch(() => {
                        this.loading = false;
                        if (this.captchaOnOff) {
                            this.loading = false;
                            this.getCoderegister();
                        }
                    });
            });
        },
        redirectSocialLogin() {
            const query = this.$route.query;
            const loginId = query.loginId;
            this.fullLoading = this.$loading({
                lock: true,
                text: '正在拼命加载中...',
                spinner: 'el-icon-loading',
                background: 'rgba(0, 0, 0, 0.7)',
            });
            socialLogin(loginId)
                .then((res) => {
                    // 保存token
                    this.loading = true;
                    setToken(res.token);
                    this.$router
                        .push({
                            path: this.redirect || '/',
                        })
                        .catch(() => {});
                    if (this.captchaOnOff) {
                        this.getCode();
                        this.loading = false;
                    }
                })
                .catch((error) => {
                    this.fullLoading.close();
                    if (this.captchaOnOff) {
                        this.getCode();
                        this.loading = false;
                    }
                });
        },
        checkBind() {
            const query = this.$route.query;
            const bindId = query.bindId;
            if (bindId === undefined || bindId === null) {
                this.bindAccount = false;
            } else {
                this.bindAccount = true;
                checkBindId(bindId).then((res) => {
                    this.bindAccount = res.bindAccount === undefined ? true : res.bindAccount;
                    if (this.bindAccount) {
                        this.loginForm.bindId = bindId;
                    } else {
                        this.loginForm.bindId = '';
                        this.$router.push({
                            query: {},
                        });
                    }
                });
            }
        },
        checkErrorMsg() {
            const errorId = this.$route.query.errorId;
            if (errorId !== undefined && errorId !== null) {
                getErrorMsg(errorId)
                    .then((res) => {})
                    .catch((err) => {
                        this.$router.push({ query: {} });
                        console.log(err);
                    });
            }
        },
        getCode() {
            getCodeImg().then((res) => {
                this.captchaOnOff = res.captchaOnOff === undefined ? true : res.captchaOnOff;
                if (this.captchaOnOff) {
                    this.codeUrl = 'data:image/gif;base64,' + res.img;
                    this.loginForm.uuid = res.uuid;
                }
            });
        },
        getCoderegister() {
            getCodeImg().then((res) => {
                console.log(res);
                this.captchaOnOff = res.captchaOnOff === undefined ? true : res.captchaOnOff;
                if (this.captchaOnOff) {
                    this.codeUrlregister = 'data:image/gif;base64,' + res.img;
                    this.registerForm.uuid = res.uuid;
                }
            });
        },
        getCookie() {
            const username = Cookies.get('username');
            const password = Cookies.get('password');
            const rememberMe = Cookies.get('rememberMe');
            const loginId = Cookies.get('loginId');
            this.loginForm = {
                username: username === undefined ? this.loginForm.username : username,
                password: password === undefined ? this.loginForm.password : decrypt(password),
                rememberMe: rememberMe === undefined ? false : Boolean(rememberMe),
                loginId: loginId === undefined ? this.loginForm.loginId : loginId,
            };
        },
        qqLogin() {
            window.location.href = 'http://localhost:8080/auth/render/qq';
        },
        weChatLogin() {
            const baseURL = process.env.VUE_APP_BASE_API;
            window.location.href = baseURL + '/auth/render/wechat_open_web';
        },
        //验证电话号码
        validatePhoneNumber(number) {
            const regExp = /^1[3456789]\d{9}$/; // 使用正则表达式进行校验
            return regExp.test(number);
        },
        //获取短信验证码
        getSmsCode() {
            if (this.validatePhoneNumber(this.smsLoginForm.phonenumber)) {
                getSmsLoginCaptcha(this.smsLoginForm.phonenumber).then((res) => {
                    if (res.code == 200) {
                        this.$message({
                            type: 'success',
                            message: this.$t('login.989807-26'),
                        });
                        this.countdownTimer = setInterval(() => {
                            if (this.remainingSeconds > 0) {
                                this.remainingSeconds--;
                                this.buttonText = `${this.remainingSeconds}秒后获取`;
                            } else {
                                clearInterval(this.countdownTimer);
                                this.buttonText = this.$t('login.989807-27');
                                this.isDisabled = false;
                            }
                        }, 1000);
                        this.isDisabled = true;
                    } else {
                        this.$message({
                            type: 'warning',
                            message: this.$t('login.989807-28'),
                        });
                    }
                });
            } else {
                this.$message({
                    type: 'warning',
                    message: this.$t('login.989807-29'),
                });
            }
        },
        //短信登录操作
        handleSmsLogin() {
            this.$refs.smsLoginForm.validate((valid) => {
                if (valid) {
                    this.smsLoading = true;
                    smsLogin(this.smsLoginForm).then((res) => {
                        setToken(res.data);
                        this.$router
                            .push({
                                path: '/',
                            })
                            .catch(() => {});
                    });
                }
            });
        },
        handleBind() {
            this.$refs.loginForm.validate((valid) => {
                if (valid) {
                    this.loading = true;
                    if (this.loginForm.rememberMe) {
                        Cookies.set('username', this.loginForm.username, {
                            expires: 30,
                        });
                        Cookies.set('password', encrypt(this.loginForm.password), {
                            expires: 30,
                        });
                        Cookies.set('rememberMe', this.loginForm.rememberMe, {
                            expires: 30,
                        });
                    } else {
                        Cookies.remove('username');
                        Cookies.remove('password');
                        Cookies.remove('rememberMe');
                    }
                    this.loginForm.bindId = this.$route.query.bindId;
                    bindLogin(this.loginForm)
                        .then((res) => {
                            // 保存token
                            setToken(res.token);
                            this.$router
                                .push({
                                    path: '/largeScreen',
                                })
                                .catch(() => {});
                        })
                        .catch(() => {
                            this.loading = false;
                            if (this.captchaOnOff) {
                                this.loading = false;
                                this.getCode();
                            }
                        });
                }
            });
        },
        handleLogin() {
            this.$refs.loginForm.validate((valid) => {
                if (valid) {
                    this.loading = true;
                    if (this.loginForm.rememberMe) {
                        Cookies.set('username', this.loginForm.username, {
                            expires: 30,
                        });
                        Cookies.set('password', encrypt(this.loginForm.password), {
                            expires: 30,
                        });
                        Cookies.set('rememberMe', this.loginForm.rememberMe, {
                            expires: 30,
                        });
                    } else {
                        Cookies.remove('username');
                        Cookies.remove('password');
                        Cookies.remove('rememberMe');
                    }
                    this.$store
                        .dispatch('Login', this.loginForm)
                        .then(() => {
                            this.$router
                                .push({
                                    path: '/preview',
                                })
                                .catch(() => {});
                        })
                        .catch(() => {
                            this.loading = false;
                            if (this.captchaOnOff) {
                                this.getCode();
                            }
                        });
                }
            });
        },
    },
};
</script>

<style lang="scss" scoped>
.login {
    height: 100%;
    overflow: hidden;
    background-image: url('../assets/images/bg-img2.png');
    background-repeat: no-repeat;
    background-size: cover;
    display: flex;
    align-items: center;
    justify-content: center;
}

.tabs {
    //width: 400px;
    border-bottom: none;
    // border: solid white 1px;
    box-shadow: none !important;
    color: #000000;
}

.tabs .el-tabs__nav {
    box-shadow: none !important;
    text-decoration: none;
    /* 设置导航栏背景颜色 */
}

/*去掉tabs底部的下划线*/
.el-tabs__nav-wrap::after {
    position: static !important;
}

.tabs .el-tabs__item {
    font-size: 20px;
    /* 设置字体大小 */
    border: none;
    /* 去除默认边框 */
    color: #040404;
}

.el-tabs__item:hover {
    cursor: pointer;
}

.el-tabs__item.is-active,
.el-tabs__item:hover {
    color: #1890ff;
}

.tabs-login {
    margin: 20px 80%;
    z-index: 1000;
    width: 440px;
    border-radius: 10px;
    background-color: rgba(255, 255, 255);
    padding: 20px 45px;
}

.login-form {
    margin: 10px 0 0 0;
    z-index: 1000;
    max-width: 350px;

    input {
        height: 38px;
        color: #000000;
    }

    .input-icon {
        height: 39px;
        width: 14px;
        margin-left: 2px;
        color: #0f73ee;
    }
}

.login-code {
    width: 33%;
    float: right;

    img {
        cursor: pointer;
        vertical-align: middle;
        border-radius: 3px;
        height: 38px;
    }
}

.el-login-footer {
    height: 40px;
    line-height: 40px;
    position: fixed;
    bottom: 0;
    width: 100%;
    text-align: center;
    color: white;
    font-family: Arial;
    font-size: 12px;
    letter-spacing: 1px;
}

.alert-box-wrap {
    border: 1px solid #f78e21;

    .alert-message-wrap {
        font-size: 14px;
        font-family: '微软雅黑';
        color: rgba(197, 41, 41, 0.856);
        margin-left: 10px;
    }
}
</style>
