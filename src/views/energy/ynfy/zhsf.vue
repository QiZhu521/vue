<template>
    <div class="role-wrap" style="padding: 6px">
        <!--导航栏-->
        <el-card class="main-card" body-style="padding-bottom:0;">
            <div class="flex-between">
                <el-form ref="queryForm" :model="queryParams" :inline="true" label-width="80px">
                    <el-form-item label="时间粒度" prop="groupName">
                        <el-radio-group v-model="queryParams.Sjldradio" @input="typeChange($event)">
                            <el-radio-button label="hour">小时</el-radio-button>
                            <el-radio-button label="day">日</el-radio-button>
                            <el-radio-button label="month">月</el-radio-button>
                        </el-radio-group>
                    </el-form-item>
                    <el-form-item label="时间范围">
                        <el-date-picker v-model="dateRange" style="width: 240px" value-format="yyyy-MM-dd"
                            type="daterange" range-separator="-" start-placeholder="开始日期"
                            end-placeholder="结束日期"
                                        :clearable="false"
                        ></el-date-picker>
                    </el-form-item>
                    <el-form-item>
                        <el-button type="primary" icon="el-icon-search" size="mini" @click="getData()">
                            搜索
                        </el-button>
                    </el-form-item>
                </el-form>
                <div>
                    <el-radio-group v-model="tableType" @change="getData()">
                        <el-radio-button :label="1">图形</el-radio-button>
                        <el-radio-button :label="2">图表</el-radio-button>
                    </el-radio-group>
                </div>
            </div>
        </el-card>
        <div v-if="tableType === 1" class="flex-between" style="margin: 20px">
            <el-card style="width: calc((100% - 80px) / 5 * 2 + 20px)">
                <div ref="bar_chart_equipment" style="width: 100%; height: 460px" />
            </el-card>
            <el-card style="width: calc((100% - 80px) / 5 * 3 + 40px)">
                <div ref="pie_chart_equipment" style="width: 100%; height: 460px" />
            </el-card>
        </div>
        <div v-else class="flex-between" style="margin: 20px">
            <div style="width: 100%">
                <el-card style="width: 100%">
                    <el-table ref="multipleTable" v-loading="loading" :data="dataList" border tooltip-effect="dark"
                        style="width: 100%">
                        <el-table-column label="设备名称" align="center" prop="deviceName" />
                        <el-table-column label="计量点位" align="center" prop="identity" />
                        <el-table-column label="水量类型" align="center" prop="energyType">
                            <template slot-scope="scope">
                                <span v-if="scope.row.energyType === 1">冷却水</span>
                                <span v-if="scope.row.energyType === 2">软化水</span>
                                <span v-if="scope.row.energyType === 3">自来水</span>
                            </template>
                        </el-table-column>
                        <el-table-column label="用水量" align="center" prop="differenceValue" />
                        <el-table-column label="费用" align="center" prop="totalAmount" />
                        <el-table-column label="时间" align="center" prop="time" />
                    </el-table>
                    <pagination v-show="total > 0" :total="total" :page.sync="queryParams.pageNum"
                        :limit.sync="queryParams.pageSize" @pagination="getPageList(queryParams.Sjldradio)" />
                </el-card>
            </div>
        </div>
    </div>
</template>
<script>
import * as echarts from 'echarts';
import {
    energyCostStatisticsTimeWindowsByDate, energyCostStatisticsTimeWindowsByWater,
    energyCountAllStatisticsTimeWindow,
} from '@/views/energy/api/energy/energyStatistics';

export default {
    name: 'Zhsf',
    data() {
        return {
            // 传递数据对象
            queryParams: {
                pageNum: 1,
                pageSize: 10,
                Sjldradio: 'month',
                unit: 0,
                //能源类型
                energyTypeList: [1, 2, 3],
                //单价能源设置类型
                typeList: [5, 6, 7],
            },
            tableType: 1,
            // 遮罩层
            loading: false,
            // 总条数
            total: 1,
            // 时间范围
            dateRange: undefined,
            // 图形与图表boolean
            navnrboolean: true,
            // 表格数据
            dataList: [],
            submitData: {
                compressedAir: null, // 压缩空水
                naturalGas: null, // '燃水'
                steam: null, // 蒸汽
            },
            form: {
                list: [],
            },
            // 图表对象数据

            timeElectricityN: [],
            timeElectricityX: [],
            timeElectricityY: [],
            timeElectricityL: [],
            charts1: false,
            charts2: false,
            monthData: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
            dayData: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13', '14', '15', '16', '17', '18', '19', '20', '21', '22', '23', '24', '25', '26', '27', '28', '29', '30'],
            hourData: ['00', '01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12', '13', '14', '15', '16', '17', '18', '19', '20', '21', '22', '23'],
            coolingsf: null,
            coolingysl: null,
            softeningsf: null,
            softeningysl: null,
        };
    },
    mounted() {
        this.init();
    },
    methods: {
        async init() {
            const yearMonth = new Date().toISOString().slice(0, 7);
            await this.monthChange(yearMonth);
            await this.getElectricityFeeStatistics();
        },
        typeChange(value){
            //时间变化
            if (value == 'hour') {
                this.dateRange = this.getTodayData();
            }
            else {
                this.dateRange = this.getCurrentMonthRange();
            }
            this.getData();
        },
        // 图形与图表切换
        getData() {
            if (!this.dateRange) {
                this.$message.error('请选择时间');
                return;
            }
            if (this.tableType === 1) {
                this.getElectricityFeeStatistics();
            } else {
                this.getPageList();
            }
        },
        getTodayData() {
            const date = new Date();
            const year = date.getFullYear();
            const month = String(date.getMonth() + 1).padStart(2, '0');
            const day = String(date.getDate()).padStart(2, '0');
            const today = `${year}-${month}-${day}`;
            return [today, today];
        },
        getCurrentMonthRange() {
            const now = new Date();
            const firstDay = new Date(now.getFullYear(), now.getMonth(), 1);
            const lastDay = new Date(now.getFullYear(), now.getMonth() + 1, 0);

            const format = date => {
                const year = date.getFullYear();
                const month = String(date.getMonth() + 1).padStart(2, '0');
                const day = String(date.getDate()).padStart(2, '0');
                return `${year}-${month}-${day}`;
            };
            return [format(firstDay), format(lastDay)];
        },
        async monthChange(val) {
            // 获取指定月份的第一天
            const year = parseInt(val.split('-')[0]);
            const month = parseInt(val.split('-')[1]);

            // 创建下一个月的第一天，然后减去一天得到当前月的最后一天
            const lastDay = new Date(year, month, 0); // 0 表示上一个月的最后一天
            // 格式化为 YYYY-MM-DD 格式
            const formattedLastDay = `${lastDay.getFullYear()}-${(lastDay.getMonth() + 1).toString().padStart(2, '0')}-${lastDay.getDate().toString().padStart(2, '0')}`;

            // 使用 Vue.set 或直接替换数组避免触发 watcher 循环
            this.$set(this, 'dateRange', [val + '-01', formattedLastDay]);
            this.queryParams.begin = val + '-01';
            this.queryParams.end = formattedLastDay;

            return {
                begin: val + '-01',
                end: formattedLastDay,
            };
        },
        getPageList() {
            if (this.queryParams.Sjldradio === null) {
                this.queryParams.Sjldradio = 'month';
            }
            const objs = {
                begin: this.dateRange ? this.dateRange[0] : null,
                end: this.dateRange ? this.dateRange[1] : null,
                energyTypeList: this.queryParams.energyTypeList,
                // typeList: this.queryParams.typeList,
                // dateType: this.queryParams.Sjldradio,
                pageSize: this.queryParams.pageSize,
                pageNum: this.queryParams.pageNum,
            };
            energyCostStatisticsTimeWindowsByDate(objs).then((res) => {
                this.dataList = res.rows;
                this.total = res.total || 0;
            });
        },
        async getElectricityFeeStatistics() {
            this.resetElectricData();
            const param = {
                dateType: this.queryParams.Sjldradio,
                begin: this.dateRange ? this.dateRange[0] : null,
                end: this.dateRange ? this.dateRange[1] : null,
                energyTypeList: this.queryParams.energyTypeList,
                typeList: this.queryParams.typeList
            };
            const res = await energyCostStatisticsTimeWindowsByWater(param);
            const map = res.data;
            const keys = Object.keys(map);
            keys.forEach((key, index) => {
                const data = map[key];
                const obj = {
                    name: key,
                    type: 'line',
                    // data: data.map(item => item.totalAmount),
                    data: this.energyData(data, this.queryParams.Sjldradio),
                };
                this.timeElectricityN.push(key);
                // 折线图y轴数据
                this.timeElectricityY.push(obj);
                // 折线图x轴时间
                const completeData = this.ensureCompleteTimeData(data, this.queryParams.Sjldradio);
                this.timeElectricityX = this.getFormatData(this.queryParams.Sjldradio);
                //饼图占比
                this.timeElectricityL.push({
                    name: key,
                    value: data.reduce((sum, item) => sum + Number(item.totalAmount), 0),
                });
            });
            this.initBarEquipment();
            this.initPieEquipment();
        },
        // 在调用前确保数据包含完整的时间范围
        ensureCompleteTimeData(data, timeType) {
            let completeData = [];
            if (timeType === 'hour') {
                // 确保有24小时的数据
                for (let i = 0; i < 24; i++) {
                    const hourData = data.find(item => new Date(item.time).getHours() === i);
                    completeData.push(hourData || { time: new Date(data[0].time).setHours(i), value: 0 });
                }
            } else if (timeType === 'day') {
                // 确保有31天的数据
                for (let i = 1; i <= 31; i++) {
                    const dayData = data.find(item => new Date(item.time).getDate() === i);
                    completeData.push(dayData || { time: new Date(data[0].time).setDate(i), value: 0 });
                }
            } else if (timeType === 'month') {
                // 确保有12个月的数据
                for (let i = 0; i < 12; i++) {
                    const monthData = data.find(item => new Date(item.time).getMonth() === i);
                    completeData.push(monthData || { time: new Date(data[0].time).setMonth(i), value: 0 });
                }
            }
            return completeData;
        },
        //数据整理
        energyData(data, timeType) {
            let completeData = [];

            if (timeType === 'hour') {
                // 确保有24小时的数据
                for (let i = 0; i < 24; i++) {
                    const hourData = data.find(item => {
                        const date = new Date(item.time);
                        return date.getHours() === i;
                    });

                    if (hourData === undefined) {
                        completeData.push(0);
                    } else {
                        // 处理不同的数据结构
                        const amount = hourData.totalAmount;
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
                    const dayData = data.find(item => {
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
                data.forEach(item => {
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
        getFormatData(Sjldradio) {
            if (Sjldradio == 'hour') {
                return Array.from({ length: 24 }, (_, i) => `${i.toString().padStart(2, '0')}时`);
            } else if (Sjldradio == 'day') {
                return Array.from({ length: 31 }, (_, i) => `${(i + 1).toString().padStart(2, '0')}日`);
            } else if (Sjldradio == 'month') {
                return ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'];
            }
        },
        resetElectricData() {
            this.timeElectricityN = [];
            this.timeElectricityX = [];
            this.timeElectricityY = [];
            this.timeElectricityL = [];
        },
        // 电费分析饼图
        initBarEquipment() {
            this.charts1 = true;
            this.$nextTick(() => {
                const myEcharts = echarts.init(this.$refs.bar_chart_equipment);
                myEcharts.clear();
                myEcharts.setOption(
                    {
                        title: {
                            text: '水费占比',
                            left: '10',
                            top: '20',
                        },
                        tooltip: {
                            trigger: 'item',
                        },
                        legend: {
                            data: this.timeElectricityN,
                            orient: 'vertical', // 设置为垂直排列
                            right: '3%', // 将图例放置在右侧
                            top: '10%', // 垂直居中对齐
                            padding: [0, 0, 0, 0],
                            itemWidth: 10,
                            icon: 'circle',
                            itemHeight: 10,
                            textStyle: {
                                color: '#606266',
                                fontSize: '12px',
                            },
                        },
                        grid: {
                            left: '3%',
                            right: '10%',
                            bottom: '2%',
                            containLabel: true,
                        },
                        color: ['#ff7f50', '#87cefa', '#da70d6', '#32cd32', '#6495ed'],
                        series: [
                            {
                                type: 'pie',
                                center: ['50%', '50%'],
                                radius: ['15%', '40%'],
                                label: {
                                    formatter: '{b|{b}：}  {per|{d}%}  ',
                                    // borderColor: '#8C8D8E',
                                    rich: {
                                        a: {
                                            // color: '#6E7079',
                                            lineHeight: 22,
                                            align: 'center',
                                        },
                                    },
                                },
                                data: this.timeElectricityL,
                            },
                        ],
                    },
                );
            });
            this.charts1 = false;
        },
        // 柱状图
        initPieEquipment() {
            this.charts2 = true;
            this.$nextTick(() => {
                const echartContainer = this.$refs.pie_chart_equipment;
                // console.log('this.timeElectricityPieYthis.timeElectricityPieY', this.timeElectricityPieY);
                this.echartInstance = echarts.init(echartContainer);
                const option = {
                    title: {
                        text: '水费分析',
                        left: '10px',
                        top: '10px',
                    },
                    tooltip: {
                        trigger: 'axis',
                        axisPointer: {
                            type: 'shadow',
                        },
                    },
                    legend: {
                        data: this.timeElectricityN,
                        top: '10px',
                    },
                    grid: {
                        left: '3%',
                        right: '4%',
                        bottom: '3%',
                        containLabel: true,
                    },
                    xAxis: {
                        type: 'category',
                        data: this.timeElectricityX,
                    },
                    yAxis: {
                        type: 'value',
                        splitLine: {
                            //网格线
                            lineStyle: {
                                type: 'dashed', //设置网格线类型 dotted：虚线   solid:实线
                            },
                            show: false, //隐藏或显示
                        },
                    },
                    color: ['#ff7f50', '#87cefa', '#da70d6', '#32cd32', '#6495ed'].reverse(),
                    series: this.timeElectricityY,
                };
                this.echartInstance.setOption(option);
            });
            this.charts2 = false;
        },
    },
};
</script>
<style lang="scss" scoped>
#app .energy-card {
    font-size: 16px;
    height: 150px;
    color: #333;

    &.flex-between {
        justify-content: space-around;
    }

    .card-row {
        margin-bottom: 20px;

        &:last-child {
            margin: 0;
        }
    }

    .card-label {
        font-weight: bold;
        font-size: 18px;
    }

    .card-value {
        color: 666;

        .sum-value {
            color: #ff5c4b;
        }

        .item-value {
            color: var(--app-button-bg-primary);
        }

        &.price {
            font-size: 14px;
        }
    }
}
</style>
