<template>
    <div :class="`bigScreen ${screenStatus ? 'full' : ''}`">
        <div style="margin: 20px">
            <el-row :gutter="20">
                <el-col :span="8">
                    <el-card class="chart-card" shadow="never">
                        <div class="card-show flex-between">
                            <div class="card-left">
                                <div class="card-title">电总用能</div>
                                <div class="card-value">
                                    {{totalData.electricity==null ? '0.0' : totalData.electricity}}
                                    <span class="card-unit">kWh</span>
                                </div>
                            </div>
                            <!-- <div class="card-right">
                                <img src="@/assets/images/card-show01.png" alt="" class="card-img" />
                            </div> -->
                        </div>
                        <div class="card-content flex-between">
                            <div class="card-label">
                                <!-- <i class="card-point" style="background-color: #13ce66"></i> -->
                                今日
                            </div>
                            <div class="card-label">
                                {{todayData.electricity==null ? '0.0' : todayData.electricity}}
                            </div>
                            <div class="card-label">
                                <!-- <i class="card-point" style="background-color: #ff4949"></i> -->
                                较昨日
                            </div>
                            <div class="card-label">
                                {{yesterdayData.electricity==null ? '0.0' : yesterdayData.electricity}}
                            </div>
                        </div>
                    </el-card>
                </el-col>
                <el-col :span="8">
                    <el-card class="chart-card" shadow="never">
                        <div class="card-show flex-between">
                            <div class="card-left">
                                <div class="card-title">水总用能</div>
                                <div class="card-value">
                                    {{totalData.water==null ? '0.0' : totalData.water}}
                                    <span class="card-unit">t</span>
                                </div>
                            </div>
                            <!-- <div class="card-right">
                                <img src="@/assets/images/card-show02.png" alt="" class="card-img" />
                            </div> -->
                        </div>
                        <div class="card-content flex-between">
                            <div class="card-label">
                                <!-- <i class="card-point" style="background-color: #13ce66"></i> -->
                                今日
                            </div>
                            <div class="card-label">
                                {{todayData.water==null ? '0.0' : todayData.water}}
                            </div>
                            <div class="card-label">
                                <!-- <i class="card-point" style="background-color: #ff4949"></i> -->
                                较昨日
                            </div>
                            <div class="card-label">
                                {{yesterdayData.water==null ? '0.0' : yesterdayData.water}}
                            </div>
                        </div>
                    </el-card>
                </el-col>
                <el-col :span="8">
                    <el-card class="chart-card" shadow="never">
                        <div class="card-show flex-between">
                            <div class="card-left">
                                <div class="card-title">气总用能</div>
                                <div class="card-value">
                                    {{totalData.gas==null ? '0.0' : totalData.gas}}
                                    <span class="card-unit">m³</span>
                                </div>
                            </div>
                            <!-- <div class="card-right">
                                <img src="@/assets/images/card-show01.png" alt="" class="card-img" />
                            </div> -->
                        </div>
                        <div class="card-content flex-between">
                            <div class="card-label">
                                <!-- <i class="card-point" style="background-color: #13ce66"></i> -->
                                今日
                            </div>
                            <div class="card-label">
                                {{todayData.gas==null ? '0.0' : todayData.gas}}
                            </div>
                            <div class="card-label">
                                <!-- <i class="card-point" style="background-color: #ff4949"></i> -->
                                较昨日
                            </div>
                            <div class="card-label">
                                {{yesterdayData.gas==null ? '0.0' : yesterdayData.gas}}
                            </div>
                        </div>
                    </el-card>
                </el-col>
            </el-row>
        </div>
        <el-row :gutter="20">
            <!-- 电的图表 -->
            <el-col :span="12">
                <el-card class="line-chart" shadow="never">
                    <div class="date-type">
                        <el-radio-group class="fr ml10" plain size="mini" v-model="electricityLineType" @input="getElectricity">
                            <el-radio-button label="day">{{ $t('index.index.20250324-14') }}</el-radio-button>
                            <el-radio-button label="month">{{ $t('index.index.20250324-15') }}</el-radio-button>
                            <el-radio-button label="year">{{ $t('index.index.20250324-16') }}</el-radio-button>
                        </el-radio-group>
                    </div>
                    <p style="margin-top: -2px; font-size: 18px; color: #000; box-sizing: border-box">电</p>
                    <div class="line-chart chart-outer" ref="lineChartElectric" style="width: 100%; height: 270px">
                    </div>
                </el-card>
            </el-col>

            <!-- 水的图表 -->
            <el-col :span="12">
                <el-card class="line-chart" shadow="never">
                    <div class="date-type">
                        <el-radio-group class="fr ml10" plain size="mini" v-model="waterLineType" @input="getWater">
                            <el-radio-button label="day">{{ $t('index.index.20250324-14') }}</el-radio-button>
                            <el-radio-button label="month">{{ $t('index.index.20250324-15') }}</el-radio-button>
                            <el-radio-button label="year">{{ $t('index.index.20250324-16') }}</el-radio-button>
                        </el-radio-group>
                    </div>
                    <p style="margin-top: -2px; font-size: 18px; color: #000; box-sizing: border-box">水</p>
                    <div class="line-chart chart-outer" ref="lineChartWater" style="width: 100%; height: 270px"></div>
                </el-card>
            </el-col>
            <!-- 气的图表 -->
            <el-col :span="12">
                <el-card class="line-chart" shadow="never">
                    <div class="date-type">
                        <el-radio-group class="fr ml10" plain size="mini" v-model="gasLineType" @input="getGas">
                            <el-radio-button label="day">{{ $t('index.index.20250324-14') }}</el-radio-button>
                            <el-radio-button label="month">{{ $t('index.index.20250324-15') }}</el-radio-button>
                            <el-radio-button label="year">{{ $t('index.index.20250324-16') }}</el-radio-button>
                        </el-radio-group>
                    </div>
                    <p style="margin-top: -2px; font-size: 18px; color: #000; box-sizing: border-box">气</p>
                    <div class="line-chart chart-outer" ref="lineCharGas" style="width: 100%; height: 270px"></div>
                </el-card>
            </el-col>
            <el-col :span="12">
                <el-card class="line-chart" shadow="never">
                    <div ref="lineCharProportion" style="width: 100%; height: 400px" />
                </el-card>
            </el-col>
        </el-row>
    </div>
</template>

<script>
import * as echarts from 'echarts';
import {getEcharts, regionalEnergyConsumption, sumDifferenceValue} from "@/views/show/api";


export default {
    name: 'index',
    data() {
        return {
            screenStatus: false,
            waterLineType: 'day',
            electricityLineType: 'day',
            gasLineType: 'day',
            colorList: ['#0147EB', '#14C9C9', '#F7BA1E', '#A3D12E', '#FA9134', '#3ba272', '#fc8452', '#9a60b4', '#ea7ccc'],
            totalData:{
                electricity: 0.0,
                water: 0.0,
                gas: 0.0
            },
            todayData:{
                electricity: 0.0,
                water: 0.0,
                gas: 0.0
            },
            yesterdayData:{
                electricity: 0.0,
                water: 0.0,
                gas: 0.0
            },
            waterList:[],
            electricityList:[],
            gasList:[],
            areaChartData:[]
        };
    },
    mounted() {
        this.getTopData();
        // 简洁版本
        this.getWater();
        this.getElectricity();
        this.getGas();
        this.areaChart();
    },
    methods: {
        getTopData(){
            sumDifferenceValue().then(res => {
                this.totalData = res.data.total;
                this.todayData = res.data.today;
                this.yesterdayData = res.data.yesterday;
            })
        },
        getWater(){
            getEcharts(this.waterLineType,"水").then( res=>{
                this.waterList=res.data;
                this.drawLineWater();
            })
        },
        getElectricity(){
            getEcharts(this.electricityLineType,"电").then( res=>{
                this.electricityList=res.data;
                this.drawLineElectric();
            })
        },
        getGas(){
            getEcharts(this.gasLineType,"气").then( res=>{
                this.gasList=res.data;
                this.drawLineGas();
            })
        },
        areaChart(){
            regionalEnergyConsumption().then(res=>{
                this.areaChartData = res.data;
                this.initBarEquipment();
            })
        },
        initBarEquipment() {
            const chartEl = this.$refs.lineCharProportion;
            if (!chartEl) {
                console.warn('ECharts 容器未找到');
                return;
            }

            const myEcharts = echarts.init(chartEl);
            myEcharts.clear();

            // ✅ 定义假数据（模拟区域用能）
            const mockData = [
                { value: 30, name: '区域A' },
                { value: 40, name: '区域B' },
                { value: 25, name: '区域C' },
                { value: 5, name: '区域D' }
            ];

            // ✅ 总用电量（可选：用于显示在标题或图例）
            const total = this.totalData.electricity == null ? '0.0' :  this.totalData.electricity
            myEcharts.setOption({
                title: {
                    text: `区域用能占比`,
                    subtext: `总用电量: ${total} kWh`, // 可选：显示总量
                    left: '10',
                    top: '10',
                    textStyle: {
                        fontSize: 16,
                        color: '#333'
                    },
                    subtextStyle: {
                        fontSize: 12,
                        color: '#999'
                    }
                },
                tooltip: {
                    trigger: 'item',
                    formatter: '{b}: <br/>{c} kWh ({d}%)' // 显示单位
                },
                legend: {
                    data: this.areaChartData.map(item => item.name), // 动态生成 legend
                    orient: 'vertical', // 设置为垂直排列
                    right: '10%', // 将图例放置在右侧
                    top: '10%', // 垂直居中对齐
                    itemWidth: 10,
                    itemHeight: 10,
                    icon: 'circle',
                    textStyle: {
                        color: '#606266',
                        fontSize: 12
                    }
                },
                color: ['#ff7f50', '#87cefa', '#da70d6', '#32cd32', '#6495ed'],
                series: [
                    {
                        type: 'pie',
                        center: ['50%', '50%'],
                        radius: ['20%', '40%'], // 稍微加大内径，更美观
                        avoidLabelOverlap: false,
                        label: {
                            show: true,
                            position: 'outside',
                            formatter: '{b}: {d}%' // 简洁显示：区域名 + 百分比
                        },
                        labelLine: {
                            show: true,
                            smooth: 0.5
                        },
                        data: this.areaChartData // ✅ 使用带 name 的对象数组
                    }
                ]
            });

            // ✅ 响应式：窗口缩放重绘
            window.addEventListener('resize', () => {
                myEcharts.resize();
            });

            // 可选：挂载实例，便于后续更新
            this.echartsInstance = myEcharts;
        },
        drawLineElectric() {
            // 基于准备好的dom，初始化echarts实例
            this.line_chart = echarts.init(this.$refs.lineChartElectric);
            var option;
            option = {
                animationDuration: 3000,
                tooltip: {
                    trigger: 'axis',
                },
                color: this.colorList,
                legend: {
                    right: 'left',
                    top: 0,
                    orient: 'horizontal',
                    itemGap: 10,
                    icon: 'circle',
                },
                grid: {
                    left: '3%',
                    right: '50',
                    bottom: '20',
                    top: '20%',
                    // containLabel: true,
                },
                xAxis: {
                    type: 'category',
                    data: this.electricityList.xAxis,
                    axisLabel: {
                        fontSize: 12,
                        color: '#000',
                    },
                    axisTick: {
                        show: false,
                    },
                    splitNumber: 2,
                },
                yAxis: {
                    type: 'value',
                    axisLabel: {
                        fontSize: 12,
                        color: '#000',
                    },
                    splitLine: {
                        //网格线
                        lineStyle: {
                            type: 'dashed', //设置网格线类型 dotted：虚线   solid:实线
                        },
                        show: false, //隐藏或显示
                    },
                },
                series: [
                    {
                        type: 'line',
                        smooth: true,
                        data: this.electricityList.data,
                        // itemStyle: {
                        //     color: '#1890ff',
                        // },
                    },
                ],
            };
            this.line_chart.setOption(option);
        },
        drawLineWater() {
            // 基于准备好的dom，初始化echarts实例
            this.line_chart = echarts.init(this.$refs.lineChartWater);
            var option;
            option = {
                animationDuration: 3000,
                tooltip: {
                    trigger: 'axis',
                },
                color: this.colorList,
                legend: {
                    right: 'left',
                    top: 0,
                    orient: 'horizontal',
                    itemGap: 10,
                    icon: 'circle',
                },
                grid: {
                    left: '3%',
                    right: '50',
                    bottom: '20',
                    top: '20%',
                    // containLabel: true,
                },
                xAxis: {
                    type: 'category',
                    data: this.waterList.xAxis,
                    axisLabel: {
                        fontSize: 12,
                        color: '#000',
                    },
                    axisTick: {
                        show: false,
                    },
                    splitNumber: 2,
                },
                yAxis: {
                    type: 'value',
                    axisLabel: {
                        fontSize: 12,
                        color: '#000',
                    },
                    splitLine: {
                        //网格线
                        lineStyle: {
                            type: 'dashed', //设置网格线类型 dotted：虚线   solid:实线
                        },
                        show: false, //隐藏或显示
                    },
                },
                series: [
                    {
                        type: 'line',
                        smooth: true,
                        data: this.waterList.data,
                        // itemStyle: {
                        //     color: '#1890ff',
                        // },
                    },
                ],
            };
            this.line_chart.setOption(option);
        },
        drawLineGas() {
            // 基于准备好的dom，初始化echarts实例
            this.line_chart = echarts.init(this.$refs.lineCharGas);
            var option;
            option = {
                animationDuration: 3000,
                tooltip: {
                    trigger: 'axis',
                },
                color: this.colorList,
                legend: {
                    right: 'left',
                    top: 0,
                    orient: 'horizontal',
                    itemGap: 10,
                    icon: 'circle',
                },
                grid: {
                    left: '3%',
                    right: '50',
                    bottom: '20',
                    top: '20%',
                    // containLabel: true,
                },
                xAxis: {
                    type: 'category',
                    data: this.gasList.xAxis,
                    axisLabel: {
                        fontSize: 12,
                        color: '#000',
                    },
                    axisTick: {
                        show: false,
                    },
                    splitNumber: 2,
                },
                yAxis: {
                    type: 'value',
                    axisLabel: {
                        fontSize: 12,
                        color: '#000',
                    },
                    splitLine: {
                        //网格线
                        lineStyle: {
                            type: 'dashed', //设置网格线类型 dotted：虚线   solid:实线
                        },
                        show: false, //隐藏或显示
                    },
                },
                series: [
                    {
                        type: 'line',
                        smooth: true,
                        data: this.gasList.data,
                        // itemStyle: {
                        //     color: '#1890ff',
                        // },
                    },
                ],
            };
            this.line_chart.setOption(option);
        },
    },

};
</script>

<style lang="scss">
// @import '../bigScreen/index.scss';
@import '../bigScreen/index.scss';

.el-card {
    border: 0px;

    .chart-outer {
        &>div:nth-child(1) {
            width: 100% !important;

            &>canvas {
                width: 100% !important;
            }
        }
    }
}
</style>
