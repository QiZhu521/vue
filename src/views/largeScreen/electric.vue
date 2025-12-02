<template>
    <div class="electric flex-between">
        <div class="electric-box">
            <div class="box-title">设备统计</div>
            <div class="electric-device flex-center">
                <div class="device-card flex-between" @click="findDevice(deviceOverview.duanluqiProductId)">
                    <img src="../../assets/images/largeScreen/electric/device-icon01.png" alt="" class="device-icon" />
                    <div class="device-info">
                        <div class="device-title">智能断路器</div>
                        <div class="device-value">
                            {{ deviceOverview.duanluqi }}
                            <span class="value-unit">台</span>
                        </div>
                    </div>
                </div>
                <div class="device-card flex-between" @click="findDevice(deviceOverview.fangbaoguiProductId)">
                    <img src="../../assets/images/largeScreen/electric/device-icon02.png" alt="" class="device-icon" />
                    <div class="device-info">
                        <div class="device-title">防爆配电柜</div>
                        <div class="device-value">
                            {{ deviceOverview.fangbaogui }}
                            <span class="value-unit">台</span>
                        </div>
                    </div>
                </div>
                <div class="device-card flex-between" @click="findDevice(deviceOverview.feifangbaoguiProductId)">
                    <img src="../../assets/images/largeScreen/electric/device-icon03.png" alt="" class="device-icon" />
                    <div class="device-info">
                        <div class="device-title">非防爆配电柜</div>
                        <div class="device-value">
                            {{ deviceOverview.feifangbaogui }}
                            <span class="value-unit">台</span>
                        </div>
                    </div>
                </div>
                <div class="device-card flex-between" @click="findDevice(deviceOverview.bianyaqiProductId)">
                    <img src="../../assets/images/largeScreen/electric/device-icon04.png" alt="" class="device-icon" />
                    <div class="device-info">
                        <div class="device-title">变压器</div>
                        <div class="device-value">
                            {{ deviceOverview.bianyaqi }}
                            <span class="value-unit">台</span>
                        </div>
                    </div>
                </div>
            </div>
            <div class="box-title">设备状态</div>
            <div class="electric-status">
                <div class="status-main">
                    <div class="status-row flex-between" v-for="(item, index) in deviceData" :key="index">
                        <div class="status-name">{{ item.area }}</div>
                        <div class="status-td">
                            在线
                            <span class="status-value">{{ item.onlineNum }}</span>
                        </div>
                        <div class="status-td">
                            离线
                            <span class="status-value">{{ item.underlineNum }}</span>
                        </div>
                        <div class="status-td">
                            故障
                            <span class="status-value">{{ item.danger }}</span>
                        </div>
                        <div class="status-td">
                            预警
                            <span class="status-value">{{ item.warning }}</span>
                        </div>
                    </div>
                    <el-empty :image="nullIcon" :image-size="100" v-if="deviceData.length == 0"></el-empty>
                </div>
            </div>
            <div class="box-title">
                能耗用量统计
                <div class="title-select">
                    <div class="select-btn flex-center">
                        <img v-if="this.index != 0" src="@/assets/images/largeScreen/electric/title-point.png" alt="" class="btn-point2" @click="lastYear()"/>
                        <div class="btn-text">{{this.currentYear}}</div>
                        <img  v-if="this.index != 4" src="@/assets/images/largeScreen/electric/title-point.png" alt="" class="btn-point" @click="nextYear()"/>
                    </div>
                </div>
            </div>
            <div class="electric-power">
                <div ref="echartsRef" style="width: 100%; height: 100%"></div>
            </div>
        </div>
        <div class="electric-box electric-center flex-center">
            <div class="center-card online">
                <div class="center-value">{{ deviceStatus.onlineNum }}</div>
                <div class="center-title">在线</div>
            </div>
            <div class="center-card underline">
                <div class="center-value">{{ deviceStatus.warning }}</div>
                <div class="center-title">轻微问题</div>
            </div>
            <div class="center-card danger">
                <div class="center-value">{{ deviceStatus.danger }}</div>
                <div class="center-title">告警</div>
            </div>
        </div>
        <div class="electric-box">
            <div class="box-title">
                告警记录
                <div class="title-select">
                    <div class="select-btn flex-center">
                        <div class="btn-text" @click="goLayout(3)"><a style="color: #01f0ff">更多</a></div>
<!--                        <img src="@/assets/images/largeScreen/electric/title-point.png" alt="" class="btn-point" />-->
                    </div>
                </div>
            </div>
            <div class="electric-warn">
                <div class="warn-record flex-between" v-for="(item, index) in warningData" :key="index">
                    <div class="warn-icon flex-center">
                        {{ index + 1 }}
                    </div>
                    <div class="warn-content">
                        <div class="warn-title">{{ item.deviceName }}</div>
                        <div class="flex-between">
                            <div class="warn-info">{{ item.content }}</div>
                            <div class="warn-info">{{ item.date }}</div>
                        </div>
                    </div>

                    <div class="warn-line"></div>
                </div>
                <el-empty :image="nullIcon" :image-size="100" v-if="warningData.length == 0"></el-empty>
            </div>
            <div class="box-title">
                轻微问题
                <div class="title-select">
                    <div class="select-btn flex-center">
                        <div class="btn-text" @click="goLayout(2)"><a style="color: #01f0ff">更多</a></div>
<!--                        <img src="@/assets/images/largeScreen/electric/title-point.png" alt="" class="btn-point" />-->
                    </div>
                </div>
            </div>
            <div class="electric-warn">
                <div class="warn-record flex-between" v-for="(item, index) in slightData" :key="index">
                    <div class="warn-icon slight flex-center">
                        {{ index + 1 }}
                    </div>
                    <div class="warn-content">
                        <div class="warn-title">{{ item.deviceName }}</div>
                        <div class="flex-between">
                            <div class="warn-info">{{ item.content }}</div>
                            <div class="warn-info">{{ item.date }}</div>
                        </div>
                    </div>

                    <div class="warn-line"></div>
                </div>
                <el-empty :image="nullIcon" :image-size="100" v-if="slightData.length == 0"></el-empty>
            </div>
            <div class="box-title">
                能耗排行
                <div class="title-select flex-center">
                    <div class="select-btn flex-center" :class="dateType == 'month' ? 'active' : 'no-active'" @click="changeDateType('month')">
                        <div class="btn-text">近一月</div>
                    </div>
                    <div class="select-btn flex-center" :class="dateType == 'year' ? 'active' : 'no-active'" @click="changeDateType('year')">
                        <div class="btn-text">近一年</div>
                    </div>
                </div>
            </div>

            <div class="electric-current">
                <div ref="bar-chart" style="width: 100%; height: 100%" v-if="this.rankSeriesData.length != 0"></div>
                <el-empty :image="nullIcon" :image-size="100" v-if="this.rankSeriesData.length == 0"></el-empty>
            </div>
        </div>
    </div>
</template>

<script>
import * as echarts from 'echarts';
import { getDeviceData, getDeviceStatus, getDlqAlertLog, getMinorIssues, getAllElectric ,getCurrentMonthElectricityStatistics} from '@/api/iot/dashBoard';
import { energyCostStatisticsTimeWindowsByType } from '@/views/energy/api/energy/energyStatistics';
import nullIcon from '@/assets/icon/null.png';
export default {
    name: 'Electric',
    data() {
        return {
            index:0,
            dateList:[],
            currentYear:0,
            timer: null,
            // 设备统计
            deviceOverview: {
                duanluqi: '232', //智能断路器
                fangbaogui: '232', //防爆配电柜
                feifangbaogui: '232', //非防爆配电柜
                bianyaqi: '232', //变压器
            },
            allElectricList:[],
            realAxisData: ['1月', '3月', '5月', '7月', '9月', '11月', '12月'], //X轴
            realSeriesData: [820, 932, 901, 934, 1290, 1330, 1320],
            jianData: [],
            fengData: [],
            pingData: [],
            guData: [],
            //设备状态
            deviceData: [
                {
                    area: '宝临厂房',
                    online: 70,
                    underline: 30,
                    danger: 10,
                    warning: 20,
                },
                {
                    area: '酒钢检修箱',
                    online: 70,
                    underline: 30,
                    danger: 10,
                    warning: 20,
                },
                {
                    area: '宝临园区',
                    online: 70,
                    underline: 30,
                    danger: 10,
                    warning: 20,
                },
                {
                    area: '宝临厂房',
                    online: 70,
                    underline: 30,
                    danger: 10,
                    warning: 20,
                },
                {
                    area: '宝临厂房',
                    online: 70,
                    underline: 30,
                    danger: 10,
                    warning: 20,
                },
            ],
            // 能耗用电统计
            powerAxisData: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'], //X轴
            powerSeriesData: [820, 932, 901, 934, 1290, 1330, 1320, 932, 901, 1290, 1330,932 ], //数据
            //中间数据统计
            deviceStatus: {
                online: 48,
                underline: 24,
                danger: 10,
            },
            // 告警记录数据
            warningData: [],
            // 轻微问题
            slightData: [
                {
                    content: 'AI摄像头主动告警',
                    device: '1#静止无功发生器',
                    time: '2025-08-27 13:32:03',
                },
                {
                    content: 'AI摄像头主动告警',
                    device: '1#静止无功发生器',
                    time: '2025-08-27 13:32:03',
                },
                {
                    content: 'AI摄像头主动告警',
                    device: '1#静止无功发生器',
                    time: '2025-08-27 13:32:03',
                },
                {
                    content: 'AI摄像头主动告警',
                    device: '1#静止无功发生器',
                    time: '2025-08-27 13:32:03',
                },
                {
                    content: 'AI摄像头主动告警',
                    device: '1#静止无功发生器',
                    time: '2025-08-27 13:32:03',
                },
                {
                    content: 'AI摄像头主动告警',
                    device: '1#静止无功发生器',
                    time: '2025-08-27 13:32:03',
                },
                {
                    content: 'AI摄像头主动告警',
                    device: '1#静止无功发生器',
                    time: '2025-08-27 13:32:03',
                },
                {
                    content: 'AI摄像头主动告警',
                    device: '1#静止无功发生器',
                    time: '2025-08-27 13:32:03',
                },
                {
                    content: 'AI摄像头主动告警',
                    device: '1#静止无功发生器',
                    time: '2025-08-27 13:32:03',
                },
            ],
            // 能耗排行
            rankSeriesData: [

            ], //数据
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
            myChart: null,
            data2: [5869, 4695, 4213, 4025, 3865, 2985, 2795, 2730, 2670, 2580, 2480, 2380],
            xData: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
            offsetX: 10,
            offsetY: 5,
            dateType: 'month',
            nullIcon,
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
        this.getYear();
    },
    activated() {
        // 组件激活时（页面可见时）启动定时器
        this.timer = setInterval(() => {
            this.executeMethods();
        }, 240000);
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
        getYear() {
            this.currentYear = new Date().getFullYear()

        },
        nextYear() {
            this.currentYear = this.currentYear-1;
            this.index=  this.index+1;
            this.getPowerSeries();
        },
        lastYear() {
            this.currentYear = this.currentYear+1;
            this.index=  this.index-1;
            this.getPowerSeries();
        },
        executeMethods() {
            this.getDeviceData();
            this.getDeviceStatus();
            this.getDlqAlertLog();
            this.getMinorIssues();
            //本年能耗
            this.getPowerSeries();
        },
        energyData(data, timeType) {
            let completeData = [];

            if (timeType === 'hour') {
                // 确保有24小时的数据
                for (let i = 0; i < 24; i++) {
                    const hourData = data.find((item) => {
                        const date = new Date(item.time);
                        return date.getHours() === i;
                    });

                    if (hourData === undefined) {
                        completeData.push(0);
                    } else {
                        console.log(hourData, 'hourData');
                        // 处理不同的数据结构
                        const amount = hourData.totalAmount;
                        console.log(amount, 'amount');
                        if (typeof amount === 'object' && amount !== null && 'parsedValue' in amount) {
                            completeData.push(amount.parsedValue || 0);
                        } else {
                            completeData.push(amount || 0);
                        }
                    }
                }
            } else if (timeType === 'day') {
                // 确保有31天的数据
                for (let i = 1; i <= 31; i++) {
                    const dayData = data.find((item) => {
                        const date = new Date(item.time);
                        return date.getDate() === i;
                    });

                    if (dayData === undefined) {
                        completeData.push(0);
                    } else {
                        // 处理不同的数据结构
                        const amount = dayData.totalAmount;
                        if (typeof amount === 'object' && amount !== null && 'parsedValue' in amount) {
                            completeData.push(amount.parsedValue || 0);
                        } else {
                            completeData.push(amount || 0);
                        }
                    }
                }
            } else if (timeType === 'month') {
                // 创建一个月份到数据的映射
                const monthMap = {};
                data.forEach((item) => {
                    const month = new Date(item.time).getMonth();
                    const amount = item.totalAmount;

                    if (typeof amount === 'object' && amount !== null && 'parsedValue' in amount) {
                        monthMap[month] = amount.parsedValue || 0;
                    } else {
                        monthMap[month] = amount || 0;
                    }
                });

                // 确保有12个月的数据
                for (let i = 0; i < 12; i++) {
                    completeData.push(monthMap[i] || 0);
                }
            }

            return completeData;
        },
        getPowerSeries() {

            // 1. 获取灯光数据
            getAllElectric()
                .then((electricResponse) => {
                    this.allElectric = electricResponse.data.join(',');
                    this.allElectricList = electricResponse.data;
                    // 2. 发起统计请求并处理返回数据
                    return getCurrentMonthElectricityStatistics('year', '电', this.allElectric,this.currentYear);
                })
                .then((statsResponse) => {
                    // 3. 解析并存储统计结果
                    if (statsResponse && statsResponse.data) {
                        this.realAxisData = statsResponse.data.xAxis || [];
                        this.realSeriesData = statsResponse.data.data || [];
                        const year = this.currentYear;
                        const param = {
                            dateType: 'month',
                            begin: year + '-01-01',
                            end: year + '-12-31',
                            energyType: 7,
                            energyTypeList: null,
                            serialNumberList:this.allElectricList,
                            typeList: [1, 2, 3, 4],
                        };
                        return energyCostStatisticsTimeWindowsByType(param);
                    }
                })
                .then((powerResponse) => {
                    const keys = Object.keys(powerResponse.data);
                    console.log('powerResponse keys :', keys);

                    keys.forEach((key, index) => {
                        const data = powerResponse.data[key];
                        const value = this.energyData(data, 'month');
                        if (index === 0) {
                            // 折线图y轴数据
                            this.pingData = value;
                        } else if (index === 1) {
                            // 折线图y轴数据
                            this.guData = value;
                        } else if (index === 2) {
                            // 折线图y轴数据
                            this.fengData = value;
                        } else if (index === 3) {
                            // 折线图y轴数据
                            this.jianData = value;
                        }
                    });

                    console.log('this.realAxisData : ', this.realAxisData);
                    console.log('this.realSeriesData : ', this.realSeriesData);
                    console.log('this.jianData : ', this.jianData);
                    console.log('this.fengData : ', this.fengData);
                    console.log('this.pingData : ', this.pingData);
                    console.log('this.guData : ', this.guData);
                    this.updateLineChart();

                })
                .catch((error) => {
                    console.error('API Error:', error);
                    // 4. 错误时重置数据
                    this.realAxisData = [];
                    this.realSeriesData = [];
                });
        },
        getDeviceData() {
            getDeviceData().then((response) => {
                this.deviceOverview = response.data;
            });
        },
        getDeviceStatus() {
            getDeviceStatus().then((response) => {
                console.log('getDeviceStatus.response:  ', response);
                this.deviceData = response.data.deviceStatusList;
                this.deviceStatus = response.data.deviceStatus[0];
            });
        },
        getDlqAlertLog() {
            getDlqAlertLog().then((response) => {
                this.warningData = response.data;
            });
        },
        getMinorIssues() {
            getMinorIssues().then((response) => {
                this.slightData = response.data;
            });
        },
        changeDateType(type) {
            this.dateType = type;
        },
        valueBg(index) {
            let color = this.colorList[index];
            return `background: linear-gradient(to right, ${color.none} 0%, ${color.none} 50%, ${color.point} 100%);`;
        },
        ballBg(index) {
            let color = this.colorList[index];
            return `background: ${color.point};`;
        },
        barBg(index) {
            let color = this.colorList[index];
            return `background: linear-gradient(to right, ${color.none} 0%, ${color.none} 50%, ${color.point} 100%);`;
        },
        pointBg(index) {
            let color = this.colorList[index];
            return `background: ${color.dark};`;
        },
        initLineChart() {
            this.myChart = this.$echarts.init(this.$refs['echartsRef']);
            this.updateLineChart();
        },
        updateLineChart() {
            this.myChart.setOption({
                color: ['rgba(32, 100, 175,0.5)', '#F19F09', '#F4DF58'],
                tooltip: {
                    show: true, // 是否显示提示框
                    trigger: 'axis',
                },
                grid: {
                    left: '40',
                    right: '40',
                    bottom: '30',
                    top: '30',
                },
                legend: {
                    show: false,
                },
                tooltip: {
                    confine: true,
                    trigger: 'axis',
                    axisPointer: {
                        type: 'shadow',
                    },
                    textStyle: {
                        color: '#fff',
                        fontSize: 12,
                        lineHeight: 24,
                    },
                    padding: [5, 10],
                    backgroundColor: 'rgba(0, 0, 0, 0.50)',
                    formatter(params) {
                        // 根据条件修改
                        let unit = 'KWH';
                        let relVal = params[0].name + '月';
                        for (let i = 0; i < params.length; i++) {
                            if (i > 1) {
                                unit = '元';
                            }
                            if (params[i].seriesName) {
                                if (typeof params[i].color === 'string') {
                                    relVal += `<div style="display:flex;align-items:center"><div style="width: 13px;height: 5px; margin-right: 5px; background: ${params[i].color}"></div><div style="padding-right: 20px">${params[i].seriesName}</div>${params[i].value} ${unit}</div>`;
                                } else {
                                    relVal += `<div style="display:flex;align-items:center"><div style="width: 13px;height: 5px; margin-right: 5px; background: ${params[i].color.colorStops[0].color}"></div><div style="padding-right: 20px">${params[i].seriesName}</div>${params[i].value} ${unit}</div>`;
                                }
                            }
                        }
                        return relVal;
                    },
                },
                xAxis: {
                    type: 'category',
                    data: this.realAxisData,
                    axisLine: {
                        show: false,
                        lineStyle: {
                            color: 'rgba(255,255,255,0.45)',
                        },
                    },
                    axisLabel: {
                        color: '#fff',
                        fontSize: 12,
                    },
                    axisTick: {
                        show: false,
                    },
                },
                yAxis: [
                    {
                        type: 'value',
                        min: 0,

                        splitArea: {
                            show: false,
                        },
                        axisLine: {
                            show: true,
                            lineStyle: {
                                color: '#2666c9',
                                // type: 'dashed', // dotted 虚线
                            },
                        },
                        axisTick: {
                            show: false,
                        },
                        splitLine: {
                            lineStyle: {
                                color: '#3390EE',
                                // type: 'dashed', // dotted 虚线
                            },
                        },
                        axisLabel: {
                            color: '#fff',
                            fontSize: 12,
                        },
                    },
                    {
                        type: 'value',
                        axisLine: {
                            show: false,
                        },
                        axisTick: {
                            show: false,
                        },
                        splitLine: {
                            show: false,
                        },
                        axisLabel: {
                            formatter: '{value}', // 右侧Y轴文字显示
                            color: '#fff',
                            fontSize: 12,
                        },
                        splitArea: {
                            show: false,
                        },
                    },
                ],
                series: [
                    {
                        // 柱底圆片
                        name: '',
                        type: 'pictorialBar',
                        symbolSize: [16.1, 9], // 调整截面形状
                        z: 1,
                        symbolOffset: [0, 3],
                        itemStyle: {
                            color: 'rgba(32, 100, 175,0.5)',
                        },
                        data: this.realSeriesData,
                    },
                    {
                        name: '月度用电',
                        type: 'bar',
                        z: 2,
                        barWidth: 16,
                        barMinHeight: 10,
                        itemStyle: {
                            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                                { offset: 0, color: 'rgba(32, 100, 175, 0.3)' },
                                { offset: 1, color: 'rgba(32, 100, 175,0.5)' },
                            ]),
                        },
                        data: this.realSeriesData,
                    },
                    {
                        // 柱顶圆片
                        name: '',
                        type: 'pictorialBar',
                        symbolSize: [16, 9], // 调整截面形状
                        symbolOffset: [0, -4],
                        z: 3,
                        symbolPosition: 'end',
                        itemStyle: {
                            color: 'rgba(32, 100, 175,0.5)',
                        },
                        data: this.realSeriesData,
                    },
                    {
                        name: '尖值金额',
                        type: 'line',
                        yAxisIndex: 1, // 使用的 y 轴的 index，在单个图表实例中存在多个 y轴的时候有用quanmei
                        z: 4,
                        smooth: false, // 平滑曲线显示
                        symbol: 'circle', // 标记的图形为实心圆
                        symbolSize: 8, // 标记的大小
                        data: this.jianData,
                        itemStyle: { color: '#FF7F50FF' },
                        label: {
                            show: true,
                            position: 'top',
                            fontSize: 14,
                            color: '#fff',
                            textShadowColor: '#fff',
                            textShadowBlur: 1,
                            textShadowOffsetX: 0,
                            textShadowOffsetY: 0,
                        },
                    },
                    {
                        name: '峰值金额',
                        type: 'line',
                        yAxisIndex: 1, // 使用的 y 轴的 index，在单个图表实例中存在多个 y轴的时候有用quanmei
                        z: 4,
                        smooth: false, // 平滑曲线显示
                        symbol: 'circle', // 标记的图形为实心圆
                        symbolSize: 8, // 标记的大小
                        data: this.fengData,
                        itemStyle: { color: '#87CEFAFF' },
                        label: {
                            show: true,
                            position: 'top',
                            fontSize: 14,
                            color: '#fff',
                            textShadowColor: '#fff',
                            textShadowBlur: 1,
                            textShadowOffsetX: 0,
                            textShadowOffsetY: 0,
                        },
                    },
                    {
                        name: '平值金额',
                        type: 'line',
                        yAxisIndex: 1, // 使用的 y 轴的 index，在单个图表实例中存在多个 y轴的时候有用quanmei
                        z: 4,
                        smooth: false, // 平滑曲线显示
                        symbol: 'circle', // 标记的图形为实心圆
                        symbolSize: 8, // 标记的大小
                        data: this.pingData,
                        itemStyle: { color: '#87CEFAFF' },
                        label: {
                            show: true,
                            position: 'top',
                            fontSize: 14,
                            color: '#fff',
                            textShadowColor: '#fff',
                            textShadowBlur: 1,
                            textShadowOffsetX: 0,
                            textShadowOffsetY: 0,
                        },
                    },
                    {
                        name: '谷值金额',
                        type: 'line',
                        yAxisIndex: 1, // 使用的 y 轴的 index，在单个图表实例中存在多个 y轴的时候有用quanmei
                        z: 4,
                        smooth: false, // 平滑曲线显示
                        symbol: 'circle', // 标记的图形为实心圆
                        symbolSize: 8, // 标记的大小
                        data: this.guData,
                        itemStyle: { color: '#87CEFAFF' },
                        label: {
                            show: true,
                            position: 'top',
                            fontSize: 14,
                            color: '#fff',
                            textShadowColor: '#fff',
                            textShadowBlur: 1,
                            textShadowOffsetX: 0,
                            textShadowOffsetY: 0,
                        },
                    },
                ],
            });
        },
        // initLineChart() {
        //     // 注册自定义图形
        //     this.registerCustomShapes();
        //     const container = this.$refs.echartsRef;
        //     const width = container.offsetWidth;
        //     const height = container.offsetHeight;
        //     this.myChart = echarts.init(container, null, {
        //         width: width,
        //         height: height,
        //     });
        //     // const option = this.getOption();
        //     this.updateBarChart();
        //
        //     // 监听窗口resize事件，让图表自适应
        //     window.addEventListener('resize', () => {
        //         if (this.myChart) {
        //             this.myChart.resize();
        //         }
        //     });
        // },
        // registerCustomShapes() {
        //     // 绘制左侧面
        //     const CubeLeft = echarts.graphic.extendShape({
        //         shape: {
        //             x: 0,
        //             y: 0,
        //         },
        //         buildPath: (ctx, shape) => {
        //             const xAxisPoint = shape.xAxisPoint;
        //             const c0 = [shape.x, shape.y];
        //             const c1 = [shape.x - this.offsetX, shape.y - this.offsetY];
        //             const c2 = [xAxisPoint[0] - this.offsetX, xAxisPoint[1] - this.offsetY];
        //             const c3 = [xAxisPoint[0], xAxisPoint[1]];
        //             ctx.moveTo(c0[0], c0[1]).lineTo(c1[0], c1[1]).lineTo(c2[0], c2[1]).lineTo(c3[0], c3[1]).closePath();
        //         },
        //     }); // 绘制右侧面
        //     const CubeRight = echarts.graphic.extendShape({
        //         shape: {
        //             x: 0,
        //             y: 0,
        //         },
        //         buildPath: (ctx, shape) => {
        //             const xAxisPoint = shape.xAxisPoint;
        //             const c1 = [shape.x, shape.y];
        //             const c2 = [xAxisPoint[0], xAxisPoint[1]];
        //             const c3 = [xAxisPoint[0] + this.offsetX, xAxisPoint[1] - this.offsetY];
        //             const c4 = [shape.x + this.offsetX, shape.y - this.offsetY];
        //             ctx.moveTo(c1[0], c1[1]).lineTo(c2[0], c2[1]).lineTo(c3[0], c3[1]).lineTo(c4[0], c4[1]).closePath();
        //         },
        //     });
        //
        //     // 绘制顶面
        //     const CubeTop = echarts.graphic.extendShape({
        //         shape: {
        //             x: 0,
        //             y: 0,
        //         },
        //         buildPath: (ctx, shape) => {
        //             const c1 = [shape.x, shape.y];
        //             const c2 = [shape.x + this.offsetX, shape.y - this.offsetY];
        //             const c3 = [shape.x, shape.y - this.offsetX];
        //             const c4 = [shape.x - this.offsetX, shape.y - this.offsetY];
        //             ctx.moveTo(c1[0], c1[1]).lineTo(c2[0], c2[1]).lineTo(c3[0], c3[1]).lineTo(c4[0], c4[1]).closePath();
        //         },
        //     });
        //
        //     // 注册三个面图形
        //     echarts.graphic.registerShape('CubeLeft', CubeLeft);
        //     echarts.graphic.registerShape('CubeRight', CubeRight);
        //     echarts.graphic.registerShape('CubeTop', CubeTop);
        // },
        // updateBarChart() {
        //     this.myChart.setOption(
        //         {
        //             tooltip: {
        //                 show: true, // 是否显示提示框
        //                 trigger: 'axis',
        //             },
        //             grid: {
        //                 left: '3%',
        //                 right: '4%',
        //                 bottom: '10%',
        //                 top: '15%',
        //                 containLabel: true,
        //             },
        //             xAxis: {
        //                 type: 'category',
        //                 data: this.powerAxisData,
        //                 axisLine: { lineStyle: { color: '#ABCCDD' } },
        //                 axisLabel: { color: '#A5C9DB', fontSize: 18 },
        //                 axisTick: { show: false },
        //             },
        //             yAxis: {
        //                 type: 'value',
        //                 name: '电量（kw/h）',
        //                 nameTextStyle: {
        //                     color: '#A5C9DB',
        //                     fontSize: 14,
        //                     align: 'left',
        //                     padding: [0, 0, 0, -30],
        //                 },
        //                 axisLine: {
        //                     show: false,
        //                     lineStyle: { color: '#fff' },
        //                 },
        //                 min: 0,
        //                 axisLabel: { color: '#fff', fontSize: 14 },
        //                 splitLine: {
        //                     lineStyle: {
        //                         color: 'rgba(124, 148, 171, 0.6)',
        //                         type: 'dashed',
        //                     },
        //                 },
        //             },
        //             series: [
        //                 {
        //                     type: 'custom',
        //                     renderItem: (params, api) => {
        //                         const location = api.coord([api.value(0), api.value(1)]);
        //                         return {
        //                             type: 'group',
        //                             children: [
        //                                 {
        //                                     type: 'CubeLeft',
        //                                     shape: {
        //                                         api,
        //                                         xValue: api.value(0),
        //                                         yValue: api.value(1),
        //                                         x: location[0],
        //                                         y: location[1],
        //                                         xAxisPoint: api.coord([api.value(0), 0]),
        //                                     },
        //                                     style: {
        //                                         fill: '#5cc7e48a',
        //                                     },
        //                                 },
        //                                 {
        //                                     type: 'CubeRight',
        //                                     shape: {
        //                                         api,
        //                                         xValue: api.value(0),
        //                                         yValue: api.value(1),
        //                                         x: location[0],
        //                                         y: location[1],
        //                                         xAxisPoint: api.coord([api.value(0), 0]),
        //                                     },
        //                                     style: {
        //                                         fill: '#5cc7e48a',
        //                                     },
        //                                 },
        //                                 {
        //                                     type: 'CubeTop',
        //                                     shape: {
        //                                         api,
        //                                         xValue: api.value(0),
        //                                         yValue: api.value(1),
        //                                         x: location[0],
        //                                         y: location[1],
        //                                         xAxisPoint: api.coord([api.value(0), 0]),
        //                                     },
        //                                     style: {
        //                                         fill: '#5cc7e4',
        //                                     },
        //                                 },
        //                             ],
        //                         };
        //                     },
        //                     data: this.powerSeriesData,
        //                 },
        //             ],
        //         }
        //     );
        // },
        // getOption() {
        //     return ;
        // },
        initBarChart() {
            this.barChart = this.$echarts.init(this.$refs['bar-chart']);
            let echartData = this.rankSeriesData;
            let attackSourcesColor = [
                new echarts.graphic.LinearGradient(0, 1, 1, 1, [
                    { offset: 0, color: 'rgba(254, 69, 97, 0)' },
                    { offset: 1, color: 'rgba(254, 69, 97, 1)' },
                ]),
                new echarts.graphic.LinearGradient(0, 1, 1, 1, [
                    { offset: 0, color: 'rgba(254, 69, 97, 0)' },
                    { offset: 1, color: 'rgba(255, 155, 0, 1)' },
                ]),
                new echarts.graphic.LinearGradient(0, 1, 1, 1, [
                    { offset: 0, color: 'rgba(254, 69, 97, 0)' },
                    { offset: 1, color: 'rgba(233, 217, 0, 1)' },
                ]),
                new echarts.graphic.LinearGradient(0, 1, 1, 1, [
                    { offset: 0, color: 'rgba(0, 245, 255, 0)' },
                    { offset: 1, color: 'rgba(0, 245, 255, 1)' },
                ]),
            ];
            let option = {
                //你的代码
                tooltip: {
                    trigger: 'axis',
                    formatter(params) {
                        for (var i = 0; i < params.length; i++) {
                            return params[i].data.value + 'KWH';
                        }
                    },
                },
                grid: {
                    containLabel: true,
                    bottom: '10%',
                    left: '-5%',
                    top: '10%',
                    right: '10%',
                },
                xAxis: {
                    type: 'value',
                    axisLabel: {
                        show: false,
                    },
                    axisLine: {
                        show: false,
                    },
                    axisTick: {
                        show: false,
                    },
                    splitLine: {
                        show: false,
                    },
                },
                yAxis: [
                    {
                        type: 'category',
                        inverse: true,
                        position: 'left',
                        axisLabel: {
                            fontSize: '18px',
                            padding: [-3, 0, 0, 0],
                            margin: 18, //刻度标签与轴线之间的距离
                        },
                        axisLine: {
                            show: false,
                        },
                        axisTick: {
                            show: false,
                        },
                        splitLine: {
                            show: false,
                        },
                    },
                    {
                        type: 'category',
                        data: echartData.map((item) => item.value),
                        inverse: true,
                        position: 'right',
                        axisLabel: {
                            padding: [-3, 0, 0, 0],
                            margin: 10, //刻度标签与轴线之间的距离
                            formatter: function (value, index) {
                                return `{a|${echartData[index].value}}{b|KWH}`;
                            },
                            rich: {
                                a: {
                                    fontSize: 15,
                                    color: '#fff',
                                    padding: [4, 5, 0, 0],
                                },
                                b: {
                                    padding: [4, 0, 0, 0],
                                },
                            },
                        },
                        axisLine: {
                            show: false,
                        },
                        axisTick: {
                            show: false,
                        },
                        splitLine: {
                            show: false,
                        },
                    },
                    {
                        type: 'category',
                        inverse: true,
                        position: 'left',
                        axisLine: {
                            show: false,
                        },
                        axisTick: {
                            show: false,
                        },
                        data: echartData.map((item) => item.name),
                        axisLabel: {
                            show: true,
                            margin: -2,
                            fontSize: 12,
                            align: 'top',
                            verticalAlign: 'bottom',
                            padding: [0, 0, 10, 0],
                            color: '#fff',
                        },
                    },
                ],
                series: [
                    {
                        data: echartData.map((item, i) => {
                            let itemStyle = {
                                color: i > 3 ? attackSourcesColor[3] : attackSourcesColor[i],
                            };
                            return {
                                value: item.value,
                                itemStyle: itemStyle,
                            };
                        }),
                        type: 'bar',
                        barWidth: 6,
                        showBackground: true,
                        backgroundStyle: {
                            color: 'rgba(32, 104, 118, 1)',
                            borderRadius: 30,
                        },
                    },
                ],
            };

            this.barChart.setOption(option);
        },

        findDevice(productId) {
            this.$router.push({
                path: '/iotdev/iot/device',
                query: {
                    t: Date.now(),
                    productId: productId,
                },
            });
        },
        goLayout(type) {
            this.$router.push({
                path: '/iotdev/ruleengine/alertLog',
                // query: { type: type }
            });
        },
        resize() {
            this.barChart = this.$echarts.init(this.$refs['bar-chart']);
            this.myChart = this.$echarts.init(this.$refs['echartsRef']);
            this.myChart.resize();
            this.barChart.resize();
        },
    },
    mounted() {
        this.initLineChart();
        this.initBarChart();

        // this.resize();
    },
};
</script>

<style lang="scss">
#app .large-screen.layout {
    .electric {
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
            position: relative;

            .title-select {
                position: absolute;
                right: 45px;
                top: 50%;
                transform: translate(0, -50%);

                .select-btn {
                    width: 65px;
                    height: 27px;
                    background: url('../../assets/images/largeScreen/electric/title-btn-bg.png') no-repeat 100% 100% / 100% 100%;
                    margin-left: 15px;

                    &.no-active {
                        background: none;

                        .btn-text {
                            color: rgba(41, 131, 204, 0.6);
                        }
                    }

                    .btn-text {
                        font-size: 12px;
                        margin-right: 6px;
                        margin-left: 6px;
                        font-weight: 400;
                        color: #01f0ff;
                    }

                    .btn-point2 {
                        width: 5.69px;
                        height: 11.19px;
                        transform: rotate(180deg);
                    }
                    .btn-point {
                        width: 5.69px;
                        height: 11.19px;
                    }
                }
            }
        }

        .electric-box {
            backdrop-filter: blur(4px);
            -webkit-backdrop-filter: blur(4px);
            &.electric-center {
                width: 875px;
                align-self: flex-end;
                max-height: 320px;
                padding: 40px;
                justify-content: space-around;
                background: rgba(5, 25, 53, 0.6);
                .center-card {
                    width: 211px;
                    height: 221px;
                    font-family: 'yanfan-ysbth';
                    text-align: center;
                    .center-value {
                        background: linear-gradient(0deg, #6a6a6a, #ffffff);
                        font-size: 26px;
                        font-weight: 800;
                        line-height: 135px;
                        -webkit-background-clip: text;
                        -webkit-text-fill-color: transparent;
                        background-clip: text; // 背景仅作用于文字区域
                        color: transparent;
                    }
                    .center-title {
                        font-size: 22px;
                        font-weight: 400;
                        color: #ffffff;
                        line-height: 95px;
                    }
                    &.online {
                        background: url('../../assets/images/largeScreen/electric/center-bg01.png') no-repeat 100% 100% / 100% 100%;
                        .center-value {
                            background: -webkit-linear-gradient(#4aa92d, #fafeff);
                            background-clip: text;
                        }
                    }
                    &.underline {
                        background: url('../../assets/images/largeScreen/electric/center-bg02.png') no-repeat 100% 100% / 100% 100%;
                        .center-value {
                            background: -webkit-linear-gradient(#facf25, #fafeff);
                            background-clip: text;
                        }
                    }
                    &.danger {
                        background: url('../../assets/images/largeScreen/electric/center-bg03.png') no-repeat 100% 100% / 100% 100%;
                        .center-value {
                            background: -webkit-linear-gradient(#f31f49, #fafeff);
                            background-clip: text;
                        }
                    }
                }
            }

            width: 483px;
            height: 100%;
            background-color: rgba(5, 25, 53, 0.6);
            border-radius: 6px;
            box-sizing: border-box;
            padding: 0 33px 0 20px;

            .electric-device {
                width: 100%;
                height: 260px;
                flex-wrap: wrap;

                .device-card {
                    width: 50%;
                    height: 50%;
                    position: relative;
                    justify-content: flex-start;
                    .device-icon {
                        width: 105px;
                        height: 85px;
                        margin-right: 10px;
                    }

                    .device-info {
                        text-align: center;

                        .device-title {
                            width: 100px;
                            font-size: 12px;
                            font-weight: 400;
                            color: #50e0ff;
                            line-height: 20px;
                            margin: 10px 0 5px;
                            background: url('../../assets/images/largeScreen/electric/device-title-bg.png') no-repeat 100% 100% / 100% 100%;
                            white-space: nowrap;
                        }
                        .device-value {
                            width: 100%;
                            font-size: 18.81px;
                            text-align: center;
                            font-weight: 400;
                            color: #00fcff;
                            line-height: 21px;
                            white-space: nowrap;
                            .value-unit {
                                display: inline-block;
                                margin-left: 5px;
                                color: #10e4e5;
                                font-size: 10.58px;
                            }
                        }
                    }
                }
            }

            .electric-status {
                height: 240px;
                box-sizing: border-box;
                padding-top: 15px;

                .status-main {
                    width: 100%;
                    height: 100%;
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

                    .status-row {
                        width: 100%;
                        margin-bottom: 24px;
                        height: 50px;
                        justify-content: flex-end;
                        background: url('../../assets/images/largeScreen/electric/status-row-bg.png') no-repeat;
                        padding-left: 65px;
                        box-sizing: border-box;

                        .status-td {
                            width: 60px;
                            text-align: left;
                            font-size: 12px;
                            color: #ffffff;

                            .status-value {
                                color: #00e4e2;
                            }
                        }

                        .status-name {
                            padding: 0 12px;
                            line-height: 21px;
                            font-size: 12px;
                            font-weight: 400;
                            color: #ffffff;
                            margin: 0 auto;
                            background: url('../../assets/images/largeScreen/electric/status-name-bg.png') no-repeat 100% 100% / 100% 100%;
                        }
                    }
                }
            }

            .electric-warn {
                width: 100%;
                height: 250px;
                overflow-y: auto;

                .warn-record {
                    padding: 6px;
                    position: relative;

                    .warn-line {
                        width: 100%;
                        height: 1px;
                        position: absolute;
                        left: 0;
                        bottom: 0;
                        background: linear-gradient(to right, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0.74) 30%, rgba(255, 255, 255, 0) 90%, rgba(255, 255, 255, 0) 100%);
                    }

                    .warn-icon {
                        width: 45px;
                        height: 47px;
                        margin-right: 28px;
                        background: url('../../assets/images/largeScreen/electric/warn-icon.png') no-repeat 100% 100% / 100% 100%;
                        font-size: 16.44px;
                        font-family: 'yanfan-xiehei';
                        color: #f6f9fe;

                        &.slight {
                            background: url('../../assets/images/largeScreen/electric/slight-icon.png') no-repeat 100% 100% / 100% 100%;
                            color: #ecbc15;
                        }
                    }

                    .warn-content {
                        width: calc(100% - 45px - 28px);

                        .warn-title {
                            font-size: 14px;
                            font-weight: 400;
                            color: #00e4e2;
                            line-height: 35px;
                        }

                        .warn-info {
                            font-size: 12px;
                            font-weight: 400;
                            color: #b9ccdf;
                        }
                    }
                }

                &::-webkit-scrollbar {
                    width: 0;
                }
            }

            .electric-online {
                width: 100%;
                height: 274px;
                flex-wrap: wrap;

                .online-card {
                    width: 50%;
                    height: 50%;
                    position: relative;

                    .online-chart {
                        width: 102px;
                        height: 102px;
                        margin-right: 30px;
                        border-radius: 50%;
                        background: linear-gradient(to bottom, rgba(98, 220, 255, 0.1) 0%, rgba(98, 220, 255, 0.1) 50%, rgba(98, 220, 255, 0) 80%, rgba(98, 220, 255, 0) 100%);
                    }

                    .online-label {
                        position: absolute;
                        right: 0;
                        bottom: 0;
                        height: 30px;
                        /* transform: translate(50%, 0); */
                        background: linear-gradient(to right, rgba(53, 148, 255, 0) 0%, rgba(53, 148, 255, 0) 10%, rgba(53, 148, 255, 0.3) 50%, rgba(53, 148, 255, 0) 90%, rgba(53, 148, 255, 0) 100%);

                        .label-content {
                            width: 80px;
                            text-align: center;
                            font-size: 11px;
                            font-weight: 400;
                            color: #50e0ff;
                        }

                        .label-line {
                            width: 2px;
                            height: 22px;
                            background: #3dbdff;
                            border-radius: 1px;
                        }
                    }
                }
            }

            .electric-rate {
                height: 220px;
                box-sizing: border-box;
                padding-top: 6px;

                .rate-top {
                    background: linear-gradient(to right, rgba(53, 148, 255, 0) 0%, rgba(53, 148, 255, 0) 10%, rgba(53, 148, 255, 0.1) 50%, rgba(53, 148, 255, 0) 90%, rgba(53, 148, 255, 0) 100%);
                    margin-bottom: 5px;
                    height: 48px;

                    .rate-icon {
                        width: 65px;
                        height: 48px;
                    }

                    .rate-value {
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

                .rate-main {
                    height: calc(100% - 53px);

                    .rate-left {
                        width: 207px;
                        height: 100%;
                        position: relative;

                        .rate-value {
                            color: #1afcff;
                            font-weight: 700;
                            line-height: 30px;
                            font-size: 29.94px;
                            letter-spacing: 3px;
                            text-align: center;
                            margin-bottom: 10px;

                            .value-unit {
                                font-size: 20.92px;
                            }

                            &.off {
                                color: #0679ff;
                            }
                        }

                        .rate-label {
                            font-size: 12.83px;
                            font-weight: 400;
                            color: #88b1d0;
                            line-height: 17px;
                            text-align: center;
                            margin-bottom: 10px;
                        }

                        .rate-img {
                            width: 100%;
                            height: 100%;
                            position: absolute;
                            left: 0;
                            top: 0;
                            z-index: 1;
                        }
                    }

                    .rate-legend {
                        width: calc(100% - 232px);
                        height: 100%;
                        flex-direction: column;
                        margin-left: 25px;

                        .legend-option {
                            width: 100%;
                            height: 40px;
                            box-sizing: border-box;
                            border-left: 2.66px solid #19a4ff;
                            background: rgba(1, 42, 85, 0.4);

                            &:first-child {
                                margin-bottom: 25px;
                            }

                            .legend-icon {
                                width: 46px;
                                height: 40px;
                                background: #012a55;

                                .legend-point {
                                    width: 15px;
                                    height: 15px;
                                    background-color: #7cecff;

                                    &.off {
                                        background-color: #0679ff;
                                    }
                                }
                            }

                            .legend-line {
                                width: 50px;
                                height: 0;
                                border-top: 2px dotted #03dde3;
                            }

                            .legend-text {
                                color: #03dde3;
                                font-size: 12px;
                                font-weight: 400;
                            }
                        }
                    }
                }
            }

            .electric-current {
                height: 274px;
            }

            .electric-power {
                height: 274px;
            }
        }
    }
}
</style>
