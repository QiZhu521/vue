<template>
    <div class="role-wrap" style="padding: 6px">
        <div class="main_content" ref="mainContent" style="margin: 20px">
            <el-card style="margin-bottom:5px;">
                <el-form :model="searchData" ref="queryForm" :inline="true" label-width="68px"
                    style="margin-bottom:-20px;">
                    <el-form-item label="楼栋" prop="buildingId">
                        <el-select v-model="searchData.buildingId" clearable @change="buildChange" placeholder="请选择">
                            <el-option v-for="item in buildList" :key="item.buildId" :label="item.buildName"
                                :value="item.buildId" />
                        </el-select>
                    </el-form-item>
                    <el-form-item label="楼层" prop="floor">
                        <el-select v-model="searchData.floor" clearable @change="floorChange" placeholder="请选择">
                            <el-option v-for="item in floorList" :key="item.id" :label="item.name" :value="item.id" />
                        </el-select>
                    </el-form-item>
                    <el-form-item label="区域" prop="workShop">
                        <el-select v-model="searchData.workshopId" clearable placeholder="请选择" @change="getDevList">
                            <el-option v-for="item in options" :key="item.id" :label="item.shopName" :value="item.id" />
                        </el-select>
                    </el-form-item>
                    <el-form-item label="设备" prop="workShop">
                        <el-select v-model="searchData.deviceName" clearable placeholder="请选择">
                            <el-option v-for="item in deviceList" :key="item.deviceId" :label="item.deviceName"
                                :value="item.id" />
                        </el-select>
                    </el-form-item>
                    <!--                    <el-form-item label="设备名称" prop="deviceName">
                        <el-input v-model="searchData.deviceName" placeholder="请输入" clearable  />
                    </el-form-item>-->
                    <el-form-item label="分析单位" prop="radio">
                        <el-radio-group v-model="searchData.unit" @change="search" class="radio_group">
                            <el-radio :label="1">万元</el-radio>
                            <el-radio :label="0">默认单位</el-radio>
                        </el-radio-group>
                    </el-form-item>
                    <el-form-item label="选择时间" prop="date">
                        <el-date-picker v-model="searchData.date" type="daterange" @change="dateChange"
                            format="yyyy-MM-dd" value-format="yyyy-MM-dd" range-separator="至" start-placeholder="开始日期"
                            end-placeholder="结束日期" :picker-options="pickerOptions">
                        </el-date-picker>
                    </el-form-item>
                    <el-form-item :label="$t('index.alert.20250324-1')" prop="dateType">
                        <el-select v-model="searchData.dateType" style="width: 200px" @change="dateTypeChange" clearable
                            placeholder="请选择">
                            <el-option v-for="item in dimensionList" :key="item.id" :label="item.name"
                                :value="item.id" />
                        </el-select>
                    </el-form-item>
                    <el-form-item style="float:right;">
                        <el-button type="primary" v-hasPermi="['energy:workShopEnergy:query']" icon="el-icon-search"
                            size="mini" @click="search">{{ $t('search') }}</el-button>
                        <el-button v-hasPermi="['energy:workShopEnergy:query']" icon="el-icon-refresh" size="mini"
                            @click="resetFields">{{ $t('reset') }}</el-button>
                    </el-form-item>
                </el-form>
            </el-card>
            <div class="top_content">
                <div class="pr" style="height: 385px;">
                    <div class="pr_left">
                        <div ref="total_energy_consump_cost" style="width: 98%;height: 380px;background-color: white" />
                    </div>
                    <div class="pr_left">
                        <div ref="total_workshop_cost" style="width: 98%;height: 380px" />
                    </div>
                </div>
                <div class="pr" style="height: 385px;">
                    <div class="pr_left">
                        <div ref="total_electricity_cost" style="width: 98%;height: 380px" />
                    </div>
                    <div class="pr_left">
                        <div ref="total_gas_cost" style="width: 98%;height: 380px" />
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import { mapGetters } from "vuex";
import * as echarts from 'echarts';
import Title from '@/views/energy/components/Title/index.vue';
import { waterStatistical, waterStatisticalPie, energyCostTotal, gasStatistical, gasStatisticalPie, totalElectricity, totalElectricityPie, purchaseStatisticsEcharts, getAllEnergyByDay } from '@/views/energy/api/energy/workShopEnergy';
import { getFloorList, getWorkShopList, getbuildingList } from '@/views/energy/api/energy/equipmentEnergy'
import { listDevice } from "@/views/energy/api/energy/deviceAreaBinding";
export default {
    name: 'workShopEnergy',
    components: {
        Title
    },
    data() {
        return {
            searchData: {
                buildingId: '',
                workshopId: '',
                floor: '',
                deviceId: '',
                range: 'month',
                date: [],
                begin: '',
                end: '',
                dateType: 'month',
                deviceName: '',
                unit: 1
            },
            buildList: [],
            floorList: [],
            options: [],
            typeList: [],
            deviceList: [],
            dimensionList: [
                {
                    id: 'day',
                    name: '日'
                },
                {
                    id: 'week',
                    name: '周'
                },
                {
                    id: 'month',
                    name: '月'
                },
            ],
            topData: [
                {
                    name: '本月总费用',
                    id: 5,
                    unit: '万',
                    num: '0',
                    img: ''
                },
                {
                    name: '本月水费',
                    id: 1,
                    unit: '万',
                    num: '0',
                    img: ''
                },
                {
                    name: '本月电费',
                    id: 2,
                    unit: '万',
                    num: '0',
                    img: ''
                },
                {
                    name: '本月气费',
                    id: 3,
                    unit: '万',
                    num: '0',
                    img: ''
                },
                {
                    name: '本月采购',
                    id: 4,
                    unit: '万',
                    num: '0',
                    img: ''
                },
            ],
            bottomOptions: [],
            monthData: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
            weekData: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'],
            waterStatistics: 3,
            waterStatisticsX: [],
            waterStatisticsY: [],
            waterStatisticsN: [],
            waterStatisticsL: [],
            gasStatisticsX: [],
            gasStatisticsY: [],
            gasStatisticsL: [],
            gasStatisticsN: [],
            timeElectricityX: [],
            timeElectricityY: [],
            timeElectricityN: [],
            timeElectricityL: [],
            // 漏斗图数据
            // 采购数据
            purchaseEchatsName: [],
            purchaseEchatsX: [],
            purchaseEchatsY: [],
            funnelEnergyData: [],
            funnelEnergyDataN: [],
            showworkshop: true,
            pickerOptions: {
                onPick: time => {
                    if (time.minDate && !time.maxDate) {
                        this.timeOptionRange = time.minDate;
                    }
                    if (time.maxDate) {
                        this.timeOptionRange = null;
                    }
                },
                disabledDate: time => {
                    const timeOptionRange = this.timeOptionRange;
                    if (timeOptionRange) {
                        return (time.getTime() <= timeOptionRange.getTime());
                    }
                    return false;
                }
            },
        }
    },
    // computed: {
    //     ...mapGetters(["theme"]),
    //     cssVars() {
    //         return {
    //             "--color": this.theme
    //         };
    //     },
    // },
    mounted() {
        // 总费用
        this.getAllEnergyByDay()
        this.getEnergyConsumpStatistics()
        this.getElectricityStatistics()
        this.getbuildingList()
        this.getWaterStatistics()
        this.getGasStatistics()
        // this.getPurchaseStatistics()
    },
    methods: {
        getDevList(val) {
            const obj = {
                id: val,
                pageNum: 1,
                pageSize: 999
            };
            listDevice(obj).then((res) => {
                const uniqueList = this.uniqueByDeviceId(res.data.list);
                this.deviceList = uniqueList;
                console.log(this.deviceList)
            });
        },
        uniqueByDeviceId(list) {
            return list.reduce((acc, current) => {
                const x = acc.find(item => item.deviceId === current.deviceId);
                if (!x) {
                    return acc.concat([current]);
                } else {
                    return acc;
                }
            }, []);
        },
        resetFields() {
            this.searchData = {
                buildingId: '',
                workshopId: '',
                floor: '',
                date: null,
                unit: 1
            }
            this.options = []
            this.floorList = []
            this.waterStatistics = 3
            this.getWaterStatistics()
        },
        search() {
            if (this.searchData.date) {
                this.waterStatistics = 4
                this.getWaterStatistics()
            } else if (!this.searchData.date && this.timeElectricity === 4) {
                this.waterStatistics = 3
                this.getWaterStatistics()
            } else {
                this.getWaterStatistics()

            }
        },
        getbuildingList() {
            getbuildingList().then(res => {
                this.buildList = res.data || []
            })
        },
        getFloorList(val) {
            const obj = {
                buildId: val
            }
            getFloorList(obj).then(res => {
                console.log(res, '楼层列表')
                this.floorList = res.data || []
            })
        },
        getWorkShopList(val) {
            const obj = {
                buildingId: val
            }
            getWorkShopList(obj).then(res => {
                console.log(res.data, '3333')
                this.options = res.data || []
            })
        },
        buildChange(val) {
            this.searchData.workshopId = ''
            this.options = []
            this.searchData.floor = ''
            this.floorList = []
            if (val) {
                // console.log(val, '选择的')
                this.getFloorList(val)
            }
        },
        floorChange(val) {
            this.options = []
            this.searchData.workshopId = ''
            if (val) {
                this.getWorkShopList(val)
            }
        },
        dateTypeChange() {
            this.searchData.date = []
        },
        dateChange(val) {
            if (val.length > 0) {
                this.searchData.begin = val[0]
                this.searchData.end = val[1]
            } else {
                this.searchData.begin = ''
                this.searchData.end = ''
            }
        },

        // 总费用
        getAllEnergyByDay() {
            getAllEnergyByDay().then(res => {
                res.data.map(item => {
                    this.topData.map(ite => {
                        if (ite.id == item.count) {
                            ite.num = this.jumpHasPoint(item.number) ? item.number.toFixed(3) : item.number
                        }
                    })
                })
            })
        },
        // 耗水统计
        initWaterStatistics() {
            const myEcharts = echarts.init(this.$refs.total_workshop_cost);
            myEcharts.setOption({
                color: ['#5e90f6', '#5ed8a7', '#5e7091', '#f5bc2e'],
                backgroundColor: '#fff',
                tooltip: {
                    trigger: 'axis',
                    axisPointer: {
                        type: 'cross',
                        label: {
                            backgroundColor: '#6a7985'
                        }
                    }
                },
                legend: {
                    data: this.waterStatisticsN,
                },
                grid: {
                    left: '3%',
                    right: '4%',
                    bottom: '10%',
                    containLabel: true
                },
                xAxis: [
                    {
                        type: 'category',
                        data: this.waterStatisticsX,
                        axisTick: {
                            alignWithLabel: true
                        },
                        axisLabel: {
                            textStyle: {
                                color: '#606266',
                                fontSize: '12px'
                            }
                        }
                    }
                ],
                yAxis: [
                    {
                        type: 'value',
                        axisLabel: {
                            textStyle: {
                                color: '#606266',
                                fontSize: '12px'
                            }
                        }
                    }
                ],
                series: this.waterStatisticsY
            })
        },
        initWaterStatisticsPie() {
            const myEcharts = echarts.init(this.$refs.total_workshop_cost_pie);
            myEcharts.setOption({
                color: ['#5e90f6', '#5ed8a7', '#5e7091', '#f5bc2e'],
                // backgroundColor: 'rgba(255, 255, 255, 0.18)',
                title: {
                    text: '耗水占比',
                    left: '10',
                    top: '22',
                    textStyle: {
                        color: '#303133',
                        fontSize: '18px'
                    }
                },
                tooltip: {
                    trigger: 'item',
                    formatter: '{b} : {c} ({d}%)'
                },
                legend: {
                    data: this.waterStatisticsN,
                    y: 'bottom',
                    padding: [0, 0, 0, 0],
                    itemWidth: 10,
                    icon: 'circle',
                    itemHeight: 10,
                    textStyle: {
                        color: '#606266',
                        fontSize: '12px'
                    }
                },
                grid: {
                    left: '3%',
                    right: '4%',
                    bottom: '2%',
                    containLabel: true
                },
                series: [
                    {
                        type: 'pie',
                        radius: '65%',
                        center: ['50%', '50%'],
                        selectedMode: 'single',
                        data: this.waterStatisticsL,
                        label: {
                            color: '#606266',
                            fontSize: '12px'
                        },
                        emphasis: {
                            itemStyle: {
                                shadowBlur: 10,
                                shadowOffsetX: 0,
                                shadowColor: 'rgba(0, 0, 0, 0.5)'
                            }
                        }
                    }
                ]
            })
        },
        getWaterStatistics() {
            const obj = {
                buildingId: this.searchData.buildingId,
                floorId: this.searchData.floor,
                workshopId: this.searchData.workshopId,
                range: this.searchData.dateType,
                begin: this.searchData.dateType ? '' : this.searchData.date[0] || '',
                end: this.searchData.dateType ? '' : this.searchData.date[1] || '',
                unit: this.searchData.unit
            }
            waterStatistical(obj).then(res => {
                const wordName = Object.keys(res.data)
                this.waterStatisticsN = []
                this.waterStatisticsX = []
                this.waterStatisticsY = []
                if (this.searchData.dateType === 'month') {
                    this.waterStatisticsX = this.monthData
                } else if (this.searchData.dateType === 'week') {
                    this.waterStatisticsX = this.weekData
                } else if (this.searchData.dateType === 'day') {
                    for (let i = 0; i < res.data[wordName[0]].length; i++) {
                        this.waterStatisticsX.push(i + 1)
                    }
                } else {
                    res.data[wordName[0]].map(item => {
                        this.waterStatisticsX.push(item.date.slice(5))
                    })
                }
                wordName.forEach(item => {
                    const obj = {
                        name: this.jumpNameToWord(item),
                        type: 'line',
                        data: []
                    }
                    res.data[item].map(itee => {
                        obj.data.push(itee.number)
                    })
                    this.waterStatisticsY.push(obj)
                    this.waterStatisticsN.push(this.jumpNameToWord(item))
                })
                this.initWaterStatistics()
                // // 耗电
                // this.initElectricityStatistics()
                // this.initElectricityStatisticsPie()
                // // 耗气
                // this.initGasStatistics()
                // this.initGasStatisticsPie()
                // // 采购
                // this.initPurchaseStatistics()
                // this.initPurchaseStatisticsPie()
                // // 能耗
                // this.initEnergyConsumpStatistics()
                // this.initEnergyConsumpStatisticsPie()
            })
            waterStatisticalPie(obj).then(res => {
                this.waterStatisticsL = []
                res.data.map(item => {
                    const obj = {
                        name: this.jumpNameToWord(item.date),
                        value: item.number
                    }
                    this.waterStatisticsL.push(obj)
                })
                // this.initWaterStatisticsPie()
            })
        },
        // 耗电统计
        initElectricityStatistics() {
            const myEcharts = echarts.init(this.$refs.total_electricity_cost);
            myEcharts.setOption({
                color: ['#5e90f6', '#5ed8a7', '#5e7091', '#f5bc2e'],
                backgroundColor: '#fff',
                tooltip: {
                    trigger: 'axis',
                    axisPointer: {
                        type: 'cross',
                        label: {
                            backgroundColor: '#6a7985'
                        }
                    }
                },
                legend: {
                    data: this.timeElectricityN,
                },
                grid: {
                    left: '3%',
                    right: '4%',
                    bottom: '10%',
                    containLabel: true
                },
                xAxis: [
                    {
                        type: 'category',
                        data: this.timeElectricityX,
                        axisTick: {
                            alignWithLabel: true
                        },
                        axisLabel: {
                            textStyle: {
                                color: '#606266',
                                fontSize: '12px'
                            }
                        }
                    }
                ],
                yAxis: [
                    {
                        type: 'value',
                        axisLabel: {
                            textStyle: {
                                color: '#606266',
                                fontSize: '12px'
                            }
                        }
                    }
                ],
                series: this.timeElectricityY
            })
        },
        initElectricityStatisticsPie() {
            const myEcharts = echarts.init(this.$refs.total_electricity_cost_pie);
            myEcharts.setOption({
                color: ['#5e90f6', '#5ed8a7', '#5e7091', '#f5bc2e'],
                // backgroundColor: 'rgba(255, 255, 255, 0.18)',
                title: {
                    text: '耗电占比',
                    left: '10',
                    top: '22',
                    textStyle: {
                        color: '#303133',
                        fontSize: '18px'
                    }
                },
                tooltip: {
                    trigger: 'item',
                    formatter: '{b} : {c} ({d}%)'
                },
                legend: {
                    data: this.timeElectricityN,
                    y: 'bottom',
                    padding: [0, 0, 0, 0],
                    itemWidth: 10,
                    icon: 'circle',
                    itemHeight: 10,
                    textStyle: {
                        color: '#606266',
                        fontSize: '12px'
                    }
                },
                grid: {
                    left: '3%',
                    right: '4%',
                    bottom: '2%',
                    containLabel: true
                },
                series: [
                    {
                        type: 'pie',
                        radius: '65%',
                        center: ['50%', '50%'],
                        selectedMode: 'single',
                        data: this.timeElectricityL,
                        label: {
                            color: '#606266',
                            fontSize: '12px'
                        },
                        emphasis: {
                            itemStyle: {
                                shadowBlur: 10,
                                shadowOffsetX: 0,
                                shadowColor: 'rgba(0, 0, 0, 0.5)'
                            }
                        }
                    }
                ]
            })
        },
        getElectricityStatistics() {
            const obj = {
                buildingId: this.searchData.buildingId,
                floorId: this.searchData.floor,
                workshopId: this.searchData.workshopId,
                range: this.searchData.dateType,
                begin: this.searchData.dateType ? '' : this.searchData.date[0] || '',
                end: this.searchData.dateType ? '' : this.searchData.date[1] || '',
                unit: this.searchData.unit
            }
            totalElectricity(obj).then(res => {
                console.log(res, '电折线图数据')
                const nameArr = Object.keys(res.data)
                this.timeElectricityX = []
                this.timeElectricityY = []
                this.timeElectricityN = []
                if (this.searchData.dateType === 'month') {
                    this.timeElectricityX = this.monthData
                } else if (this.searchData.dateType === 'week') {
                    this.timeElectricityX = this.weekData
                } else if (this.searchData.dateType === 'day') {
                    for (let i = 0; i < res.data[nameArr[0]].length; i++) {
                        this.timeElectricityX.push(i + 1)
                    }
                } else {
                    res.data[nameArr[0]].map(item => {
                        this.timeElectricityX.push(item.date.slice(5))
                    })
                }
                // res.spikes.map((item, index) => {
                //   this.timeElectricityY.spikes.push(item.number)
                //   this.timeElectricityY.peaks.push(res.peaks[index].number)
                //   this.timeElectricityY.parity.push(res.parity[index].number)
                //   this.timeElectricityY.lowEbb.push(res.lowEbb[index].number)
                // })
                nameArr.map(item => {
                    const obj = {
                        name: this.jumpNameToWord(item),
                        type: 'line',
                        data: []
                    }
                    res.data[item].map(itee => {
                        obj.data.push(itee.number)
                    })
                    this.timeElectricityY.push(obj)
                    this.timeElectricityN.push(this.jumpNameToWord(item))
                })
                this.initElectricityStatistics()
            })

            totalElectricityPie(obj).then(res => {
                this.timeElectricityL = []
                res.data.map(item => {
                    const obj = {
                        name: this.jumpNameToWord(item.date),
                        value: item.number
                    }
                    this.timeElectricityL.push(obj)
                })
                // this.initElectricityStatisticsPie()
            })

        },
        // 耗气统计
        initGasStatistics() {
            const myEcharts = echarts.init(this.$refs.total_gas_cost);
            myEcharts.setOption({
                color: ['#5e90f6', '#5ed8a7', '#5e7091', '#f5bc2e'],
                backgroundColor: '#fff',
                tooltip: {
                    trigger: 'axis',
                    axisPointer: {
                        type: 'cross',
                        label: {
                            backgroundColor: '#6a7985'
                        }
                    }
                },
                legend: {
                    data: this.gasStatisticsN,
                },
                grid: {
                    left: '3%',
                    right: '4%',
                    bottom: '10%',
                    containLabel: true
                },
                xAxis: [
                    {
                        type: 'category',
                        data: this.gasStatisticsX,
                        axisTick: {
                            alignWithLabel: true
                        },
                        axisLabel: {
                            textStyle: {
                                color: '#606266',
                                fontSize: '12px'
                            }
                        }
                    }
                ],
                yAxis: [
                    {
                        type: 'value',
                        axisLabel: {
                            textStyle: {
                                color: '#606266',
                                fontSize: '12px'
                            }
                        }
                    }
                ],
                series: this.gasStatisticsY
            })
        },
        initGasStatisticsPie() {
            const myEcharts = echarts.init(this.$refs.total_gas_cost_pie);
            myEcharts.setOption({
                color: ['#5e90f6', '#5ed8a7', '#5e7091', '#f5bc2e'],
                // backgroundColor: 'rgba(255, 255, 255, 0.18)',
                title: {
                    text: '耗气占比',
                    left: '10',
                    top: '22',
                    textStyle: {
                        color: '#303133',
                        fontSize: '18px'
                    }
                },
                tooltip: {
                    trigger: 'item',
                    formatter: '{b} : {c} ({d}%)'
                },
                legend: {
                    data: this.gasStatisticsN,
                    y: 'bottom',
                    padding: [0, 0, 0, 0],
                    itemWidth: 10,
                    icon: 'circle',
                    itemHeight: 10,
                    textStyle: {
                        color: '#606266',
                        fontSize: '12px'
                    }
                },
                grid: {
                    left: '3%',
                    right: '4%',
                    bottom: '2%',
                    containLabel: true
                },
                series: [
                    {
                        type: 'pie',
                        radius: '65%',
                        center: ['50%', '50%'],
                        selectedMode: 'single',
                        data: this.gasStatisticsL,
                        label: {
                            color: '#606266',
                            fontSize: '12px'
                        },
                        emphasis: {
                            itemStyle: {
                                shadowBlur: 10,
                                shadowOffsetX: 0,
                                shadowColor: 'rgba(0, 0, 0, 0.5)'
                            }
                        }
                    }
                ]
            })
        },
        getGasStatistics() {
            const obj = {
                buildingId: this.searchData.buildingId,
                floorId: this.searchData.floor,
                workshopId: this.searchData.workshopId,
                range: this.searchData.dateType,
                begin: this.searchData.dateType ? '' : this.searchData.date[0] || '',
                end: this.searchData.dateType ? '' : this.searchData.date[1] || '',
                unit: this.searchData.unit
            }
            gasStatistical(obj).then(res => {
                // const res = response.data
                const nameArr = Object.keys(res.data)
                this.gasStatisticsX = []
                this.gasStatisticsY = []
                this.gasStatisticsN = []
                if (this.searchData.dateType === 'month') {
                    this.gasStatisticsX = this.monthData
                } else if (this.searchData.dateType === 'week') {
                    this.gasStatisticsX = this.weekData
                } else if (this.searchData.dateType === 'day') {
                    for (let i = 0; i < res.data[nameArr[0]].length; i++) {
                        this.gasStatisticsX.push(i + 1)
                    }
                } else {
                    res.data[nameArr[0]].map(item => {
                        this.gasStatisticsX.push(item.date.slice(5))
                    })
                }

                nameArr.map(item => {
                    const obj = {
                        name: this.jumpNameToWord(item),
                        type: 'line',
                        data: []
                    }
                    res.data[item].map(itee => {
                        obj.data.push(itee.number)
                    })
                    this.gasStatisticsY.push(obj)
                    this.gasStatisticsN.push(this.jumpNameToWord(item))
                })
                this.initGasStatistics()
            })

            gasStatisticalPie(obj).then(res => {
                this.gasStatisticsL = []
                res.data.map(item => {
                    const obj = {
                        name: this.jumpNameToWord(item.date),
                        value: item.number
                    }
                    this.gasStatisticsL.push(obj)
                })
                // this.initGasStatisticsPie()
            })



        },
        // 采购统计
        initPurchaseStatistics() {
            const myEcharts = echarts.init(this.$refs.total_purchase_cost);
            myEcharts.setOption({
                color: ['#5e90f6', '#5ed8a7', '#5e7091', '#f5bc2e'],
                backgroundColor: '#fff',
                title: {
                    text: `采购统计(${this.searchData.unit === 1 ? '万元' : 'MJ,立方米'})`,
                    left: '10',
                    top: '22',
                    textStyle: {
                        color: '#303133',
                        fontSize: '18px'
                    }
                },
                tooltip: {
                    trigger: 'item',
                    formatter: ' {b} : {a} : {c}'
                },
                legend: {
                    data: this.purchaseEchatsName,
                    y: 'bottom',
                    padding: [0, 0, 15, 0],
                    itemWidth: 10,
                    itemHeight: 10,
                    icon: 'circle',
                    textStyle: {
                        color: '#606266',
                        fontSize: '12px'
                    }
                },
                grid: {
                    left: '3%',
                    right: '4%',
                    bottom: '10%',
                    containLabel: true
                },
                xAxis: [
                    {
                        type: 'category',
                        data: this.purchaseEchatsX,
                        axisTick: {
                            alignWithLabel: true
                        },
                        axisLabel: {
                            textStyle: {
                                color: '#606266',
                                fontSize: '12px'
                            }
                        }
                    }
                ],
                yAxis: [
                    {
                        type: 'value',
                        axisLabel: {
                            textStyle: {
                                color: '#606266',
                                fontSize: '12px'
                            }
                        }
                    }
                ],
                series: this.purchaseEchatsY
            })
        },
        initPurchaseStatisticsPie() {
            const myEcharts = echarts.init(this.$refs.total_purchase_cost_pie);
            myEcharts.setOption({
                color: ['#5e90f6', '#5ed8a7', '#5e7091', '#f5bc2e'],
                // backgroundColor: 'rgba(255, 255, 255, 0.18)',
                title: {
                    text: '采购占比',
                    left: '10',
                    top: '22',
                    textStyle: {
                        color: '#303133',
                        fontSize: '18px'
                    }
                },
                tooltip: {
                    trigger: 'item',
                    formatter: '{b} : {c} ({d}%)'
                },
                legend: {
                    data: this.purchaseEchatsName,
                    y: 'bottom',
                    padding: [0, 0, 0, 0],
                    itemWidth: 10,
                    icon: 'circle',
                    itemHeight: 10,
                    textStyle: {
                        color: '#606266',
                        fontSize: '12px'
                    }
                },
                grid: {
                    left: '3%',
                    right: '4%',
                    bottom: '2%',
                    containLabel: true
                },
                series: [
                    {
                        type: 'pie',
                        radius: '65%',
                        center: ['50%', '50%'],
                        selectedMode: 'single',
                        data: this.waterStatisticsL,
                        label: {
                            color: '#606266',
                            fontSize: '12px'
                        },
                        emphasis: {
                            itemStyle: {
                                shadowBlur: 10,
                                shadowOffsetX: 0,
                                shadowColor: 'rgba(0, 0, 0, 0.5)'
                            }
                        }
                    }
                ]
            })
        },
        getPurchaseStatistics() {
            this.searchData.begin = this.searchData.date[0] || ''
            this.searchData.end = this.searchData.date[1] || ''
            purchaseStatisticsEcharts(this.searchData).then(res => {
                console.log(res)
                const nameArr = Object.keys(res.data)

                const dataY = Object.keys(res.data[nameArr[0]])
                this.purchaseEchatsX = []
                this.purchaseEchatsY = []
                nameArr.map(item => {
                    const obj = {
                        name: item,
                        type: 'line',
                        data: []
                    }
                    dataY.map(ite => {
                        obj.data.push(res.data[item][ite])
                    })
                    this.purchaseEchatsY.push(obj)
                })
                this.purchaseEchatsX = dataY
                this.purchaseEchatsName = nameArr

                this.initPurchaseStatistics()
                this.initPurchaseStatisticsPie()
            })
        },
        // 能耗统计
        initEnergyConsumpStatistics() {
            const myEcharts = echarts.init(this.$refs.total_energy_consump_cost);
            myEcharts.setOption({
                title: [
                    {
                        text: '用能统计',
                        subtext: '分析',
                        textStyle: {
                            fontSize: 15,
                            color: "black"
                        },
                        subtextStyle: {
                            fontSize: 20,
                            color: 'black'
                        },
                        textAlign: "center",
                        x: '34.5%',
                        y: '44%',
                    }
                ],
                tooltip: {
                    trigger: 'item',
                },
                legend: {
                    type: "scroll",
                    orient: 'vertical',
                    left: '65%',
                    align: 'left',
                    top: 'middle',
                    textStyle: {
                        color: '#8C8C8C'
                    },

                },
                series: [{
                    name: '全网调控情况',
                    type: 'pie',
                    center: ['35%', '50%'],
                    radius: ['40%', '50%'],
                    clockwise: false, //饼图的扇区是否是顺时针排布
                    avoidLabelOverlap: false,
                    itemStyle: { //图形样式
                        normal: {
                            borderColor: '#ffffff',
                            borderWidth: 1,
                        },
                    },
                    label: {
                        normal: {
                            show: true,
                            position: 'outter',
                            /*formatter: function(parms) {
                                return parms.data.legendname
                            }*/
                        }
                    },
                    labelLine: {
                        normal: {
                            length: 15,
                            length2: 13,
                            smooth: true,
                        }
                    },
                    data: this.funnelEnergyData
                }]
            });
        },
        initEnergyConsumpStatisticsPie() {
            const myEcharts = echarts.init(this.$refs.total_energy_consump_cost_pie);
            myEcharts.setOption({
                color: ['#5e90f6', '#5ed8a7', '#5e7091', '#f5bc2e'],
                // backgroundColor: 'rgba(255, 255, 255, 0.18)',
                title: {
                    text: '能耗占比',
                    left: '10',
                    top: '22',
                    textStyle: {
                        color: '#303133',
                        fontSize: '18px'
                    }
                },
                tooltip: {
                    trigger: 'item',
                    formatter: '{b} : {c} ({d}%)'
                },
                legend: {
                    data: this.funnelEnergyDataN,
                    y: 'bottom',
                    padding: [0, 0, 0, 0],
                    itemWidth: 10,
                    icon: 'circle',
                    itemHeight: 10,
                    textStyle: {
                        color: '#606266',
                        fontSize: '12px'
                    }
                },
                grid: {
                    left: '3%',
                    right: '4%',
                    bottom: '2%',
                    containLabel: true
                },
                series: [
                    {
                        type: 'pie',
                        radius: '65%',
                        center: ['50%', '50%'],
                        selectedMode: 'single',
                        data: this.funnelEnergyData,
                        label: {
                            color: '#606266',
                            fontSize: '12px'
                        },
                        emphasis: {
                            itemStyle: {
                                shadowBlur: 10,
                                shadowOffsetX: 0,
                                shadowColor: 'rgba(0, 0, 0, 0.5)'
                            }
                        }
                    }
                ]
            })
        },
        getEnergyConsumpStatistics(val) {
            const obj = {
                buildingId: this.searchData.buildingId,
                floorId: this.searchData.floor,
                workshopId: this.searchData.workshopId,
                range: this.searchData.dateType,
                begin: this.searchData.dateType ? '' : this.searchData.date[0] || '',
                end: this.searchData.dateType ? '' : this.searchData.date[1] || '',
                unit: this.searchData.unit
            }
            energyCostTotal(obj).then(res => {
                this.funnelEnergyDataN = []
                this.funnelEnergyData = []
                res.data.energy.map(item => {
                    this.funnelEnergyDataN.push(item.date)
                    this.funnelEnergyData.push({
                        name: item.date,
                        value: item.number
                    })
                })
                this.initEnergyConsumpStatistics()
                // this.initEnergyConsumpStatisticsPie()
            })
        },

        jumpType(val) {
            switch (val) {
                case 1:
                    return 'day'
                case 2:
                    return 'week'
                case 3:
                    return 'month'
            }
        },
        jumpHasPoint(val) {
            if (String(val).indexOf('.') > -1) {
                return true
            } else {
                return false
            }
        },
        jumpNameToWord(val) {
            switch (val) {
                case 'cooling':
                    return '冷却水'
                case 'softening':
                    return '软化水'
                case 'tapwatergPO':
                    return '自来水'
                case 'compress':
                    return '压缩空气'
                case 'natural':
                    return '天然气'
                case 'vapour':
                    return '蒸汽'
                case 'peaks':
                    return '峰电'
                case 'parity':
                    return '平电'
                case 'lowEbb':
                    return '谷电'
                case 'spikes':
                    return '尖电'

            }
        },
    }
}
</script>

<style lang="scss" scoped>
.main_content {
    width: 100%;
    height: 100%;
    overflow: auto;
    padding: 6px;
}

.top_search {
    height: 50px;
    background: #fff;
    width: 100%;
    padding-top: 7px;
    // display: flex;
}

.search-filter-box {
    padding-right: 20px;
}

.btn_operation_wrapper {
    ::v-deep.search_btn:hover {
        background: rgba(40, 169, 236, 0.6) !important;
        color: #fff;
        border-color: #fff;
    }
}

.top_content {
    width: 100%;
    display: flex;
    flex-wrap: wrap;
    margin-bottom: 20px;
    margin-top: 20px;
}

.pr {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 20px;

    .pr_left {
        width: 50%;
        height: 385px;
        //box-shadow: 2px 2px 2px 2px rgba(0.1, 0.1, 0.1, 0.1);
    }

    .pr_right {
        width: 33%;
        height: 385px;
        //box-shadow: 2px 2px 2px 2px rgba(0, 0, 0, 0.1);
        //border: 1px #0059ff solid;
    }
}

.change_date {
    right: 3px;
    top: 0px;
    border-color: var(--color) !important;

    .el-button {
        width: 46px;
        height: 22px;
        line-height: 22px;
        border-color: var(--color) !important;
    }

    .date_active {
        background: var(--color) !important;
        color: #fff;
    }
}

.searchType {
    display: flex;
    align-items: center;
    margin-top: 10px;

    .searchType_child {
        display: flex;
        align-items: center;
        margin-right: 20px;
        padding: 3px 5px;
        border-radius: 10px;
        background: rgba(0, 0, 0, 0.1);

        .searchType_child_name {
            font-size: 12px;
            line-height: 20px;
            color: #606266;
            margin-right: 8px;
        }

        .iconfont {
            cursor: pointer;
            color: #606266;
            font-size: 16px;
        }
    }
}

::v-deep.el-form {
    .el-form-item {
        .el-form-item__content {
            line-height: 32px;
        }
    }
}

.main_content_top {
    display: flex;
    justify-content: space-between;
    align-items: center;

    // margin-bottom: 10px;
    .main_content_top_box {
        width: 18%;
        height: 104px;
        background: #fff;
        box-shadow: 0px 2px 6px 0px rgba(0, 0, 0, 0.02), 0px 10px 20px 0px rgba(0, 0, 0, 0.05);
        border-radius: 8px 8px 8px 8px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;

        .top_box_head {
            color: #666;
            font-size: 14px;
            line-height: 20px;
            margin-bottom: 4px;
        }

        .top_box_content {
            color: #333;
            font-size: 14px;
            // line-height: 30px;
            display: flex;
            align-items: flex-end;
            justify-content: center;

            .top_box_content_num {
                font-size: 26px;
                font-weight: bold;
                line-height: 30px;
            }

            .top_box_content_unit {
                line-height: 22px;
            }
        }

        .top_box_red {
            color: #FF4C4D;
        }

        .top_box_green {
            color: #00B24A;
        }
    }

    .main_content_top_box:last-of-type {
        margin-right: 0px;
    }
}
</style>
