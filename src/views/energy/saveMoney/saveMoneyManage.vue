<template>
    <div class="common_page">
        <el-card class="main-card">
            <div class="main_content_top">
                <div v-for="(item, index) in topData" :key="index" class="main_content_top_box">
                    <div class="top_box_left">
                        <div class="top_box_head">{{ item.name }}</div>
                        <div :class="item.type == 'up' ? 'top_box_red' : ''" class="top_box_content">
                            <div class="top_box_content_num">{{ item.num }}</div>
                            <div class="top_box_content_unit">{{ item.unit }}</div>
                        </div>
                    </div>
                    <div :class="item.type == 'up' ? 'top_box_b_red' : 'top_box_b_green'" class="top_box_right">{{
                        item.ratio }}%</div>
                </div>
            </div>
        </el-card>
        <el-card class="main-card">
            <div v-loading="charts1" class="pr" style="height: 385px">
                <div class="pr_left">
                    <div ref="total_workshop_cost" style="width: 100%; height: 380px" />
                </div>
                <div class="pr_right">
                    <div ref="total_workshop_cost_pie" style="width: 100%; height: 380px" />
                    <div :style="cssVars" class="date-type">
                        <el-radio-group plain size="mini" v-model="waterStatistics" @input="getDataTrendList">
                            <el-radio-button label="day">日</el-radio-button>
                            <el-radio-button label="week">周</el-radio-button>
                            <el-radio-button label="month">月</el-radio-button>
                        </el-radio-group>
                    </div>
                </div>
            </div>
        </el-card>
        <el-card class="main-card">
            <div class="bottom_content">
                <div class="bottom_content_left">
                    <el-card style="margin-bottom: 5px">
                        <el-form ref="queryForm" :inline="true" :model="searchData" label-width="68px"
                            style="margin-bottom: -20px">
                            <el-form-item label="设备名称" prop="deviceName">
                                <el-input v-model="searchData.deviceName" clearable placeholder="请输入" />
                            </el-form-item>
                            <el-form-item label="楼栋" prop="buildingId">
                                <el-select v-model="searchData.buildingId" clearable placeholder="请选择"
                                    @change="buildChange">
                                    <el-option v-for="item in buildList" :key="item.buildId" :label="item.buildName"
                                        :value="item.buildId" />
                                </el-select>
                            </el-form-item>
                            <el-form-item label="楼层" prop="floorId">
                                <el-select v-model="searchData.floorId" clearable placeholder="请选择"
                                    @change="floorChange">
                                    <el-option v-for="item in floorList" :key="item.id" :label="item.name"
                                        :value="item.id" />
                                </el-select>
                            </el-form-item>
                            <el-form-item label="区域" prop="workshopId">
                                <el-select v-model="searchData.workshopId" clearable placeholder="请选择">
                                    <el-option v-for="item in options" :key="item.id" :label="item.shopName"
                                        :value="item.id" />
                                </el-select>
                            </el-form-item>

                            <el-form-item label="节省金额" prop="unit">
                                <el-select v-model="searchData.unit" clearable placeholder="请选择" @change="unitChange">
                                    <el-option v-for="item in dimensionLists" :key="item.id" :label="item.name"
                                        :value="item.id" />
                                </el-select>
                                <el-input v-model="searchData.price" clearable placeholder="请输入"
                                    style="width: unset; margin-left: 5px" />
                            </el-form-item>
                            <el-form-item label="选择时间" prop="date">
                                <el-date-picker v-model="searchData.date" :picker-options="pickerOptions"
                                    end-placeholder="结束日期" format="yyyy-MM-dd" range-separator="至"
                                    start-placeholder="开始日期" type="daterange" value-format="yyyy-MM-dd"
                                    @change="dateChange"></el-date-picker>
                            </el-form-item>
                            <el-form-item :label="$t('index.alert.20250324-1')" prop="type">
                                <el-select v-model="searchData.type" clearable placeholder="请选择">
                                    <el-option v-for="item in dimensionList" :key="item.id" :label="item.name"
                                        :value="item.id" />
                                </el-select>
                            </el-form-item>
                            <el-form-item style="float: right">
                                <el-button v-hasPermi="['energy:workShopEnergy:query']" icon="el-icon-search"
                                    size="mini" type="primary" @click="search">{{ $t('search') }}</el-button>
                                <el-button v-hasPermi="['energy:workShopEnergy:query']" icon="el-icon-refresh"
                                    size="mini" @click="resetFields">{{ $t('reset') }}</el-button>
                            </el-form-item>
                        </el-form>
                    </el-card>
                    <sysTable :columns="setTableColumns" :curr-page="bottomData.pageNum" :data="setTableData"
                        :page-size="bottomData.pageSize" :total-page="pageTotal" @currentChange="currentChange"
                        @sizeChange="sizeChange"></sysTable>
                </div>
                <div class="bottom_content_right">
                    <div class="bottom_content_right_pie">
                        <div ref="valley_power_cost_pie" style="width: 100%; height: 380px" />
                    </div>
                    <div class="bottom_content_right_rank">
                        <div class="right_rank_title">月份排名</div>
                        <div class="right_rank_bottom">
                            <div class="right_rank_bottom_title">
                                <div class="right_rank_t_head">
                                    <div>排名</div>
                                    <div class="right_rank_t_head_time">时间</div>
                                </div>
                                <div class="right_rank_t_head_r">节省资金</div>
                            </div>
                            <div v-for="(item, index) in monthRankList" :key="index" class="rank_bottom_data">
                                <div class="rank_bottom_data_left">
                                    <div :class="index < 3 ? 'special_index' : ''" class="rank_bottom_data_left_rank">{{
                                        index + 1 }}</div>
                                    <div class="rank_bottom_data_left_date">{{ item.date }}</div>
                                </div>
                                <div class="rank_bottom_data_value">{{ item.number }}</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </el-card>
    </div>
</template>

<script>
import { mapGetters } from 'vuex';
import * as echarts from 'echarts';
import Title from '../components/Title';
import { waterStatistical, getDataOverview, getDataTrend, getSavingsRatio, getLowEbbProportion, getSaveMoneyData, getMonthlyRanking } from '../api/energy/workShopEnergy';
import { getFloorList, getWorkShopList, getbuildingList } from '../api/energy/equipmentEnergy';
import sysTable from '../components/SysTable';

export default {
    name: 'workShopEnergy',
    components: {
        Title,
        sysTable,
    },
    data() {
        return {
            searchData: {
                deviceName: '',
                buildingId: '',
                workshopId: '',
                floorId: '',
                unit: '',
                price: '',
                beginDate: '',
                endDate: '',
                date: [],
                type: 2,
                pageSize: 10,
                pageNum: 1,
            },
            buildList: [],
            floorList: [],
            options: [],
            typeList: [],
            deviceList: [],
            dimensionList: [
                {
                    id: 1,
                    name: '日',
                },
                // {
                //   id: 'week',
                //   name: '周'
                // },
                {
                    id: 2,
                    name: '月',
                },
            ],
            dimensionLists: [
                {
                    id: 1,
                    name: '大于',
                },
                {
                    id: 2,
                    name: '小于',
                },
            ],
            topData: [
                {
                    name: '本月总省钱',
                    id: 5,
                    unit: '万',
                    num: '0',
                    type: 'up',
                    ratio: '+0.00',
                },
                {
                    name: '节省水费',
                    id: 1,
                    unit: '万',
                    num: '0',
                    type: 'down',
                    ratio: '+0.00',
                },
                {
                    name: '节省电费',
                    id: 2,
                    unit: '万',
                    num: '0',
                    type: 'up',
                    ratio: '+0.00',
                },
                {
                    name: '节省气费',
                    id: 3,
                    unit: '万',
                    num: '0',
                    type: 'up',
                    ratio: '+0.00',
                },
                {
                    name: '采购金额同比',
                    id: 4,
                    unit: '万',
                    num: '0',
                    type: 'up',
                    ratio: '+0.00',
                },
            ],
            bottomOptions: [],
            monthData: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
            weekData: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'],
            waterStatistics: 'month',
            waterStatisticsX: [],
            waterStatisticsY: {
                coolingWater: [],
                demineralizedWater: [],
            },
            waterStatisticsL: [],
            valleyPowerCostPieData: [],
            // 漏斗图数据
            funnelEnergyData: [
                { value: 10, name: '电费' },
                { value: 30, name: '水费' },
                { value: 20, name: '气费' },
                { value: 40, name: '采购费用' },
            ],
            showworkshop: true,
            pickerOptions: {
                onPick: (time) => {
                    if (time.minDate && !time.maxDate) {
                        this.timeOptionRange = time.minDate;
                    }
                    if (time.maxDate) {
                        this.timeOptionRange = null;
                    }
                },
                disabledDate: (time) => {
                    const timeOptionRange = this.timeOptionRange;
                    if (timeOptionRange) {
                        return time.getTime() <= timeOptionRange.getTime();
                    }
                    return false;
                },
            },
            charts1: false,
            charts2: false,
            charts3: false,
            charts4: false,
            charts5: false,
            charts6: false,
            setTableData: [],
            bottomData: {
                pageSize: 10,
                pageNum: 1,
            },
            pageTotal: 0,
            setTableColumns: [
                {
                    label: '设备编号',
                    prop: 'deviceNumber',
                    minWidth: '180',
                    align: 'center',
                    fixed: 'left',
                    showOverflowTooltip: true,
                },
                {
                    label: '设备名称',
                    prop: 'deviceName',
                    width: '180',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: '所在区域',
                    prop: 'location',
                    width: '180',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: '时间',
                    prop: 'date',
                    width: '130',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: '标准金额(月)',
                    prop: 'normPrice',
                    width: '150',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: '实际费用',
                    prop: 'actualPrice',
                    width: '150',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: '节省',
                    prop: 'savePrice',
                    width: '150',
                    align: 'center',
                    showOverflowTooltip: true,
                },
            ],
            savingsRatioL: [],
            savingsRatioN: [],
            dataTrendX: [],
            dataTrendY: [],
            dataTrendN: [],
            powerOperationL: [],
            PowerOperationN: [],
            monthRankList: [],
        };
    },
    computed: {
        ...mapGetters(['theme']),
        cssVars() {
            return {
                '--color': this.theme,
            };
        },
        showbottom() {
            return this.bottomSearch.list.length > 0 ? true : false;
        },
    },
    mounted() {
        // this.getFloorList()
        this.getbuildingList();
        this.getDataOverview();
        this.getSavingsRatio();
        this.getPowerOperation();
        this.getPageList();
        this.getMonthlyRanking();
        this.getDataTrendList('month');
    },
    methods: {
        getDataOverview() {
            getDataOverview().then((res) => {
                res.data.map((item) => {
                    this.topData.map((ite) => {
                        if (ite.id == item.id) {
                            ite.num = this.jumpHasPoint(item.price) ? item.price.toFixed(2) : item.price;
                            ite.ratio = this.jumpHasMinu(item.ratio) ? item.ratio : '+' + item.ratio;
                            if (this.jumpHasMinu(item.ratio)) {
                                ite.type = 'down';
                            } else {
                                ite.type = 'up';
                            }
                        }
                    });
                });
            });
        },

        resetFields() {
            this.searchData = {
                deviceName: '',
                buildingId: '',
                workshopId: '',
                floorId: '',
                unit: '',
                price: '',
                beginDate: '',
                endDate: '',
                date: [],
                type: 2,
            };
            this.options = [];
            this.floorList = [];
            this.search();

            // this.waterStatistics = 3
        },
        search() {
            this.searchData.pageNum = 1;
            this.getPageList();
        },
        getPageList() {
            getSaveMoneyData(this.searchData).then((res) => {
                console.log(res, '列表数据');
                this.setTableData = res.data.list || [];
                this.pageTotal = res.data.total || 0;
            });
        },
        sizeChange(val) {
            this.searchData.pageSize = val;
            this.getPageList();
        },
        currentChange(val) {
            this.searchData.pageNum = val;
            this.getPageList();
        },
        waterStatisticsChange(val) {
            this.waterStatistics = num;
            let value = val == '1' ? 'day' : val == '2' ? 'week' : 'month';
            this.getDataTrendList(value);
        },
        getbuildingList() {
            getbuildingList().then((res) => {
                this.buildList = res.data || [];
            });
        },
        getFloorList(val) {
            const obj = {
                buildId: val,
            };
            getFloorList(obj).then((res) => {
                this.floorList = res.data || [];
            });
        },
        getWorkShopList(val) {
            const obj = {
                buildingId: val,
            };
            getWorkShopList(obj).then((res) => {
                this.options = res.data || [];
            });
        },
        buildChange(val) {
            this.searchData.workshopId = '';
            this.options = [];
            this.searchData.floorId = '';
            this.floorList = [];
            if (val) {
                this.getFloorList(val);
            }
        },
        floorChange(val) {
            this.options = [];
            this.searchData.workshopId = '';
            if (val) {
                this.getWorkShopList(val);
            }
        },
        dateTypeChange() {
            this.searchData.date = [];
        },
        dateChange(val) {
            if (val.length > 0) {
                this.searchData.beginDate = val[0];
                this.searchData.endDate = val[1];
            } else {
                this.searchData.beginDate = '';
                this.searchData.endDate = '';
            }
        },
        unitChange(val) {
            this.searchData.price = '';
        },
        initWaterStatisticsPie() {
            const myEcharts = echarts.init(this.$refs.total_workshop_cost_pie);
            myEcharts.setOption({
                color: ['#5e90f6', '#5ed8a7', '#5e7091', '#f5bc2e'],
                // backgroundColor: 'rgba(255, 255, 255, 0.18)',
                title: {
                    text: '本月节省占比',
                    left: '10',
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
                    data: this.savingsRatioN,
                    y: 'bottom',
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
                    right: '4%',
                    bottom: '2%',
                    containLabel: true,
                },
                series: [
                    {
                        type: 'pie',
                        radius: ['40%', '70%'],
                        center: ['50%', '50%'],
                        selectedMode: 'single',
                        data: this.savingsRatioL,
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
        getSavingsRatio() {
            getSavingsRatio().then((res) => {
                this.savingsRatioL = [];
                this.savingsRatioN = [];
                res.data.map((item) => {
                    const obj = {
                        name: this.jumpNameToWord(item.name),
                        value: item.price,
                    };
                    this.savingsRatioL.push(obj);
                    this.savingsRatioN.push(this.jumpNameToWord(item.name));
                });
                this.initWaterStatisticsPie();
            });
        },
        // 谷电图
        initValleyPowerCostPie() {
            const myEcharts = echarts.init(this.$refs.valley_power_cost_pie);
            myEcharts.setOption({
                color: ['#5e90f6', '#5ed8a7', '#5e7091', '#f5bc2e'],
                // backgroundColor: 'rgba(255, 255, 255, 0.18)',
                title: {
                    text: '本月谷电运行分布',
                    left: '10',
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
                    data: ['谷电', '其他'],
                    y: 'bottom',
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
                    right: '4%',
                    bottom: '2%',
                    containLabel: true,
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
        jumpType(val) {
            switch (val) {
                case 1:
                    return 'day';
                case 2:
                    return 'week';
                case 3:
                    return 'month';
            }
        },
        // 数据趋势图
        getDataTrendList(val) {
            getDataTrend(val).then((res) => {
                this.dataTrendN = [];
                this.dataTrendX = [];
                this.dataTrendY = [];
                const nameArr = Object.keys(res.data);
                if (val == 'month') {
                    this.dataTrendX = this.monthData;
                } else if (val == 'week') {
                    this.dataTrendX = this.weekData;
                } else if (val == 'day') {
                    for (let i = 0; i < res.data[nameArr[0]].length; i++) {
                        this.dataTrendX.push(i + 1);
                    }
                }
                nameArr.map((item) => {
                    const obj = {
                        name: this.jumpNameToWords(item),
                        type: 'line',
                        data: [],
                    };
                    res.data[item].map((itee) => {
                        obj.data.push(itee.number);
                    });
                    this.dataTrendY.push(obj);
                    this.dataTrendN.push(this.jumpNameToWords(item));
                });
                this.initDataTrend();
            });
        },
        initDataTrend() {
            const myEcharts = echarts.init(this.$refs.total_workshop_cost);
            myEcharts.setOption({
                color: ['#5e90f6', '#5ed8a7', '#5e7091', '#f5bc2e'],
                backgroundColor: '#fff',
                title: {
                    text: `数据趋势`,
                    left: '10',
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
                    data: this.dataTrendN,
                    y: 'bottom',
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
                    right: '4%',
                    bottom: '10%',
                    containLabel: true,
                },
                xAxis: [
                    {
                        type: 'category',
                        data: this.dataTrendX,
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
                    },
                ],
                series: this.dataTrendY,
            });
        },
        // 本月谷电运行分布
        getPowerOperation() {
            getLowEbbProportion().then((res) => {
                this.powerOperationL = [];
                this.powerOperationN = [];
                res.data.map((item) => {
                    const obj = {
                        name: this.jumpNameToWord(item.date),
                        value: item.number,
                    };
                    this.powerOperationL.push(obj);
                    this.powerOperationN.push(this.jumpNameToWord(item.date));
                });
                this.initPowerOperation();
            });
        },
        initPowerOperation() {
            const myEcharts = echarts.init(this.$refs.valley_power_cost_pie);
            myEcharts.setOption({
                color: ['#5e90f6', '#5ed8a7', '#5e7091', '#f5bc2e'],
                // backgroundColor: 'rgba(255, 255, 255, 0.18)',
                title: {
                    text: '本月谷电运行分析',
                    left: '10',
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
                    data: this.powerOperationN,
                    y: 'bottom',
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
                    right: '4%',
                    bottom: '2%',
                    containLabel: true,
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
        },
        // 月份排名
        getMonthlyRanking() {
            getMonthlyRanking().then((res) => {
                this.monthRankList = res.data || [];
                this.monthRankList.length = 8;
            });
        },
        jumpHasPoint(val) {
            if (String(val).indexOf('.') > -1) {
                return true;
            } else {
                return false;
            }
        },
        jumpHasMinu(val) {
            if (String(val).indexOf('-') > -1) {
                return true;
            } else {
                return false;
            }
        },
        jumpNameToWord(val) {
            switch (val) {
                case 'electricity':
                    return '电';
                case 'gas':
                    return '气';
                case 'water':
                    return '水';
                case 'purchase':
                    return '采购';
                case 'lowEbb':
                    return '谷电';
                case 'rests':
                    return '其他';
            }
        },
        jumpNameToWords(val) {
            switch (val) {
                case 'electricList':
                    return '电费';
                case 'compressedAirData':
                    return '气费';
                case 'waterData':
                    return '水费';
                case 'purchase':
                    return '采购费';
            }
        },
    },
};
</script>

<style lang="scss" scoped>
.main_content {
    width: 100%;
    height: 100%;
    overflow: auto;
    padding: 10px;
}

.date-type {
    position: absolute;
    right: 3px;
    top: 0px;
    z-index: 2003;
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
    // margin-bottom: 20px;
}

.pr {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 20px;

    .pr_left {
        width: 70%;
        height: 385px;

        &:hover {
            box-shadow: 2px 2px 2px 2px rgba(0, 0, 0, 0.1);
        }
    }

    .pr_right {
        width: 27%;
        height: 385px;

        &:hover {
            box-shadow: 2px 2px 2px 2px rgba(0, 0, 0, 0.1);
        }
    }
}

.bottom_content {
    width: 100%;
    display: flex;
    // align-items: center;
    justify-content: space-between;
    margin-bottom: 20px;
    padding: 10px;

    .bottom_content_left {
        width: 70%;
    }

    .bottom_content_right {
        width: 27%;

        .bottom_content_right_pie {
            height: 385px;
            box-shadow: 2px 2px 2px 2px rgba(0, 0, 0, 0.1);
            margin-bottom: 30px;
        }

        .bottom_content_right_rank {
            box-shadow: 2px 2px 2px 2px rgba(0, 0, 0, 0.1);
            padding: 16px;
            border-radius: 5px;

            .right_rank_title {
                color: 91, 94, 104;
                font-size: 14px;
                margin-bottom: 30px;
            }

            .right_rank_bottom {
                .right_rank_bottom_title {
                    border-bottom: 1px solid rgb(233, 234, 238);
                    padding-bottom: 10px;
                    display: flex;
                    align-items: center;
                    justify-content: space-between;

                    .right_rank_t_head {
                        display: flex;
                        align-items: center;
                        color: rgb(213, 215, 221);
                        font-size: 13px;

                        .right_rank_t_head_time {
                            margin-left: 40px;
                        }
                    }

                    .right_rank_t_head_r {
                        font-size: 13px;
                    }
                }

                .rank_bottom_data {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    margin-bottom: 8px;
                    border-bottom: 1px solid rgb(233, 234, 238);

                    .rank_bottom_data_left {
                        display: flex;
                        padding: 10px 0px;

                        .rank_bottom_data_left_rank {
                            height: 16px;
                            width: 16px;
                            border-radius: 3px;
                            line-height: 16px;
                            font-size: 12px;
                            text-align: center;
                            background: #f2f2f2;
                            color: #989daa;
                        }

                        .special_index {
                            background: #fd5c60;
                            color: #fff;
                        }

                        .rank_bottom_data_left_date {
                            margin-left: 50px;
                        }
                    }
                }
            }
        }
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
        // flex-direction: column;
        align-items: center;
        justify-content: space-around;

        .top_box_right {
            padding: 5px 8px;
            border-radius: 13px;
            font-size: 12px;
            line-height: 16px;
        }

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
            color: #ff4c4d;
        }

        .top_box_green {
            color: #00b24a;
        }

        .top_box_b_red {
            background: #ff4c4d;
            color: #fff;
        }

        .top_box_b_green {
            background: #00b24a;
            color: #fff;
        }
    }

    .main_content_top_box:last-of-type {
        margin-right: 0px;
    }
}
</style>
