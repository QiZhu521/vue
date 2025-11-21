<template>
    <div class="security-board layout-board flex-between">
        <div class="security-box">
            <div class="box-title">设备概览</div>
            <div class="security-data device-show flex-center">
                <div class="device-box" @click="findDevice('智慧安防')">
                    <img src="@/assets/images/largeScreen/securityBoard/device-img01.png" alt="" class="device-img" />
                    <div class="device-content">
                        <div class="device-title">设备总数</div>
                        <div class="device-value">{{ deviceData.deviceNum }}</div>
                    </div>
                </div>
                <div class="device-box">
                    <img src="@/assets/images/largeScreen/securityBoard/device-img03.png" alt="" class="device-img" />
                    <div class="device-content">
                        <div class="device-title">在线数</div>
                        <div class="device-value">{{ deviceData.onlineNum }}</div>
                    </div>
                </div>
                <div class="device-box">
                    <img src="@/assets/images/largeScreen/securityBoard/device-img02.png" alt="" class="device-img" />
                    <div class="device-content">
                        <div class="device-title">离线数</div>
                        <div class="device-value">{{ deviceData.underlineNum }}</div>
                    </div>
                </div>
            </div>
            <div class="box-title">设备分布</div>
            <div class="security-power">
                <div ref="overview-chart" style="width: 100%; height: 100%"></div>
            </div>
            <div class="box-title">每日在线率</div>
            <div class="security-data warning-table">
                <div class="data-table">
                    <div class="data-head flex-between">
                        <div class="data-td">日期</div>
                        <div class="data-td">在线</div>
                        <div class="data-td">离线</div>
                        <div class="data-td">在线率</div>
                    </div>
                    <div class="data-body">
                        <div class="data-row flex-between" v-for="(item, index) in onlineData" :key="index">
                            <div class="data-td">{{ item.dataTime }}</div>
                            <div class="data-td online">{{ item.onlineNum }}</div>
                            <div class="data-td underline">{{ item.unLineNum }}</div>
                            <div class="data-td price">{{ item.pieChartValue }}</div>
                        </div>
                        <el-empty :image="nullIcon" :image-size="100" v-if="onlineData.length == 0"></el-empty>
                    </div>
                </div>
            </div>
        </div>
        <div class="security-box security-right">
            <div class="security-main">
                <div>
                    <player width="1334px" height="598px" ref="security-player" :playerinfo="videoInfo"></player>
                </div>
            </div>
            <div class="security-bottom security-video">
                <div class="box-title">视频列表</div>
                <div class="video-list flex-between">
                    <div class="video-card flex-center" v-for="(item, index) in sipList" :key="index" :class="{ active: item.deviceSipId == videoInfo.deviceSipId }" @click="changeVideo(index)">
                        <div class="video-name">{{ item.deviceName }}</div>
                        <img src="@/assets/images/largeScreen/securityBoard/video-icon.png" alt="" class="video-icon" />
                        <img src="@/assets/images/largeScreen/securityBoard/video-fullScreen.png" alt="" class="video-fullScreen" @click="handlePlay($event, item, index)" />
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import * as echarts from 'echarts';
import nullIcon from '@/assets/icon/null.png';
import player from '@/views/components/player/player.vue';
import { startPlay, closeStream, listChannel } from '@/api/iot/channel';
import {getMonitorOnlineNum,getMonitorDistributionProportion,getOnlineData} from '@/api/iot/dashBoard';
export default {
    name: 'SecurityBoard',
    components: {
        player,
    },
    data() {
        return {
            nullIcon,
            // 设备概览
            deviceData: {
                deviceNum: 1000, //设备总数
                onlineNum: '80%', //亮灯率
                underlineNum: '20%', //关灯数
            },
            // 每日在线率-表格数据
            onlineData: [
                { date: '2025-10-20', online: 1000, underline: 500, rate: '100%' },
                { date: '2025-10-19', online: 1000, underline: 500, rate: '100%' },
                { date: '2025-10-18', online: 1000, underline: 500, rate: '100%' },
                { date: '2025-10-17', online: 1000, underline: 500, rate: '100%' },
                { date: '2025-10-16', online: 1000, underline: 500, rate: '100%' },
                { date: '2025-10-15', online: 1000, underline: 500, rate: '100%' },
                { date: '2025-10-14', online: 1000, underline: 500, rate: '100%' },
                { date: '2025-10-13', online: 1000, underline: 500, rate: '100%' },
            ],
            // 设备分布饼图的数据
            overviewChart: null,
            overviewData: [
                {
                    name: '照明',
                    value: 12,
                },
                {
                    name: '安防',
                    value: 14,
                },
                {
                    name: '配电',
                    value: 20,
                },
                {
                    name: '消防',
                    value: 24,
                },
                {
                    name: '防爆',
                    value: 26,
                },
                {
                    name: '其他',
                    value: 33,
                },
            ],
            // 设备分布饼图  饼图中间的数据
            overviewTitle: '安防设备',
            overviewSum: ' ',
            // 视频列表的数据
            sipList: [{ playtype: 'play', deviceSipId: '11010100001320000005', channelSipId: '11010100001320000005' }],
            tempSipList: [{ playtype: 'play', deviceId: '31011300001320000019', channelId: '31011300001320000019' }],
            //   当前选中的监控视频
            videoInfo: {
                // deviceSipId: '11010100001320000005',
                // channelSipId: '11010100001320000005',
            },
        };
    },
    created() {
        //获取监控在线数量
        this.getMonitorOnlineNum();
        //获取设备分布占比
        this.getMonitorDistributionProportion();
        //在线率
        this.getOnlineData();
        },
    methods: {
        getOnlineData() {
            getOnlineData("智慧安防").then((response) => {
                this.onlineData = response.data;

            });
        },
        findDevice(categoryName) {
            this.$router.push({
                path: '/iotdev/iot/device',
                query: {
                    t: Date.now(),
                    categoryName: categoryName,
                },
            });
        },
        getMonitorDistributionProportion() {
            getMonitorDistributionProportion().then((response) => {
                this.overviewData=response.data;
                this.updateDrawOverviewChart();
            })
        },
        getMonitorOnlineNum() {
            getMonitorOnlineNum().then((response) => {
                this.deviceData = response.data;
            });
        },
        resize() {
            this.overviewChart = this.$echarts.init(this.$refs['overview-chart']);
            this.overviewChart.resize();
        },
        drawOverviewChart() {
            this.overviewChart = this.$echarts.init(this.$refs['overview-chart']);
            this.updateDrawOverviewChart();
            },
        updateDrawOverviewChart() {
            let that = this;
            var colorList = [
                {
                    x: 0,
                    y: 0,
                    x2: 0,
                    y2: 1,
                    colorStops: [
                        {
                            offset: 0,
                            color: '#FACB36', // 0% 处的颜色
                        },
                        {
                            offset: 1,
                            color: '#FCBE2E', // 100% 处的颜色
                        },
                    ],
                },
                {
                    x: 0,
                    y: 0,
                    x2: 0,
                    y2: 1,
                    colorStops: [
                        {
                            offset: 0,
                            color: '#FFA66A', // 0% 处的颜色
                        },
                        {
                            offset: 1,
                            color: '#EE607E', // 100% 处的颜色
                        },
                    ],
                },
                {
                    x: 0,
                    y: 0,
                    x2: 0,
                    y2: 1,
                    colorStops: [
                        {
                            offset: 0,
                            color: '#C478FA', // 0% 处的颜色
                        },
                        {
                            offset: 1,
                            color: '#5272FE', // 100% 处的颜色
                        },
                    ],
                },
                {
                    x: 0,
                    y: 0,
                    x2: 0,
                    y2: 1,
                    colorStops: [
                        {
                            offset: 0,
                            color: '#3ED89B', // 0% 处的颜色
                        },
                        {
                            offset: 1,
                            color: '#59EBD7', // 100% 处的颜色
                        },
                    ],
                },
                {
                    x: 0,
                    y: 0,
                    x2: 0,
                    y2: 1,
                    colorStops: [
                        {
                            offset: 0,
                            color: '#494CF3', // 0% 处的颜色
                        },
                        {
                            offset: 1,
                            color: '#2AB0FF', // 100% 处的颜色
                        },
                    ],
                },
                {
                    x: 0,
                    y: 0,
                    x2: 0,
                    y2: 1,
                    colorStops: [
                        {
                            offset: 0,
                            color: '#F4E83F', // 0% 处的颜色
                        },
                        {
                            offset: 1,
                            color: '#16A068', // 100% 处的颜色
                        },
                    ],
                },
            ];

            let option = {
                title: {
                    text: this.overviewSum,
                    subtext: this.overviewTitle,
                    x: '40%',
                    y: '40%',
                    textAlign: 'center',
                    textStyle: {
                        fontSize: 20,
                        fontWeight: 'normal',
                        color: '#FFFFFF',
                    },
                    subtextStyle: {
                        fontSize: 14,
                        fontWeight: 'normal',
                        color: 'rgba(255,255,255,0.8)',
                    },
                },
                legend: {
                    type: 'scroll',
                    orient: 'vertical',
                    height: '80%',
                    right: '5%',
                    top: 'center',
                    //icon: "circle", //设置为圆，删除则为矩形
                    itemWidth: 15,
                    itemHeight: 15,
                    itemGap: 20,
                    data: this.overviewData,
                    formatter: function (name) {
                        let obj = that.overviewData.find((i) => {
                            return i.name == name;
                        });
                        return '{name|' + name + '}{value|' + obj.value + '个}';
                    },
                    textStyle: {
                        rich: {
                            name: {
                                fontSize: 12,
                                fontWeight: 400,
                                padding: [0, 10, 0, 0],
                                color: 'rgba(255,255, 255, 0.85)',
                                fontFamily: 'Source Han Sans CN-Regular',
                            },
                            value: {
                                fontSize: 12,
                                fontWeight: 500,
                                align: 'right',
                                color: 'rgba(255,255, 255, 0.65)',
                                fontFamily: 'Source Han Sans CN-Regular',
                            },
                        },
                    },
                },
                series: [
                    {
                        type: 'pie',
                        radius: ['55%', '75%'],
                        center: ['40%', '50%'],
                        padAngle: 5,
                        itemStyle: {
                            borderWidth: 0,
                            color: function (params) {
                                return colorList[params.dataIndex];
                            },
                        },
                        data: this.overviewData,
                        label: {
                            show: false,
                        },
                        labelLine: {
                            show: false,
                        },
                    },
                ],
            };
            this.overviewChart.setOption(option);
            const myChart = this.overviewChart;
            myChart.on('mouseover', function (params) {
                console.log(params);
                if (params.componentType === 'series' && params.seriesType === 'pie') {
                    const { name, percent } = params.data;

                    // 动态更新标题
                    myChart.setOption({
                        title: {
                            text: `${percent.toString()}%`,
                            subtext: name
                        }
                    });
                }
            });

            // 监听鼠标移出事件，恢复原始标题
            myChart.on('mouseout', function (params) {
                if (params.componentType === 'series' && params.seriesType === 'pie') {
                    // 恢复原始标题
                    myChart.setOption({
                        title: {
                            text: "",
                            subtext: '安防监控'
                        }
                    });
                }
            });
            this.overviewChart.resize();
        },

        listChannel() {
            listChannel().then((res) => {
                console.log('视频列表res结果：', res);
                if (res.code === 200) {
                    this.sipList = res.rows;
                    this.tempSipList = JSON.parse(JSON.stringify(res.rows));
                    if (this.videoInfo && this.videoInfo.deviceSipId) {
                    } else {
                        this.handlePlay('', this.sipList[0], 0);
                    }
                }
            });
        },
        // 播放
        handlePlay(event, item, index) {
            const _this = this;
            this.videoInfo = JSON.parse(JSON.stringify(item));
            startPlay(item.deviceSipId, item.channelSipId).then((res) => {
                if (res.code === 200) {
                    if (!_this.$refs['security-player'].isInit) {
                        _this.$refs['security-player'].init();
                    }
                    _this.tempSipList[index].streamId = res.data.streamId;
                    _this.tempSipList[index].playurl = res.data.playurl;
                    _this.videoInfo.streamId = JSON.parse(JSON.stringify(res.data.streamId));
                    _this.videoInfo.playurl = JSON.parse(JSON.stringify(res.data.playurl));
                    _this.$refs['security-player'].play(res.data.playurl);
                }
            });
        },
        // 关闭播放器
        handleClose() {
            if (this.sipList && this.sipList.length !== 0) {
                const _this = this;
                this.sipList.forEach((item, index) => {
                    if (_this.tempSipList[index].streamId) {
                        closeStream(item.deviceSipId, item.channelSipId, _this.tempSipList[index].streamId).then((res) => {});
                        _this.videoInfo = {};
                    }
                    _this.$refs['security-player'] && _this.$refs['security-player'].close();
                });
            }
        },
    },
    mounted() {
        //获取视频列表
        this.listChannel();
        this.drawOverviewChart();
    },
};
</script>

<style lang="scss">
#app .large-screen.layout {
    .security-board {
        width: 100%;
        height: 100%;
        .box-title {
            width: 100%;
            height: 58px;
            box-sizing: border-box;
            padding-left: 43px;
            line-height: 54px;
            font-size: 18px;
            text-align: left;
            color: #f6f9fe;
            text-shadow: 2px 3px 1px rgba(22, 22, 19, 0.27);
            font-weight: 750;
            background: url('../../assets/images/largeScreen/box-title.png') no-repeat;
            background-position: 0% 75%;
        }
        .security-box {
            &.security-right {
                width: calc(100% - 483px - 20px);
                height: 100%;
                align-self: flex-end;
                background: none;
            }
            width: 483px;
            height: 100%;
            background-color: rgba(5, 25, 53, 0.6);
            border-radius: 6px;
            box-sizing: border-box;
            padding: 0 33px 0 20px;
            .security-power {
                height: 250px;
            }
            .security-data {
                height: 252px;
                .data-table {
                    height: 100%;
                    overflow: hidden;
                    .data-head {
                        height: 36px;
                        width: 100%;
                        background: url('../../assets/images/largeScreen/table-head.png') no-repeat 100% 120% / 100% 100%;
                        .data-td {
                            width: 25%;
                            font-size: 10.73px;
                            font-weight: 400;
                            color: #00fcff;
                            text-align: center;
                            flex: 1;
                        }
                    }
                    .data-body {
                        width: 100%;
                        height: calc(100% - 36px);
                        overflow-y: auto;
                        &::-webkit-scrollbar {
                            width: 0;
                        }
                    }
                    .data-row {
                        height: 36px;
                        width: 100%;
                        &:nth-child(2n) {
                            background: url('../../assets/images/largeScreen/table-row.png') no-repeat 100% 100% / 100% 100%;
                        }
                        .data-td {
                            font-size: 12px;
                            font-weight: 400;
                            color: #b9ccdf;
                            text-align: center;
                            width: 25%;
                            flex: 1;
                            &.price {
                                background: linear-gradient(0deg, #ffb401, #f6f682);
                                -webkit-background-clip: text;
                                -webkit-text-fill-color: transparent;
                                background-clip: text; // 背景仅作用于文字区域
                                color: transparent;
                                font-family: 'Source Han Sans CN';
                                font-weight: 550;
                                font-size: 14px;
                            }
                            &.sum {
                                background: linear-gradient(0deg, #d12828, #d67070);
                                -webkit-background-clip: text;
                                -webkit-text-fill-color: transparent;
                                background-clip: text; // 背景仅作用于文字区域
                                color: transparent;
                                font-family: 'Source Han Sans CN';
                                font-weight: 550;
                            }
                            &.online {
                                background: linear-gradient(0deg, #00cf70, #a4efbe);
                                -webkit-background-clip: text;
                                -webkit-text-fill-color: transparent;
                                background-clip: text; // 背景仅作用于文字区域
                                color: transparent;
                                font-family: 'Source Han Sans CN';
                                font-weight: 550;
                            }
                            &.underline {
                                background: linear-gradient(0deg, #5a5858, #ffffff);
                                -webkit-background-clip: text;
                                -webkit-text-fill-color: transparent;
                                background-clip: text; // 背景仅作用于文字区域
                                color: transparent;
                                font-family: 'Source Han Sans CN';
                                font-weight: 550;
                            }
                        }
                    }
                }
                &.price-table {
                    .data-table {
                        .data-head {
                            .data-td {
                                width: calc(100% / 3);
                            }
                        }
                        .data-row {
                            .data-td {
                                width: calc(100% / 3);
                            }
                        }
                    }
                }
                &.warning-table {
                    .data-table {
                        .data-head {
                            .data-td:nth-child(1) {
                                width: calc(100% / 6);
                            }
                            .data-td:nth-child(2) {
                                width: calc(100% / 6 * 2);
                            }
                            .data-td:nth-child(3) {
                                width: calc(100% / 6 * 2);
                            }
                            .data-td:nth-child(4) {
                                width: calc(100% / 6);
                            }
                        }
                        .data-row {
                            .data-td:nth-child(1) {
                                width: calc(100% / 6);
                            }
                            .data-td:nth-child(2) {
                                width: calc(100% / 6 * 2);
                            }
                            .data-td:nth-child(3) {
                                width: calc(100% / 6 * 2);
                            }
                            .data-td:nth-child(4) {
                                width: calc(100% / 6);
                            }
                        }
                    }
                }
            }
            .security-main {
                width: 100%;
                height: calc(100% - 350px);
                margin-bottom: 20px;
                border-radius: 6px;
                background: url('../../assets/images/largeScreen/lay3.png') no-repeat 100% 100% / 100% 100%;
                box-sizing: border-box;
                overflow: hidden;
            }
            .security-bottom {
                height: 330px;
                box-sizing: border-box;
                padding: 20px 20px 0;
                .bottom-box {
                    width: calc(50% - 10px);
                    height: 100%;
                }
            }
            .device-show {
                justify-content: space-around;
                .device-box {
                    .device-img {
                        width: 128px;
                        height: 79px;
                        margin-bottom: 15px;
                    }
                    .device-content {
                        width: 112px;
                        height: 52px;
                        margin: 0 auto;
                        text-align: center;
                        background: url('../../assets/images/largeScreen/securityBoard/show-bg.png') no-repeat 100% 100% / 100% 100%;
                        .device-title {
                            font-family: 'Source Han Sans CN';
                            font-size: 14px;
                            line-height: 26px;
                            font-weight: 400;
                            color: #fff;
                        }
                        .device-value {
                            font-family: 'yanfan-ysbth';
                            font-size: 18px;
                            color: #3dbdff;
                            line-height: 26px;
                        }
                    }
                }
            }
            .security-video {
                background-color: rgba(5, 25, 53, 0.6);
                border-radius: 6px;
                box-sizing: border-box;
                padding: 0 33px 0 20px;
                .video-list {
                    width: 100%;
                    height: calc(100% - 58px);
                    overflow-x: auto;
                    justify-content: flex-start;
                    &::-webkit-scrollbar {
                        position: absolute;
                        top: 0;
                        left: 0;
                        height: 5px;
                        border-radius: 2.2px;
                        border: 0.5px solid #00e4ff;
                    }
                    &::-webkit-scrollbar-thumb {
                        height: 2px;
                        border-radius: 2.2px;
                        background: #64e7ff;
                    }
                    .video-card {
                        width: 280px;
                        height: 206px;
                        margin-right: 22px;
                        position: relative;
                        background: url('../../assets/images/largeScreen/securityBoard/video-card.png') no-repeat 100% 100% / 100% 100%;
                        flex-shrink: 0;
                        &.active {
                            background: url('../../assets/images/largeScreen/securityBoard/video-card-active.png') no-repeat 100% 100% / 100% 100%;
                            .video-name {
                                color: #00fcff;
                            }
                        }
                        .video-name {
                            position: absolute;
                            top: 20px;
                            left: 20px;
                            font-family: 'yanfan-ysbth';
                            font-size: 18px;
                            color: #fff;
                            font-weight: 550;
                        }
                        .video-icon {
                            width: 73px;
                            height: 67px;
                        }
                        .video-fullScreen {
                            position: absolute;
                            right: 49px;
                            bottom: 35px;
                            width: 18px;
                            height: 18px;
                            z-index: 3;
                        }
                    }
                }
            }
        }
    }
}
</style>
