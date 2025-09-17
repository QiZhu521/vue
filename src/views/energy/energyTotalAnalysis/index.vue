<template>
    <div class="common_page">
        <el-card class="main-card">
            <el-form ref="queryForm" :model="searchData" label-width="auto" style="margin-bottom: -20px">
                <el-row :gutter="20">
                    <el-col :span="4">
                        <el-form-item label="区域" prop="buildingId">
                            <treeselect v-model="searchData.buildingId" :clearable="false" z-index="9999"
                                :append-to-body="true" :options="buildingOptions" :normalizer="normalizer"
                                :show-count="true" placeholder="选择区域" >
                                <!-- 自定义选项标签 -->
                                <template #option-label="{ node, labelClassName }">
                                    <el-tooltip
                                        style="z-index: 99999"
                                        :content="node.label"
                                        placement="top-start"
                                        effect="dark"
                                    >
                                        <span :class="labelClassName">{{ node.label }}</span>
                                    </el-tooltip>
                                </template>
                            </treeselect>
                        </el-form-item>
                    </el-col>
                    <el-col :span="6">
                        <el-form-item label="选择时间" prop="date">
                            <el-date-picker v-model="searchData.date" end-placeholder="结束日期" @change="dateChange"
                                format="yyyy-MM-dd" range-separator="至" start-placeholder="开始日期" type="daterange"
                                value-format="yyyy-MM-dd"
                                            :clearable="false"
                            ></el-date-picker>
                        </el-form-item>
                    </el-col>
                    <el-col :span="6">
                        <el-form-item>
                            <el-button v-hasPermi="['energy:energyTotalAnalysis:query']" icon="el-icon-search"
                                size="mini" type="primary" @click="getList">搜索
                            </el-button>
                            <el-button v-hasPermi="['energy:energyTotalAnalysis:cz']" icon="el-icon-refresh" size="mini"
                                @click="resetFields">重置
                            </el-button>
                        </el-form-item>
                    </el-col>
                </el-row>

                <!-- <el-form-item label="分析单位" prop="radio">
                      <el-radio-group v-model="searchData.unit"  @change="search" class="radio_group">
                        <el-radio :label="1">万元</el-radio>
                        <el-radio :label="0">默认单位</el-radio>
                      </el-radio-group>
                  </el-form-item> -->

            </el-form>
        </el-card>
        <el-card class="inline-card" style="margin: 0 20px 20px">
            <div v-loading="charts1" class="pr" style="width: 100%; height: 385px">
                <!--                <div :style="cssVars" class="date-type">
                            <el-radio-group plain size="mini" v-model="costStatistics">
                                <el-radio-button label="1" @click="costStatisticsChange('day', '1')">日</el-radio-button>
                                <el-radio-button label="2" @click="costStatisticsChange('week', '2')">周</el-radio-button>
                                <el-radio-button label="3" @click="costStatisticsChange('month', '3')">月</el-radio-button>
                            </el-radio-group>
                        </div>-->
                <div ref="total_workshop_cost" style="width: 100%; height: 380px" />
            </div>
        </el-card>
        <el-card class="inline-card" style="margin: 0 0 20px">
            <div v-loading="charts2" class="pr" style="width: 100%; height: 385px">
                <!--                <div :style="cssVars" class="date-type">
                            <el-radio-group plain size="mini" v-model="mediumCost">
                                <el-radio-button label="1" @click="mediumCostChange('day', '1')">日</el-radio-button>
                                <el-radio-button label="2" @click="mediumCostChange('week', '2')">周</el-radio-button>
                                <el-radio-button label="3" @click="mediumCostChange('month', '3')">月</el-radio-button>
                            </el-radio-group>
                        </div>-->

                <div ref="medium_cost" style="width: 100%; height: 380px" />
            </div>
        </el-card>

        <el-card class="inline-card" style="margin: 0 20px 20px">
            <div v-loading="charts3" class="pr" style="width: 100%; height: 385px">
                <!--                <div :style="cssVars" class="date-type">
                            <el-radio-group plain size="mini" v-model="timeElectricity">
                                <el-radio-button label="1" @click="timeElectricityChange('day', '1')">日</el-radio-button>
                                <el-radio-button label="2" @click="timeElectricityChange('week', '2')">周</el-radio-button>
                                <el-radio-button label="3" @click="timeElectricityChange('month', '3')">月</el-radio-button>
                            </el-radio-group>
                        </div>-->
                <div ref="time_electricity" style="width: 100%; height: 380px" />
            </div>
        </el-card>

        <el-card class="inline-card" style="margin: 0 0 20px">
            <div v-loading="charts4" class="pr" style="width: 100%; height: 385px">
                <!--                <div :style="cssVars" class="date-type">
                            <el-radio-group plain size="mini" v-model="percentageWorkshopCost">
                                <el-radio-button label="1" @click="percentageWorkshopCostChange('day', '1')">日</el-radio-button>
                                <el-radio-button label="2"
                                    @click="percentageWorkshopCostChange('week', '2')">周</el-radio-button>
                                <el-radio-button label="3"
                                    @click="percentageWorkshopCostChange('month', '3')">月</el-radio-button>
                            </el-radio-group>
                        </div>-->
                <div ref="percentage_workshop_cost" style="width: 100%; height: 380px" />
            </div>
        </el-card>
        <el-card class="inline-card">
            <div v-loading="charts5" class="pr" style="width: 100%; height: 385px">
                <!--                <div :style="cssVars" class="date-type">
                            <el-radio-group plain size="mini" v-model="mediumCostProportion">
                                <el-radio-button label="1" @click="mediumCostProportionChange('day', '1')">日</el-radio-button>
                                <el-radio-button label="2" @click="mediumCostProportionChange('day', '2')">周</el-radio-button>
                                <el-radio-button label="3" @click="mediumCostProportionChange('day', '3')">月</el-radio-button>
                            </el-radio-group>
                        </div>-->
                <div ref="medium_cost_proportion" style="width: 100%; height: 380px" />
            </div>
        </el-card>
        <!-- <div class="date-type" :style="cssVars">
                <el-button :class="{'date_active': totalEnergyConsumption === 1}" @click="totalEnergyConsumptionChange('day', 1)">日</el-button>
                <el-button :class="{'date_active': totalEnergyConsumption === 2}" @click="totalEnergyConsumptionChange('week', 2)">周</el-button>
                <el-button :class="{'date_active': totalEnergyConsumption === 3}" @click="totalEnergyConsumptionChange('month', 3)">月</el-button>
              </div>
              <div ref="total_energy_consumption" style="width: 100%;height: 380px" /> -->
    </div>
</template>

<script>
import { mapGetters } from 'vuex';
import * as echarts from 'echarts';
import { energyMediumCost, timeotalElectricity } from '../api/energy/energyTotalAnalysis';
import Treeselect from '@riophae/vue-treeselect';
import { buildingAll } from '@/views/community/api/communityBuilding';
import '@riophae/vue-treeselect/dist/vue-treeselect.css';
import {
    energyCostStatisticsTimeWindows,
    energyCostStatisticsTimeWindowsByBuilding,
    energyCostStatisticsTimeWindowsByType,
} from '@/views/energy/api/energy/energyStatistics';

export default {
    name: 'EnergyTotalAnalysis',
    components: { Treeselect },
    data() {
        return {
            searchData: {
                buildingId: null,
                date: [],
                unit: 0,
                dateType: 'day',
            },
            // 楼栋树选项
            buildingOptions: [],
            buildList: [],
            floorList: [],
            workShopList: [],
            options: [],
            monthData: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
            weekData: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'],
            costStatistics: '3',
            costStatisticsX: [],
            costStatisticsL: [],
            costStatisticsY: [],
            mediumCost: '3',
            mediumCostX: [],
            mediumCostY: {
                electricList: [],
                compressedAirData: [],
                thermalList: [],
                waterData: [],
            },
            timeElectricity: '3',
            timeElectricityX: [],
            timeElectricityY: {
                sharpElectric: [],
                peakElectricity: [],
                flatElectricity: [],
                valleyElectricity: [],
            },
            percentageWorkshopCost: '3',
            percentageWorkshopCostX: [],
            percentageWorkshopCostL: [],
            percentageWorkshopCostY: [],
            mediumCostProportion: '3',
            mediumCostProportionX: [],
            mediumCostProportionY: [],
            totalEnergyConsumption: '3',
            totalEnergyConsumptionX: [],
            totalEnergyConsumptionY: [],
            charts1: false,
            charts2: false,
            charts3: false,
            charts4: false,
            charts5: false,
        };
    },
    computed: {
        ...mapGetters(['theme']),
        cssVars() {
            return {
                '--color': this.theme,
            };
        },
    },
    mounted() {
        this.init();
    },
    methods: {
        dateChange(val) {
            console.log('val', val);
        },
        async init() {
            await this.getBuildingData();
            if (this.buildingOptions.length > 0) {
                this.searchData.buildingId = this.buildingOptions[0].buildingId;
                const yearMonth = new Date().toISOString().slice(0, 7);
                this.monthChange(yearMonth);
                this.getList();
            }
        },
        getList() {
            if(!this.searchData.begin || !this.searchData.end){
                this.$message.error('请选择时间');
                return;
            }
            this.resetDeptData();
            this.resetMediumData();
            this.resetElectricityData();

            this.getDeptData();
            this.getMediumData();
            this.getElectricData();
        },
        monthChange(val) {
            console.log(val);
            // 获取指定月份的第一天
            const year = parseInt(val.split('-')[0]);
            const month = parseInt(val.split('-')[1]);

            // 创建下一个月的第一天，然后减去一天得到当前月的最后一天
            const lastDay = new Date(year, month, 0); // 0 表示上一个月的最后一天

            // 格式化为 YYYY-MM-DD 格式
            const formattedLastDay = `${lastDay.getFullYear()}-${(lastDay.getMonth() + 1).toString().padStart(2, '0')}-${lastDay.getDate().toString().padStart(2, '0')}`;

            this.searchData.date = [val + '-01', formattedLastDay];
            this.searchData.begin = val + '-01';
            this.searchData.end = formattedLastDay;

            return {
                begin: val + '-01',
                end: formattedLastDay,
            };
        },
        async getBuildingData() {
            return buildingAll().then(res => {
                this.buildingOptions = this.handleTree(res.data, 'buildingId');
                console.log('buildingOptions', this.buildingOptions);
            });
        },
        /** 转换楼栋数据结构 */
        normalizer(node) {
            if (node.children && !node.children.length) {
                delete node.children;
            }
            return {
                id: node.buildingId,
                label: node.buildingName,
                children: node.children,
            };
        },
        async getDeptData() {
            this.resetDeptData();
            const param = {
                ...this.searchData,
            };
            const res = await energyCostStatisticsTimeWindowsByBuilding(param);
            const map = res.data;
            const keys = Object.keys(map);
            let longestArray = [];
            let maxLength = 0;
            keys.forEach((key, index) => {
                const data = map[key];
                const obj = {
                    name: key,
                    type: 'line',
                    data: data.map(item => item.totalAmount),
                };
                this.costStatisticsN.push(key);
                this.costStatisticsY.push(obj);
                if (data.length > maxLength) {
                    maxLength = data.length;
                    longestArray = data;
                }

                this.costStatisticsL.push({
                    name: key,
                    value: data.reduce((sum, item) => sum + Number(item.totalAmount), 0),
                });
            });
            this.costStatisticsX = longestArray.map(item => this.getFormatData(item.time));
            console.log('this.costStatisticsY', this.costStatisticsY);
            this.initCostStatistics();
            this.initPercentageWorkshopCost();
        },
        async getMediumData() {
            this.resetMediumData();
            const param = {
                ...this.searchData,
                energyTypeList: [1, 2, 3, 4, 5, 6, 7],
            };
            const res = await energyCostStatisticsTimeWindows(param);
            const map = res.data;
            const keys = Object.keys(map);
            let longestArray = [];
            let maxLength = 0;
            keys.forEach((key, index) => {
                const data = map[key];
                const obj = {
                    name: key,
                    type: 'line',
                    data: data.map(item => item.totalAmount)
                };
                this.mediumCostN.push(key);
                this.mediumCostY.push(obj);
                if (data.length > maxLength) {
                    maxLength = data.length;
                    longestArray = data;
                }

                console.log('aaaa');
                this.mediumCostL.push({
                    name: key,
                    value: data.reduce((sum, item) => sum + Number(item.totalAmount), 0),
                });
            });
            this.mediumCostX = longestArray.map(item => this.getFormatData(item.time));
            this.initMediumCost();
            this.initMediumCostCost();
            console.log('this.mediumCostY', this.mediumCostY);
        },
        async getElectricData() {
            this.resetElectricityData();
            const param = {
                ...this.searchData,
                energyType: 7,
                energyTypeList: null,
                typeList: [1, 2, 3, 4],
            };
            const res = await energyCostStatisticsTimeWindowsByType(param);
            const map = res.data;
            const keys = Object.keys(map);
            let longestArray = [];
            let maxLength = 0;

            keys.forEach((key, index) => {
                const data = map[key];
                const obj = {
                    name: key,
                    type: 'line',
                    data: data.map(item => item.totalAmount),
                };
                this.timeElectricityN.push(key);
                this.timeElectricityY.push(obj);

                if (data.length > maxLength) {
                    maxLength = data.length;
                    longestArray = data;
                }

                this.timeElectricityL.push({
                    name: key,
                    value: data.reduce((sum, item) => sum + Number(item.totalAmount), 0),
                });
            });
            this.timeElectricityX = longestArray.map(item => this.getFormatData(item.time));

            this.initElectricityStatistics();
            console.log('this.timeElectricityX', this.timeElectricityX);
        },
        resetDeptData() {
            this.costStatisticsN = [];
            this.costStatisticsX = [];
            this.costStatisticsY = [];
            this.costStatisticsL = [];
        },
        resetMediumData() {
            this.mediumCostN = [];
            this.mediumCostX = [];
            this.mediumCostY = [];
            this.mediumCostL = [];
        },
        resetElectricityData() {
            this.timeElectricityN = [];
            this.timeElectricityX = [];
            this.timeElectricityY = [];
            this.timeElectricityL = [];
        },
        getFormatData(time) {
            // 假设 time 是完整日期，提取日部分
            const date = new Date(time);
            return `${date.getDate()}日`;
        },
        resetFields() {
            this.searchData = {
                buildingId: null,
                date: null,
                dateType: 'day',
                unit: 0,
                begin: null,
                end: null,
            };
            const yearMonth = new Date().toISOString().slice(0, 7);
            this.monthChange(yearMonth);
        },

        initCostStatistics() {
            this.charts1 = true;
            const myEcharts = echarts.init(this.$refs.total_workshop_cost);
            myEcharts.setOption(
                {
                    color: ['#5e90f6', '#5ed8a7', '#5e7091', '#f5bc2e', '#7060f6', '#1890FF', '#91CB74', '#FAC858', '#EE6666', '#73C0DE', '#3CA272', '#FC8452', '#9A60B4', '#ea7ccc'],
                    backgroundColor: '#fff',
                    title: {
                        text: '区域总费用统计(元)',
                        left: '0',
                        top: '22',
                        textStyle: {
                            color: '#303133',
                            fontSize: '18px',
                        },
                    },
                    tooltip: {
                        trigger: 'item',
                        formatter: ' {b} : {a} : {c}',
                    },
                    legend: {
                        type: 'scroll',
                        data: this.costStatisticsL,
                        orient: 'vertical', // 设置为垂直排列
                        right: '3%', // 将图例放置在右侧
                        top: '10%', // 垂直居中对齐
                        padding: [0, 0, 15, 0],
                        itemWidth: 10,
                        itemHeight: 10,
                        icon: 'circle',
                        textStyle: {
                            color: '#606266',
                            fontSize: '12px',
                        },
                    },
                    grid: {
                        left: '3%',
                        right: '10%',
                        bottom: '10%',
                        containLabel: true,
                    },
                    xAxis: [
                        {
                            type: 'category',
                            data: this.costStatisticsX,
                            axisTick: {
                                alignWithLabel: true,
                            },
                            axisLabel: {
                                textStyle: {
                                    color: '#606266',
                                    fontSize: '12px',
                                },
                            },
                        },
                    ],
                    yAxis: [
                        {
                            type: 'value',
                            axisLabel: {
                                textStyle: {
                                    color: '#606266',
                                    fontSize: '12px',
                                },
                            },
                            splitLine: {
                                //网格线
                                lineStyle: {
                                    type: 'dashed', //设置网格线类型 dotted：虚线   solid:实线
                                },
                                show: false, //隐藏或显示
                            },
                        },
                    ],
                    series: this.costStatisticsY,
                    // [
                    //   {
                    //     name: 'POE区域',
                    //     type: 'bar',
                    //     data: this.costStatisticsY.poeWorkshop
                    //   },
                    //   {
                    //     name: '罐装区域',
                    //     type: 'bar',
                    //     data: this.costStatisticsY.cannedWorkshop
                    //   },
                    //   {
                    //     name: '包装区域',
                    //     type: 'bar',
                    //     data: this.costStatisticsY.packagWorkshop
                    //   },
                    //   {
                    //     name: '配液区域',
                    //     type: 'bar',
                    //     data: this.costStatisticsY.liquorWorkshop
                    //   },
                    //   {
                    //     name: '那屈区域',
                    //     type: 'bar',
                    //     data: this.costStatisticsY.bendWorkshop
                    //   }
                    // ]
                },
                true,
            );
            this.charts1 = false;
        },

        // 或者生成HEX格式的浅色
        getRandomLightHexColor() {
            // 生成较浅的随机颜色（十六进制）
            const r = Math.floor(Math.random() * 105) + 150;
            const g = Math.floor(Math.random() * 105) + 150;
            const b = Math.floor(Math.random() * 105) + 150;
            return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;

        },

        initMediumCost() {
            const myEcharts = echarts.init(this.$refs.medium_cost);
            myEcharts.setOption({
                color: ['#5e90f6', '#5ed8a7', '#5e7091', '#f5fc2e', '#F5FC2E', '#f5ec2e', '#F52E77'],
                backgroundColor: '#fff',
                title: {
                    text: '能源介质总费用(元)',
                    left: '0',
                    top: '22',
                    textStyle: {
                        color: '#303133',
                        fontSize: '18px',
                    },
                },
                tooltip: {
                    trigger: 'item',
                    formatter: ' {b} : {a} : {c}',
                },
                legend: {
                    data: this.mediumCostN,
                    orient: 'vertical', // 设置为垂直排列
                    right: '3%', // 将图例放置在右侧
                    top: '10%', // 垂直居中对齐
                    padding: [0, 0, 15, 0],
                    itemWidth: 10,
                    itemHeight: 10,
                    icon: 'circle',
                    textStyle: {
                        color: '#606266',
                        fontSize: '12px',
                    },
                },
                grid: {
                    left: '3%',
                    right: '10%',
                    bottom: '10%',
                    containLabel: true,
                },
                xAxis: [
                    {
                        type: 'category',
                        data: this.mediumCostX,
                        axisTick: {
                            alignWithLabel: true,
                        },
                        axisLabel: {
                            textStyle: {
                                color: '#606266',
                                fontSize: '12px',
                            },
                        },
                    },
                ],
                yAxis: [
                    {
                        type: 'value',
                        axisLabel: {
                            textStyle: {
                                color: '#606266',
                                fontSize: '12px',
                            },
                        },
                        splitLine: {
                            //网格线
                            lineStyle: {
                                type: 'dashed', //设置网格线类型 dotted：虚线   solid:实线
                            },
                            show: false, //隐藏或显示
                        },
                    },
                ],
                series: this.mediumCostY,
            });
            this.charts2 = false;
        },
        getMediumCost(val) {
            this.charts2 = true;
            const obj = {
                buildingId: this.searchData.buildingId,
                floorId: this.searchData.floor,
                workshopId: this.searchData.workshopId,
                range: val,
                begin: val ? '' : this.searchData.date[0] || '',
                end: val ? '' : this.searchData.date[1] || '',
                unit: 0,
            };
            energyMediumCost(obj).then((response) => {
                const res = response.data;
                this.mediumCostX = [];
                this.mediumCostY = {
                    electricList: [],
                    compressedAirData: [],
                    thermalList: [],
                    waterData: [],
                };
                if (val === 'month') {
                    this.mediumCostX = this.monthData;
                } else if (val === 'week') {
                    this.mediumCostX = this.weekData;
                } else if (val === 'day') {
                    for (let i = 0; i < res.waterData.length; i++) {
                        this.mediumCostX.push(i + 1);
                    }
                } else {
                    res.waterData.map((item) => {
                        this.mediumCostX.push(item.date.slice(5));
                    });
                }
                res.waterData.map((item, index) => {
                    this.mediumCostY.waterData.push(item.number);
                    this.mediumCostY.compressedAirData.push(res.compressedAirData[index].number);
                    this.mediumCostY.thermalList.push(res.thermalList[index].number);
                    this.mediumCostY.electricList.push(res.electricList[index].number);
                });
                this.initMediumCost();
            });
        },

        initElectricityStatistics() {
            this.charts3 = true;
            const myEcharts = echarts.init(this.$refs.time_electricity);
            myEcharts.setOption({
                color: ['#5e90f6', '#5ed8a7', '#5e7091', '#f5bc2e'],
                backgroundColor: '#fff',
                title: {
                    text: `时段用电总量(${this.searchData.unit === 1 ? '元' : '千瓦时'})`,
                    left: '0',
                    top: '22',
                    textStyle: {
                        color: '#303133',
                        fontSize: '18px',
                    },
                },
                tooltip: {
                    trigger: 'item',
                    formatter: ' {b} : {a} : {c}',
                },
                legend: {
                    data: this.timeElectricityN,
                    orient: 'vertical', // 设置为垂直排列
                    right: '3%', // 将图例放置在右侧
                    top: '10%', // 垂直居中对齐
                    padding: [0, 0, 15, 0],
                    itemWidth: 10,
                    itemHeight: 10,
                    icon: 'circle',
                    textStyle: {
                        color: '#606266',
                        fontSize: '12px',
                    },
                },
                grid: {
                    left: '3%',
                    right: '10%',
                    bottom: '10%',
                    containLabel: true,
                },
                xAxis: [
                    {
                        type: 'category',
                        data: this.timeElectricityX,
                        axisTick: {
                            alignWithLabel: true,
                        },
                        axisLabel: {
                            textStyle: {
                                color: '#606266',
                                fontSize: '12px',
                            },
                        },
                    },
                ],
                yAxis: [
                    {
                        type: 'value',
                        axisLabel: {
                            textStyle: {
                                color: '#606266',
                                fontSize: '12px',
                            },
                        },
                        splitLine: {
                            //网格线
                            lineStyle: {
                                type: 'dashed', //设置网格线类型 dotted：虚线   solid:实线
                            },
                            show: false, //隐藏或显示
                        },
                    },
                ],
                series: this.timeElectricityY,
            });
            this.charts3 = false;
        },
        gettimeElectricity(val) {
            this.charts3 = true;
            const obj = {
                buildingId: this.searchData.buildingId,
                floorId: this.searchData.floor,
                workshopId: this.searchData.workshopId,
                range: val,
                begin: val ? '' : this.searchData.date[0] || '',
                end: val ? '' : this.searchData.date[1] || '',
                unit: this.searchData.unit,
            };
            timeotalElectricity(obj).then((response) => {
                const res = response.data;
                this.timeElectricityX = [];
                this.timeElectricityY = {
                    spikes: [],
                    peaks: [],
                    parity: [],
                    lowEbb: [],
                };
                if (val === 'month') {
                    this.timeElectricityX = this.monthData;
                } else if (val === 'week') {
                    this.timeElectricityX = this.weekData;
                } else if (val === 'day') {
                    for (let i = 0; i < res.spikes.length; i++) {
                        this.timeElectricityX.push(i + 1);
                    }
                } else {
                    res.spikes.map((item) => {
                        this.timeElectricityX.push(item.date.slice(5));
                    });
                }
                res.spikes.map((item, index) => {
                    this.timeElectricityY.spikes.push(item.number);
                    this.timeElectricityY.peaks.push(res.peaks[index].number);
                    this.timeElectricityY.parity.push(res.parity[index].number);
                    this.timeElectricityY.lowEbb.push(res.lowEbb[index].number);
                });
                this.inittimeElectricity();
            });
        },

        initPercentageWorkshopCost() {
            this.charts4 = true;
            const myEcharts = echarts.init(this.$refs.percentage_workshop_cost);
            myEcharts.setOption({
                color: ['#5e90f6', '#5ed8a7', '#5e7091', '#f5fc2e', '#F5FC2E', '#f5ec2e', '#F52E77'],
                // backgroundColor: 'rgba(255, 255, 255, 0.18)',
                title: {
                    text: '区域总费用占比(元)',
                    left: '0',
                    top: '22',
                    textStyle: {
                        color: '#303133',
                        fontSize: '18px',
                    },
                },
                tooltip: {
                    trigger: 'item',
                    formatter: '{b} : {c} ({d}%)',
                },
                legend: {
                    type: 'scroll',
                    data: this.costStatisticsN,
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
                series: [
                    {
                        type: 'pie',
                        radius: '65%',
                        center: ['50%', '50%'],
                        selectedMode: 'single',
                        data: this.costStatisticsL,
                        label: {
                            color: '#606266',
                            fontSize: '12px',
                        },
                        emphasis: {
                            itemStyle: {
                                shadowBlur: 10,
                                shadowOffsetX: 0,
                                shadowColor: 'rgba(0, 0, 0, 0.5)',
                            },
                        },
                    },
                ],
            });
            this.charts4 = false;
        },
        initMediumCostCost() {
            this.charts5 = true;
            const myEcharts = echarts.init(this.$refs.medium_cost_proportion);
            myEcharts.setOption({
                color: ['#5e90f6', '#5ed8a7', '#5e7091', '#f5fc2e', '#F5FC2E', '#f5ec2e', '#F52E77'],
                // backgroundColor: 'rgba(255, 255, 255, 0.18)',
                title: {
                    text: '能源介质总费用占比(元)',
                    left: '0',
                    top: '22',
                    textStyle: {
                        color: '#303133',
                        fontSize: '18px',
                    },
                },
                tooltip: {
                    trigger: 'item',
                    formatter: '{b} : {c} ({d}%)',
                },
                legend: {
                    type: 'scroll',
                    data: this.mediumCostN,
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
                series: [
                    {
                        type: 'pie',
                        radius: '65%',
                        center: ['50%', '50%'],
                        selectedMode: 'single',
                        data: this.mediumCostL,
                        label: {
                            color: '#606266',
                            fontSize: '12px',
                        },
                        emphasis: {
                            itemStyle: {
                                shadowBlur: 10,
                                shadowOffsetX: 0,
                                shadowColor: 'rgba(0, 0, 0, 0.5)',
                            },
                        },
                    },
                ],
            });
            this.charts5 = false;
        },
    },
};
</script>

<style lang="scss" scoped>
.inline-card {
    display: inline-block;
    width: calc(50% - 30px);
}

.date-type {
    position: absolute;
    right: 3px;
    top: 0px;
    z-index: 2003;
}

::v-deep.el-form {
    .el-form-item {
        .el-form-item__content {
            line-height: 32px;
        }
    }
}
</style>
