<template>
    <div class="light-board layout-board flex-between">
        <div class="light-box">
            <div class="box-title">日用电费用</div>
            <div class="light-data price-table">
                <div class="data-table">
                    <div class="data-head flex-between">
                        <div class="data-td">日期</div>
                        <div class="data-td">用电量</div>
                        <div class="data-td">费用（万元）</div>
                    </div>
                    <div class="data-body">
                        <div class="data-row flex-between" v-for="(item, index) in priceData" :key="index">
                            <div class="data-td">{{ item.date }}</div>
                            <div class="data-td">{{ item.power }}</div>
                            <div class="data-td price">{{ item.price }}</div>
                        </div>
                        <el-empty :image="nullIcon" :image-size="100" v-if="priceData.length == 0"></el-empty>
                    </div>
                </div>
            </div>
            <div class="box-title">月用电量趋势</div>
            <div class="light-power">
                <div ref="power-chart" style="width: 100%; height: 100%"></div>
            </div>
            <div class="box-title">每日告警数</div>
            <div class="light-data warning-table">
                <div class="data-table">
                    <div class="data-head flex-between">
                        <div class="data-td">日期</div>
                        <div class="data-td">轻微问题</div>
                        <div class="data-td">严重告警</div>
                        <div class="data-td">告警总数</div>
                    </div>
                    <div class="data-body">
                        <div class="data-row flex-between" v-for="(item, index) in warningData" :key="index">
                            <div class="data-td">{{ item.date }}</div>
                            <div class="data-td">{{ item.dynamic1 }}</div>
                            <div class="data-td">{{ item.dynamic2 }}</div>
                            <div class="data-td sum">{{ item.num }}</div>
                        </div>
                        <el-empty :image="nullIcon" :image-size="100" v-if="warningData.length == 0"></el-empty>
                    </div>
                </div>
            </div>
        </div>
        <div class="light-box light-right">
            <div class="light-main">
                <div class="light-card device-show flex-center">
                    <div class="device-box"  @click="findDevice('智慧照明')">
                        <div class="device-value">{{ deviceData.sum }}</div>
                        <img src="@/assets/images/largeScreen/lightBoard/device-bg01.png" alt="" class="device-bg" />
                        <div class="device-title">设备总数</div>
                    </div>
                    <div class="device-box">
                        <div class="device-value">{{ deviceData.online }}</div>
                        <img src="@/assets/images/largeScreen/lightBoard/device-bg02.png" alt="" class="device-bg" />
                        <div class="device-title">亮灯数</div>
                    </div>
                    <div class="device-box">
                        <div class="device-value">{{ deviceData.underline }}</div>
                        <img src="@/assets/images/largeScreen/lightBoard/device-bg03.png" alt="" class="device-bg" />
                        <div class="device-title">关灯数</div>
                    </div>
                    <div class="device-box">
                        <div class="device-value">{{ deviceData.rate }}</div>
                        <img src="@/assets/images/largeScreen/lightBoard/device-bg04.png" alt="" class="device-bg" />
                        <div class="device-title">亮灯率</div>
                    </div>
                </div>
                <div class="light-card" ref="overview-chart"></div>
                <div class="light-card" ref="order-chart"></div>
            </div>
            <div class="light-bottom flex-between">
                <div class="bottom-box">
                    <div class="box-title">今日告警列表</div>
                    <div class="light-data">
                        <div class="data-table">
                            <div class="data-head flex-between">
                                <div class="data-td">告警名称</div>
                                <div class="data-td">设备编号</div>
                                <div class="data-td">设备名称</div>
                                <div class="data-td">告警级别</div>
                            </div>
                            <div class="data-body">
                                <div class="data-row flex-between" v-for="(item, index) in warningList" :key="index">
                                    <div class="data-td">{{ item.alertName }}</div>
                                    <div class="data-td">{{ item.serialNumber }}</div>
                                    <div class="data-td">{{ item.deviceName }}</div>
                                    <div class="data-td sum">{{ item.level }}</div>
                                </div>
                                <el-empty :image="nullIcon" :image-size="100" v-if="warningList.length == 0"></el-empty>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="bottom-box">
                    <div class="box-title">每日在线率</div>
                    <div class="light-data">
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
            </div>
        </div>
    </div>
</template>

<script>
import * as echarts from 'echarts';
import {getCurrentMonthElectricityStatistics ,getAllLight,getDailyAlertCount,getTodayAlert,getDeviceRate,getOnlineData,getDeviceGroupNum } from '@/api/iot/dashBoard';

import nullIcon from '@/assets/icon/null.png';
export default {
    name: 'LightingBoard',
    data() {
        return {
            timer: null,
            nullIcon,
            // 日用电费用-表格数据
            priceData: [
                { date: '2025-10-20', power: 1000, price: '1000' },
                { date: '2025-10-19', power: 2000, price: '2000' },
                { date: '2025-10-18', power: 3000, price: '3000' },
                { date: '2025-10-17', power: 4000, price: '4000' },
                { date: '2025-10-16', power: 5000, price: '5000' },
                { date: '2025-10-15', power: 6000, price: '6000' },
                { date: '2025-10-14', power: 7000, price: '7000' },
                { date: '2025-10-13', power: 8000, price: '8000' },
            ],
            // 每日告警数-表格数据
            warningData: [
                { date: '2025-10-20', dynamic1: '100%', dynamic2: '100%', num: 1000 },
                { date: '2025-10-19', dynamic1: '100%', dynamic2: '100%', num: 1000 },
                { date: '2025-10-18', dynamic1: '100%', dynamic2: '100%', num: 1000 },
                { date: '2025-10-17', dynamic1: '100%', dynamic2: '100%', num: 1000 },
                { date: '2025-10-16', dynamic1: '100%', dynamic2: '100%', num: 1000 },
                { date: '2025-10-15', dynamic1: '100%', dynamic2: '100%', num: 1000 },
                { date: '2025-10-14', dynamic1: '100%', dynamic2: '100%', num: 1000 },
                { date: '2025-10-13', dynamic1: '100%', dynamic2: '100%', num: 1000 },
            ],
            // 今日告警列表-表格数据
            warningList: [
                { alertName: '设备停机', serialNumber: '0001', deviceName: '设备1', level: '一级' },
                { alertName: '设备停机', serialNumber: '0001', deviceName: '设备1', level: '一级' },
                { alertName: '设备停机', serialNumber: '0001', deviceName: '设备1', level: '一级' },
                { alertName: '设备停机', serialNumber: '0001', deviceName: '设备1', level: '一级' },
                { alertName: '设备停机', serialNumber: '0001', deviceName: '设备1', level: '一级' },
                { alertName: '设备停机', serialNumber: '0001', deviceName: '设备1', level: '一级' },
                { alertName: '设备停机', serialNumber: '0001', deviceName: '设备1', level: '一级' },
                { alertName: '设备停机', serialNumber: '0001', deviceName: '设备1', level: '一级' },
            ],
            // 每日在线率-表格数据
            onlineData: [
                { dataTime: '2025-10-20', onlineNum: 1000, unLineNum: 500, pieChartValue: '100%' },
                { dataTime: '2025-10-19', onlineNum: 1000, unLineNum: 500, pieChartValue: '100%' },
                { dataTime: '2025-10-18', onlineNum: 1000, unLineNum: 500, pieChartValue: '100%' },
                { dataTime: '2025-10-17', onlineNum: 1000, unLineNum: 500, pieChartValue: '100%' },
                { dataTime: '2025-10-16', onlineNum: 1000, unLineNum: 500, pieChartValue: '100%' },
                { dataTime: '2025-10-15', onlineNum: 1000, unLineNum: 500, pieChartValue: '100%' },
                { dataTime: '2025-10-14', onlineNum: 1000, unLineNum: 500, pieChartValue: '100%' },
                { dataTime: '2025-10-13', onlineNum: 1000, unLineNum: 500, pieChartValue: '100%' },
            ],
            // 设备状态-中间卡片数据
            deviceData: {
                sum: 1000, //设备总数
                online: 800, //亮灯率
                underline: 200, //关灯数
                rate: '80%', //亮灯率
            },
            // 月用电量趋势图表数据 AxisData为横坐标数组，data为数据
            powerChart: null,
            powerAxisData: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
            powerData: [1100, 1200, 800, 900, 1000, 400, 500, 1200, 1150, 800, 1026, 1300],
            // 中间卡片饼图 - 设备分布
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
            // 中间卡片饼图 - 设备分布 饼图中间的数据
            overviewTitle: '设备分布',
            overviewSum: '100%',
            // 中间卡片折线图 - 每日工单量 AxisData为横坐标数组，data为数据
            orderChart: null,
            orderAxisData: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
            orderData: [1100, 1200, 800, 900, 1000, 400, 500, 1200, 1150, 800, 1026, 1300],
        };
    },
    created() {

        // 立即执行一次
        this.executeMethods();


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
        findDevice(categoryName) {
            this.$router.push({
                path: '/iotdev/iot/device',
                query: {
                    t: Date.now(),
                    categoryName: categoryName,
                },
            });
        },
        executeMethods(){
            //当月用电统计
            this.getCurrentMonthElectricityStatistics();
            //每日告警数
            this.getDailyAlertCount();
            //今日告警信息
            this.getTodayAlert();
            //亮灯率
            this.getDeviceRate();
            //在线率
            this.getOnlineData();
            //设备分组详情
            this.getDeviceGroupNum();
        },
        getDeviceGroupNum() {
            getDeviceGroupNum("智慧照明").then((response) => {
                this.overviewData = response.data;
                this.updateDrawOverviewChart();
            });
        },
        getOnlineData() {
            getOnlineData("智慧照明").then((response) => {
                this.onlineData = response.data;

            });
        },
        getDeviceRate() {
            getDeviceRate().then((response) => {
                this.deviceData = response.data;
                if (response.data.online == null) {
                    this.deviceData.online = 0;
                }
                if (response.data.underline == null) {
                    this.deviceData.underline = 0;
                }
            });
        },
        getTodayAlert(){
            getTodayAlert("智慧照明").then((response) => {
                this.warningList = response.data;
            });
        },
        getDailyAlertCount(){
            getDailyAlertCount("智慧照明").then((response) => {
                this.warningData = response.data;
            });
        },
        getCurrentMonthElectricityStatistics() {
            // 1. 获取灯光数据
            getAllLight()
                .then((lightResponse) => {
                    this.allLights = lightResponse.data.join(',');

                    // 2. 发起统计请求并处理返回数据
                    return getCurrentMonthElectricityStatistics('month', '电', this.allLights,0);
                })
                .then((statsResponse) => {
                    // 3. 解析并存储统计结果
                    if (statsResponse && statsResponse.data) {
                        this.powerAxisData = statsResponse.data.xAxis || [];
                        this.powerData = statsResponse.data.data || [];
                        // 4. 强制更新图表（Vue响应式可能不会立即更新）
                        this.$nextTick(() => {
                            if (this.powerChart) {
                                this.powerChart.setOption({
                                    xAxis: {
                                        data: this.powerAxisData,
                                    },
                                    series: [
                                        {
                                            data: this.powerData,
                                        },
                                    ],
                                });
                            }
                        });
                    }
                    console.log('Statistics response:', statsResponse);
                })
                .catch((error) => {
                    console.error('API Error:', error);
                    // 4. 错误时重置数据
                    this.powerAxisData = [];
                    this.powerData = [];
                });
        },

        resize() {
            // this.powerChart = this.$echarts.init(this.$refs['power-chart']);
            // this.powerChart.resize();
            this.overviewChart = this.$echarts.init(this.$refs['overview-chart']);
            this.overviewChart.resize();
            this.orderChart = this.$echarts.init(this.$refs['order-chart']);
            this.orderChart.resize();
        },
        drawPowerChart() {
            this.powerChart = this.$echarts.init(this.$refs['power-chart']);
            this.updateDrawPowerChart();
        },
        updateDrawPowerChart() {
            this.powerChart.setOption({
                color: ['#45CDFA'],
                tooltip: {
                    show: true, // 是否显示提示框
                    trigger: 'axis',
                },
                gird: {
                    right: 50,
                    bottom: 0,
                    top: 0,
                    containLabel: true,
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
                        data: this.powerData,
                        type: 'line',
                        symbolSize: 8,
                        markLine: {
                            data: [
                                {
                                    type: 'average',
                                    name: '平均值',
                                    symbol: 'none',
                                    symbolSize: 0,
                                    lineStyle: {
                                        color: '#FFAB08',
                                    },
                                    label: {
                                        color: '#FFAB08',
                                        position: 'end',
                                        formatter: '平均值',
                                    },
                                },
                            ],
                        },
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
            });
            this.powerChart.resize();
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
            // 定义计算总和的方法（抽离成独立函数方便复用）
            const calculateSum = (selectedNames) => {
                // 如果没有传入选中的名称，默认计算所有数据的总和
                if (!selectedNames || selectedNames.length === 0) {
                    return that.overviewData.reduce((total, item) => total + Number(item.value), 0);
                }
                // 只计算选中图例对应的数据总和
                return that.overviewData
                    .filter(item => selectedNames.includes(item.name))
                    .reduce((total, item) => total + Number(item.value), 0);
            };

            // 初始总和（所有数据）
            let sum = calculateSum();
            let option = {

                title: {
                    text: `${sum}盏`,
                    // subtext: this.overviewTitle,
                    left: '19%',
                    top: 'center',
                    textAlign: 'center',
                    textStyle: {
                        color: '#fff',
                        fontSize: 25,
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
                    subtextStyle: {
                        fontSize: 12,
                        fontWeight: 'normal',
                        color: 'rgba(255,255,255,0.8)',
                    },
                },
                legend: [
                    {
                        type: 'scroll',
                        orient: 'vertical',
                        height: '80%',
                        right: '22%',
                        top: 'center',
                        itemWidth: 15,
                        itemHeight: 15,
                        itemGap: 25,
                        data: this.overviewData,
                        formatter: function (name) {
                            let obj = that.overviewData.find((item) => item.name === name);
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
                        // 新增翻页箭头样式配置
                        pageIconStyle: {
                            // 激活状态下的箭头颜色
                            color: '#FFFFFF',
                            // 激活状态下的边框颜色
                            borderColor: '#FFFFFF',
                            // 激活状态下的边框宽度
                            borderWidth: 1,
                            // 激活状态下的背景色
                            backgroundColor: 'rgba(255,255,255,0.1)'
                        },
                        pageIconInactiveStyle: {
                            // 非激活状态下的箭头颜色
                            color: 'rgba(255,255,255,0.8)',
                            // 非激活状态下的边框颜色
                            borderColor: 'rgba(255,255,255,0.3)',
                            // 非激活状态下的边框宽度
                            borderWidth: 1,
                            // 非激活状态下的背景色
                            backgroundColor: 'rgba(255,255,255,0.05)'
                        },
                        // 翻页箭头颜色（旧版兼容）
                        pageIconColor: '#FFFFFF',
                        pageIconInactiveColor: 'rgba(255,255,255,0.5)',
                    },
                ],
                series: [
                    {
                        type: 'pie',
                        radius: ['55%', '75%'],
                        center: ['20%', '50%'],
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
            // 监听图例选中状态改变事件
            this.overviewChart.off('legendselectchanged'); // 先移除旧的监听，避免重复绑定
            this.overviewChart.on('legendselectchanged', function (params) {
                // params.selected 是一个对象，key 是图例名称，value 是是否选中
                const selectedNames = Object.keys(params.selected).filter(name => params.selected[name]);
                // 重新计算总和
                const newSum = calculateSum(selectedNames);
                // 更新标题文本
                that.overviewChart.setOption({
                    title: {
                        text: `${newSum}盏`
                    }
                });
            });
            this.overviewChart.resize();
        },
        drawOrderChart() {
            this.orderChart = this.$echarts.init(this.$refs['order-chart']);
            let option = {
                tooltip: {
                    trigger: 'axis',
                    axisPointer: {
                        lineStyle: {
                            color: {
                                type: 'linear',
                                x: 0,
                                y: 0,
                                x2: 0,
                                y2: 1,
                                colorStops: [
                                    {
                                        offset: 0,
                                        color: 'rgba(0, 255, 233,0)',
                                    },
                                    {
                                        offset: 0.5,
                                        color: 'rgba(255, 255, 255,1)',
                                    },
                                    {
                                        offset: 1,
                                        color: 'rgba(0, 255, 233,0)',
                                    },
                                ],
                                global: false,
                            },
                        },
                    },
                    textStyle: {
                        color: '#fff',
                    },
                    backgroundColor: 'rgba(0, 58, 99, 0.8)', //设置背景颜色
                    borderColor: 'rgba(0, 58, 99, 0.8)',
                    confine: true,
                    formatter: '{b}：{c}份合同',
                },
                legend: {
                    // icon: "rect",
                    itemWidth: 20,
                    itemHeight: 10,
                    itemGap: 20,
                    right: '4%',
                    top: '2%',
                    textStyle: {
                        fontSize: 14,
                        color: '#fff',
                    },
                    data: ['每月工单量'],
                    selectedMode: false,
                },
                grid: {
                    top: '14%',
                    left: '2%',
                    right: '4%',
                    bottom: '2%',
                    containLabel: true,
                },
                xAxis: {
                    type: 'category',
                    data: this.orderAxisData,
                    axisLabel: {
                        color: '#D1EDFF',
                        interval: 0,
                        fontSize: 12,
                    },
                    axisLine: {
                        show: true,
                        lineStyle: {
                            color: 'rgba(78, 173, 254, 0.4)',
                        },
                    },
                    splitLine: {
                        show: false,
                    },
                    axisTick: {
                        show: false,
                    },
                    boundaryGap: false,
                },
                yAxis: {
                    type: 'value',
                    name: '',
                    nameTextStyle: {
                        color: '#D1EDFF',
                        fontSize: 12,
                    },
                    axisLine: {
                        show: false,
                        lineStyle: {
                            color: 'rgba(127, 214, 255, .4)',
                        },
                    },
                    min: 0,
                    axisLabel: {
                        show: true,
                        color: '#D1EDFF',
                        fontSize: 12,
                    },
                    axisTick: {
                        show: false,
                    },
                    splitLine: {
                        show: true,
                        lineStyle: {
                            width: 0.8,
                            color: 'rgba(78, 173, 254, 0.4)',
                            type: 'dashed',
                        },
                    },
                },
                series: [
                    {
                        name: '每月工单量',
                        type: 'line',
                        showSymbol: false,
                        smooth: true,
                        // symbolSize: 8,
                        lineStyle: {
                            normal: {
                                color: '#00FFFF',
                            },
                        },
                        showSymbol: true,
                        symbolSize: 10,
                        symbol: 'circle',
                        itemStyle: {
                            color: '#011a38',
                            borderColor: '#00FFFF',
                            borderWidth: 2,
                        },
                        areaStyle: {
                            normal: {
                                color: new echarts.graphic.LinearGradient(
                                    0,
                                    0,
                                    0,
                                    1,
                                    [
                                        {
                                            offset: 0,
                                            color: 'rgba(0, 255, 255,0.3)',
                                        },
                                        {
                                            offset: 1,
                                            color: 'rgba(0, 255, 255,0)',
                                        },
                                    ],
                                    false
                                ),
                            },
                        },
                        data: this.orderData, //data.values
                    },
                ],
            };
            this.orderChart.setOption(option);
            this.orderChart.resize();
        },
    },
    mounted() {
        this.drawPowerChart();
        this.drawOrderChart();
        this.drawOverviewChart();
    },
};
</script>

<style lang="scss">
#app .large-screen.layout {
    .light-board {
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
        .light-box {
            &.light-right {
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
            .light-power {
                height: 250px;
            }
            .light-data {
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
            .light-main {
                width: 100%;
                height: calc(100% - 350px);
                margin-bottom: 20px;
                border-radius: 6px;
                //background: url('../../assets/images/largeScreen/layout-bg.png') no-repeat center;
                background: url('../../assets/images/largeScreen/lay3.png') no-repeat 100% 100% / 100% 100%;
                box-sizing: border-box;
                padding: 20px 40px;
                .light-card {
                    width: 420px;
                    height: 172px;
                    margin-bottom: 20px;
                    border-radius: 8px;
                    background: rgba(14, 43, 80, 0.5);
                    backdrop-filter: blur(4px);
                    -webkit-backdrop-filter: blur(4px);
                    &:last-child {
                        margin: 0;
                    }
                    &.device-show {
                        justify-content: space-around;
                        .device-box {
                            position: relative;
                            text-align: center;
                            width: 84px;
                            .device-value {
                                font-family: 'yanfan-puhui';
                                font-size: 14.87px;
                                color: #c9eeff;
                                line-height: 15px;
                                margin-bottom: 52px;
                            }
                            .device-bg {
                                position: absolute;
                                left: 0;
                                top: 4px;
                                width: 84px;
                                height: 52px;
                            }
                            .device-title {
                                font-family: 'Source Han Sans CN';
                                font-size: 10.82px;
                                line-height: 12px;
                                font-weight: 400;
                                color: #c9eeff;
                            }
                        }
                    }
                }
            }
            .light-bottom {
                height: 330px;
                box-sizing: border-box;
                padding: 20px 20px 0;
                .bottom-box {
                    width: calc(50% - 10px);
                    height: 100%;
                }
            }
        }
    }
}
</style>
