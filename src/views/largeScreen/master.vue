<template>
    <div class="master flex-between">
        <div class="master-box">
            <div class="box-title">设备总览</div>
            <div class="master-overview flex-center">
                <div class="overview-card flex-center">
                    <div class="overview-left">
                        <img src="@/assets/images/largeScreen/master/overview-icon01.png" alt="" />
                        <div class="overview-title">智慧照明</div>
                    </div>
                    <div class="overview-data">
                        <div class="overview-row sum flex-center">
                            <div class="overview-label">设备总数：</div>
                            <div class="overview-value">{{ overviewData.light.sum }}</div>
                        </div>
                        <div class="overview-row flex-center">
                            <div class="overview-label">设备在线：</div>
                            <div class="overview-value online">{{ overviewData.light.online }}</div>
                        </div>
                        <div class="overview-row flex-center">
                            <div class="overview-label">设备离线：</div>
                            <div class="overview-value underline">{{ overviewData.light.underline }}</div>
                        </div>
                    </div>
                </div>
                <div class="overview-card flex-center">
                    <div class="overview-left">
                        <img src="@/assets/images/largeScreen/master/overview-icon02.png" alt="" />
                        <div class="overview-title">智慧配电</div>
                    </div>
                    <div class="overview-data">
                        <div class="overview-row sum flex-center">
                            <div class="overview-label">设备总数：</div>
                            <div class="overview-value">{{ overviewData.electric.sum }}</div>
                        </div>
                        <div class="overview-row flex-center">
                            <div class="overview-label">设备在线：</div>
                            <div class="overview-value online">{{ overviewData.electric.online }}</div>
                        </div>
                        <div class="overview-row flex-center">
                            <div class="overview-label">设备离线：</div>
                            <div class="overview-value underline">{{ overviewData.electric.underline }}</div>
                        </div>
                    </div>
                </div>
                <div class="overview-card flex-center">
                    <div class="overview-left">
                        <img src="@/assets/images/largeScreen/master/overview-icon03.png" alt="" />
                        <div class="overview-title">智慧消防</div>
                    </div>
                    <div class="overview-data">
                        <div class="overview-row sum flex-center">
                            <div class="overview-label">设备总数：</div>
                            <div class="overview-value">{{ overviewData.fire.sum }}</div>
                        </div>
                        <div class="overview-row flex-center">
                            <div class="overview-label">设备在线：</div>
                            <div class="overview-value online">{{ overviewData.fire.online }}</div>
                        </div>
                        <div class="overview-row flex-center">
                            <div class="overview-label">设备离线：</div>
                            <div class="overview-value underline">{{ overviewData.fire.underline }}</div>
                        </div>
                    </div>
                </div>
                <div class="overview-card flex-center">
                    <div class="overview-left">
                        <img src="@/assets/images/largeScreen/master/overview-icon04.png" alt="" />
                        <div class="overview-title">智慧安防</div>
                    </div>
                    <div class="overview-data">
                        <div class="overview-row sum flex-center">
                            <div class="overview-label">设备总数：</div>
                            <div class="overview-value">{{ overviewData.security.sum }}</div>
                        </div>
                        <div class="overview-row flex-center">
                            <div class="overview-label">设备在线：</div>
                            <div class="overview-value online">{{ overviewData.security.online }}</div>
                        </div>
                        <div class="overview-row flex-center">
                            <div class="overview-label">设备离线：</div>
                            <div class="overview-value underline">{{ overviewData.security.underline }}</div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="box-title">告警信息</div>
            <div class="master-warning">
                <div class="warning-table">
                    <div class="warning-head flex-between">
                        <div class="warning-td">告警信息</div>
                        <div class="warning-td">设备编号</div>
                        <div class="warning-td">设备名称</div>
                        <div class="warning-td">告警级别</div>
                    </div>
                    <div class="warning-body">
                        <div class="warning-row flex-between" v-for="(item, index) in warningData" :key="index" :class="`${index % 4 == 0 ? 'danger' : index % 4 == 1 ? 'warning' : index % 4 == 2 ? 'info' : 'success'}`">
                            <div class="warning-td">{{ item.content }}</div>
                            <div class="warning-td">{{ item.serialNumber }}</div>
                            <div class="warning-td">{{ item.deviceName }}</div>
                            <div class="warning-td warning">{{ item.level }}</div>
                        </div>
                        <el-empty :image="nullIcon" :image-size="100" v-if="warningData.length == 0"></el-empty>
                    </div>
                </div>
            </div>
            <div class="box-title">离线设备</div>
            <div class="master-risk">
                <div class="risk-table">
                    <div class="risk-head flex-between">
                        <div class="risk-td">设备名称</div>
                        <div class="risk-td">设备编号</div>
                        <div class="risk-td">设备类型</div>
                        <div class="risk-td">所属产品</div>
                    </div>
                    <div class="risk-body">
                        <div class="risk-row flex-between" v-for="(item, index) in underlineData" :key="index">
                            <div class="risk-td">{{ item.name }}</div>
                            <div class="risk-td">{{ item.deviceId }}</div>
                            <div class="risk-td">{{ item.type }}</div>
                            <div class="risk-td">{{ item.product }}</div>
                        </div>
                        <el-empty :image="nullIcon" :image-size="100" v-if="underlineData.length == 0"></el-empty>
                    </div>
                </div>
            </div>
            <!-- <div class="master-power">
                <div ref="line-chart" style="width: 100%; height: 100%"></div>
            </div>
            <div class="box-title">实时电流</div>
            <div class="master-current">
                <div ref="bar-chart" style="width: 100%; height: 100%"></div>
            </div> -->
        </div>

        <div class="master-box master-center flex-center">
            <img class="center-icon" src="@/assets/images/largeScreen/master/center-icon.png" alt="" />
            <div class="center-main flex-center">
                <div class="center-data">
                    <div class="center-title">平台总设备数</div>
                    <div class="center-value">{{ centerData.sum }}</div>
                </div>
                <div class="center-data">
                    <div class="center-title">在线设备</div>
                    <div class="center-value">{{ centerData.online }}</div>
                </div>
                <div class="center-data">
                    <div class="center-title">离线设备</div>
                    <div class="center-value">{{ centerData.underline }}</div>
                </div>
                <div class="center-data">
                    <div class="center-title">设备在线率</div>
                    <div class="center-value">{{ centerData.rate }}</div>
                </div>
            </div>
        </div>
        <div class="master-box">
            <div class="box-title">电费统计</div>
            <div class="master-analysis">
                <div class="analysis-chart" ref="analysis-chartBar" style="width: 100%; height: 100%"></div>
            </div>
            <div class="box-title">电量统计</div>
            <div class="master-analysis">
                <div class="analysis-chart" ref="analysis-chartLine" style="width: 100%; height: 100%"></div>
            </div>
            <div class="box-title">耗电占比</div>
            <div class="master-analysis">
                <div class="analysis-chart" ref="pie-chart" style="width: 100%; height: 100%"></div>
            </div>
        </div>
    </div>
</template>

<script>
import * as echarts from 'echarts';
import { getCenterData,getOverviewData,getWarningData,getUnderlineData} from '@/api/iot/dashBoard';
import 'echarts-gl';
export default {
    name: 'Master',
    data() {
        return {
            overviewData: {
                //设备总览的数据
                light: {
                    //智慧照明
                    sum: 1000,
                    online: 900,
                    underline: 100,
                },
                electric: {
                    //智慧配电
                    sum: 400,
                    online: 390,
                    underline: 10,
                },
                fire: {
                    //智慧消防
                    sum: 300,
                    online: 280,
                    underline: 20,
                },
                security: {
                    //智慧安防
                    sum: 30,
                    online: 28,
                    underline: 2,
                },
            },
            warningData: [
                //告警数据
                { content: 'AI摄像头离线', deviceName: 'AI摄像头', serialNumber: '0001', level: '一级' },
                { content: '消防主机离线', deviceName: '消防主机', serialNumber: '0001', level: '一级' },
                { content: 'AI摄像头离线', deviceName: 'AI摄像头', serialNumber: '0001', level: '一级' },
                { content: '消防主机离线', deviceName: '消防主机', serialNumber: '0001', level: '一级' },
                { content: 'AI摄像头离线', deviceName: 'AI摄像头', serialNumber: '0001', level: '一级' },
                { content: '消防主机离线', deviceName: '消防主机', serialNumber: '0001', level: '一级' },
                { content: 'AI摄像头离线', deviceName: 'AI摄像头', serialNumber: '0001', level: '一级' },
                { content: '消防主机离线', deviceName: '消防主机', serialNumber: '0001', level: '一级' },
                { content: 'AI摄像头离线', deviceName: 'AI摄像头', serialNumber: '0001', level: '一级' },
                { content: '消防主机离线', deviceName: '消防主机', serialNumber: '0001', level: '一级' },
                { content: 'AI摄像头离线', deviceName: 'AI摄像头', serialNumber: '0001', level: '一级' },
                { content: '消防主机离线', deviceName: '消防主机', serialNumber: '0001', level: '一级' },
            ],
            underlineData: [
                //离线设备数据
                { product: '宝临摄像头', name: '1#AI摄像头', deviceId: '0001', type: '摄像头' },
                { product: '宝临消防主机', name: '1#消防主机', deviceId: '0001', type: '消防主机' },
                { product: '宝临摄像头', name: '1#AI摄像头', deviceId: '0001', type: '摄像头' },
                { product: '宝临消防主机', name: '1#消防主机', deviceId: '0001', type: '消防主机' },
                { product: '宝临摄像头', name: '1#AI摄像头', deviceId: '0001', type: '摄像头' },
                { product: '宝临消防主机', name: '1#消防主机', deviceId: '0001', type: '消防主机' },
                { product: '宝临摄像头', name: '1#AI摄像头', deviceId: '0001', type: '摄像头' },
                { product: '宝临消防主机', name: '1#消防主机', deviceId: '0001', type: '消防主机' },
            ],
            centerData: {
                //中间数据
                sum: 100, //总数
                online: 80, //在线
                underline: 20, //离线
                rate: '80%', //在线率
            },
            priceData: [
                //电费统计的图表数据
                [110, 120, 300, 200, 100, 400, 240], //深蓝柱
                [150, 160, 120, 130, 140, 320, 200], //浅蓝
                [60, 70, 45, 80, 45, 60, 55], //线条
            ],
            powerData: [110, 120, 300, 200, 100, 400, 240], //电量统计的数据
            rateAixsData: ['耗电1', '耗电2', '耗电3', '耗电4'], //耗电占比的图例
            rateSeriesData: [10, 10, 26, 20], //耗电占比的数据
            color: ['#c4aa5e', '#e44660', '#25eebd', '#2a66d1', '#fdfeff'],
            legendList: [
                { label: 'AI摄像头', value: 10 },
                { label: 'NB感烟探测器', value: 10 },
                { label: '消防主机', value: 10 },
                { label: '智能断路器', value: 10 },
                { label: '其他设备', value: 10 },
            ],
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
            pieChart: null,
            static: {},
            timer: null,
            mqtt: this.$store.state.user.mqtt,
            xDatas: ['耗电1', '耗电2', '耗电3', '耗电4'],
            yDatas: [10, 10, 26, 20],
        };
    },
    created() {
        //中心数据
        this.getCenterData();
        //设备总览
        this.getOverviewData();
        //告警信息
        this.getWarningData();
        //获取离线设备列表
        this.getUnderlineData();
    },
    methods: {
        getUnderlineData(){
            getUnderlineData().then((response) => {
                this.underlineData = response.data;
            });
        },
        getWarningData(){
            getWarningData().then((response) => {
                this.warningData = response.data;
            });
        },
        getCenterData(){
            getCenterData().then((response) => {
                this.centerData = response.data;
            });
        },
        getOverviewData(){
            getOverviewData().then((response) => {
                this.overviewData = response.data;
            });
        },
        initLineChart() {
            this.lineChart = this.$echarts.init(this.$refs['analysis-chartLine']);
            let option = {
                color: ['#45CDFA'],
                tooltip: {
                    show: true, // 是否显示提示框
                    trigger: 'axis',
                },
                grid: {
                    left: '5%',
                    right: '5%',
                    bottom: '10%',
                    top: '15%',
                    containLabel: true,
                },
                xAxis: {
                    type: 'category',
                    boundaryGap: false,
                    data: ['1月', '3月', '5月', '7月', '9月', '11月', '12月'],
                    axisLabel: {
                        color: '#fff',
                        fontSize: 12,
                    },
                    axisLine: {
                        lineStyle: {
                            color: '#fff',
                        },
                    },
                },
                yAxis: {
                    type: 'value',
                    name: '用电量/kWH',
                    nameLocation: 'end',
                    nameTextStyle: {
                        color: '#fff',
                        fontSize: 14,
                    },
                    axisLabel: {
                        color: '#fff',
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
            this.lineChart.setOption(option);
            this.lineChart.resize();
        },
        initBarChart() {
            this.barChart = this.$echarts.init(this.$refs['analysis-chartBar']);
            let myData5 = ['1月', '2月', '3月', '4月', '5月', '6月', '7月'];
            let fwrs = [110, 120, 300, 200, 100, 400, 240];
            let xdrs = [150, 160, 120, 130, 140, 320, 200];
            let zhl = [60, 70, 45, 80, 45, 60, 55];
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
                },
                grid: {
                    left: '5%',
                    right: '5%',
                    bottom: '10%',
                    top: '15%',
                    containLabel: true,
                },
                xAxis: {
                    type: 'category',
                    data: myData5,
                    axisLabel: {
                        color: '#fff',
                        interval: 0,
                        fontSize: 12,
                    },
                    axisLine: {
                        show: true,
                        lineStyle: {
                            color: 'rgba(127, 214, 255, .4)',
                        },
                    },
                    splitLine: {
                        show: false,
                    },
                    axisTick: {
                        show: false,
                    },
                },
                yAxis: [
                    {
                        type: 'value',
                        name: '电量(kw/h)',
                        splitNumber: 5,
                        nameTextStyle: {
                            color: '#fff',
                            fontSize: 12,
                            align: 'center',
                            padding: [0, 20, 5, 0],
                        },
                        axisLabel: {
                            formatter: '{value}',
                            color: 'rgba(95, 187, 235, 1)',
                            textStyle: {
                                fontSize: 14,
                                color: '#fff',
                                lineHeight: 16,
                            },
                        },
                        axisTick: {
                            show: false,
                        },
                        splitLine: {
                            show: false,
                            lineStyle: {
                                color: 'rgba(28, 130, 197, .3)',
                                type: 'dashed',
                            },
                        },
                    },
                ],
                series: [
                    {
                        type: 'bar',
                        data: this.priceData[0],
                        barWidth: '15px',
                        barGap: '50%',
                        itemStyle: {
                            normal: {
                                borderColor: '#3681FF',
                                color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                                    {
                                        offset: 0,
                                        color: 'rgba(0, 149, 205, 100)',
                                    },

                                    {
                                        offset: 1,
                                        color: 'rgba(0, 149, 205, 0)',
                                    },
                                ]),
                            },
                        },
                        label: {
                            show: false,
                            position: 'top',
                            fontSize: 12,
                            color: '#F5F5F5',
                            offset: [0, -5],
                            formatter: '{c}',
                        },
                    },
                    {
                        type: 'bar',
                        data: this.priceData[1],
                        barWidth: '15px',
                        barGap: '50%',
                        itemStyle: {
                            normal: {
                                borderColor: 'rgba(54, 234, 255, 1)',
                                color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                                    {
                                        offset: 0,
                                        color: 'rgba(40, 184, 215, 1)',
                                    },

                                    {
                                        offset: 1,
                                        color: 'rgba(40, 184, 215, 0)',
                                    },
                                ]),
                            },
                        },
                        label: {
                            show: false,
                            position: 'top',
                            fontSize: 12,
                            color: '#F5F5F5',
                            offset: [0, -5],
                            formatter: '{c}',
                        },
                    },
                    {
                        type: 'line',
                        showSymbol: true,
                        symbolSize: 8,
                        smooth: true,
                        symbol: 'circle',
                        lineStyle: {
                            normal: {
                                color: 'rgba(255, 160, 13, 1)',
                            },
                        },
                        itemStyle: {
                            color: 'rgba(255, 160, 13, 1)',
                            borderColor: '#fff',
                            borderWidth: 1,
                        },
                        data: this.priceData[2], // 折线图的数据
                    },
                ],
            };

            this.barChart.setOption(option);
            this.barChart.resize();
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
            this.pieChart = this.$echarts.init(this.$refs['pie-chart']);
            this.lineChart = this.$echarts.init(this.$refs['analysis-chartLine']);
            this.barChart = this.$echarts.init(this.$refs['analysis-chartBar']);
            this.pieChart.resize();
            this.lineChart.resize();
            this.barChart.resize();
        },
    },

    mounted() {
        this.initLineChart();
        this.initBarChart();
        this.drawStats();
        this.resize();
    },
};
</script>

<style lang="scss">
#app .large-screen.layout {
    .master {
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

        .master-box {
            &.master-center {
                width: calc(100% - 483px * 2);
                height: 120px;
                align-self: flex-start;
                background: url('../../assets/images/largeScreen/master/center-bg.png') no-repeat 100% 100% / 100% 100%;
                padding: 35px 45px 0 62px;
                box-sizing: border-box;
                .center-icon {
                    width: 98px;
                    height: 88px;
                    margin-right: 42px;
                    position: relative;
                    top: -10px;
                }
                .center-main {
                    width: calc(100% - 98px - 42px);
                    height: 100%;
                    position: relative;
                    top: -10px;
                    .center-data {
                        width: 25%;
                        line-height: 42px;
                        text-align: center;

                        .center-title {
                            font-size: 14px;
                            color: #ffffff;
                            letter-spacing: 2px;
                        }
                        .center-value {
                            font-size: 17.52px;
                            letter-spacing: 3px;
                            background: -webkit-linear-gradient(#1c94fe, #b9d9ff);
                            -webkit-background-clip: text;
                            -webkit-text-fill-color: transparent;
                            background-clip: text; // 背景仅作用于文字区域
                            color: transparent;
                            font-weight: 700;
                            font-family: 'yanfan-xiehei';
                        }
                        &:nth-child(1) {
                            .center-value {
                                background: -webkit-linear-gradient(#1c94fe, #b9d9ff);
                                background-clip: text;
                            }
                        }
                        &:nth-child(2) {
                            .center-value {
                                background: -webkit-linear-gradient(#1abb7c, #bdffef);
                                background-clip: text;
                            }
                        }
                        &:nth-child(3) {
                            .center-value {
                                background: -webkit-linear-gradient(#fe1c4c, #fda2a2);
                                background-clip: text;
                            }
                        }
                        &:nth-child(4) {
                            .center-value {
                                background: -webkit-linear-gradient(#feac1c, #fffccc);
                                background-clip: text;
                            }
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
            backdrop-filter: blur(4px);
            -webkit-backdrop-filter: blur(4px);

            .master-overview2 {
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
                }
            }

            .master-risk {
                height: calc(100% / 3 - 58px);

                .risk-table {
                    height: 100%;
                    overflow: hidden;

                    .risk-head {
                        height: 36px;
                        width: 100%;
                        height: 45px;
                        width: 100%;
                        background: linear-gradient(to bottom, rgba(53, 121, 246, 0.27) 0%, rgba(53, 121, 246, 0) 100%);
                        .risk-td {
                            font-size: 12px;
                            font-weight: 400;
                            color: #3ea8ff;
                            text-align: center;
                            width: 25%;
                        }
                    }

                    .risk-body {
                        width: 100%;
                        height: calc(100% - 45px);
                        overflow-y: auto;

                        &::-webkit-scrollbar {
                            width: 0;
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
                            color: #ffffff;
                            text-align: center;
                            width: 25%;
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
                        }
                    }
                }
            }
            .master-warning {
                height: calc(100% / 3 - 58px);

                .warning-table {
                    height: 100%;
                    overflow: hidden;

                    .warning-head {
                        height: 45px;
                        width: 100%;
                        background: linear-gradient(to bottom, rgba(53, 121, 246, 0.27) 0%, rgba(53, 121, 246, 0) 100%);
                        .warning-td {
                            font-size: 12px;
                            font-weight: 400;
                            color: #3ea8ff;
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

                    .warning-body {
                        width: 100%;
                        height: calc(100% - 45px);
                        overflow-y: auto;

                        &::-webkit-scrollbar {
                            width: 0;
                        }
                    }

                    .warning-row {
                        height: 32px;
                        width: 100%;
                        background-color: rgba(27, 130, 183, 0.12);
                        box-sizing: border-box;
                        padding-left: 4px;
                        margin-bottom: 14px;
                        border: 1px solid;
                        color: #fff;
                        &.danger {
                            border-image: linear-gradient(to right, #fa3d5b, rgba(250, 61, 91, 0)) 1;
                            background: linear-gradient(to right, rgba(250, 61, 91, 0.3), rgba(250, 61, 91, 0));
                        }
                        &.warning {
                            border-image: linear-gradient(to right, #fb8b14, rgba(251, 139, 20, 0)) 1;
                            background: linear-gradient(to right, rgba(251, 139, 20, 0.3), rgba(20, 72, 120, 0.3));
                        }
                        &.info {
                            border-image: linear-gradient(to right, #ffd803, rgba(255, 216, 3, 0)) 1;
                            background: linear-gradient(to right, rgba(255, 216, 3, 0.3), rgba(20, 72, 120, 0.3));
                        }
                        &.success {
                            border-image: linear-gradient(to right, #56edbc, rgba(86, 237, 188, 0)) 1;
                            background: linear-gradient(to right, rgba(86, 237, 188, 0.3), rgba(20, 72, 120, 0.3));
                        }
                        .warning-td {
                            font-size: 10.73px;
                            font-weight: 400;
                            color: #fff;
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
                            &.warning {
                                color: #fe4850;
                            }
                        }
                    }
                }
            }
            .master-overview {
                width: 100%;
                height: calc(100% / 3 - 58px);
                flex-wrap: wrap;
                .overview-card {
                    width: 50%;
                    height: 50%;
                    .overview-left {
                        margin-right: 14px;
                        .overview-icon {
                            width: 60px;
                            height: 52px;
                            margin-bottom: 7px;
                        }
                        .overview-title {
                            line-height: 12px;
                            background: -webkit-linear-gradient(#59c8ff, #fafeff);
                            -webkit-background-clip: text;
                            -webkit-text-fill-color: transparent;
                            background-clip: text; // 背景仅作用于文字区域
                            color: transparent;
                            font-size: 12px;
                            text-align: center;
                            font-weight: 700;
                        }
                    }
                    .overview-data {
                        .overview-row {
                            height: 25px;
                            justify-content: flex-start;
                            font-size: 12px;
                            &.sum {
                                background: linear-gradient(to right, rgba(53, 148, 255, 0) 0%, rgba(53, 148, 255, 0) 10%, rgba(53, 148, 255, 0.1) 50%, rgba(53, 148, 255, 0) 90%, rgba(53, 148, 255, 0) 100%);
                                .overview-label {
                                    background: -webkit-linear-gradient(#59c8ff, #fafeff);
                                    -webkit-background-clip: text;
                                    -webkit-text-fill-color: transparent;
                                    background-clip: text; // 背景仅作用于文字区域
                                    color: transparent;
                                }
                                .overview-value {
                                    background: -webkit-linear-gradient(#59c8ff, #fafeff);
                                    -webkit-background-clip: text;
                                    -webkit-text-fill-color: transparent;
                                    background-clip: text; // 背景仅作用于文字区域
                                    color: transparent;
                                }
                            }
                            .overview-label {
                                color: #ffffff;
                            }
                            .overview-value {
                                &.online {
                                    color: #03abd6;
                                }
                                &.underline {
                                    color: #7b8286;
                                }
                            }
                        }
                    }
                }
            }

            .master-analysis {
                height: calc(100% / 3 - 58px);

                .analysis-chart {
                    width: 100%;
                    height: 100%;
                }
            }
        }
    }
}
</style>
