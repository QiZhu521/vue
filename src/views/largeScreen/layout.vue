<template>
    <div class="large-screen layout"
         :style="{ backgroundImage: `url(${currentBgImage})` ,backgroundRepeat: 'no-repeat',backgroundSize: '100% 100%', backgroundPosition: '100% 100%'}">
        <div class="layout-header">
            <div class="layout-top flex-between">
                <div class="layout-left flex-center">
                    <img class="layout-logo" src="@/assets/images/largeScreen/header/layout-logo.png" alt="" />
                    <div class="layout-logo-title">{{ companyName }}</div>
                </div>

                <div class="layout-title flex-center">{{ title }}</div>
                <div class="layout-right flex-center">
                    <div  v-if="active !=9" class="layout-time">{{ layoutTime }}</div>
                    <div class="header-line"></div>
                    <el-tooltip   class="item" effect="light" content="前往主看板" placement="bottom-start">
                        <img class="layout-back" src="@/assets/images/largeScreen/header/header-icon03.png" alt="" @click="goBoard" />
                    </el-tooltip>
                    <el-tooltip  class="item" effect="light" content="返回预览" placement="bottom-start">
                        <img class="layout-back" src="@/assets/images/largeScreen/header/header-icon02.png" alt="" @click="goPreview" />
                    </el-tooltip>
                    <el-tooltip  class="item" effect="light" content="返回首页" placement="bottom-start">
                        <img class="layout-back" src="@/assets/images/largeScreen/header/header-icon01.png" alt="" @click="goIndex" />
                    </el-tooltip>
                </div>
            </div>
            <div  class="layout-navbar flex-center">
                <div class="navbar-item flex-center" :class="{ active: active == 1 }" @click="changeLayout(1)">智慧照明</div>
                <div class="navbar-item flex-center" :class="{ active: active == 2 }" @click="changeLayout(2)">智慧安防</div>
                <div class="navbar-item flex-center" :class="{ active: active == 3 }" @click="changeLayout(3)">智慧配电</div>
                <div class="navbar-item flex-center" :class="{ active: active == 4 }" @click="changeLayout(4)">智慧消防</div>
                <div class="navbar-item flex-center" :class="{ active: active == 9 }" @click="changeLayout(9)">实验室</div>
                <div style="width:42%"></div>
                <div class="navbar-item flex-center" :class="{ active: active == 5 }" @click="changeLayout(5)">照明看板</div>
                <div class="navbar-item flex-center" :class="{ active: active == 8 }" @click="changeLayout(8)">安防看板</div>
                <div class="navbar-item flex-center" :class="{ active: active == 6 }" @click="changeLayout(6)">配电看板</div>
                <div class="navbar-item flex-center" :class="{ active: active == 7 }" @click="changeLayout(7)">消防看板</div>
            </div>
        </div>
        <div class="layout-main">
            <!-- 智慧照明 -->
            <lightValue v-if="active == 1" ref="light"></lightValue>
            <!-- 智慧安防 -->
            <securityValue v-else-if="active == 2" ref="security"></securityValue>
            <!-- 智慧配电-->
            <electricValue v-else-if="active == 3" ref="electric"></electricValue>
            <!-- 智慧消防 -->
            <fireValue v-else-if="active == 4" ref="fire"></fireValue>
            <!-- 智慧照明看板 -->
            <lightBoardVue v-else-if="active == 5" ref="lightBoard"></lightBoardVue>
            <!-- 智慧配电看板 -->
            <electricBoardVue v-else-if="active == 6" ref="electricBoard"></electricBoardVue>
            <!-- 智慧消防看板 -->
            <fireBoardVue v-else-if="active == 7" ref="fireBoard"></fireBoardVue>
            <!-- 智慧消防看板 -->
            <securityBoardVue v-else-if="active == 8" ref="securityBoard"></securityBoardVue>
            <!-- 智慧实验室 -->
            <laboratoryVue v-else-if="active == 9" ref="laboratory"></laboratoryVue>
            <!-- 主驾驶仓-->
            <masterValue v-else ref="master"></masterValue>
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
import lightBoardVue from './lightBoard.vue';
import electricBoardVue from './electricBoard.vue';
import fireBoardVue from './fireBoard.vue';
import securityBoardVue from './securityBoard.vue';
import laboratoryVue from './laboratory.vue';
export default {
    name: 'largeScreenLayout',
    components: {
        masterValue,
        lightValue,
        securityValue,
        electricValue,
        fireValue,
        lightBoardVue,
        electricBoardVue,
        fireBoardVue,
        securityBoardVue,
        laboratoryVue,
    },
    data() {
        return {
            active: null,
            layoutTime: '',
            setInter: null,
            companyName: '宝临防爆CIS云盾智能系统',
            title: '宝临防爆CIS云盾智能系统',
            currentBgImage: require('../../assets/images/largeScreen/lay.png')
        };
    },
    watch: {
        active() {
            if (this.active == 1) {
                this.title = '智慧照明';
                this.currentBgImage= require('../../assets/images/largeScreen/light.png');
            } else if (this.active == 2) {
                this.title = '智慧安防';
                this.currentBgImage= require('../../assets/images/largeScreen/security.png');
            } else if (this.active == 3) {
                this.title = '智慧配电';
                this.currentBgImage= require('../../assets/images/largeScreen/electric.png');
            } else if (this.active == 4) {
                this.title = '智慧消防';
                this.currentBgImage= require('../../assets/images/largeScreen/fire.png');
            } else if (this.active == 5) {
                this.title = '智慧照明数据看板';
                this.currentBgImage= null;
            } else if (this.active == 6) {
                this.title = '智慧配电数据看板';
                this.currentBgImage= null;
            } else if (this.active == 7) {
                this.title = '智慧消防数据看板';
                this.currentBgImage= null;
            } else if (this.active == 8) {
                this.title = '智慧安防数据看板';
                this.currentBgImage= null;
            }else if (this.active == 9) {
                this.title = 'CNAS认可实验中心看板';
                // this.currentBgImage=require('../../assets/images/largeScreen/laboratory.png')
                this.currentBgImage= null;
            } else {
                this.title = '宝临防爆CIS云盾智能系统';
                this.currentBgImage= require('../../assets/images/largeScreen/lay.png');
            }
        },
    },
    computed: {
        // backgroundStyle() {
        //     return {
        //         backgroundImage: `url(${this.currentBgImage})`,
        //         backgroundRepeat: 'no-repeat',
        //         backgroundSize: '100% 100%',
        //         backgroundPosition: '100% 100%'
        //     }
        // }
    },
    methods: {
        changeLayout(index) {
            // if (this.active == index) {
            //     this.active = null;
            // } else {
                this.active = index;
            // }
        },
        goIndex() {
            this.$router.push('/index');
        },
        goPreview() {
            this.$router.push('/preview');
        },
        goBoard() {
            this.active = null;
            // window.location.reload();
        },
        resize() {
            const scrollView = document.querySelector('.large-screen.layout'); // app-main的宽高
            var widthValue = document.body.clientWidth / 1920; // 缩放比例计算
            var heightValue = document.body.clientHeight / 1080; // 缩放比例计算
            // console.log('widthValue', widthValue, heightValue);
            scrollView.style.transform = `scale(${widthValue},${heightValue})`;
            scrollView.style.transformOrigin = `0 0`;
            scrollView.style.width = '1920px';
            scrollView.style.height = '1080px';
            if (this.active == 1) {
                this.$refs['light'].resize();
            } else if (this.active == 2) {
                this.$refs['security'].resize();
            } else if (this.active == 3) {
                this.$refs['electric'].resize();
            } else if (this.active == 4) {
                this.$refs['fire'].resize();
            } else if (this.active == 5) {
                this.$refs['lightBoard'].resize();
            } else if (this.active == 6) {
                this.$refs['electricBoard'].resize();
            } else if (this.active == 7) {
                this.$refs['fireBoard'].resize();
            } else if (this.active == 8) {
                this.$refs['securityBoard'].resize();
            } else if (this.active == 9) {
                this.$refs['laboratory'].resize();
            } else {
                this.$refs['master'].resize();
            }
        },
    },
    created() {
        if (this.$route.query.active) {
            this.active = this.$route.query.active;
        }
    },
    mounted() {
        this.layoutTime = moment(new Date()).format('YYYY-MM-DD HH:mm:ss');
        this.resize();
        this.setInter = setInterval(() => {
            this.layoutTime = moment(new Date()).format('YYYY-MM-DD HH:mm:ss');
            this.resize();
        }, 1000);
    },
    beforeDestroy() {
        clearInterval(this.setInter);
    },
};
</script>

<style lang="scss" scoped>
#app .large-screen.layout {
    width: 100vw;
    height: 100vh;
    position: relative;
    //background: url('../../assets/images/largeScreen/layout-bg.png') no-repeat 100% 100% / 100% 100%;
    // background: url('../../assets/images/largeScreen/lay.png') no-repeat 100% 100% / 100% 100%;
    &:has(.layout-board) {
        background: #152950;
    }
    .box-title {
        font-family: 'yanfan-xiehei';
    }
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
            .layout-left {
                width: 466px;
                justify-content: flex-start;
                .layout-logo {
                    height: 24px;
                    margin-right: 5px;
                }
                .layout-logo-title {
                    height: 24px;
                    line-height: 24px;
                    font-size: 28px;
                    color: #f6f9fe;
                    text-shadow: 2px 3px 1px rgba(22, 22, 19, 0.27);
                    font-family: 'yanfan-ysbth';
                }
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
                width: 466px;
                .layout-time {
                    font-size: 13.5px;
                    font-weight: 400;
                    color: #cdd6e3;
                    letter-spacing: 3px;
                    white-space: nowrap;
                    text-shadow: 0px 0px 1px #ace5ff;
                    width: 220px;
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
                    margin: 0 10px;
                    cursor: pointer;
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
        padding: 0 15px 25px;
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
