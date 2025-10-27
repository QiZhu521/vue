<template>
    <div class="security flex-between">
        <div class="security-box">
            <div class="box-title">视频监控</div>
            <div class="security-device">
                <div class="device-top flex-between">
                    <img class="device-icon" src="@/assets/images/largeScreen/security/device-icon.png" alt="" />
                    <div class="device-value flex-center">
                        <div class="value-label">总数</div>
                        <div class="value-num sum">{{ deviceData.deviceNum }}</div>
                    </div>
                    <div class="device-value flex-center">
                        <div class="value-label">在线</div>
                        <div class="value-num on">{{ deviceData.onlineNum }}</div>
                    </div>
                    <div class="device-value flex-center">
                        <div class="value-label">离线</div>
                        <div class="value-num off">{{ deviceData.underlineNum }}</div>
                    </div>
                </div>
                <div class="device-main flex-between">
                    <div class="device-card" v-for="(item, index) in areaData" :key="index">
                        <div class="device-value">{{ item.num }}</div>
                        <div class="device-title">{{ item.area }}</div>
                    </div>
                </div>
            </div>
            <div class="box-title">累计耗能</div>
            <div class="security-power">
                <div ref="line-chart" style="width: 100%; height: 100%"></div>
            </div>
            <div class="box-title">设备分布占比</div>
            <div class="security-current">
                <div ref="bar-chart" style="width: 100%; height: 100%"></div>
            </div>
        </div>
        <div class="security-box security-center">
            <div class="box-title">区域设备</div>
            <div class="security-warning">
                <div class="warning-table">
                    <div class="warning-head flex-between">
                        <div class="warning-td">序号</div>
                        <div class="warning-td">设备名称</div>
                        <div class="warning-td">区域</div>
                        <div class="warning-td">设备编号</div>
                        <div class="warning-td">状态</div>
                    </div>
                    <div class="warning-body">
                        <div class="warning-row flex-between" v-for="(item, index) in areaList" :key="index">
                            <div class="warning-td">
                                {{ index + 1 }}
                            </div>
                            <div class="warning-td">{{ item.name }}</div>
                            <div class="warning-td">{{ item.area }}</div>
                            <div class="warning-td">{{ item.serialNumber }}</div>
                            <div class="warning-td">{{ item.status }}</div>
                        </div>
                        <el-empty :image="nullIcon" :image-size="100" v-if="areaList.length == 0"></el-empty>
                    </div>
                </div>
            </div>
        </div>
        <div class="security-box">
            <div class="box-title">设备总览</div>
            <div class="security-overview">
                <div class="video-card" v-for="(item, index) in sipList" :key="index">
                    <div class="video-name">{{ item.deviceName }}</div>
                    <!-- <img class="video-img" src="@/assets/images/largeScreen/security/video-img.png" alt="" /> -->
                    <player width="190px" height="110px" :ref="`player_${index}`" :playerinfo="{ playtype: 'play', deviceId: item.deviceSipId, channelId: item.channelSipId }"></player>
                    <i class="el-icon-caret-right btn" @click="handlePlay($event, item, index)"></i>
                </div>
                <el-empty :image="nullIcon" :image-size="100" v-if="sipList.length == 0"></el-empty>
            </div>
        </div>
    </div>
</template>

<script>
import * as echarts from 'echarts';
import player from '@/views/components/player/player.vue';
import { startPlay, closeStream, listChannel } from '@/api/iot/channel';
import { getMonitorDeviceGroup, getMonitorOnlineNum, getMonitorDistributionProportion, getAreaList } from '@/api/iot/dashBoard';

export default {
    name: 'Security',
    components: {
        player,
    },
    data() {
        return {
            // 视频监控的设备数量
            deviceData: {
                deviceNum: 100,
                onlineNum: 70,
                underlineNum: 30,
                rate: '70%',
            },
            //视频监控-区域数量
            areaData: [
                {
                    area: '宝临厂房',
                    num: 2,
                },
                {
                    area: '一楼',
                    num: 2,
                },
                {
                    area: '二楼',
                    num: 2,
                },
                {
                    area: '三楼',
                    num: 2,
                },
                {
                    area: '地下室',
                    num: 2,
                },
                {
                    area: '三楼',
                    num: 2,
                },
                {
                    area: '地下室',
                    num: 2,
                },
            ],
            // 累计耗能
            powerAxisData: ['1月', '3月', '5月', '7月', '9月', '11月', '12月'], //X轴
            powerSeriesData: [820, 932, 901, 934, 1290, 1330, 1320], //数据
            // 区域分布数据
            distributeData: [
                {
                    name: '宝临厂房',
                    value: '159',
                    percent: '1.59',
                },
                {
                    name: '仓库',
                    value: '32',
                    percent: '10.89',
                },
                {
                    name: '一楼',
                    value: '167',
                    percent: '2.23',
                },
                {
                    name: '二楼',
                    value: '333',
                    percent: '7.8',
                },
                {
                    name: '三楼',
                    value: '185',
                    percent: '2.05',
                },
            ],
            // 区域设备
            areaList: [
                {
                    order: '01',
                    name: 'AI摄像头',
                    area: '二楼拐角',
                    serialNumber: '31011300001320000021',
                    status: '网络故障',
                },
                {
                    order: '02',
                    name: 'AI摄像头',
                    area: '二楼拐角',
                    serialNumber: '31011300001320000021',
                    status: '网络故障',
                },
                {
                    order: '03',
                    name: 'AI摄像头',
                    area: '二楼拐角',
                    serialNumber: '31011300001320000021',
                    status: '网络故障',
                },
                {
                    order: '04',
                    name: 'AI摄像头',
                    area: '二楼拐角',
                    serialNumber: '31011300001320000021',
                    status: '网络故障',
                },
                {
                    order: '05',
                    name: 'AI摄像头',
                    area: '二楼拐角',
                    serialNumber: '31011300001320000021',
                    status: '网络故障',
                },
                {
                    order: '06',
                    name: 'AI摄像头',
                    area: '二楼拐角',
                    serialNumber: '31011300001320000021',
                    status: '网络故障',
                },
                {
                    order: '07',
                    name: 'AI摄像头',
                    area: '二楼拐角',
                    serialNumber: '31011300001320000021',
                    status: '网络故障',
                },
            ],
            // 色板
            colorList: [
                //用rgba颜色 设置色板，浅色为亮色
                { point: '#0676f7', none: 'rgba(6, 121, 255, 0)', dark: 'rgba(6, 121, 255, 0.2)' }, //深蓝
                { point: '#00e4ff', none: 'rgba(0, 228, 255, 0)', dark: 'rgba(0, 228, 255, 0.2)' }, //浅蓝
                { point: '#46efb2', none: 'rgba(71, 239, 178, 0)', dark: 'rgba(71, 239, 178, 0.2)' }, //浅绿
                { point: '#d5de31', none: 'rgba(221, 228, 65, 0)', dark: 'rgba(221, 228, 65, 0.2)' }, //浅黄
                { point: '#f5821f', none: 'rgba(245, 130, 31, 0)', dark: 'rgba(245, 130, 31, 0.2)' }, //橙色
                { point: '#754ce3', none: 'rgba(145, 77, 238, 0)', dark: 'rgba(145, 77, 238, 0.2)' }, //紫色
            ],
            lineChart: null,
            lineChartValue: null,
            barChart: null,
            sipList: [{ playtype: 'play', deviceSipId: '11010100001320000005', channelSipId: '11010100001320000005' }],
            tempSipList: [{ playtype: 'play', deviceId: '31011300001320000019', channelId: '31011300001320000019' }],
            deviceSipId: '11010100001320000005',
            channelSipId: '11010100001320000005',
        };
    },
    created() {
        //获取视频列表
        this.listChannel();
        //获取监控分组数量
        this.getMonitorDeviceGroup();
        //获取监控在线数量
        this.getMonitorOnlineNum();
        //获取设备分布占比
        this.getMonitorDistributionProportion();
        //区域设备
        this.getAreaList();
    },
    methods: {
        getAreaList() {
            getAreaList().then((response) => {
                console.log('getAreaList.response : ', response);
                this.areaList = response.data;
            });
        },
        getMonitorDeviceGroup() {
            getMonitorDeviceGroup().then((response) => {
                this.areaData = response.data;
            });
        },
        getMonitorOnlineNum() {
            getMonitorOnlineNum().then((response) => {
                this.deviceData = response.data;
            });
        },
        getMonitorDistributionProportion() {
            getMonitorDistributionProportion().then((response) => {
                var colorList = ['#17f99e', '#2adfd4', '#09a7ff', '#FFFFFF', '#03ffff', '#46FFE9', '#A3F9FE', '#0084FF', '#0578B9'];
                // 颜色值配置一个空，用于显示间距
                const colorList1 = ['#17f99e', '', '#2adfd4', '', '#09a7ff', '', '#FFFFFF', '', '#03ffff', '', '#46FFE9', '', '#A3F9FE', '', '#0084FF', '', '#0578B9', ''];
                const colorList2 = [
                    'rgba(255, 208, 118, 0.4)',
                    '',
                    'rgba(69, 244, 245, 0.4)',
                    '',
                    'rgba(7, 166, 255, 0.4)',
                    '',
                    'rgba(255, 255, 255, 0.4)',
                    '',
                    'rgba(0, 194, 255, 0.4)',
                    '',
                    'rgba(163, 249, 254, 0.4)',
                    '',
                    'rgba(0, 132, 255, 0.4)',
                    '',
                    'rgba(5, 120, 185, 0.4)',
                    '',
                ];
                let sum = 0;
                this.distributeData = response.data;
                let optionData = [];
                this.distributeData.forEach((item) => {
                    sum += Number(item.value);
                });
                this.distributeData.forEach((item) => {
                    optionData.push({ value: item.value, name: item.name });
                    // 配置一个空值
                    optionData.push({ name: '', value: sum / 100, itemStyle: { color: 'transparent' } });
                });
                // 4. 强制更新图表（Vue响应式可能不会立即更新）
                this.$nextTick(() => {
                    if (this.barChart) {
                        this.barChart.setOption({
                            title: {
                                text: `{name|${sum}}{unit|台}`,
                                left: '24%',
                                top: 'center', // '48%',
                                // itemGap: 10,
                                itemGap: 0,
                                textStyle: {
                                    color: '#fff',
                                    fontSize: 38,
                                    fontWeight: 500,
                                    rich: {
                                        name: {
                                            fontSize: 20,
                                            color: '#00FFFF',
                                        },
                                        unit: {
                                            fontSize: 16,
                                            padding: [0, 0, 0, 5],
                                        },
                                    },
                                },
                                textAlign: 'center',
                            },
                            legend: {
                                data: this.distributeData.map((dItem, dIndex) => {
                                    let maxLen = 0;
                                    this.distributeData.forEach((item) => {
                                        if (maxLen < item.name.length) {
                                            maxLen = item.name.length;
                                        }
                                    });
                                    return {
                                        ...dItem,
                                        textStyle: {
                                            rich: {
                                                iconName: {
                                                    width: 8,
                                                    height: 8,
                                                    borderRadius: 2,
                                                    backgroundColor: colorList[dIndex],
                                                },
                                                // 定义特殊颜色
                                                percent: {
                                                    color: colorList[dIndex],
                                                },
                                                value: {
                                                    color: colorList[dIndex],
                                                },
                                                offsetBlock: {
                                                    width: 8,
                                                    padding: [0, -((maxLen - dItem.name.length) * 10), 0, 0],
                                                    height: 8,
                                                },
                                                name: {
                                                    width: 50,
                                                    padding: [0, 40 + (maxLen - dItem.name.length) * 10, 0, 0],
                                                    // padding:  [0, 40 +  (maxLen - dItem.name.length)* 10, 0, 0]
                                                },
                                            },
                                        },
                                    };
                                }),
                            },
                            series: [
                                {
                                    data: optionData,
                                },
                            ],
                        });
                    }
                });
            });
        },
        initLineChart() {
            this.lineChart = this.$echarts.init(this.$refs['line-chart']);
            let option = {
                color: ['#45CDFA'],
                gird: {
                    left: '10%',
                    right: '10%',
                    bottom: '5%',
                    top: '5%',
                    containLabel: true,
                },
                tooltip: {
                    show: true, // 是否显示提示框
                    trigger: 'axis',
                },
                xAxis: {
                    type: 'category',
                    boundaryGap: false,
                    data: this.powerAxisData,
                    axisLabel: {
                        color: '#B5C5D4',
                        fontSize: 12,
                    },
                    axisLine: {
                        lineStyle: {
                            color: '#445668',
                        },
                    },
                },
                yAxis: {
                    type: 'value',
                    name: '用电量/kWH',
                    nameLocation: 'end',
                    nameTextStyle: {
                        color: '#B5C5D4',
                        fontSize: 14,
                    },
                    axisLabel: {
                        color: '#B5C5D4',
                        fontSize: 12,
                    },
                    axisLine: {
                        show: false,
                    },
                    splitLine: {
                        lineStyle: {
                            type: 'dashed',
                            color: 'rgba(178, 194, 211, 0.2)',
                        },
                    },
                },
                series: [
                    {
                        data: this.powerSeriesData,
                        type: 'line',
                        symbolSize: 8,
                        areaStyle: {
                            color: new echarts.graphic.LinearGradient(0, 1, 0, 0, [
                                {
                                    offset: 0,
                                    color: 'rgba(69, 205, 250,0)',
                                },
                                {
                                    offset: 0.3,
                                    color: 'rgba(69, 205, 250, 0.1)',
                                },
                                {
                                    offset: 1,
                                    color: 'rgba(69, 205, 250, 0.5)',
                                },
                            ]),
                        },
                    },
                ],
            };
            this.lineChart.setOption(option);
        },
        initBarChart() {
            this.barChart = this.$echarts.init(this.$refs['bar-chart']);
            this.updateBarChart();
        },
        updateBarChart() {
            var colorList = ['#17f99e', '#2adfd4', '#09a7ff', '#FFFFFF', '#03ffff', '#46FFE9', '#A3F9FE', '#0084FF', '#0578B9'];
            // 颜色值配置一个空，用于显示间距
            const colorList1 = ['#17f99e', '', '#2adfd4', '', '#09a7ff', '', '#FFFFFF', '', '#03ffff', '', '#46FFE9', '', '#A3F9FE', '', '#0084FF', '', '#0578B9', ''];
            const colorList2 = [
                'rgba(255, 208, 118, 0.4)',
                '',
                'rgba(69, 244, 245, 0.4)',
                '',
                'rgba(7, 166, 255, 0.4)',
                '',
                'rgba(255, 255, 255, 0.4)',
                '',
                'rgba(0, 194, 255, 0.4)',
                '',
                'rgba(163, 249, 254, 0.4)',
                '',
                'rgba(0, 132, 255, 0.4)',
                '',
                'rgba(5, 120, 185, 0.4)',
                '',
            ];
            var data = [];
            let sum = 0;
            let optionData = [];
            this.distributeData.forEach((item) => {
                sum += Number(item.value);
            });
            this.distributeData.forEach((item) => {
                optionData.push({ value: item.value, name: item.name });
                // 配置一个空值
                optionData.push({ name: '', value: sum / 100, itemStyle: { color: 'transparent' } });
            });
            let that = this;
            var option = {
                tooltip: {
                    trigger: 'item',
                },
                title: {
                    text: `{name|${sum}}{unit|台}`,
                    left: '24%',
                    top: 'center', // '48%',
                    // itemGap: 10,
                    itemGap: 0,
                    textStyle: {
                        color: '#fff',
                        fontSize: 38,
                        fontWeight: 500,
                        rich: {
                            name: {
                                fontSize: 20,
                                color: '#00FFFF',
                            },
                            unit: {
                                fontSize: 16,
                                padding: [0, 0, 0, 5],
                            },
                        },
                    },
                    textAlign: 'center',
                },
                legend: {
                    icon: 'none',
                    orient: 'vertical',
                    top: 'middle',
                    right: 10,
                    itemWidth: 8,
                    itemHeight: 8,
                    formatter: (name) => {
                        let obj = that.distributeData.find((item) => item.name === name);
                        const arr = [`{iconName|}{offsetBlock|}{name|${name}}{percent|${obj.percent}}{unit|%}`];
                        return arr.join('');
                    },
                    align: 'right',
                    textStyle: {
                        color: '#FFF',
                        fontSize: 12,
                        lineHeight: 20,
                        rich: {
                            name: {
                                color: 'rgba(255,255,255, 0.9)',
                                fontSize: 12,
                                align: 'left',
                                textAlign: 'left',
                                padding: [0, 5, 0, 5],
                            },
                            percent: {
                                // color: '#2BDFD4',
                                fontSize: 12,
                                width: 40,
                                // textAlign: 'right',
                                // backgroundColor: '#00b7ff',
                                // padding: [0, 0, 0, 30]
                            },
                            unit: {
                                color: 'rgba(255,255,255, 0.7)',
                                fontSize: 12,
                                // width: 100,
                                padding: [0, 10, 0, 5],
                            },
                        },
                    },
                    data: that.distributeData.map((dItem, dIndex) => {
                        let maxLen = 0;
                        that.distributeData.forEach((item) => {
                            if (maxLen < item.name.length) {
                                maxLen = item.name.length;
                            }
                        });
                        return {
                            ...dItem,
                            textStyle: {
                                rich: {
                                    iconName: {
                                        width: 8,
                                        height: 8,
                                        borderRadius: 2,
                                        backgroundColor: colorList[dIndex],
                                    },
                                    // 定义特殊颜色
                                    percent: {
                                        color: colorList[dIndex],
                                    },
                                    value: {
                                        color: colorList[dIndex],
                                    },
                                    offsetBlock: {
                                        width: 8,
                                        padding: [0, -((maxLen - dItem.name.length) * 10), 0, 0],
                                        height: 8,
                                    },
                                    name: {
                                        width: 50,
                                        padding: [0, 40 + (maxLen - dItem.name.length) * 10, 0, 0],
                                        // padding:  [0, 40 +  (maxLen - dItem.name.length)* 10, 0, 0]
                                    },
                                },
                            },
                        };
                    }),
                },

                series: [
                    {
                        // 最外圆圈
                        type: 'pie',
                        zlevel: 1,

                        radius: ['50%', '75%'],
                        center: ['25%', '50%'],
                        itemStyle: {
                            //  borderColor: '#0A1934',
                            // borderWidth:5,
                            color: function (params) {
                                return colorList1[params.dataIndex];
                            },
                        },
                        label: {
                            show: false,
                        },
                        data: optionData,
                    },
                    {
                        type: 'pie',
                        radius: ['79%', '80%'],
                        center: ['25%', '50%'],

                        // radius: '90%',
                        emphasis: {
                            scaleSize: 20,
                        },
                        clockwise: false,

                        itemStyle: {
                            shadowBlur: 1,
                            shadowColor: 'rgba(15, 79, 150,0.61)',
                            color: 'rgba(23,138,173,1)',
                        },
                        label: {
                            show: false,
                        },
                        data: [0],
                    },
                ],
            };
            this.barChart.setOption(option);
        },
        listChannel() {
            listChannel().then((res) => {
                console.log('视频列表res结果：', res);
                if (res.code === 200) {
                    this.sipList = res.rows;
                    this.tempSipList = res.rows;
                    this.handlePlay('', this.sipList[0], 0);
                }
            });
        },
        // 播放
        handlePlay(event, item, index) {
            const _this = this;
            console.log(item);
            startPlay(item.deviceSipId, item.channelSipId).then((res) => {
                if (res.code === 200) {
                    if (!_this.$refs[`player_${index}`][0].isInit) {
                        _this.$refs[`player_${index}`][0].init();
                    }
                    _this.tempSipList[index].streamId = res.data.streamId;
                    _this.tempSipList[index].playurl = res.data.playurl;
                    _this.$refs[`player_${index}`][0].play(res.data.playurl);
                    event.target.style.visibility = 'hidden';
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
                    }
                    _this.$refs[`player_${index}`][0] && _this.$refs[`player_${index}`][0].close();
                });
            }
        },
        resize() {
            this.lineChart = this.$echarts.init(this.$refs['line-chart']);
            this.barChart = this.$echarts.init(this.$refs['bar-chart']);
            this.lineChart.resize();
            this.barChart.resize();
        },
    },
    mounted() {
        this.initLineChart();
        this.initBarChart();
        this.resize();
    },
};
</script>

<style lang="scss">
#app .large-screen.layout {
    .security {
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
            &.security-center {
                width: 875px;
                height: 330px;
                align-self: flex-end;
            }
            width: 483px;
            height: 100%;
            background-color: rgba(5, 25, 53, 0.6);
            border-radius: 6px;
            box-sizing: border-box;
            padding: 0 33px 0 20px;

            backdrop-filter: blur(4px);
            -webkit-backdrop-filter: blur(4px);

            &:has(.security-overview) {
                padding: 16px 20px;
            }

            .security-device {
                height: 240px;
                box-sizing: border-box;
                padding-top: 6px;
                .device-top {
                    background: linear-gradient(to right, rgba(53, 148, 255, 0) 0%, rgba(53, 148, 255, 0) 10%, rgba(53, 148, 255, 0.1) 50%, rgba(53, 148, 255, 0) 90%, rgba(53, 148, 255, 0) 100%);
                    margin-bottom: 5px;
                    height: 48px;
                    .device-icon {
                        width: 65px;
                        height: 48px;
                    }
                    .device-value {
                        font-family: 'yanfan-ysbth';
                        .value-label {
                            font-size: 13.5px;
                            font-weight: 400;
                            color: #d1d6df;
                            margin-right: 7px;
                        }
                        .value-num {
                            font-size: 15px;
                            font-weight: 400;
                            color: #3affdc;
                            &.sum {
                                color: #3affdc;
                            }
                            &.on {
                                color: #3dbdff;
                            }
                            &.off {
                                color: #ffae3a;
                            }
                        }
                    }
                }
                .device-main {
                    height: calc(100% - 53px);
                    overflow-x: auto;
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
                    .device-card {
                        width: 71px;
                        height: 139px;
                        margin-right: 20px;
                        background: url('../../assets/images/largeScreen/security/device-bg.png') no-repeat 100% 100% / 100% 100%;
                        box-sizing: border-box;
                        padding-top: 63px;
                        text-align: center;
                        flex-shrink: 0;
                        .device-value {
                            font-weight: 900;
                            margin: 6px 0;
                            font-size: 20px;
                            color: #19d7e8;
                        }
                        .device-title {
                            font-size: 12px;
                            font-weight: 400;
                            color: #d1d6df;
                        }
                    }
                }
            }
            .security-current {
                height: 260px;
            }
            .security-power {
                height: 274px;
            }
            .security-warning {
                height: 246px;
                .warning-table {
                    height: 100%;
                    overflow: hidden;
                    .warning-head {
                        height: 36px;
                        width: 100%;
                        .warning-td {
                            font-size: 10.73px;
                            font-weight: 400;
                            color: #00fcff;
                            text-align: center;
                            &:nth-child(1) {
                                width: 80px;
                            }
                            &:nth-child(2) {
                                width: 80px;
                            }
                            &:nth-child(3) {
                                width: 80px;
                            }
                            &:nth-child(4) {
                                width: calc(100% - 320px);
                            }
                            &:nth-child(5) {
                                width: 80px;
                            }
                        }
                    }
                    .warning-body {
                        width: 100%;
                        height: calc(100% - 36px);
                        overflow-y: auto;
                        &::-webkit-scrollbar {
                            width: 5px;
                            border-radius: 2.2px;
                            border: 0.5px solid #00e4ff;
                        }
                        &::-webkit-scrollbar-thumb {
                            width: 2px;
                            border-radius: 2.2px;
                            background: #64e7ff;
                        }
                    }
                    .warning-row {
                        height: 36px;
                        width: 100%;
                        background-color: rgba(27, 130, 183, 0.12);
                        &:nth-child(2n + 1) {
                            background-color: rgba(27, 130, 183, 0.22);
                        }
                        .warning-td {
                            font-size: 10.73px;
                            font-weight: 400;
                            color: #b9ccdf;
                            text-align: center;

                            .warning-tag {
                                width: 46px;
                                height: 20px;
                                line-height: 18px;
                                text-align: center;
                                background: #05547e;
                                border-radius: 3px;
                                font-size: 10.5px;
                                font-weight: 400;
                                color: #b9ccdf;
                                border: 1px solid #00b4ff;
                                box-sizing: border-box;
                            }

                            &:nth-child(1) {
                                width: 80px;
                                color: #28e8ff;
                            }
                            &:nth-child(2) {
                                width: 80px;
                            }
                            &:nth-child(3) {
                                width: 80px;
                            }
                            &:nth-child(4) {
                                width: calc(100% - 320px);
                            }
                            &:nth-child(5) {
                                width: 80px;
                                color: #28e8ff;
                            }
                        }
                    }
                }
            }
            .security-overview {
                width: 100%;
                height: calc(100% - 58px);
                padding-top: 16px;
                overflow-y: auto;
                &::-webkit-scrollbar {
                    display: none;
                }
                .jessibuca-container .jessibuca-controls .jessibuca-controls-item {
                    padding: 0 5px;
                    font-size: 8px;
                }
                .video-card {
                    display: inline-block;
                    width: calc((100% - 20px) / 2);
                    height: 160px;
                    margin: 0 20px 29px 0;
                    position: relative;
                    background: url('../../assets/images/largeScreen/security/video-img.png') no-repeat 100% 100% / 100% 100%;
                    padding: 10px;
                    box-sizing: border-box;
                    .video-name {
                        font-size: 14px;
                        line-height: 20px;
                        color: #00fcff;
                        font-weight: 550;
                        margin-bottom: 10px;
                        text-align: center;
                    }
                    .el-icon-caret-right.btn {
                        position: absolute;
                        left: 15px;
                        bottom: 15px;
                        z-index: 99999;
                        border-radius: 50%;
                        background: #fff;
                        padding: 5px;
                        cursor: pointer;
                        color: #606266;
                    }
                    .video-img {
                        width: 100%;
                        height: 100%;
                    }
                    &:nth-child(2n) {
                        margin-right: 0;
                    }
                }
            }
        }
    }
}
</style>
