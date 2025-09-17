<template>
    <div class="common_page">
        <el-card class="main-card">
            <div class="card_top">
                <div class="card_title">{{ $t('index.energy.20250324-28') }}</div>
            </div>
            <el-form ref="queryForm" :inline="true" :model="searchData" label-width="68px" style="margin-bottom: -20px">
                <el-row>
                    <el-col :span="5">
                        <el-form-item :label="$t('index.energy.20250324-2')" prop="buildingId">
                            <el-select v-model="searchData.buildingId" clearable :placeholder="$t('pleaseSelect')"
                                style="width: 200px">
                                <el-option v-for="item in buildList" :key="item.buildId" :label="item.buildName"
                                    :value="item.buildId" />
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="5">
                        <el-form-item :label="$t('index.energy.20250324-8')" prop="classifyId">
                            <el-select v-model="searchData.classifyId" clearable :placeholder="$t('pleaseSelect')"
                                style="width: 200px">
                                <el-option v-for="item in classifyList" :key="item.count" :label="item.date"
                                    :value="item.count" />
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="5">
                        <el-form-item :label="$t('index.energy.20250324-10')" prop="date">
                            <!-- <el-date-picker
                  v-model="searchData.date"
                  type="daterange"
                  format="yyyy-MM-dd"
                  value-format="yyyy-MM-dd"
                  :picker-options="pickerOptions"
                  style="width:225px"
                  range-separator="至"
                  start-placeholder="开始日期"
                  end-placeholder="结束日期"
                  @change="dateChange"
                >
                </el-date-picker> -->
                            <el-date-picker v-if="searchData.dateType == 3" v-model="searchData.date"
                                :end-placeholder="$t('index.time.20250324-03')" format="yyyy-MM-dd"
                                :range-separator="$t('index.time.20250324-04')"
                                :start-placeholder="$t('index.time.20250324-02')" style="width: 225px" type="monthrange"
                                value-format="yyyy-MM-dd" @change="dateChange"></el-date-picker>
                            <el-date-picker v-else v-model="searchData.date"
                                :end-placeholder="$t('index.time.20250324-03')" format="yyyy-MM-dd"
                                :range-separator="$t('index.time.20250324-04')"
                                :start-placeholder="$t('index.time.20250324-02')" style="width: 225px" type="daterange"
                                value-format="yyyy-MM-dd" @change="dateChange"></el-date-picker>
                        </el-form-item>
                    </el-col>
                    <el-col :span="5">
                        <el-form-item :label="$t('index.alert.20250324-1')" prop="dateType">
                            <el-select v-model="searchData.dateType" clearable
                                :placeholder="$t('index.alert.20250324-2')" style="width: 200px"
                                @change="dateTypeChange">
                                <el-option v-for="item in dimensionList" :key="item.id" :label="item.name"
                                    :value="item.id" />
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="4">
                        <el-button v-hasPermi="['energy:buildingMonitoring:query']" :loading="buttonLoading"
                            icon="el-icon-search" size="mini" type="primary" @click="search">{{ $t('search')
                            }}</el-button>
                        <el-button v-hasPermi="['energy:buildingMonitoring:query']" :loading="buttonLoading"
                            icon="el-icon-refresh" size="mini" @click="resetFields">{{ $t('reset') }}</el-button>
                    </el-col>
                </el-row>
            </el-form>
        </el-card>
        <el-card class="main-card">
            <div v-loading="chartsLoading" class="page_content_head">
                <div class="left_echat">
                    <div ref="bar_chart_equipment" style="width: 100%; height: 246px" />
                </div>
                <div class="right_echat">
                    <div ref="pie_chart_equipment" style="width: 100%; height: 246px" />
                </div>
            </div>
        </el-card>
        <el-card class="main-card">
            <div class="mb20 flex-between">
                <div></div>
                <el-tooltip :loading="buttonLoading" class="item" effect="dark" content="导出" placement="top"
                    style="margin-right: 10px">
                    <el-button size="mini" circle icon="el-icon-download" @click="handleExport"
                        v-hasPermi="['energy:buildingMonitoring:export']" />
                </el-tooltip>
            </div>
            <sysTable :columns="setTableColumns" :curr-page="searchData.pageNum" :data="setTableData"
                :page-size="searchData.pageSize" :total-page="pageTotal" @currentChange="currentChange"
                @sizeChange="sizeChange" @header-click="headerClick">
                <!-- <template #equipmentCon_header>
              <div class="header_with_unit">
                <div style="line-height: 20px">单位能耗</div>
                <div style="line-height: 20px">(能耗单位/小时)</div>
              </div>
            </template> -->
            </sysTable>
        </el-card>
    </div>
</template>

<script>
import * as echarts from 'echarts';
import { energyClassification } from '../api/energy/workShopEnergy';
import { getbuildingList } from '../api/energy/equipmentEnergy';
import { buildEnergyList, buildEnergyCharts } from '../api/energy/energyMonitoring';
import sysTable from '../components/SysTable';

export default {
    name: 'equipmentEnergy',
    components: {
        sysTable,
    },
    data() {
        return {
            searchData: {
                buildingId: '',
                workshopId: null,
                deviceId: null,
                classifyId: '',
                deviceName: '',
                date: [],
                dateType: 1,
                type: 1,
                pageSize: 10,
                pageNum: 1,
            },
            setTableData: [],
            pageTotal: 0,
            buildList: [],
            workShopList: [],
            dimensionList: [
                {
                    id: 1,
                    name: '时',
                },
                {
                    id: 2,
                    name: '日',
                },
                {
                    id: 3,
                    name: '月',
                },
            ],
            deviceList: [],
            classifyList: [],
            setTableColumns: [
                {
                    label: this.$t('index.energy.20250324-9'),
                    prop: 'deviceName',
                    minWidth: '180',
                    align: 'center',
                    fixed: 'left',
                    showOverflowTooltip: true,
                },
                {
                    label: this.$t('index.energy.20250324-11'),
                    prop: 'equipmentConPrice',
                    width: '180',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: this.$t('index.energy.20250324-12'),
                    prop: 'powerConsumption',
                    width: '180',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: this.$t('index.energy.20250324-13'),
                    prop: 'waterConsumption',
                    width: '180',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: this.$t('index.energy.20250324-14'),
                    prop: 'gasConsumption',
                    width: '180',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: this.$t('index.energy.20250324-15'),
                    prop: 'hotType',
                    width: '180',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: this.$t('index.energy.20250324-16'),
                    prop: 'spikesType',
                    width: '180',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: this.$t('index.energy.20250324-17'),
                    prop: 'peaksType',
                    width: '180',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: this.$t('index.energy.20250324-18'),
                    prop: 'parityType',
                    width: '180',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: this.$t('index.energy.20250324-19'),
                    prop: 'lowebbType',
                    width: '180',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: this.$t('index.energy.20250324-20'),
                    prop: 'coolingType',
                    width: '180',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: this.$t('index.energy.20250324-21'),
                    prop: 'softeningType',
                    width: '180',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: this.$t('index.energy.20250324-22'),
                    prop: 'tapType',
                    width: '180',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: this.$t('index.energy.20250324-88'),
                    prop: 'compressType',
                    width: '180',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: this.$t('index.energy.20250324-89'),
                    prop: 'naturalType',
                    width: '180',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: this.$t('index.energy.20250324-90'),
                    prop: 'vapourType',
                    width: '180',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: this.$t('index.energy.20250324-23'),
                    prop: 'lnstrumentAirPressure',
                    width: '180',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: this.$t('index.energy.20250324-24'),
                    prop: 'cleanCompressedAir',
                    width: '180',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: this.$t('index.energy.20250324-25'),
                    prop: 'airHotEnergy',
                    width: '180',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: 'cop',
                    prop: 'equipmentCon',
                    width: '180',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: this.$t('index.energy.20250324-26'),
                    prop: 'createdDate',
                    width: '180',
                    align: 'center',
                    fixed: 'right',
                    showOverflowTooltip: true,
                },
            ],
            pieEquipentL: [],
            pieEquipentY: [],
            barEquipentX: [],
            barEquipentY: [],
            chartsLoading: false,
            choiceDate0: '',
            pickerOptions: {
                // 设置不能选择的日期
                onPick: ({ maxDate, minDate }) => {
                    this.choiceDate0 = minDate.getTime();
                    if (maxDate) {
                        this.choiceDate0 = '';
                    }
                },
                disabledDate: (time) => {
                    let choiceDateTime = new Date(this.choiceDate0).getTime();
                    const minTime = new Date(choiceDateTime).setMonth(new Date(choiceDateTime).getMonth() - 1) + 24 * 60 * 60 * 1000;
                    const maxTime = new Date(choiceDateTime).setMonth(new Date(choiceDateTime).getMonth() + 1) - 24 * 60 * 60 * 1000;
                    const min = minTime;
                    const newDate = new Date(new Date().toLocaleDateString()).getTime() + 24 * 60 * 60 * 1000 - 1;
                    const max = newDate < maxTime ? newDate : maxTime;
                    //如果已经选中一个日期 则 返回 该日期前后一个月时间可选
                    if (this.choiceDate0) {
                        return time.getTime() < min || time.getTime() > max;
                    }
                    //若一个日期也没选中 则 返回 当前日期以前日期可选
                    return time.getTime() > newDate;
                },
            },
            buttonLoading: false,
        };
    },
    mounted() {
        // this.initBarEquipment()
        // this.initPieEquipment()
        this.getbuildingList();
        this.getenergyClassification();
        this.search();
        // this.$resize();
        setInterval(() => {
            // this.$resize();
            if (this.barChart) {
                this.barChart.resize();
            }
            if (this.pieChart) {
                this.pieChart.resize();
            }
        }, 500);
    },
    methods: {
        search() {
            if (this.searchData.date && this.searchData.date.length > 0) {
                const isPass = this.jumpDates();
                if (!isPass) {
                    return false;
                }
            }
            this.buttonLoading = true;
            this.searchData.pageNum = 1;
            this.getPageList();
            this.getPageCharts();
        },
        resetFields() {
            this.workShopList = [];
            this.deviceList = [];
            this.searchData = {
                buildingId: '',
                workshopId: null,
                deviceId: null,
                classifyId: '',
                deviceName: '',
                type: 1,
                dateType: 1,
                date: [],
                pageSize: 10,
                pageNum: 1,
            };
            this.search();
        },
        sizeChange(val) {
            this.searchData.pageSize = val;
            this.getPageList();
        },
        currentChange(val) {
            this.searchData.pageNum = val;
            this.getPageList();
        },
        getPageList() {
            const objs = {
                buildingId: this.searchData.buildingId,
                workshopIds: this.searchData.workshopId,
                deviceId: this.searchData.deviceId,
                classifyId: this.searchData.classifyId,
                deviceName: this.searchData.deviceName,
                begin: this.searchData.date ? this.searchData.date[0] : '',
                end: this.searchData.date ? this.searchData.date[1] : '',
                timeType: this.searchData.type,
                dateType: this.searchData.dateType,
                pageSize: this.searchData.pageSize,
                pageNum: this.searchData.pageNum,
            };
            // const objss = {
            //   equipmentEnergyParam: objs
            // }
            buildEnergyList(objs).then((res) => {
                this.setTableData = res.data.list;
                this.pageTotal = res.data.total || 0;
            });
        },
        getPageCharts() {
            this.chartsLoading = true;
            const objs = {
                buildingId: this.searchData.buildingId,
                workshopIds: this.searchData.workshopId,
                deviceId: this.searchData.deviceId,
                classifyId: this.searchData.classifyId,
                deviceName: this.searchData.deviceName,
                begin: this.searchData.date ? this.searchData.date[0] : '',
                end: this.searchData.date ? this.searchData.date[1] : '',
                pageSize: this.searchData.pageSize,
                pageNum: this.searchData.pageNum,
                dateType: this.searchData.dateType,
                timeType: this.searchData.type,
                energyType: this.searchData.energyType,
            };
            buildEnergyCharts(objs).then((res) => {
                if (JSON.stringify(res.data) === '{}') {
                    this.barEquipentX = [];
                    this.pieEquipentL = [];
                    this.pieEquipentY = [];
                    this.barEquipentY = [
                        {
                            name: '总费用',
                            type: 'line',
                            showSymbol: false,
                            smooth: true,
                            data: [],
                            areaStyle: {
                                opacity: 0.2,
                                color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                                    {
                                        offset: 1,
                                        color: 'rgba(51, 153, 255, 0.20)',
                                    },
                                    {
                                        offset: 0,
                                        color: 'rgba(51, 153, 255, 1)',
                                    },
                                ]),
                            },
                        },
                    ];
                    this.initBarEquipment();
                    this.initPieEquipment();
                    this.chartsLoading = false;
                    this.buttonLoading = false;
                    return;
                }
                console.log(res, '图表数据333311111');
                const chartsData = res.data;
                this.barEquipentX = Object.keys(chartsData.brokenLine).sort();
                this.pieEquipentL = Object.keys(chartsData.pieGraph).sort();
                this.barEquipentY = [];
                this.pieEquipentY = [];
                const arr = [];
                this.pieEquipentL.map((item) => {
                    let totalNum = chartsData.pieGraph[item] || 0;
                    const obj = {
                        name: item,
                        value: totalNum,
                    };
                    this.pieEquipentY.push(obj);
                });
                this.barEquipentX.map((item) => {
                    let totalNum = this.searchData.energyType ? chartsData.brokenLine[item][this.searchData.energyType] || 0 : chartsData.brokenLine[item].equipmentConPrice;
                    arr.push(totalNum);
                });
                this.barEquipentY = [
                    {
                        name: '总费用',
                        type: 'line',
                        showSymbol: false,
                        smooth: true,
                        data: arr,
                        areaStyle: {
                            opacity: 0.2,
                            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                                {
                                    offset: 1,
                                    color: 'rgba(51, 153, 255, 0.20)',
                                },
                                {
                                    offset: 0,
                                    color: 'rgba(51, 153, 255, 1)',
                                },
                            ]),
                        },
                    },
                ];
                console.log(this.pieEquipentY, this.pieEquipentL, '333333333');
                this.initBarEquipment();
                this.initPieEquipment();
                this.chartsLoading = false;
                this.buttonLoading = false;
            });
        },
        getenergyClassification() {
            energyClassification().then((res) => {
                this.classifyList = res.data;
            });
        },
        getEquipmentEchart() { },
        initBarEquipment() {
            this.barChart = echarts.init(this.$refs.bar_chart_equipment);
            this.barChart.setOption(
                {
                    color: ['#3399FF'],
                    backgroundColor: '#fff',
                    tooltip: {
                        trigger: 'item',
                        formatter: ' {b} : {a} : {c}',
                    },
                    grid: {
                        left: '0%',
                        right: '2%',
                        bottom: '2%',
                        top: '4%',
                        containLabel: true,
                    },
                    xAxis: [
                        {
                            type: 'category',
                            data: this.barEquipentX,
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
                            splitLine: {
                                show: false,
                            },
                            axisLabel: {
                                formatter: '{value}',
                                textStyle: {
                                    color: '#606266',
                                    fontSize: '12px',
                                },
                            },
                        },
                    ],
                    series: this.barEquipentY,
                },
                true
            );
        },
        initPieEquipment() {
            this.pieChart = echarts.init(this.$refs.pie_chart_equipment);
            this.pieChart.setOption(
                {
                    color: ['#1890FF', '#91CB74', '#FAC858', '#EE6666', '#73C0DE', '#3CA272', '#FC8452', '#9A60B4', '#ea7ccc'],
                    backgroundColor: '#fff',
                    tooltip: {
                        trigger: 'item',
                        formatter: '{b} : {c} ({d}%)',
                    },
                    legend: {
                        data: this.pieEquipentL,
                        bottom: '0%',
                        left: 'center',
                        itemWidth: 10,
                        icon: 'circle',
                        type: 'scroll',
                        itemHeight: 10,
                        textStyle: {
                            color: '#606266',
                            fontSize: '12px',
                        },
                    },
                    grid: {
                        left: '33%',
                        right: '4%',
                        bottom: '15%',
                        top: '2%',
                        containLabel: true,
                    },
                    series: [
                        {
                            type: 'pie',
                            radius: '65%',
                            // center: ['30%', '50%'],
                            selectedMode: 'single',
                            data: this.pieEquipentY,
                            label: {
                                show: false,
                                color: '#606266',
                                fontSize: '12px',
                            },
                            labelLine: {
                                show: false,
                            },
                            // emphasis: {
                            //   itemStyle: {
                            //     shadowBlur: 10,
                            //     shadowOffsetX: 0,
                            //     shadowColor: 'rgba(0, 0, 0, 0.5)'
                            //   }
                            // }
                        },
                    ],
                },
                true
            );
        },
        getbuildingList() {
            getbuildingList().then((res) => {
                this.buildList = res.data || [];
            });
        },
        buildChange(val) {
            this.workShopList = [];
            this.deviceList = [];
            if (val) {
                this.getWorkShopList(val);
            }
        },
        headerClick(val) {
            if (val.property != 'buildingName' && val.property != 'createdDate') {
                this.searchData.energyType = val.property;
                this.getPageCharts();
            }
        },
        handleExport() {
            this.buttonLoading = true;
            var datas = {
                buildingId: this.searchData.buildingId,
                workshopId: this.searchData.workshopId,
                deviceId: this.searchData.deviceId,
                classifyId: this.searchData.classifyId,
                deviceName: this.searchData.deviceName,
                begin: this.searchData.date ? this.searchData.date[0] : '',
                end: this.searchData.date ? this.searchData.date[1] : '',
                dateType: this.searchData.dateType,
                timeType: this.searchData.type,
                pageSize: '',
                pageNum: '',
            };
            const obj = JSON.parse(JSON.stringify(datas));
            this.download(
                'energy/monitoring/buildingByReport',
                {
                    ...obj,
                },
                '楼栋能源监控记录.xlsx'
            );
            this.buttonLoading = false;
            // exportBuild(obj).then(res=> {
            //   const fileName = '设备能源监控记录.xlsx'
            //   saveExcel(res.data, fileName)
            // })
        },
        dateChange() {
            if (this.searchData.date && this.searchData.date.length > 0) {
                if (this.searchData.date[0] == this.searchData.date[1]) {
                    this.searchData.type = 2;
                } else {
                    this.searchData.type = 1;
                }
                this.jumpDates();
            } else {
                this.searchData.type = 1;
            }
        },
        dateTypeChange() {
            this.searchData.date = [];
        },
        jumpDates() {
            if (this.searchData.date[0] == this.searchData.date[1]) {
                if (this.searchData.dateType != 1) {
                    this.$message({
                        message: '选择时间和时间维度规则不匹配',
                        type: 'warning',
                    });
                    this.searchData.date = [];
                    return false;
                }
            } else {
                if (this.searchData.dateType == 1) {
                    this.$message({
                        message: '选择时间和时间维度规则不匹配',
                        type: 'warning',
                    });
                    this.searchData.date = [];
                    console.log(this.searchData.date, '数据332211');
                    return false;
                }
            }
            return true;
        },
    },
};
</script>

<style lang="scss" scoped>
// @import '~@/assets/styles/element-variables.scss';
$--color-primary: #1890ff;
.common_page {
    height: 100%;
    width: 100%;
}

.page_content_head {
    display: flex;
    padding: 16px;

    .right_echat {
        height: 246px;
        width: 460px;
        padding-left: 20px;
        border-left: 1px solid rgba(0, 0, 0, 0.08);
    }

    .left_echat {
        flex: 1;
    }
}

::v-deep.sys_table {
    .tableHeaderRow {
        cursor: pointer;

        .tableHeaderCell:active {
            opacity: 0.6;
        }

        .tableHeaderCell:last-of-type:active {
            opacity: 1;
        }

        .tableHeaderCell:first-of-type:active {
            opacity: 1;
        }

        .tableHeaderCell:last-of-type {
            cursor: default;
        }

        .tableHeaderCell:first-of-type {
            cursor: default;
        }
    }
}

::v-deep.el-radio-group {
    .el-radio-button {
        .el-radio-button__inner {
            padding: 10px 12px;
            color: #666666;
            font-size: 14px;
        }
    }

    .is-active {
        .el-radio-button__inner {
            background: #fff;
            color: $--color-primary;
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
</style>
