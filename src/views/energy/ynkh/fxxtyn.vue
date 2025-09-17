<template>
    <div class="role-wrap" style="padding: 6px">
        <el-row style="margin:20px">
            <el-col :span="24" :xs="24">
                <el-card style="height: 868px">
                    <h3 style="font-weight: bold">分项系统用能</h3>
                    <el-tabs v-model="activeName" @tab-click="handleClick(activeName)">
                        <el-tab-pane label="用能概览" name="first">
                            <div class="tab-div">
                                <nav class="div-nav" style="width: 34%;">
                                    <ul class="div-nav-ul">
                                        <li>
                                            <p style="margin-left: -10px;line-height: 1">区域总费用占比(万元)</p>
                                        </li>
                                    </ul>
                                    <div ref="pies_chart_equipment"  style="width: 95%;height: 260px;margin-left: 10px"/>
                                </nav>
                                <nav class="div-nav" style="width: 63%;">
                                    <ul class="div-nav-ul">
                                        <li>
                                            <p style="margin-left: -10px;line-height: 1">能源介质总费用(万元)</p>
                                        </li>
                                    </ul>
                                    <div ref="bars_chart_equipment"  style="width: 99%;height: 250px;margin-left: 10px"/>
                                </nav>
                            </div>
                            <div class="tab-div" style="margin-top: 20px">
                                <nav class="div-nav" style="width: 34%;">
                                    <ul class="div-nav-ul">
                                        <li>
                                            <p style="margin-left: -10px;line-height: 1">能源介质总费用占比(万元)</p>
                                        </li>
                                    </ul>
                                    <div ref="Pie_chart_equipment"  style="width: 95%;height: 260px;margin-left: 10px"/>
                                </nav>
                                <nav class="div-nav" style="width: 63%;">
                                    <ul class="div-nav-ul">
                                        <li>
                                            <p style="margin-left: -10px;line-height: 1">区域总费用统计（万元）</p>
                                        </li>
                                    </ul>
                                    <div ref="bar_chart_equipment"  style="width: 99%;height: 250px;margin-left: 10px"/>
                                </nav>
                            </div>
                        </el-tab-pane>
                        <el-tab-pane label="统计分析" name="second">
                            <div class="div-bar">
                                <div ref="barcd_chart_equipment" style="height: 540px;width: 1500px;margin: 30px 70px"/>
                            </div>
                        </el-tab-pane>
                    </el-tabs>
                </el-card>
            </el-col>
        </el-row>
    </div>
</template>

<script>
import { mapGetters } from "vuex";
import * as echarts from 'echarts';
import { totalWorkshopCostStatistical, energyMediumCost, timeotalElectricity, totalWorkshopCostProportion, energyMediumAccounted, equipmentTotalEnergy, getAllWorkShop } from '@/views/energy/api/energy/energyTotalAnalysis'
import { getFloorList, getWorkShopList, getbuildingList } from '@/views/energy/api/energy/equipmentEnergy'
export default {
    name: 'EnergyTotalAnalysis',
    data() {
        return {
            // 遮罩层
            loading: false,
            activeName:'first',
            values:'空调新风系统',
            //传递数据对象
            queryParams:{
                pageNum: 1,
                pageSize: 10,
                Sjldradio:"日",
                Fxname:'空调新风系统',
            },
            navnrboolean:true,
            dateRange:undefined,
            searchData: {
                buildingId: '',
                workshopId: '',
                floor: '',
                date: null,
                unit: 1
            },
            buildList: [],
            floorList: [],
            options: [],
            monthData: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
            weekData: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'],
            costStatistics: 3,
            costStatisticsX: [],
            costStatisticsL: [],
            costStatisticsY: [],
            mediumCost: 3,
            mediumCostX: [],
            mediumCostY: {
                electricList: [],
                compressedAirData: [],
                thermalList: [],
                waterData: []
            },
            timeElectricity: 3,
            timeElectricityX: [],
            timeElectricityY: {
                sharpElectric: [],
                peakElectricity: [],
                flatElectricity: [],
                valleyElectricity: []
            },
            percentageWorkshopCost: 3,
            percentageWorkshopCostX: [],
            percentageWorkshopCostL: [],
            percentageWorkshopCostY: [],
            mediumCostProportion: 3,
            mediumCostProportionX: [],
            mediumCostProportionY: [],
            totalEnergyConsumption: 3,
            totalEnergyConsumptionX: [],
            totalEnergyConsumptionY: [],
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
            charts1: false,
            charts2: false,
            charts3: false,
            charts4: false,
            charts5: false,
        }
    },
    computed: {
        ...mapGetters(["theme"]),
        cssVars() {
            return {
                "--color": this.theme
            };
        }
    },
    mounted() {
        this.getbuildingList()
        this.getCostStatistics('month')
        this.getMediumCost('month')
        this.gettimeElectricity('month')
        this.getPercentageWorkshopCost('month')
        this.getMediumCostProportion('month')
    },
    methods: {
        handleClick(tab){
            this.activeName=tab;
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
            this.costStatistics = 3
            this.mediumCost = 3
            this.timeElectricity = 3
            this.percentageWorkshopCost = 3
            this.mediumCostProportion = 3
            this.totalEnergyConsumption = 3
            this.getCostStatistics('month')
            this.getMediumCost('month')
            this.gettimeElectricity('month')
            this.getPercentageWorkshopCost('month')
            this.getMediumCostProportion('month')
        },
        search() {
            if(this.searchData.date && this.searchData.date[0]) {
                this.costStatistics = 4
                this.mediumCost = 4
                this.timeElectricity = 4
                this.percentageWorkshopCost = 4
                this.mediumCostProportion = 4
                this.totalEnergyConsumption = 4
                this.getCostStatistics()
                this.getMediumCost()
                this.gettimeElectricity()
                this.getPercentageWorkshopCost()
                this.getMediumCostProportion()
                // this.getTotalEnergyConsumption()
            } else if(!this.searchData.date && this.costStatistics === 4) {
                this.costStatistics = 3
                this.mediumCost = 3
                this.timeElectricity = 3
                this.percentageWorkshopCost = 3
                this.mediumCostProportion = 3
                this.totalEnergyConsumption = 3
                this.getCostStatistics('month')
                this.getMediumCost('month')
                this.gettimeElectricity('month')
                this.getPercentageWorkshopCost('month')
                this.getMediumCostProportion('month')
            } else {
                this.getCostStatistics(this.jumpType(this.costStatistics))
                this.getMediumCost(this.jumpType(this.mediumCost))
                this.gettimeElectricity(this.jumpType(this.timeElectricity))
                this.getPercentageWorkshopCost(this.jumpType(this.percentageWorkshopCost))
                this.getMediumCostProportion(this.jumpType(this.mediumCostProportion))
            }
        },
        getbuildingList() {
            getbuildingList().then(res=> {
                this.buildList = res.data || []
            })
        },
        getFloorList(val) {
            const obj = {
                buildId: val
            }
            getFloorList(obj).then(res=> {
                console.log(res, '楼层列表')
                this.floorList = res.data || []
            })
        },
        getWorkShopList(val) {
            const obj = {
                buildingId: val
            }
            getWorkShopList(obj).then(res=> {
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
        initCostStatistics() {
            const myEcharts = echarts.init(this.$refs.bar_chart_equipment);
            myEcharts.setOption({
                color: ['#5e90f6', '#5ed8a7', '#5e7091', '#f5bc2e', '#7060f6', '#1890FF', '#91CB74', '#FAC858', '#EE6666', '#73C0DE', '#3CA272', '#FC8452', '#9A60B4', '#ea7ccc'],
                backgroundColor: '#fff',
                tooltip: {
                    trigger: 'axis',
                    axisPointer: {
                        type: 'shadow'
                    }
                },
                legend: {},
                grid: {
                    left: '3%',
                    right: '4%',
                    bottom: '3%',
                    containLabel: true
                },
                xAxis: {
                    type: 'value',
                    boundaryGap: [0, 0.01]
                },
                yAxis: {
                    type: 'category',
                    data: this.costStatisticsX,
                    name: '单位：万元',
                },
                series: this.costStatisticsY
            }, true)
            this.charts1 = false
        },
        getCostStatistics(val) {
            this.charts1 = true
            const obj = {
                buildingId: this.searchData.buildingId,
                floorId: this.searchData.floor,
                workshopId: this.searchData.workshopId,
                range: val,
                begin: val ? '' : this.searchData.date[0] || '',
                end: val ? '' : this.searchData.date[1] || '',
                unit: 1
            }
            totalWorkshopCostStatistical(obj).then(response => {
                const res = response.data
                // console.log(res, '区域总费用统计')
                console.log(res, '区域费用统计')
                this.costStatisticsL = Object.keys(res)
                this.costStatisticsY = []
                this.costStatisticsX = []
                if(JSON.stringify(res) !=="{}") {
                    console.log('332211112312312312')
                    if (val === 'month') {
                        this.costStatisticsX = this.monthData
                    } else if (val === 'week') {
                        this.costStatisticsX = this.weekData
                    } else if (val === 'day') {
                        if(res[this.costStatisticsL[0]] && res[this.costStatisticsL[0]].workshopData) {
                            for(let i = 0; i < res[this.costStatisticsL[0]].workshopData.length; i++ ) {
                                this.costStatisticsX.push(i + 1)
                            }
                        } else {
                            this.costStatisticsX = []
                        }
                    } else {
                        res[this.costStatisticsL[0]].workshopData.map(item => {
                            this.costStatisticsX.push(item.date.slice(5))
                        })
                    }
                } else {
                    this.costStatisticsX = []
                }
                for(let i in res) {
                    const objs = {
                        name: i,
                        type: 'bar',
                        stack: "Search Engine",
                        data: []
                    }
                    res[i].workshopData.map(item=> {
                        objs.data.push(item.number)
                    })
                    this.costStatisticsY.push(objs)
                }
                this.initCostStatistics()
            })

        },
        initMediumCost() {
            const myEcharts = echarts.init(this.$refs.bars_chart_equipment);
            myEcharts.setOption({
                color: ['#5e90f6', '#5ed8a7', '#5e7091', '#f5bc2e'],
                backgroundColor: '#fff',
                tooltip: {
                    trigger: 'axis',
                    axisPointer: {
                        type: 'shadow'
                    }
                },
                legend: {},
                grid: {
                    left: '3%',
                    right: '4%',
                    bottom: '3%',
                    containLabel: true
                },
                xAxis: [
                    {
                        type: 'category',
                        data: this.mediumCostX,
                        axisTick: {
                            alignWithLabel: true
                        }
                    }
                ],
                yAxis: [
                    {
                        type: 'value',
                        name:'单位:万元'
                    }
                ],
                series: [
                    {
                        name: '用电',
                        type: 'bar',
                        data: this.mediumCostY.electricList
                    },
                    {
                        name: '压缩空气',
                        type: 'bar',
                        data: this.mediumCostY.compressedAirData
                    },
                    {
                        name: '空调热能',
                        type: 'bar',
                        data: this.mediumCostY.thermalList
                    },
                    {
                        name: '用水',
                        type: 'bar',
                        data: this.mediumCostY.waterData
                    }
                ]
            })
            this.charts2 = false
        },
        getMediumCost(val) {
            this.charts2 = true
            const obj = {
                buildingId: this.searchData.buildingId,
                floorId: this.searchData.floor,
                workshopId: this.searchData.workshopId,
                range: val,
                begin: val ? '' : this.searchData.date[0] || '',
                end: val ? '' : this.searchData.date[1] || '',
                unit: 1
            }
            energyMediumCost(obj).then(response=> {
                const res = response.data
                this.mediumCostX = []
                this.mediumCostY = {
                    electricList: [],
                    compressedAirData: [],
                    thermalList: [],
                    waterData: []
                }
                if (val === 'month') {
                    this.mediumCostX = this.monthData
                } else if (val === 'week') {
                    this.mediumCostX = this.weekData
                } else if (val === 'day') {
                    for(let i = 0; i < res.waterData.length; i++ ) {
                        this.mediumCostX.push(i + 1)
                    }
                } else {
                    res.waterData.map(item => {
                        this.mediumCostX.push(item.date.slice(5))
                    })
                }
                console.log(res.waterData, '区域费用统计1111')
                res.waterData.map((item, index) => {
                    console.log('xxxxxxxxx',item,index)
                    this.mediumCostY.waterData.push(item.number)
                    this.mediumCostY.compressedAirData.push(res.compressedAirData[index].number)
                    this.mediumCostY.thermalList.push(res.thermalList[index].number)
                    this.mediumCostY.electricList.push(res.electricList[index].number)
                })
                this.initMediumCost()
            })
        },
        inittimeElectricity() {
            const myEcharts = echarts.init(this.$refs.barcd_chart_equipment);
            myEcharts.setOption({
                color: ['#5e90f6', '#5ed8a7', '#5e7091', '#f5bc2e'],
                backgroundColor: '#fff',
                title: {
                    text: `时段用电总量`,
                    left: '0',
                    top: '22',
                    textStyle: {
                        color: '#303133',
                        fontSize: '18px'
                    }
                },
                tooltip: {
                    trigger: 'axis',
                    axisPointer: {
                        type: 'shadow'
                    }
                },
                legend: {
                    data: ['尖电', '峰电', '平电', '谷电'],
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
                series: [
                    {
                        name: '尖电',
                        type: 'bar',
                        data: this.timeElectricityY.spikes
                    },
                    {
                        name: '峰电',
                        type: 'bar',
                        data: this.timeElectricityY.peaks
                    },
                    {
                        name: '平电',
                        type: 'bar',
                        data: this.timeElectricityY.parity
                    },
                    {
                        name: '谷电',
                        type: 'bar',
                        data: this.timeElectricityY.lowEbb
                    }
                ]
            })
            this.charts3 = false
        },
        gettimeElectricity(val) {
            this.charts3 = true
            const obj = {
                buildingId: this.searchData.buildingId,
                floorId: this.searchData.floor,
                workshopId: this.searchData.workshopId,
                range: val,
                begin: val ? '' : this.searchData.date[0] || '',
                end: val ? '' : this.searchData.date[1] || '',
                unit: this.searchData.unit
            }
            timeotalElectricity(obj).then(response => {
                const res = response.data
                this.timeElectricityX = []
                this.timeElectricityY = {
                    spikes: [],
                    peaks: [],
                    parity: [],
                    lowEbb: []
                }
                if (val === 'month') {
                    this.timeElectricityX = this.monthData
                } else if (val === 'week') {
                    this.timeElectricityX = this.weekData
                } else if (val === 'day') {
                    for(let i = 0; i < res.spikes.length; i++ ) {
                        this.timeElectricityX.push(i + 1)
                    }
                } else {
                    res.spikes.map(item => {
                        this.timeElectricityX.push(item.date.slice(5))
                    })
                }
                res.spikes.map((item, index) => {
                    this.timeElectricityY.spikes.push(item.number)
                    this.timeElectricityY.peaks.push(res.peaks[index].number)
                    this.timeElectricityY.parity.push(res.parity[index].number)
                    this.timeElectricityY.lowEbb.push(res.lowEbb[index].number)
                })
                this.inittimeElectricity()
            })
        },
        initPercentageWorkshopCost() {
            console.log(this.percentageWorkshopCostY);
            const myEcharts = echarts.init(this.$refs.pies_chart_equipment);
            myEcharts.setOption({
                tooltip: {
                    trigger: 'item',
                    formatter: '{b} : {c} ({d}%)'
                },
                grid: {
                    left: '3%',
                    right: '4%',
                    bottom: '2%',
                    containLabel: true
                },
                series: [
                    {
                        name: 'Nightingale Chart',
                        type: 'pie',
                        label: {
                            formatter: '{b|{b}：}\n\n{per|{d}%}  ',
                            borderColor: '#8C8D8E',
                            rich: {
                                a: {
                                    color: '#6E7079',
                                    lineHeight: 22,
                                    align: 'center'
                                }
                            },
                        },
                        roseType: 'area',
                        itemStyle: {
                            borderRadius: 8
                        },
                        data: this.percentageWorkshopCostY,
                    }
                ]
            })
            this.charts4 = false
        },
        getPercentageWorkshopCost(val) {
            this.charts4 = true
            const obj = {
                buildingId: this.searchData.buildingId,
                floorId: this.searchData.floor,
                workshopId: this.searchData.workshopId,
                range: val,
                begin: val ? '' : this.searchData.date[0] || '',
                end: val ? '' : this.searchData.date[1] || '',
                unit: 1
            }
            totalWorkshopCostProportion(obj).then(response => {
                const res = response.data
                this.percentageWorkshopCostL = Object.keys(res)
                this.percentageWorkshopCostY = []
                for(let i in res) {
                    const obj = {
                        name: i,
                        value: res[i].workshopData[0] ? res[i].workshopData[0].number : 0
                    }
                    this.percentageWorkshopCostY.push(obj)
                }
                this.initPercentageWorkshopCost()
            })
        },
        initMediumCostProportion() {
            const myEcharts = echarts.init(this.$refs.Pie_chart_equipment);
            myEcharts.setOption({
                tooltip: {
                    trigger: 'item',
                    formatter: '{b} : {c} ({d}%)'
                },
                grid: {
                    left: '3%',
                    right: '4%',
                    bottom: '2%',
                    containLabel: true
                },
                series: [
                    {
                        name: 'Nightingale Chart',
                        type: 'pie',
                        label: {
                            formatter: '{b|{b}：}\n\n{per|{d}%}  ',
                            borderColor: '#8C8D8E',
                            rich: {
                                a: {
                                    color: '#6E7079',
                                    lineHeight: 22,
                                    align: 'center'
                                }
                            },
                        },
                        roseType: 'area',
                        itemStyle: {
                            borderRadius: 8
                        },
                        data: this.mediumCostProportionY,
                    }
                ]
            })
            this.charts5 = false
        },
        getMediumCostProportion(val) {
            this.charts5 = true
            const obj = {
                buildingId: this.searchData.buildingId,
                floorId: this.searchData.floor,
                workshopId: this.searchData.workshopId,
                range: val,
                begin: val ? '' : this.searchData.date[0] || '',
                end: val ? '' : this.searchData.date[1] || '',
                unit: 1
            }
            energyMediumAccounted(obj).then(response=> {
                const res = response.data
                res.energy.map(item => {
                    item.name = item.date
                    item.value = item.number
                })
                this.mediumCostProportionY = res.energy
                this.initMediumCostProportion()
            })
        },
        jumpType(val) {
            switch(val) {
                case 1:
                    return 'day'
                case 2:
                    return 'week'
                case 3:
                    return 'month'
            }
        },
    }
}
</script>

<style>
.tab-div{
    display: flex;          /* 启用Flexbox布局 */
    justify-content: space-around; /* 水平分布空间 */
    align-items: center;    /* 垂直居中对齐 */
}
.div-nav{
    border: 1px #e6e6e6 solid;
    height: 350px
}
.div-nav-ul{
    list-style-type: none; /* 去除项目符号 */
    display: flex;
}
.div-bar{
    border: 1px #e6e6e6 solid;
    width: 100%;
    height: 600px;
    margin-top: 20px;
}
.el-card {
    border: 0px;
}
</style>
