<template>
    <div class="fire flex-between">
        <div class="fire-box">
            <div class="box-title">消防建设总览</div>
            <div class="fire-overview">
                <div class="overview-top flex-between">
                    <img class="overview-icon" src="@/assets/images/largeScreen/fire/overview-icon.png" alt="" />
                    <div class="overview-value flex-center">
                        <div class="value-label">总数</div>
                        <div class="value-num sum">{{ deviceData.sum }}</div>
                    </div>
                    <div class="overview-value flex-center">
                        <div class="value-label">在线</div>
                        <div class="value-num on">{{ deviceData.online }}</div>
                    </div>
                    <div class="overview-value flex-center">
                        <div class="value-label">离线</div>
                        <div class="value-num off">{{ deviceData.underline }}</div>
                    </div>
                </div>
                <div class="security-current">
                    <div ref="bar-chart" style="width: 100%; height: 100%"></div>
                </div>
                <div class="overview-list">
                    <div class="overview-card" v-for="(item, index) in distributeData" :key="index">
                        <div class="card-main flex-between" @click="findDevice(item.productId)">
                            <div class="card-title">{{ item.name }}</div>
                            <div class="card-value">{{ item.value }}</div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="box-title">设备状态检测</div>
            <div class="fire-device">
                <div class="device-top flex-between">
                    <img class="device-icon" src="@/assets/images/largeScreen/fire/device-icon.png" alt="" />

                    <div class="device-value flex-center">
                        <div class="value-label">在线</div>
                        <div class="value-num underline">{{ deviceData.online }}</div>
                    </div>
                    <div class="device-value flex-center">
                        <div class="value-label">离线</div>
                        <div class="value-num on">{{ deviceData.underline }}</div>
                    </div>
                    <div class="device-value flex-center"></div>
                </div>
                <div class="device-ranking">
                    <div class="ranking-row flex-between">
                        <img class="ranking-icon" src="@/assets/images/largeScreen/fire/device-ranking01.png" alt="" />
                        <div class="ranking-main">
                            <div class="ranking-title">正常</div>
                            <div class="ranking-bottom flex-between">
                                <div class="ranking-bar">
                                    <div class="ranking-line normal" :style="`width: ${statusList.zhengchang}%`">
                                        <img class="ranking-ball" src="@/assets/images/largeScreen/fire/ranking-point01.png" alt="" />
                                    </div>
                                </div>
                                <div class="ranking-value">{{ statusList.zhengchang }}%</div>
                            </div>
                        </div>
                    </div>
                    <div class="ranking-row flex-between">
                        <img class="ranking-icon" src="@/assets/images/largeScreen/fire/device-ranking02.png" alt="" />
                        <div class="ranking-main">
                            <div class="ranking-title">故障</div>
                            <div class="ranking-bottom flex-between">
                                <div class="ranking-bar">
                                    <div class="ranking-line risk" :style="`width: ${statusList.guzhang}%`">
                                        <img class="ranking-ball" src="@/assets/images/largeScreen/fire/ranking-point02.png" alt="" />
                                    </div>
                                </div>
                                <div class="ranking-value">{{ statusList.guzhang }}%</div>
                            </div>
                        </div>
                    </div>
                    <div class="ranking-row flex-between">
                        <img class="ranking-icon" src="@/assets/images/largeScreen/fire/device-ranking03.png" alt="" />
                        <div class="ranking-main">
                            <div class="ranking-title">报警</div>
                            <div class="ranking-bottom flex-between">
                                <div class="ranking-bar">
                                    <div class="ranking-line danger" :style="`width: ${statusList.yanzhonggaojing}%`">
                                        <img class="ranking-ball" src="@/assets/images/largeScreen/fire/ranking-point03.png" alt="" />
                                    </div>
                                </div>
                                <div class="ranking-value">{{ statusList.yanzhonggaojing }}%</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
<!--             <div class="fire-power">-->
<!--                <div ref="line-chart" style="width: 100%; height: 100%"></div>-->
<!--            </div>-->
<!--            <div class="box-title">实时电流</div>-->
<!--            <div class="fire-current">-->
<!--                <div ref="bar-chart" style="width: 100%; height: 100%"></div>-->
<!--            </div>-->
        </div>

<!--        <div class="fire-box fire-center"></div>-->
        <div class="fire-box">
            <div class="box-title">报警信息</div>
            <div class="fire-risk">
                <div class="risk-table">
                    <div class="risk-head flex-between">
                        <div class="risk-td">序号</div>
                        <div class="risk-td">设备名称</div>
                        <div class="risk-td">位置</div>
                        <div class="risk-td">告警次数</div>
                    </div>
                    <div class="risk-body">
                        <div class="risk-row flex-between" v-for="(item, index) in riskData" :key="index">
                            <div class="risk-td flex-center">
                                <div class="risk-tag">{{ index + 1 }}</div>
                            </div>
                            <div class="risk-td">{{ item.deviceName }}</div>
                            <div class="risk-td">{{ item.address }}</div>
                            <div class="risk-td">{{ item.count }}</div>
                        </div>
                        <el-empty :image="nullIcon" :image-size="100" v-if="riskData.length == 0"></el-empty>
                    </div>
                </div>
            </div>
            <div class="box-title">区域报警统计</div>
            <div class="fire-analysis">
                <div class="analysis-top flex-between">
                    <img class="analysis-icon" src="@/assets/images/largeScreen/fire/analysis-icon01.png" alt="" />
                    <div class="analysis-info">
<!--                        <div class="analysis-row flex-between">-->
<!--                            <div class="analysis-data flex-center">-->
<!--                                <div>中联伟业</div>-->
<!--                                <div class="analysis-value">28%</div>-->
<!--                            </div>-->
<!--                            <div class="analysis-data flex-center">-->
<!--                                <div>中驰山庄</div>-->
<!--                                <div class="analysis-value">28%</div>-->
<!--                            </div>-->
<!--                            <div class="analysis-data flex-center">-->
<!--                                <div>椰海风情</div>-->
<!--                                <div class="analysis-value">28%</div>-->
<!--                            </div>-->
<!--                        </div>-->
                    </div>
                </div>
                <div class="analysis-chart">
                    <div style="width: 100%; height: 100%" ref="line-Chart-Bj"></div>
                </div>
            </div>
            <div class="box-title">近30天巡检统计</div>
            <div class="fire-analysis">
                <div class="analysis-top flex-between">
                    <img class="analysis-icon" src="@/assets/images/largeScreen/fire/analysis-icon02.png" alt="" />
                    <div class="analysis-info">
                        <div class="analysis-title">
                            <div class="title-text">巡检结果</div>
                        </div>
                        <div class="analysis-row flex-between">
                            <div class="analysis-data flex-center">
                                <div>已巡检</div>
                                <div class="analysis-value">30个</div>
                            </div>
                            <div class="analysis-data flex-center">
                                <div>正常结果</div>
                                <div class="analysis-value">20个</div>
                            </div>
                            <div class="analysis-data flex-center">
                                <div>异常结果</div>
                                <div class="analysis-value">10个</div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="analysis-chart">
                    <div ref="pie-chart" style="width: 100%; height: 100%"></div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import * as echarts from 'echarts';
import { getOverviewData,fireProportion ,fireProductStatus,fireProductAlert,fireAlertStatistics} from '@/api/iot/dashBoard';

import 'echarts-gl';
export default {
    name: 'Fire',
    data() {
        return {
            // 消防建设总览
            deviceData: {
                sum: 100,
                online: 70,
                underline: 30,
            },
            distributeData: [
                {
                    name: '标志灯',
                    value: '159',
                    percent: '1.59',
                },
                {
                    name: '地面灯',
                    value: '32',
                    percent: '10.89',
                },
                {
                    name: '楼层灯',
                    value: '167',
                    percent: '2.23',
                },
                {
                    name: '禁止入内',
                    value: '333',
                    percent: '7.8',
                }
            ],

            // 消防设备数量
            legendList: [
                { label: 'LORA感烟探测器', value: 10 },
                { label: 'AI摄像头', value: 10 },
                { label: 'NB感烟探测器', value: 10 },
                { label: '消防主机', value: 20 },
                { label: '智能断路器', value: 10 },
                { label: '其他设备', value: 10 },
            ],
            // 消防建设总览
            statusData: {
                online: 70,
                underline: 30,
            },
            // 设备占比
            statusList: {},
            // 单位风险排行
            riskData: [
                {
                    deviceName: 'AI摄像头',
                    address: '宝临厂区一号厂房',
                    count: 211,
                },
                {
                    deviceName: 'AI摄像头',
                    address: '宝临厂区一号厂房',
                    count: 211,
                },
                {
                    deviceName: 'AI摄像头',
                    address: '宝临厂区一号厂房',
                    count: 211,
                },
                {
                    deviceName: 'AI摄像头',
                    address: '宝临厂区一号厂房',
                    count: 211,
                },
                {
                    deviceName: 'AI摄像头',
                    address: '宝临厂区一号厂房',
                    count: 211,
                },
                {
                    deviceName: 'AI摄像头',
                    address: '宝临厂区一号厂房',
                    count: 211,
                },
                {
                    deviceName: 'AI摄像头',
                    address: '宝临厂区一号厂房',
                    count: 211,
                },
                {
                    deviceName: 'AI摄像头',
                    address: '宝临厂区一号厂房',
                    count: 211,
                },
            ],
            // 近30天报警统计单位响应率
            warningAnalysisList: [
                { label: '中联伟业', rate: '86%' },
                { label: '中驰山庄', rate: '86%' },
                { label: '椰海风情', rate: '86%' },
            ],
            // 近30天报警统计图表
            warningAnalysisAxis: ['中联伟业', '中驰山庄', '椰海风情'],
            warningAnalysisData: [1, 4, 100],
            //耗电占比
            rateAnalysisList: [
                { label: '已巡检', count: 30 },
                { label: '正常结果', count: 20 },
                { label: '异常结果', count: 10 },
            ],
            rateAixsData: ['耗电1', '耗电2', '耗电3', '耗电4'], //耗电占比的图例
            rateSeriesData: [10, 10, 26, 20], //耗电占比的数据
            color: ['#c4aa5e', '#e44660', '#25eebd', '#2a66d1', '#fdfeff'],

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
            lineChartBj: null,
            barChart: null,
        };
    },

    created() {
        // 立即执行一次
        this.executeMethods();
        //
        // // 设置定时器，每10秒执行一次
        // this.timer = setInterval(() => {
        //     this.executeMethods();
        // }, 10000);

    },
    activated() {
        // 组件激活时（页面可见时）启动定时器
        this.timer = setInterval(() => {
            this.executeMethods();
        }, 10000);
    },
    deactivated() {
        // 组件失活时（页面不可见时）清除定时器
        if (this.timer) {
            clearInterval(this.timer);
            this.timer = null;
        }
    },
    beforeDestroy() {
        // 组件销毁时确保清除定时器
        if (this.timer) {
            clearInterval(this.timer);
        }
    },
    methods: {
        findDevice(productId) {
            this.$router.push({
                path: '/iotdev/iot/device',
                query: {
                    t: Date.now(),
                    productId: productId,
                },
            });
        },
        executeMethods(){
            //设备数量
            this.getDeviceData();
            //设备占比
            this.fireProportion();
            //设备状态检测
            this.fireProductStatus();
            //告警信息
            this.fireProductAlert();
            //近30天报警统计
            this.fireAlertStatistics();
        },
        getDeviceData() {
            getOverviewData().then((response) => {
                this.deviceData = response.data.fire;
            });
        },
        fireProportion() {
            fireProportion().then((response) => {
                this.distributeData = response.data;
                this.updateBarChart();
            });
        },
        fireProductStatus() {
            fireProductStatus().then((response) => {
                this.statusList = response.data.fire;
            });
        },
        fireProductAlert() {
            fireProductAlert().then((response) => {
                this.riskData = response.data;
            });
        },
        fireAlertStatistics() {
            fireAlertStatistics().then((response) => {
                this.warningAnalysisAxis = response.data.warningAnalysisAxis;
                this.warningAnalysisData = response.data.warningAnalysisData;
                this.updateInitLineChartBj();
            });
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
                        const arr = [`{iconName|}{offsetBlock|}    {name|${name}}{percent|${obj.percent}}{unit|%}`];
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
        initLineChartBj() {
            this.lineChartBj = this.$echarts.init(this.$refs['line-Chart-Bj']);
            this.updateInitLineChartBj();
        },
        updateInitLineChartBj() {
            let option = {
                tooltip: {
                    trigger: 'axis',
                    backgroundColor: 'rgba(33,56,77,1)',
                    borderColor: 'rgba(33,56,77,1)',
                    textStyle: {
                        color: '#fff',
                        fontSize: 14,
                    },
                    axisPointer: {
                        lineStyle: {
                            color: 'rgba(19,255,241,1)',
                            type: 'dashed',
                            width: 2,
                        },
                    },
                },
                grid: {
                    top: '16%',
                    right: '4%',
                    bottom: '4%',
                    left: '6%',
                    containLabel: true,
                },
                xAxis: {
                    data: this.warningAnalysisAxis,
                    type: 'category',
                    boundaryGap: true,
                    axisLine: {
                        lineStyle: {
                            color: '#cdd5e2',
                        },
                    },
                    axisTick: {
                        show: false, // 去除刻度线
                    },
                },
                yAxis: {
                    type: 'value',
                    axisTick: { show: false },
                    axisLine: {
                        show: false,
                        lineStyle: {
                            color: '#cdd5e2',
                        },
                    },
                    splitLine: {
                        show: true,
                        lineStyle: {
                            type: 'dashed',
                            color: '#091f39',
                        },
                    },
                },
                series: [
                    {
                        name: '总告警数',
                        smooth: true,
                        type: 'line',
                        // 填充颜色设置
                        areaStyle: {
                            color: new echarts.graphic.LinearGradient(
                                0,
                                0,
                                0,
                                1,
                                [
                                    {
                                        offset: 0,
                                        color: 'rgba(0, 173, 255, 100)', // 渐变色的起始颜色
                                    },
                                    {
                                        offset: 1,
                                        color: 'rgba(0, 173, 255, 0)', // 渐变线的结束颜色
                                    },
                                ],
                                false
                            ),
                            shadowColor: '#00ADFF',
                        },
                        // 开始不显示拐点， 鼠标经过显示
                        showSymbol: false,
                        symbolSize: 8,
                        // 设置拐点颜色以及边框
                        itemStyle: {
                            color: 'rgba(0, 173, 255, 100)',
                        },
                        data: this.warningAnalysisData,
                    },
                ],
            };
            this.lineChartBj.setOption(option);
        },
        initBarChartBj() {
            this.barChart = this.$echarts.init(this.$refs['barChart']);
        },
        drawStats() {
            // 基于准备好的dom，初始化echarts实例
            this.pieChart = this.$echarts.init(this.$refs['pie-chart']);
            var option;
            let colors = ['#09586b', '#ff9b27', '#ffd344', '#025eb0'];
            let xData = this.rateAixsData;
            let yData = this.rateSeriesData;
            // 传入数据生成 option
            let optionsData = [];
            for (let i = 0; i < xData.length; i++) {
                optionsData.push({
                    name: xData[i],
                    value: yData[i],
                    itemStyle: {
                        opacity: 0.6,
                        color: colors[i],
                    },
                });
            }

            const series = this.getPie3D(optionsData, 0.8, 240, 28, 26, 0.5);
            option = {
                legend: {
                    tooltip: {
                        show: true,
                    },
                    data: xData,
                    top: '5%',
                    icon: 'circle',
                    textStyle: {
                        color: '#fff',
                        fontSize: 14,
                    },
                },
                animation: false,
                tooltip: {
                    formatter: (params) => {
                        if (params.seriesName !== 'mouseoutSeries' && params.seriesName !== 'pie2d') {
                            return `${params.seriesName}<br/><span style="display:inline-block;margin-right:5px;border-radius:10px;width:10px;height:10px;background-color:${params.color};"></span>${
                                option.series[params.seriesIndex].pieData.value
                            }`;
                        }
                    },
                    textStyle: {
                        fontSize: 12,
                    },
                },
                title: {
                    x: 'center',
                    top: '20',
                    textStyle: {
                        color: '#fff',
                        fontSize: 12,
                    },
                },
                labelLine: {
                    show: true,
                    lineStyle: {
                        color: 'transparent',
                    },
                },
                label: {
                    color: 'transparent',
                    position: 'outside',
                    formatter: '{b} \n{c} {d}%',
                },
                xAxis3D: {
                    min: -1,
                    max: 1,
                },
                yAxis3D: {
                    min: -1,
                    max: 1,
                },
                zAxis3D: {
                    min: -1,
                    max: 1,
                },
                grid3D: {
                    show: false,
                    boxWidth: 150,
                    boxHeight: 1.5,
                    boxDepth: 150,
                    top: '30%',
                    bottom: '10%',
                    //					environment: '#021041',
                    viewControl: {
                        distance: 340,
                        alpha: 25,
                        beta: 20,
                        // autoRotate: true, // 自动旋转
                    },
                },
                series: series,
            };
            this.pieChart.setOption(option);
        },
        getParametricEquation(startRatio, endRatio, isSelected, isHovered, k, height) {
            let heightProportion = 5;

            // 计算
            let midRatio = (startRatio + endRatio) / 3;

            let startRadian = startRatio * Math.PI * 2;
            let endRadian = endRatio * Math.PI * 2;
            let midRadian = midRatio * Math.PI * 2;

            // 如果只有一个扇形，则不实现选中效果。
            if (startRatio === 0 && endRatio === 1) {
                isSelected = false;
            }

            // 通过扇形内径/外径的值，换算出辅助参数 k（默认值 1/3）
            k = typeof k !== 'undefined' ? k : 1 / 3;

            // 计算选中效果分别在 x 轴、y 轴方向上的位移（未选中，则位移均为 0）
            let offsetX = isSelected ? Math.cos(midRadian) * 0.1 : 0;
            let offsetY = isSelected ? Math.sin(midRadian) * 0.1 : 0;

            // 计算高亮效果的放大比例（未高亮，则比例为 1）
            let hoverRate = isHovered ? 1.1 : 1;

            // 返回曲面参数方程
            return {
                u: {
                    min: -Math.PI,
                    max: Math.PI * 3,
                    step: Math.PI / 32,
                },

                v: {
                    min: 0,
                    max: Math.PI * 2,
                    step: Math.PI / 20,
                },

                x: function (u, v) {
                    if (u < startRadian) {
                        return offsetX + Math.cos(startRadian) * (1 + Math.cos(v) * k) * hoverRate;
                    }
                    if (u > endRadian) {
                        return offsetX + Math.cos(endRadian) * (1 + Math.cos(v) * k) * hoverRate;
                    }
                    return offsetX + Math.cos(u) * (1 + Math.cos(v) * k) * hoverRate;
                },

                y: function (u, v) {
                    if (u < startRadian) {
                        return offsetY + Math.sin(startRadian) * (1 + Math.cos(v) * k) * hoverRate;
                    }
                    if (u > endRadian) {
                        return offsetY + Math.sin(endRadian) * (1 + Math.cos(v) * k) * hoverRate;
                    }
                    return offsetY + Math.sin(u) * (1 + Math.cos(v) * k) * hoverRate;
                },

                z: function (u, v) {
                    if (u < -Math.PI * 0.5) {
                        return Math.sin(u);
                    }
                    if (u > Math.PI * 2.5) {
                        return Math.sin(u);
                    }
                    console.log(height, 'height');
                    return Math.sin(v) > 0 ? heightProportion * height : -1;
                },
            };
        },
        // 生成模拟 3D 饼图的配置项
        getPie3D(pieData, internalDiameterRatio) {
            let series = [];
            let sumValue = 0;
            let startValue = 0;
            let endValue = 0;
            let legendData = [];
            let linesSeries = []; // line3D模拟label指示线
            let k = typeof internalDiameterRatio !== 'undefined' ? (1 - internalDiameterRatio) / (1 + internalDiameterRatio) : 1 / 3;

            // 为每一个饼图数据，生成一个 series-surface 配置
            for (let i = 0; i < pieData.length; i++) {
                sumValue += pieData[i].value;

                let seriesItem = {
                    name: typeof pieData[i].name === 'undefined' ? `series${i}` : pieData[i].name,
                    type: 'surface',
                    parametric: true,
                    wireframe: {
                        show: false,
                    },
                    pieData: pieData[i],
                    pieStatus: {
                        selected: false,
                        hovered: false,
                        k: k,
                    },
                };

                if (typeof pieData[i].itemStyle != 'undefined') {
                    let itemStyle = {};

                    typeof pieData[i].itemStyle.color != 'undefined' ? (itemStyle.color = pieData[i].itemStyle.color) : null;
                    typeof pieData[i].itemStyle.opacity != 'undefined' ? (itemStyle.opacity = pieData[i].itemStyle.opacity) : null;

                    seriesItem.itemStyle = itemStyle;
                }
                series.push(seriesItem);
            }

            // 使用上一次遍历时，计算出的数据和 sumValue，调用 getParametricEquation 函数，
            // 向每个 series-surface 传入不同的参数方程 series-surface.parametricEquation，也就是实现每一个扇形。
            for (let i = 0; i < series.length; i++) {
                endValue = startValue + series[i].pieData.value;
                series[i].pieData.startRatio = startValue / sumValue;
                series[i].pieData.endRatio = endValue / sumValue;
                series[i].parametricEquation = this.getParametricEquation(series[i].pieData.startRatio, series[i].pieData.endRatio, false, false, k, series[i].pieData.value);

                startValue = endValue;
                legendData.push(series[i].name);
            }
            series = series.concat(linesSeries);

            // 最底下圆盘
            series.push({
                name: 'mouseoutSeries',
                type: 'surface',
                parametric: true,
                wireframe: {
                    show: false,
                },
                itemStyle: {
                    opacity: 1,
                    color: 'rgba(25, 93, 176, 1)',
                },
                parametricEquation: {
                    u: {
                        min: 0,
                        max: Math.PI * 2,
                        step: Math.PI / 20,
                    },
                    v: {
                        min: 0,
                        max: Math.PI,
                        step: Math.PI / 20,
                    },
                    x: function (u, v) {
                        return ((Math.sin(v) * Math.sin(u) + Math.sin(u)) / Math.PI) * 2;
                    },
                    y: function (u, v) {
                        return ((Math.sin(v) * Math.cos(u) + Math.cos(u)) / Math.PI) * 2;
                    },
                    z: function (u, v) {
                        return Math.cos(v) > 0 ? -0 : -1.5;
                    },
                },
            });
            return series;
        },
        resize() {
            this.lineChartBj = this.$echarts.init(this.$refs['line-Chart-Bj']);
            this.pieChart = this.$echarts.init(this.$refs['pie-chart']);
            this.lineChartBj.resize();
            this.pieChart.resize();
        },
    },
    mounted() {
        this.drawStats();
        this.initLineChartBj();
        this.initBarChart();
        this.resize();
        // this.initBarChartBj();
    },
};
</script>

<style lang="scss">
#app .large-screen.layout {
    .fire {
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

        .fire-box {
            &.fire-center {
                width: 875px;
                height: 330px;
                align-self: flex-end;
                background: none;
            }

            width: 483px;
            height: 100%;
            background-color: rgba(5, 25, 53, 0.6);
            border-radius: 6px;
            box-sizing: border-box;
            padding: 0 33px 0 20px;
            backdrop-filter: blur(4px);
            -webkit-backdrop-filter: blur(4px);

            &:has(.fire-overview) {
                padding: 16px 20px;
            }
            .fire-overview {
                height: 502px;
                box-sizing: border-box;
                padding-top: 6px;

                .overview-top {
                    background: linear-gradient(to right, rgba(53, 148, 255, 0) 0%, rgba(53, 148, 255, 0) 10%, rgba(53, 148, 255, 0.1) 50%, rgba(53, 148, 255, 0) 90%, rgba(53, 148, 255, 0) 100%);
                    margin-bottom: 5px;
                    height: 48px;

                    .overview-icon {
                        width: 65px;
                        height: 48px;
                    }

                    .overview-value {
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

                .overview-center {
                    height: 250px;

                    .center-img {
                        width: 170px;
                        height: 175px;
                        background: url('../../assets/images/largeScreen/fire/overview-center-img.png') no-repeat 100% 100% / 100% 100%;

                        .center-value {
                            font-size: 17.26px;
                            text-align: center;
                            color: #fefefe;
                            box-shadow: 0 1px 3px 0 #030b1b96;
                            line-height: 20px;
                            margin-bottom: 5px;
                        }

                        .center-label {
                            font-size: 10px;
                            text-align: center;
                            font-weight: 400;
                            color: #fefefe;
                            box-shadow: 0 1px 3px 0 #030b1b96;
                        }
                    }

                    .overview-legend {
                        max-height: 250px;
                        overflow-y: auto;

                        &::-webkit-scrollbar {
                            width: 0;
                        }

                        .legend-row {
                            background: url('../../assets/images/largeScreen/fire/overview-legend-bg.png') no-repeat 100% 100% / 100% 100%;
                            margin-bottom: 12px;
                            width: 185px;
                            height: 24px;
                            justify-content: flex-start;

                            .legend-point {
                                width: 9px;
                                height: 9px;
                                margin: 0 12px;
                                border-radius: 50%;
                            }

                            .legend-value {
                                font-size: 10px;
                                text-align: center;
                                font-weight: 400;
                                color: #fefefe;
                                box-shadow: 0 1px 3px 0 #030b1b96;
                            }
                        }
                    }
                }

                .overview-list {
                    padding: 0 10px;
                    font-size: 0;

                    .overview-card {
                        display: inline-block;
                        width: 176px;
                        height: 45px;
                        margin: 0 calc(100% - 352px) 20px 0;

                        background: url('../../assets/images/largeScreen/fire/overview-border.png') no-repeat 100% 100% / 100% 100%;

                        &:nth-child(2n) {
                            margin-right: 0;
                        }

                        .card-main {
                            width: 100%;
                            height: 100%;
                            padding: 12px;

                            .card-title {
                                font-size: 12px;
                                font-weight: 400;
                                color: #d1d6df;
                            }

                            .card-value {
                                font-size: 16.66px;
                                font-weight: 400;
                                color: #d1d6df;
                            }
                        }
                    }
                }
            }
            .security-current {
                height: 260px;
            }
            .fire-device {
                height: 300px;
                box-sizing: border-box;
                padding-top: 6px;

                .device-top {
                    background: linear-gradient(to right, rgba(53, 148, 255, 0) 0%, rgba(53, 148, 255, 0) 10%, rgba(53, 148, 255, 0.1) 50%, rgba(53, 148, 255, 0) 90%, rgba(53, 148, 255, 0) 100%);
                    margin: 11px 0;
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
                            font-size: 21px;
                            font-weight: 400;
                            color: #3affdc;

                            &.sum {
                                color: #3affdc;
                            }

                            &.on {
                                color: #b30b0b;
                            }

                            &.off {
                                color: #ffae3a;
                            }
                        }
                    }
                }

                .device-ranking {
                    .ranking-row {
                        height: 70px;

                        .ranking-icon {
                            width: 66px;
                            height: 100%;
                            margin-right: 8px;
                        }

                        .ranking-main {
                            width: calc(100% - 74px);

                            .ranking-title {
                                font-size: 12.6px;
                                font-weight: 400;
                                color: #ffffff;
                                margin-bottom: 3px;
                            }

                            .ranking-bottom {
                                .ranking-bar {
                                    width: 284px;
                                    height: 5px;
                                    background-color: rgba(3, 36, 48, 1);

                                    .ranking-line {
                                        height: 5px;
                                        background: rgba(3, 36, 48, 0.52);
                                        display: flex;
                                        align-items: center;
                                        justify-content: flex-end;

                                        &.normal {
                                            background: linear-gradient(to right, #5794a2 0%, #1ccfe8 100%);
                                        }

                                        &.risk {
                                            background: linear-gradient(to right, #9d8865 0%, #d8ab4f 100%);
                                        }

                                        &.danger {
                                            background: linear-gradient(to right, #9c535a 0%, #e1596f 100%);
                                        }

                                        .ranking-ball {
                                            width: 21px;
                                            height: 21px;
                                            transform: translate(50%, 0%);
                                        }
                                    }
                                }

                                .ranking-value {
                                    font-size: 16.45px;
                                    text-align: center;
                                    font-weight: 400;
                                    color: #00fcff;
                                }
                            }
                        }
                    }
                }
            }

            .fire-current {
                height: 220px;
            }

            .fire-power {
                height: 246px;
            }

            .fire-risk {
                height: 160px;

                .risk-table {
                    height: 100%;
                    overflow: hidden;

                    .risk-head {
                        height: 36px;
                        width: 100%;

                        .risk-td {
                            font-size: 10.73px;
                            font-weight: 400;
                            color: #00fcff;
                            text-align: center;

                            &:nth-child(1) {
                                width: 80px;
                            }

                            &:nth-child(2) {
                                width: calc(100% - 350px);
                                text-align: left;
                            }

                            &:nth-child(3) {
                                width: 150px;
                            }

                            &:nth-child(4) {
                                width: 100px;
                            }
                        }
                    }

                    .risk-body {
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

                    .risk-row {
                        height: 36px;
                        width: 100%;
                        background-color: rgba(27, 130, 183, 0.12);

                        &:nth-child(2n + 1) {
                            background-color: rgba(27, 130, 183, 0.22);
                        }

                        .risk-td {
                            font-size: 10.73px;
                            font-weight: 400;
                            color: #b9ccdf;
                            text-align: center;

                            .risk-tag {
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
                            }

                            &:nth-child(2) {
                                width: calc(100% - 350px);
                                text-align: left;
                            }

                            &:nth-child(3) {
                                width: 150px;
                            }

                            &:nth-child(4) {
                                width: 100px;
                            }
                        }
                    }
                }
            }

            .fire-analysis {
                height: 307px;

                .analysis-top {
                    height: 67px;

                    .analysis-icon {
                        width: 65px;
                        height: 47px;
                        margin-right: 25px;
                    }

                    .analysis-info {
                        width: calc(100% - 90px);

                        .analysis-title {
                            font-family: 'yanfan-ysbth';
                            height: 25px;
                            font-size: 16px;
                            font-weight: 400;

                            background: linear-gradient(to right, rgba(53, 148, 255, 0) 0%, rgba(53, 148, 255, 0) 10%, rgba(53, 148, 255, 0.1) 50%, rgba(53, 148, 255, 0) 90%, rgba(53, 148, 255, 0) 100%);

                            .title-text {
                                background: -webkit-linear-gradient(#ffffff, #acddff);
                                -webkit-background-clip: text;
                                -webkit-text-fill-color: transparent;
                                background-clip: text; // 背景仅作用于文字区域
                                color: transparent;
                            }
                        }

                        .analysis-row {
                            padding: 10px 0;

                            .analysis-data {
                                font-size: 12px;
                                font-weight: 400;
                                color: #cedce6;

                                .analysis-value {
                                    margin-left: 10px;
                                    font-size: 14px;
                                    font-weight: 400;
                                    color: #32dcfb;
                                }
                            }
                        }
                    }
                }

                .analysis-chart {
                    width: 100%;
                    height: 213px;
                }
            }

            .fire-overview2 {
                width: 100%;
                height: calc(100% - 58px);
                padding-top: 16px;
                overflow-y: auto;

                &::-webkit-scrollbar {
                    display: none;
                }

                .video-card {
                    display: inline-block;
                    width: calc((100% - 20px) / 2);
                    height: 141.5px;
                    margin: 0 20px 29px 0;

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
