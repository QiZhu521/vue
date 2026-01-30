<template>
    <div class="fire-board layout-board flex-between">
        <div class="fire-box">
            <div class="box-title">报警信息</div>
            <div class="fire-data price-table">
                <div class="data-table">
                    <div class="data-head flex-between">
                        <div class="data-td">序号</div>
                        <div class="data-td">设备名称</div>
                        <div class="data-td">位置</div>
                        <div class="data-td">告警次数</div>
                    </div>
                    <div class="data-body">
                        <div class="data-row flex-between" v-for="(item, index) in riskData" :key="index">
                            <div class="data-td">{{ index + 1 }}</div>
                            <div class="data-td">{{ item.deviceName }}</div>
                            <div class="data-td">{{ item.address }}</div>
                            <div class="data-td price">{{ item.count }}</div>
                        </div>
                        <el-empty :image="nullIcon" :image-size="100" v-if="riskData.length == 0"></el-empty>
                    </div>
                </div>
            </div>
            <div class="box-title">近30天报警统计</div>
            <div class="fire-power">
                <div ref="power-chart" style="width: 100%; height: 100%"></div>
            </div>
            <div class="box-title">每日告警数</div>
            <div class="fire-data warning-table">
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
        <div class="fire-box fire-right">
            <div class="fire-main">
                <div class="fire-card device-show flex-center">
                    <div class="device-box" @click="findDevice('智慧消防')">
                        <div class="device-value">{{ deviceData.sum }}</div>
                        <img src="@/assets/images/largeScreen/lightBoard/device-bg01.png" alt="" class="device-bg" />
                        <div class="device-title">设备总数</div>
                    </div>
                    <div class="device-box">
                        <div class="device-value">{{ deviceData.underline }}</div>
                        <img src="@/assets/images/largeScreen/lightBoard/device-bg03.png" alt="" class="device-bg" />
                        <div class="device-title">离线数</div>
                    </div>
                    <div class="device-box">
                        <div class="device-value">{{ deviceData.onlineNum }}</div>
                        <img src="@/assets/images/largeScreen/lightBoard/device-bg02.png" alt="" class="device-bg" />
                        <div class="device-title">在线数</div>
                    </div>
                </div>
                <div class="fire-card" ref="overview-chart"></div>
                <div class="fire-card" ref="order-chart"></div>
            </div>
            <div class="fire-bottom flex-between">
                <div class="bottom-box">
                    <div class="box-title">今日告警列表</div>
                    <div class="fire-data">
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
                    <div class="fire-data">
                        <div class="data-table">
                            <div class="data-head flex-between">
                                <div class="data-td">日期</div>
                                <div class="data-td">在线</div>
                                <div class="data-td">离线</div>
                                <div class="data-td">在线率</div>
                            </div>
                            <div class="data-body">
                                <div class="data-row flex-between" v-for="(item, index) in onlineData" :key="index">
                                    <div class="data-td">{{ item.date }}</div>
                                    <div class="data-td online">{{ item.online }}</div>
                                    <div class="data-td underline">{{ item.underline }}</div>
                                    <div class="data-td price">{{ item.rate }}</div>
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
import nullIcon from '@/assets/icon/null.png';
import {getOnlineData,getDeviceGroupNum,getDailyAlertCount,getTodayAlert,getFireDeviceData,fireProductAlert,fireStatisticsAMonth} from '@/api/iot/dashBoard';
export default {
    name: 'FireBoard',
    data() {
        return {
            nullIcon,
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
                { date: '2025-10-20', online: 1000, underline: 500, rate: '100%' },
                { date: '2025-10-19', online: 1000, underline: 500, rate: '100%' },
                { date: '2025-10-18', online: 1000, underline: 500, rate: '100%' },
                { date: '2025-10-17', online: 1000, underline: 500, rate: '100%' },
                { date: '2025-10-16', online: 1000, underline: 500, rate: '100%' },
                { date: '2025-10-15', online: 1000, underline: 500, rate: '100%' },
                { date: '2025-10-14', online: 1000, underline: 500, rate: '100%' },
                { date: '2025-10-13', online: 1000, underline: 500, rate: '100%' },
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
            // 中间卡片折线图 - 每月工单量 AxisData为横坐标数组，data为数据
            orderChart: null,
            orderAxisData: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
            orderData: [1100, 1200, 800, 900, 1000, 400, 500, 1200, 1150, 800, 1026, 1300],
        };
    },
    created() {
        //在线率
        this.getOnlineData();
        //设备分组详情
        this.getDeviceGroupNum();
        //每日告警数
        this.getDailyAlertCount();
        //今日告警信息
        this.getTodayAlert();
        //设备数量
        this.getFireDeviceData();
        //告警信息
        this.fireProductAlert();
        //近一个月的告警信息
        this.fireStatisticsAMonth();
    },
    methods: {
        fireStatisticsAMonth() {
            fireStatisticsAMonth().then((response) => {
                this.powerAxisData = response.data.powerAxisData;
                this.powerData = response.data.powerData;
                this.updateDrawPowerChart();
            });
        },
        fireProductAlert() {
            fireProductAlert().then((response) => {
                this.riskData = response.data;
            });
        },
        getFireDeviceData(){
            getFireDeviceData().then((response) => {
                this.deviceData = response.data.deviceStatusList[0];
            });
        },
        getTodayAlert(){
            getTodayAlert("智慧消防").then((response) => {
                this.warningList = response.data;
            });
        },
        getDailyAlertCount(){
            getDailyAlertCount("智慧消防").then((response) => {
                this.warningData = response.data;
            });
        },
        getOnlineData() {
            getOnlineData("智慧消防").then((response) => {
                this.onlineData = response.data;

            });
        },
        getDeviceGroupNum() {
            getDeviceGroupNum("智慧消防").then((response) => {
                this.overviewData = response.data;
                this.updateDrawOverviewChart();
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
        resize() {
            this.powerChart = this.$echarts.init(this.$refs['power-chart']);
            this.powerChart.resize();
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
            let option = {
                color: ['#45CDFA'],
                tooltip: {
                    show: true, // 是否显示提示框
                    trigger: 'axis',
                    formatter: (params) => {
                        // params[0] 取第一个系列的tooltip数据
                        const day = params[0].axisValue; // 获取X轴原始值（如1、2）
                        const value = params[0].data;    // 获取Y轴数值（告警数）
                        // 拼接提示内容：X轴显示“X日”，Y轴显示告警数
                        return `${day}号<br/>告警数：${value}条`;
                    },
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
                    name: '告警数/条',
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
            this.powerChart.setOption(option);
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
                    text: `${sum}台`,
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
                        //icon: "circle", //设置为圆，删除则为矩形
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
                        // showSymbol: false,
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
    .fire-board {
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
            &.fire-right {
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
            .fire-power {
                height: 250px;
            }
            .fire-data {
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
                                font-size: 14px;
                                background: linear-gradient(0deg, #ffb401, #f6f682);
                                -webkit-background-clip: text;
                                -webkit-text-fill-color: transparent;
                                background-clip: text; // 背景仅作用于文字区域
                                color: transparent;
                                font-family: 'Source Han Sans CN';
                                font-weight: 550;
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
            .fire-main {
                width: 100%;
                height: calc(100% - 350px);
                margin-bottom: 20px;
                border-radius: 6px;
                background: url('../../assets/images/largeScreen/lay3.png') no-repeat 100% 100% / 100% 100%;
                box-sizing: border-box;
                padding: 20px 40px;
                .fire-card {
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
            .fire-bottom {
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
