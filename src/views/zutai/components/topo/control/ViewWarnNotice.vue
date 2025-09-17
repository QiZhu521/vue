<template>
    <div class="warning-notice" @scroll="handleScroll">
        <el-empty
            v-if="warnList.length == 0"
            description="暂无告警记录"
            :style="{
                color: detail.style.foreColor,
            }"
        ></el-empty>
        <div
            class="notice-option"
            :style="{
                background: detail.style.backColor ? detail.style.backColor : 'none',
                color: detail.style.foreColor ? detail.style.foreColor : 'none',
                borderColor: detail.style.foreColor ? detail.style.foreColor : 'none',
            }"
            v-for="(item, index) in warnList"
            :key="index"
        >
            <div class="notice-top">
                <div class="notice-title">{{ item.serialNumber }}</div>
            </div>
            <div class="notice-main">
                <div class="notice-status" :style="{ background: detail.style.foreColor ? detail.style.foreColor : 'none' }">{{ item.alertLevel == 1 ? '提醒通知' : item.alertLevel == 2 ? '轻微问题' : '严重警告' }}</div>
                <div class="notice-device" :style="{ borderColor: detail.style.foreColor ? detail.style.foreColor : 'none' }">
                    <div class="device-bg" :style="{ background: detail.style.foreColor ? detail.style.foreColor : 'none' }"></div>
                    <div class="device-name">{{ item.deviceName }}</div>
                </div>
                <div class="notice-content">{{ item.alertName }}</div>
                <div class="notice-time">{{ item.createTime }}</div>
            </div>
        </div>
    </div>
</template>

<script>
import BaseView from './View';
import moment from 'moment';
import request from '@/utils/request';

export default {
    name: 'view-warn-notice',
    extends: BaseView,
    computed: {},
    data() {
        return {
            warnList: [],
            loading: false,
            total: 0,
            queryParams: {
                pageNum: 1,
                pageSize: 10,
                ztGuid: this.$store.state.app.guid ? this.$store.state.app.guid : this.$route.query.guid,
                orderByColumn: 'createTime',
                isAsc: 'desc',
            },

            classStyle: null,
            config: {
                header: [], //表头数据
                data: [], //表数据
                rowNum: 10, //表行数
                headerBGC: '#00BAFF', //表头背景色
                oddRowBGC: '#003B51', //奇数行背景色
                evenRowBGC: '#0A2732', //偶数行背景色
                waitTime: 2000, //轮播时间间隔
                headerHeight: 35, //表头高度
                columnWidth: [], //列宽度
                align: ['center'], //对齐方式
                index: true, //行号
                indexHeader: '序号', //行号表头
                carousel: 'single', //轮播方式'single'|'page'
                hoverPause: true, //悬停停止轮播
            },
            header: ['时间', '设备名称', '设备地址', '报警信息'],
            timer: null,
            key: 0,
            scrollTop: 0,
        };
    },
    mounted() {
        this.getList();
    },
    methods: {
        handleScroll(event) {
            this.scrollTop = event.target.scrollTop;
            if (event.target.scrollTop + event.target.clientHeight >= event.target.scrollHeight) {
                if (this.total > this.warnList.length) {
                    this.queryParams.pageNum++;
                    this.getList();
                }
            }
        },
        //格式化时间
        leaveTime(value) {
            return value;
            //return moment(value).format('HH:mm');
        },
        getList() {
            console.log('warningNotice-this.detail', this.detail);
            if (this.queryParams.pageNum == 1) {
                this.warnList = [];
            }
            let url = '/iot/alertLog/list';
            request({
                url: url,
                method: 'get',
                params: this.queryParams,
            }).then((res) => {
                this.warnList = this.warnList.concat(res.rows);
                this.total = res.total;
                this.loading = false;
            });
        },
    },
    beforeDestroy() {},
};
</script>
<style lang="scss">
.warning-notice {
    .el-empty__description p {
        color: inherit;
    }
}
.topo-render-wrapper:has(.warning-notice) {
    background: none !important;
}
</style>
<style lang="scss" scoped>
.warning-notice {
    width: 100%;
    height: 100%;
    overflow-y: auto;
    box-sizing: border-box;
    padding: 0;

    &::-webkit-scrollbar {
        width: 0;
    }
    .notice-option {
        width: 100%;
        height: 150px;

        margin-bottom: 16px;
        border-left: 2px solid #fdcf36;
        padding: 10px 20px 0;
        .notice-top {
            height: 28px;
            box-sizing: border-box;
            display: flex;
            justify-content: center;
            align-items: center;
            background: url('../../../../../assets/images/zutai/warn-bg.png') no-repeat 100% 100% / 100% 100%;
            margin-bottom: 3px;
            .notice-title {
                color: #ffffff;
                font-size: 16px;
                font-style: normal;
                font-weight: 700;
            }
        }
        .notice-main {
            width: 100%;
            padding-left: 38px;
            box-sizing: border-box;
            font-size: 0;
            .notice-status {
                padding: 0 8px;
                background: #fdcf36;
                color: #000;
                font-size: 12px;
                font-style: normal;
                font-weight: 400;
                line-height: 14px;
                display: inline-block;
            }
            .notice-device {
                width: 100%;
                height: 28px;
                position: relative;
                padding-left: 6px;
                box-sizing: border-box;
                border-left: 2px solid #fdcf36;
                margin: 8px 0;
                .device-bg {
                    position: absolute;
                    left: 0;
                    top: 0;
                    width: 100%;
                    height: 100%;
                    z-index: 1;
                    opacity: 0.1;
                    background-color: #fdcf36;
                }
                .device-name {
                    font-size: 16px;
                    font-weight: 700;
                    line-height: 28px;
                }
            }
            .notice-content {
                color: #ffffff;
                font-size: 16px;
                font-weight: 700;
                line-height: 20px;
                margin: 8px 0;
            }
            .notice-time {
                color: rgba(255, 255, 255, 0.5);
                font-size: 12px;
                font-weight: 400;
                line-height: 14px;
            }
        }
    }
}
</style>
