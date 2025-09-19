<template>
    <div class="large-screen layout">
        <div class="layout-header">
            <div class="layout-top flex-between">
                <img class="layout-logo" src="@/assets/images/largeScreen/header/layout-logo.png" alt="" />
                <div class="layout-title flex-center">{{ title }}</div>
                <div class="layout-right flex-center">
                    <div class="layout-time">{{ layoutTime }}</div>
                    <div class="header-line"></div>
                    <img class="layout-back" src="@/assets/images/largeScreen/header/header-icon01.png" alt="" @click="goIndex" />
                    <!-- <img class="layout-weather" src="@/assets/images/largeScreen/header/header-weather.png" alt="" />
                    <img class="layout-temperature-icon" src="@/assets/images/largeScreen/header/header-temperature.png" alt="" />
                    <div class="layout-temperature">17℃</div> -->
                </div>
            </div>
            <div class="layout-navbar flex-center">
                <div class="navbar-item flex-center" :class="{ active: active == 1 }" @click="changeLayout(1)">智慧照明</div>
                <div class="navbar-item flex-center" :class="{ active: active == 2 }" @click="changeLayout(2)">智慧安防</div>
                <div class="navbar-item flex-center" :class="{ active: active == 3 }" @click="changeLayout(3)">智慧配电</div>
                <div class="navbar-item flex-center" :class="{ active: active == 4 }" @click="changeLayout(4)">智慧消防</div>
            </div>
        </div>
        <div class="layout-main">
            <!-- 智慧照明 -->
            <lightValue v-if="active == 1"></lightValue>
            <!-- 智慧安防 -->
            <securityValue v-else-if="active == 2"></securityValue>
            <!-- 智慧配电-->
            <electricValue v-else-if="active == 3"></electricValue>
            <!-- 智慧消防 -->
            <fireValue v-else-if="active == 4"></fireValue>
            <!-- 主驾驶仓-->
            <masterValue v-else></masterValue>
        </div>
    </div>
</template>

<script>
import masterValue from './master.vue';
import lightValue from './light.vue';
import securityValue from './security.vue';
import electricValue from './electric.vue';
import fireValue from './fire.vue';
import moment from 'moment';
export default {
    name: 'largeScreenLayout',
    components: {
        masterValue,
        lightValue,
        securityValue,
        electricValue,
        fireValue,
    },
    data() {
        return {
            active: null,
            layoutTime: '',
            setInter: null,
            title: '宝临防爆CIS云盾智能系统',
        };
    },
    watch: {
        active() {
            if (this.active == 1) {
                this.title = '智慧照明';
            } else if (this.active == 2) {
                this.title = '智慧安防';
            } else if (this.active == 3) {
                this.title = '智慧配电';
            } else if (this.active == 4) {
                this.title = '智慧消防';
            } else {
                this.title = '宝临防爆CIS云盾智能系统';
            }
        },
    },
    methods: {
        changeLayout(index) {
            if (this.active == index) {
                this.active = null;
            } else {
                this.active = index;
            }
        },
        goIndex() {
            this.$router.push('/index');
        },
    },
    created() {
        if (this.$route.query.active) {
            this.active = this.$route.query.active;
        }
    },
    mounted() {
        this.layoutTime = moment(new Date()).format('YYYY-MM-DD HH:mm:ss');
        this.setInter = setInterval(() => {
            this.layoutTime = moment(new Date()).format('YYYY-MM-DD HH:mm:ss');
        }, 1000);
    },
    beforeDestroy() {
        clearInterval(this.setInter);
    },
};
</script>

<style lang="scss">
#app .large-screen.layout {
    width: 100vw;
    height: 100vh;
    position: relative;
    background: url('../../assets/images/largeScreen/layout-bg.png') no-repeat 100% 100% / 100% 100%;

    .layout-header {
        width: 100%;
        height: 107px;
        box-sizing: border-box;
        padding: 0 20px;
        background: url('../../assets/images/largeScreen/header/header-bg.png') no-repeat;
        background-position-x: 100%;
        background-size: 100%;
        .layout-top {
            width: 100%;
            height: 60px;
            font-family: 'yanfan-huakang';
            .layout-logo {
                height: 24px;
            }
            .layout-title {
                font-size: 24px;
                background: -webkit-linear-gradient(#acddff, #ffffff);
                -webkit-background-clip: text;
                -webkit-text-fill-color: transparent;
                background-clip: text; // 背景仅作用于文字区域
                color: transparent;
                letter-spacing: 1px;
                font-family: 'yanfan-xiehei';
                font-weight: 900;
                margin: 0 100px;
            }

            .layout-right {
                font-family: 'yanfan-ysbth';
                width: 360px;
                .layout-time {
                    font-size: 13.5px;
                    font-weight: 400;
                    color: #cdd6e3;
                    letter-spacing: 3px;
                    white-space: nowrap;
                    text-shadow: 0px 0px 1px #ace5ff;
                }

                .header-line {
                    width: 2px;
                    height: 27px;
                    opacity: 0.35;
                    background: #9ec5e7;
                    margin: 0 20px;
                }

                .layout-weather {
                    width: 28px;
                    height: 28px;
                    margin-left: 42px;
                    margin-right: 25px;
                }
                .layout-back {
                    width: 36px;
                    height: 36px;
                }
                .layout-temperature-icon {
                    width: 12px;
                    height: 22px;
                    margin-right: 10px;
                }

                .layout-temperature {
                    font-size: 17.25px;
                    text-align: left;
                    font-weight: 400;
                    color: #cdd6e3;
                    letter-spacing: 3px;
                    text-shadow: 0px 0px 1px #ace5ff;
                }
            }
        }
        .layout-navbar {
            box-sizing: border-box;
            justify-content: flex-start;
            padding: 0 5px;
            height: 47px;
            .navbar-item {
                width: 100px;
                height: 32px;
                font-size: 13.5px;
                color: #d4e5fb;
                cursor: pointer;
                font-weight: 400;
                letter-spacing: 2px;
                background: url('../../assets/images/largeScreen/header/navbar-bg.png') no-repeat 100% 100% / 100% 100%;
                font-family: 'Source Han Sans CN';
                margin-left: 20px;
                &:first-child {
                    margin-left: 0px;
                }
                &:nth-child(6) {
                    margin-left: auto;
                }
                &.active {
                    background: url('../../assets/images/largeScreen/header/navbar-bg-active.png') no-repeat 100% 100% / 100% 100%;
                    color: #fff;
                }
            }
        }
    }

    .layout-main {
        height: calc(100% - 107px);
        box-sizing: border-box;
        padding: 0 25px 25px;
    }

    .layout-bg {
        width: 100%;
        height: 100%;
        position: absolute;
        top: 0;
        left: 0;
        z-index: 1;
    }
}
</style>
