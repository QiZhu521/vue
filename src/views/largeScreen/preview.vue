<template>
    <div class="large-screen preview">
        <div class="preview-top">
            <div class="preview-top-main">
                <div class="preview-title">{{ title }}</div>
                <img class="preview-top-bg" src="@/assets/images/largeScreen/preview/preview-top.png" alt="" />
            </div>
        </div>
        <div class="preview-main flex-center">
            <div class="preview-box left-top" @click="goLayout(3)">
                <!-- 智慧配电 -->
                <div class="box-content">
                    <div class="preview-box-title">
                        <div>智慧</div>
                        <div class="highlight">{{ previewList[0] }}</div>
                    </div>
                    <img src="@/assets/images/largeScreen/preview/preview-banner.png" alt="" class="box-banner" />
                    <img src="@/assets/images/largeScreen/preview/preview-img01.png" alt="" class="box-img" />
                </div>
            </div>
            <div class="preview-box right-top" @click="goLayout(4)">
                <!-- 智慧消防 -->
                <div class="box-content">
                    <div class="preview-box-title">
                        <div>智慧</div>
                        <div class="highlight">{{ previewList[1] }}</div>
                    </div>
                    <img src="@/assets/images/largeScreen/preview/preview-banner.png" alt="" class="box-banner" />
                    <img src="@/assets/images/largeScreen/preview/preview-img02.png" alt="" class="box-img" />
                </div>
            </div>
            <div class="preview-center" @click="goLayout(0)">
                <div class="preview-box-title">
                    <div>{{ previewCenter }}</div>
                </div>
                <img src="@/assets/images/largeScreen/preview/preview-center.png" alt="" class="preview-center" />
            </div>

            <div class="preview-box left-bottom" @click="goLayout(1)">
                <!-- 智慧照明 -->
                <div class="box-content">
                    <div class="preview-box-title">
                        <div>智慧</div>
                        <div class="highlight">{{ previewList[2] }}</div>
                    </div>
                    <img src="@/assets/images/largeScreen/preview/preview-banner.png" alt="" class="box-banner" />
                    <img src="@/assets/images/largeScreen/preview/preview-img03.png" alt="" class="box-img" />
                </div>
            </div>
            <div class="preview-box right-bottom" @click="goLayout(2)">
                <!-- 智慧安防 -->
                <div class="box-content">
                    <div class="preview-box-title">
                        <div>智慧</div>
                        <div class="highlight">{{ previewList[3] }}</div>
                    </div>
                    <img src="@/assets/images/largeScreen/preview/preview-banner.png" alt="" class="box-banner" />
                    <img src="@/assets/images/largeScreen/preview/preview-img04.png" alt="" class="box-img" />
                </div>
            </div>
            <div class="layout-navbar flex-center">
                <div class="navbar-item flex-center" @click="goLayout(9)">智慧实验室</div>
            </div>
        </div>
        <img src="@/assets/images/largeScreen/preview/preview-bg.png" alt="" class="preview-bg" />
    </div>
</template>

<script>
export default {
    name: 'Preview',
    data() {
        return {
            title: '上海宝临防爆-CIS云盾系统中心',
            // 中心文字
            previewCenter: '数据中心',
            // 预览列表
            previewList: ['配电', '消防', '照明', '安防'],
        };
    },
    methods: {
        goLayout(type) {
            this.$router.push('/largeScreen?active=' + type);
        },
    },
};
</script>

<style lang="scss">
#app .large-screen.preview {
    width: 100vw;
    height: 100vh;
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    .preview-top {
        width: 100%;
        position: absolute;
        top: 0;
        left: 0;
        z-index: 3;
        .preview-top-main {
            position: relative;
        }
        .preview-top-bg {
            width: 100%;
            position: relative;
        }
        .preview-title {
            position: absolute;
            top: 50%;
            left: 50%;
            z-index: 3;
            transform: translate(-50%, -70%);
            font-size: 36px;
            background: -webkit-linear-gradient(#ffffff, #91beff);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text; // 背景仅作用于文字区域
            color: transparent;
            font-family: 'yanfan-ysbth';
            text-shadow: 3px 3px 4px rgba(0, 0, 0, 0.2);
            letter-spacing: 3px;
            font-weight: 500;
        }
    }
    .preview-main {
        width: 1200px;
        height: 700px;
        position: relative;
        z-index: 5;
        .preview-box {
            width: 250px;
            height: 330px;
            position: absolute;
            cursor: pointer;
            &.left-top {
                left: 0;
                top: 0;
            }
            &.right-top {
                right: 0;
                top: 0;
            }
            &.left-bottom {
                left: 0;
                bottom: 0;
            }
            &.right-bottom {
                right: 0;
                bottom: 0;
            }
            .box-content {
                width: 100%;
                height: 100%;
                position: relative;
                display: flex;
                align-items: center;
                justify-content: center;

                .preview-box-title {
                    width: 100%;
                    height: 100%;
                    position: absolute;
                    top: 5px;
                    left: 0;
                    z-index: 6;
                    width: 100%;
                    height: 45px;
                    font-family: 'yanfan-ysbth';
                    font-size: 31.27px;
                    font-weight: 400;
                    letter-spacing: 4px;
                    color: #fff;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    line-height: 45px;
                    .highlight {
                        color: #2bffda;
                    }
                }
                &:hover {
                    .box-banner {
                        transform: translate(0, -5px);
                    }
                    .box-img {
                        transform: translate(0, 10px);
                    }
                }
                .box-banner {
                    position: relative;
                    z-index: 6;
                    transition: all 0.5s linear;
                }
                .box-img {
                    width: 100%;
                    height: 100%;
                    position: absolute;
                    top: 0;
                    left: 0;
                    z-index: 5;
                    transition: all 0.5s linear;
                }
            }
        }
        .preview-center {
            position: relative;
            width: 400px;
            cursor: pointer;
            .preview-box-title {
                width: 100%;
                height: 100%;
                position: absolute;
                top: 8px;
                left: 0;
                z-index: 6;
                width: 100%;
                height: 45px;
                font-family: 'yanfan-ysbth';
                font-size: 31.27px;
                font-weight: 400;
                letter-spacing: 4px;

                display: flex;
                justify-content: center;
                align-items: center;
                line-height: 45px;
                div {
                    background: -webkit-linear-gradient(#ffffff, #91beff);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text; // 背景仅作用于文字区域
                    color: transparent;
                }
            }
        }
    }
    .preview-bg {
        width: 100%;
        height: 100%;
        position: absolute;
        top: 0;
        left: 0;
        z-index: 1;
    }

    .layout-navbar {
        box-sizing: border-box;
        justify-content: flex-start;
        padding: 0 5px;
        height: 47px;
        position: fixed;
        right: 2%;
        top: 1%;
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
</style>
