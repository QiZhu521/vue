<template>
    <div class="role-wrap" style="padding: 6px">
        <el-row style="margin:20px">
            <el-col :span="24" :xs="24">
                <el-card style="">
                    <el-tabs v-model="activeName" @tab-click="handleClick(activeName)">
                        <el-tab-pane label="产品管理" name="first">
                            <div>
                                <el-form ref="queryForm" :model="queryParams" :inline="true" label-width="80px">
                                    <el-form-item label="产品名称" prop="productName">
                                        <el-input v-model="queryParams.productName" placeholder="请输入产品名称" clearable
                                            size="small" @keyup.enter.native="handleQuery" />
                                    </el-form-item>
                                    <el-form-item label="分类名称" prop="categoryName">
                                        <el-input v-model="queryParams.categoryName" placeholder="请输入产品分类名称" clearable
                                            size="small" @keyup.enter.native="handleQuery" />
                                    </el-form-item>
                                    <el-form-item label="产品状态" prop="status">
                                        <el-select v-model="queryParams.status" placeholder="请选择状态" clearable
                                            size="small">
                                            <el-option v-for="dict in dict.type.iot_product_status" :key="dict.value"
                                                :label="dict.label" :value="dict.value" />
                                        </el-select>
                                    </el-form-item>
                                    <el-form-item>
                                        <el-button type="primary" icon="el-icon-search" size="mini"
                                            @click="handleQuery()">{{ $t('search') }}</el-button>
                                        <el-button type="info" icon="el-icon-refresh" size="mini"
                                            @click="resetQuery()">{{ $t('reset') }}</el-button>
                                        <!--                                        <el-button type="info" icon="el-icon-refresh" size="mini">{{ $t('add') }}</el-button>-->
                                    </el-form-item>
                                </el-form>
                            </div>
                            <el-table v-loading="loading" :data="dataList" border>
                                <el-table-column label="产品名称" align="center" header-align="center" prop="productName"
                                    min-width="120" />
                                <el-table-column label="产品分类" align="center" header-align="center" prop="categoryName"
                                    min-width="120" />
                                <el-table-column label="协议" align="center" prop="transport" min-width="50" />
                                <el-table-column label="通讯协议" align="center" prop="protocolCode" min-width="100" />
                                <el-table-column label="设备授权" align="center" prop="isShadow" width="80">
                                    <template slot-scope="scope">
                                        <el-tag type="success" size="mini"
                                            v-if="scope.row.isAuthorize == 1">已启用</el-tag>
                                        <el-tag type="info" size="mini" v-else>未启用</el-tag>
                                    </template>
                                </el-table-column>
                                <el-table-column label="状态" align="center" prop="status" width="80">
                                    <template slot-scope="scope">
                                        <el-tag type="success" size="mini" v-if="scope.row.status == 2">已发布</el-tag>
                                        <el-tag type="info" size="mini" v-else>未发布</el-tag>
                                    </template>
                                </el-table-column>
                                <el-table-column label="定位方式" align="center" prop="locationWay">
                                    <template slot-scope="scope">
                                        <dict-tag :options="dict.type.iot_location_way" :value="scope.row.locationWay"
                                            size="small" />
                                    </template>
                                </el-table-column>
                                <el-table-column label="激活时间" align="center" prop="activeTime">
                                    <template slot-scope="scope">
                                        <span>{{ parseTime(scope.row.activeTime, '{y}-{m}-{d}') }}</span>
                                    </template>
                                </el-table-column>
                                <el-table-column label="创建时间" align="center" prop="createTime">
                                    <template slot-scope="scope">
                                        <span>{{ parseTime(scope.row.createTime, '{y}-{m}-{d}') }}</span>
                                    </template>
                                </el-table-column>
                            </el-table>
                            <pagination v-show="totals > 0" :total="totals" :page.sync="queryParams.pageNum"
                                :limit.sync="queryParams.pageSize" :pageSizes="[12, 24, 36, 60]"
                                @pagination="getList" />
                        </el-tab-pane>
                        <el-tab-pane label="综合查询" name="second">
                            <div>
                                <el-form ref="queryParams" :model="queryParams" :inline="true" label-width="80px">
                                    <el-form-item label="产品名称" prop="cpname">
                                        <el-select v-model="queryParams.cpname" placeholder="请选择">
                                            <el-option v-for="item in optionscpname" :key="item.deviceName"
                                                :label="item.deviceName" :value="item.deviceName">
                                            </el-option>
                                        </el-select>
                                    </el-form-item>
                                    <el-form-item prop="groupName">
                                        <el-radio-group v-model="queryParams.Sjldradios"
                                            @change="getDataList(queryParams.Sjldradios)">
                                            <el-radio-button label="day">日</el-radio-button>
                                            <el-radio-button label="month">月</el-radio-button>
                                            <el-radio-button label="year">年</el-radio-button>
                                        </el-radio-group>
                                    </el-form-item>
                                    <!--                                    <el-form-item prop="dateyue">-->
                                    <!--                                        <el-date-picker-->
                                    <!--                                            v-model="queryParams.dateyue"-->
                                    <!--                                            type="month"-->
                                    <!--                                            placeholder="选择月">-->
                                    <!--                                        </el-date-picker>-->
                                    <!--                                    </el-form-item>-->
                                    <el-form-item>
                                        <el-button type="primary" icon="el-icon-search" size="mini"
                                            @click="getDataList(queryParams.Sjldradios)">{{ $t('search')
                                            }}</el-button>
                                        <el-button type="primary" icon="el-icon-download" size="mini">导出</el-button>
                                    </el-form-item>
                                </el-form>
                            </div>
                            <div style="border: 1px #e6e6e6 solid;height: 250px">
                                <ul class="div-ul">
                                    <li>
                                        <div ref="line_chart_equipment"
                                            style="width: 660px;height: 222px;margin-left: 10px" />
                                    </li>
                                    <li style="margin-left: 20px">
                                        <div ref="lineysl_chart_equipment"
                                            style="width: 700px;height: 222px;margin-left: 10px" />
                                    </li>
                                </ul>
                            </div>
                            <el-table v-loading="loading" :data="dataListzhcx" border ref="multipleTable"
                                tooltip-effect="dark" style="width: 100%;margin-top: 20px">
                                <el-table-column label="产品名称" align="center" prop="deviceName" />
                                <el-table-column label="用能单元分区" align="center" prop="yndyfq" />
                                <el-table-column label="用电量（kwh）" align="center" prop="powerConsumption" />
                                <el-table-column label="用水量(m3)" align="center" prop="waterConsumption" />
                                <el-table-column label="计量日期" align="center" prop="createdDate" />
                            </el-table>
                            <pagination v-show="totalzhcx > 0" :total="totalzhcx" :page.sync="queryParams.pageNum"
                                :limit.sync="queryParams.pageSize" @pagination="" />
                        </el-tab-pane>
                        <el-tab-pane label="产品分析" name="cpfx">
                            <div>
                                <el-form ref="queryForm" :model="queryParams" :inline="true" label-width="80px">
                                    <el-form-item prop="Sjldradio">
                                        <el-radio-group v-model="Sjldradio">
                                            <el-radio-button label="day">日</el-radio-button>
                                            <el-radio-button label="month">月</el-radio-button>
                                            <el-radio-button label="year">年</el-radio-button>
                                        </el-radio-group>
                                    </el-form-item>
                                    <el-form-item prop="dateyue">
                                        <el-date-picker v-model="queryParams.dateyue" type="month" placeholder="选择月">
                                        </el-date-picker>
                                    </el-form-item>
                                    <el-form-item>
                                        <el-button type="primary" icon="el-icon-search" size="mini">{{ $t('search')
                                        }}</el-button>
                                        <el-button type="primary" icon="el-icon-search" size="mini">导出</el-button>
                                    </el-form-item>
                                </el-form>
                            </div>
                            <div style="border: 1px #e6e6e6 solid;height: 250px">
                                <ul class="div-ul">
                                    <li>
                                        <div ref="lineandbar_chart_equipment"
                                            style="width: 660px;height: 222px;margin-left: 10px" />
                                    </li>
                                    <li style="margin-left: 20px">
                                        <div ref="lineandbarysl_chart_equipment"
                                            style="width: 700px;height: 222px;margin-left: 10px" />
                                    </li>
                                </ul>
                            </div>
                            <el-table v-loading="loading" :data="dataListdbfx" border ref="multipleTable"
                                tooltip-effect="dark" style="width: 100%;margin-top: 20px">
                                <el-table-column label="序号" align="center" prop="xh" />
                                <el-table-column label="产品型号" align="center" prop="cpxh" />
                                <el-table-column label="产品名称" align="center" prop="cpmc" />
                                <el-table-column label="用能单元分区" align="center" prop="yndyfq" />
                                <el-table-column label="实际产量（PCS）" align="center" prop="sjcl" />
                                <el-table-column label="用电量（kwh）" align="center" prop="ydl" />
                                <el-table-column label="用水量（m3）" align="center" prop="ysl" />
                                <el-table-column label="计量日期" align="center" prop="jlrq" />
                                <el-table-column label="单位产品标准煤（kgce）" align="center" prop="dwcpbzm" />
                            </el-table>
                            <pagination v-show="totaldbfx > 0" :total="totaldbfx" :page.sync="queryParams.pageNum"
                                :limit.sync="queryParams.pageSize" @pagination="" />
                        </el-tab-pane>
                    </el-tabs>
                </el-card>
            </el-col>
        </el-row>
    </div>
</template>

<script>
import * as echarts from 'echarts';
import { listDeviceShort } from '@/api/iot/device';
import { equipentEnergyCharts, equipentEnergyList } from "../../energy/api/energy/energyMonitoring";
import { Message } from 'element-ui';
import {
    listProduct
} from "@/api/iot/product";
import { getDataTrend, getSavingsRatio } from "@/views/energy/api/energy/workShopEnergy";
export default {
    name: "Fxxtyn",
    dicts: ['iot_product_status', 'iot_location_way'],
    data() {
        return {
            // 遮罩层
            loading: false,
            activeName: 'first',
            options: [{
                value: '全部',
                label: '全部'
            }],
            optionscpname: [],
            //传递数据对象
            queryParams: {
                pageNum: 1,
                pageSize: 10,
                productName: undefined,
                categoryName: undefined,
                status: undefined,
                cpname: undefined,
                dateyue: undefined,
                Sjldradios: "month"
            },
            Sjldradio: undefined,
            // 总条数
            totals: 0,
            totalzhcx: 0,
            totaldbfx: 0,
            dataList: [],
            dataListzhcx: [],
            dataListdbfx: [],
            dateRange: undefined,
            monthData: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
            dayData: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13', '14', '15', '16', '17', '18', '19', '20', '21', '22', '23', '24', '25', '26', '27', '28', '29', '30'],
            hourData: ['00', '01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12', '13', '14', '15', '16', '17', '18', '19', '20', '21', '22', '23'],
            timeElectricityPieX: [],
            timeElectricityPieY_ysl: [],
            timeElectricityPieY_ydl: [],
            powerOperationL: [],
            powerOperationN: [],
            dataTrendN: [],
            dataTrendX: [],
            dataTrendY: []
        }
    },
    created() {
        this.getList();
        this.getSavingsRatio();
        this.getDataTrend('month')
    },
    mounted() {
        this.initlineEquipments();
        this.initlineEquipmentsysl();
        // this.initlineandbarEquipments();
        // this.initlineandbarEquipmentsysl();
    },
    methods: {
        /** 查询产品列表 */
        getList() {
            this.loading = true;
            listProduct(this.queryParams).then(response => {
                this.dataList = response.rows;
                this.totals = response.total;
                this.loading = false;
            });
        },
        /** 搜索按钮操作 */
        handleQuery() {
            this.queryParams.pageNum = 1;
            this.getList();
        },
        /** 重置按钮操作 */
        resetQuery() {
            this.queryParams.categoryName = null;
            this.queryParams.status = null;
            this.queryParams.productName = null;
            this.handleQuery();
        },
        /** 查询所有简短设备列表 */
        getdeviceNameList() {
            listDeviceShort(this.queryParams).then((response) => {
                this.optionscpname = response.rows;
            });
        },
        handleClick(tab) {
            if (tab == "cpfx") {
                this.Sjldradio = "month";
            }
            if (tab == "second") {
                this.getdeviceNameList();
            }
            this.activeName = tab;
        },
        getPageList() {
            const objs = {
                deviceName: this.queryParams.cpname,
                timeType: 1,
                dateType: dateType,
                type: 1,
                pageSize: this.queryParams.pageSize,
                pageNum: this.queryParams.pageNum
            }
            equipentEnergyList(objs).then(res => {
                this.dataListzhcx = res.data.list
            })
        },
        getDataList(tab) {
            console.log(this.queryParams.cpname)
            if (this.queryParams.cpname == undefined || this.queryParams.cpname == "") {
                Message.error("产品名称不能为空");
                return;
            }
            let dateType;
            if (tab == "day") {
                dateType = 1;
                this.timeElectricityPieX = this.hourData;
            }
            if (tab == "month") {
                dateType = 2;
                this.timeElectricityPieX = this.dayData;
            }
            if (tab == "year") {
                dateType = 3;
                this.timeElectricityPieX = this.monthData;
            }
            this.getPageCharts(dateType)
            this.getPageList()
        },
        getPageCharts(dateType) {
            this.chartsLoading = true
            const objs = {
                deviceName: this.queryParams.cpname,
                timeType: 1,
                dateType: dateType,
                type: 1,
            }
            equipentEnergyCharts(objs).then(res => {
                const chartsData = res.data
                const datas = chartsData.brokenLine;
                console.log(datas)
                const arrydl = []
                const arrysl = []
                for (const key in datas) {
                    if (datas.hasOwnProperty(key)) {
                        let totalNumydl = datas[key].powerConsumption
                        let totalNumysl = datas[key].waterConsumption
                        arrydl.push(totalNumydl)
                        arrysl.push(totalNumysl)
                    }
                }
                this.timeElectricityPieY_ydl = arrydl;
                this.timeElectricityPieY_ysl = arrysl;
                this.initlineEquipments();
                this.initlineEquipmentsysl();
            })
        },
        //用电量折线图
        initlineEquipments() {
            const myEcharts = echarts.init(this.$refs.line_chart_equipment);
            myEcharts.setOption({
                tooltip: {
                    trigger: 'axis'
                },
                legend: {
                    data: ['用电量']
                },
                grid: {
                    left: '3%',
                    right: '4%',
                    bottom: '3%',
                    containLabel: true
                },
                xAxis: {
                    type: 'category',
                    boundaryGap: false,
                    data: this.timeElectricityPieX
                },
                yAxis: {
                    type: 'value',
                    name: '单位：kwh'
                },
                series: [
                    {
                        name: '用电量',
                        type: 'line',
                        stack: 'Total',
                        data: this.timeElectricityPieY_ydl
                    }
                ]
            }, true);
        },
        //用水量折线图
        initlineEquipmentsysl() {
            const myEcharts = echarts.init(this.$refs.lineysl_chart_equipment);
            myEcharts.setOption({
                tooltip: {
                    trigger: 'axis'
                },
                legend: {
                    data: ['用水量']
                },
                grid: {
                    left: '3%',
                    right: '4%',
                    bottom: '3%',
                    containLabel: true
                },
                xAxis: {
                    type: 'category',
                    boundaryGap: false,
                    data: this.timeElectricityPieX
                },
                yAxis: {
                    type: 'value',
                    name: '单位：m3'
                },
                series: [
                    {
                        name: '用水量',
                        type: 'line',
                        stack: 'Total',
                        data: this.timeElectricityPieY_ysl
                    }
                ]
            }, true);
        },
        getSavingsRatio() {
            getSavingsRatio().then(res => {
                this.powerOperationL = []
                this.powerOperationN = []
                res.data.map(item => {
                    const obj = {
                        name: this.jumpNameToWord(item.name),
                        value: item.price
                    }
                    this.powerOperationL.push(obj)
                    this.powerOperationN.push(this.jumpNameToWord(item.name))
                })
                this.initPowerOperation()
            })
        },
        jumpNameToWord(val) {
            switch (val) {
                case 'electricity':
                    return '电'
                case 'gas':
                    return '气'
                case 'water':
                    return '水'
                case 'purchase':
                    return '采购'
                case 'lowEbb':
                    return '谷电'
                case 'rests':
                    return '其他'
            }
        },
        initPowerOperation() {
            const myEcharts = echarts.init(this.$refs.lineandbar_chart_equipment);
            myEcharts.setOption({
                color: ['#5e90f6', '#5ed8a7', '#5e7091', '#f5bc2e'],
                // backgroundColor: 'rgba(255, 255, 255, 0.18)',
                title: {
                    text: '节省占比',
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
                    data: this.powerOperationN,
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
                        radius: ['40%', '70%'],
                        center: ['50%', '50%'],
                        selectedMode: 'single',
                        data: this.powerOperationL,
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
        //用电量柱状图和折线图
        /*initlineandbarEquipments(){
            const myEcharts = echarts.init(this.$refs.lineandbar_chart_equipment);
            myEcharts.setOption({
                tooltip: {
                    trigger: 'axis',
                    axisPointer: {
                        type: 'shadow'
                    }
                },
                grid: {
                    left: '3%',
                    right: '4%',
                    bottom: '3%',
                    containLabel: true
                },
                legend: {
                    data: ['用电量', '计划KPL']
                },
                xAxis: [
                    {
                        type: 'category',
                        data: ['产品01', '产品02', '产品02', '产品03', '产品04', '产品05', '产品06'],
                        axisTick: {
                            alignWithLabel: true
                        }
                    }
                ],
                yAxis: [
                    {
                        type: 'value',
                        name:'单位：kwh'
                    }
                ],
                series: [
                    {
                        name: '用电量',
                        type: 'bar',
                        barWidth: '60%',
                        data: [10, 52, 200, 334, 390, 330, 220],
                        color:'#39a1ff'
                    },
                    {
                        name: '计划KPL',
                        type: 'line',
                        barWidth: '60%',
                        data: [250, 250, 250, 250, 250, 250, 250],
                        color:'#f59a23'
                    }
                ]
            },true);
        },*/
        // 数据趋势图
        getDataTrend(val) {
            getDataTrend(val).then(res => {
                this.dataTrendN = []
                this.dataTrendX = []
                this.dataTrendY = []
                const nameArr = Object.keys(res.data)
                if (val == 'month') {
                    this.dataTrendX = this.monthData
                } else if (val == 'week') {
                    this.dataTrendX = this.weekData
                } else if (val == 'day') {
                    for (let i = 0; i < res.data[nameArr[0]].length; i++) {
                        this.dataTrendX.push(i + 1)
                    }
                }
                nameArr.map(item => {
                    const obj = {
                        name: this.jumpNameToWords(item),
                        type: 'line',
                        data: []
                    }
                    res.data[item].map(itee => {
                        obj.data.push(itee.number)
                    })
                    this.dataTrendY.push(obj)
                    this.dataTrendN.push(this.jumpNameToWords(item))
                })
                this.initDataTrend()
            })
        },
        jumpNameToWords(val) {
            switch (val) {
                case 'electricList':
                    return '电费'
                case 'compressedAirData':
                    return '气费'
                case 'waterData':
                    return '水费'
                case 'purchase':
                    return '采购费'

            }
        },
        initDataTrend() {
            const myEcharts = echarts.init(this.$refs.lineandbarysl_chart_equipment);
            myEcharts.setOption({
                color: ['#5e90f6', '#5ed8a7', '#5e7091', '#f5bc2e'],
                backgroundColor: '#fff',
                tooltip: {
                    trigger: 'axis',
                    axisPointer: {
                        type: 'shadow'
                    }
                },
                legend: {
                    data: this.dataTrendN,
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
                        data: this.dataTrendX,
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
                series: this.dataTrendY
            })
        },
    }
};
</script>

<style>
.div-ul {
    list-style-type: none;
    /* 去除项目符号 */
    display: flex;
    margin-left: -30px;
}

.div-ul li {
    width: 49%;
    height: 220px;
}
</style>
