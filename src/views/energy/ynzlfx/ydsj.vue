<template>
    <div class="role-wrap" style="padding: 6px">
        <div style="margin: 20px">
            <!--导航栏-->
            <el-row>
                <el-col :span="24" :xs="24">
                    <el-card style="height: 120px">
                        <el-tabs v-model="activeName_dhl" @tab-click="handleClick_dhl(activeName_dhl)">
                            <el-tab-pane label="用电数据" name="first">
                                <el-form ref="queryForm" :model="queryParams" :inline="true" label-width="80px">
                                    <!--                                    <el-form-item label="数据类型" prop="groupName">-->
                                    <!--                                        <el-select v-model="queryParams.dnzllx" placeholder="请选择数据类型">-->
                                    <!--                                            <el-option-->
                                    <!--                                                v-for="item in options_dnzllx"-->
                                    <!--                                                :key="item.value"-->
                                    <!--                                                :label="item.label"-->
                                    <!--                                                :value="item.value">-->
                                    <!--                                            </el-option>-->
                                    <!--                                        </el-select>-->
                                    <!--                                    </el-form-item>-->
                                    <el-form-item label="时间粒度" prop="groupName">
                                        <el-radio-group v-model="queryParams.Sjldradio"
                                            @change="getradio(queryParams.Sjldradio)">
                                            <el-radio-button label="hour">小时</el-radio-button>
                                            <el-radio-button label="day">日</el-radio-button>
                                            <el-radio-button label="month">月</el-radio-button>
                                            <el-radio-button label="year">年</el-radio-button>
                                        </el-radio-group>
                                    </el-form-item>
                                    <el-form-item label="时间范围">
                                        <el-date-picker v-model="dateRange" style="width: 240px"
                                            value-format="yyyy-MM-dd" type="daterange" range-separator="-"
                                            start-placeholder="开始日期" end-placeholder="结束日期"></el-date-picker>
                                    </el-form-item>
                                    <el-form-item>
                                        <el-button type="primary" icon="el-icon-search" size="mini" @click="handleSearch">{{ $t('search')
                                            }}</el-button>
                                    </el-form-item>
                                </el-form>
                            </el-tab-pane>
                        </el-tabs>
                        <div>

                        </div>
                    </el-card>
                </el-col>
            </el-row>
            <div class="nr">
                <el-row :gutter="10">
                    <el-col :span="4" :xs="24">
                        <el-card style="height: 725px">
                            <el-tabs v-model="activeName" @tab-click="handleClick(activeName)">
                                <el-tab-pane label="用电" name="first">
                                    <div class="head-container">
                                        <el-input v-model="deptName" placeholder="请输入部门名称" clearable size="small"
                                            prefix-icon="el-icon-search" style="margin-bottom: 20px" />
                                    </div>
                                    <div class="head-container">
                                        <el-tree :data="deptOptions" :props="defaultProps" :expand-on-click-node="false"
                                            :filter-node-method="filterNode" ref="tree" node-key="id"
                                            :default-expand-all="false" highlight-current
                                            @node-click="handleNodeClick" />
                                    </div>
                                </el-tab-pane>
                            </el-tabs>
                        </el-card>
                    </el-col>
                    <el-col :span="20" :xs="24">
                        <el-card style="height: 725px">
                            <div class="navnr-div-tx">
                                <h3 style="margin-left: 20px">用电量</h3>
                                <div ref="Line_chart_equipment" style="width: 100%;height: 250px" />
                            </div>
                            <div style="margin-top: 20px">
                                <el-table v-loading="loading" :data="dataList" border ref="multipleTable"
                                    tooltip-effect="dark" style="width: 100%">
                                    <el-table-column label="计量点编号" align="center" prop="serialNumber" />
                                    <el-table-column label="计量点位名称" align="center" prop="deviceName" />
                                    <el-table-column label="峰电(KW-h)" align="center" prop="peaksType" />
                                    <el-table-column label="平电(KW-h)" align="center" prop="parityType" />
                                    <el-table-column label="谷电(KW-h)" align="center" prop="lowebbType" />
                                    <el-table-column label="尖电(KW-h)" align="center" prop="spikesType" />
                                    <el-table-column label="时间" align="center" prop="createdDate" />
                                </el-table>
                                <pagination v-show="total > 0" :total="total" :page.sync="queryParams.pageNum"
                                    :limit.sync="queryParams.pageSize" @pagination="getradio(queryParams.Sjldradio)" />
                            </div>
                        </el-card>
                    </el-col>
                </el-row>
            </div>
        </div>
    </div>
</template>
<script>

import * as echarts from 'echarts';
import { equipentEnergyList } from "../../energy/api/energy/energyMonitoring";
import { deptTreeSelect } from "../../energy/api/energy/deviceAreaBinding";
import { totalElectricity, waterStatistical, waterStatisticalPie } from "../../energy/api/energy/workShopEnergy";
export default {
    name: "Zhsf",
    data() {
        return {
            //电能质量的传递数据对象
            queryParams: {
                pageNum: 1,
                pageSize: 10,
                Sjldradio: "month",
                dnzllx: '用电量',
                buildingId: undefined,
                floorId: undefined,
                workshopId: undefined
            },
            // 遮罩层
            loading: false,
            // 总条数
            total: 1,
            //时间范围
            dateRange: undefined,
            //表格数据
            dataList: [],
            //导航栏的标签页参数
            activeName_dhl: 'first',
            //设备导航
            activeName: 'first',
            options_dnzllx: [{
                value: "用电量",
                label: "用电量",
            }],
            filterText: undefined,
            deptName: undefined,
            deptOptions: undefined,
            defaultProps: {
                children: 'children',
                label: 'name'
            },
            waterStatisticsY: [],
            waterStatisticsX: [],
            waterStatisticsN: [],
            monthData: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
            dayData: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13', '14', '15', '16', '17', '18', '19', '20', '21', '22', '23', '24', '25', '26', '27', '28', '29', '30'],
            hourData: ['00', '01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12', '13', '14', '15', '16', '17', '18', '19', '20', '21', '22', '23'],

        }
    },
    watch: {
        deptName(val) {
            this.$refs.tree.filter(val);
        }
    },
    created() {
        this.getradio(this.queryParams.Sjldradio);
        this.getDeptTree()
    },
    mounted() { },
    methods: {
        handleSearch(){
            this.getradio(this.queryParams.Sjldradio);
        },
        getradio(tab) {
            let dateType;
            this.waterStatisticsX = []
            if (tab == "hour") {
                dateType = 1;
                this.waterStatisticsX = this.hourData
            }
            if (tab == "day") {
                dateType = 2;
                this.waterStatisticsX = this.dayData
            }
            if (tab == "month") {
                dateType = 3;
                this.waterStatisticsX = this.monthData
            }
            if (tab == "year") {
                dateType = 4;
                this.waterStatisticsX = this.monthData
            }
            this.getPageList(dateType);
            this.getWaterStatistics()
        },
        /** 查询部门下拉树结构 */
        getDeptTree() {
            let _this = this;
            deptTreeSelect().then((response) => {
                _this.deptOptions = response.data || [];
            });
        },
        handleClick(tab) { },
        getPageList(dateType) {
            const objs = {
                begin: this.dateRange ? this.dateRange[0] : '',
                end: this.dateRange ? this.dateRange[1] : '',
                timeType: 1,
                dateType: dateType,
                pageSize: this.queryParams.pageSize,
                pageNum: this.queryParams.pageNum,
                buildingId: this.queryParams.buildingId,
                floorId: this.queryParams.floorId,
                workshopId: this.queryParams.workshopId
            }
            equipentEnergyList(objs).then(res => {
                this.dataList = res.data.list
                this.total = res.data.total || 0
            })
        },
        handleClick_dhl(tab) {
            console.log(tab);
        },
        getWaterStatistics() {
            const obj = {
                range: this.queryParams.Sjldradio,
                begin: this.dateRange ? this.dateRange[0] : '',
                end: this.dateRange ? this.dateRange[1] : '',
                unit: 1,
                buildingId: this.queryParams.buildingId,
                floorId: this.queryParams.floorId,
                workshopId: this.queryParams.workshopId
            }
            this.waterStatisticsN = [];
            this.waterStatisticsY = [];
            totalElectricity(obj).then(res => {
                const wordName = Object.keys(res.data)
                wordName.map(item => {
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
                this.initLineEquipment()
            })
        },
        // 筛选节点
        filterNode(value, data) {
            if (!value) return true;
            return data.name.indexOf(value) !== -1;
        },
        handleNodeClick(data, node, component) {
            this.queryParams.buildingId=null
            this.queryParams.floorId=null
            this.queryParams.workshopId=null
            if(data.type == 2){
                this.queryParams.buildingId = data.id
                this.getradio(this.queryParams.Sjldradio)
            }
            if(data.type == 3){
                this.queryParams.floorId = data.id
                this.getradio(this.queryParams.Sjldradio)
            }
            if(data.type == 4){
                this.queryParams.workshopId = data.id
                this.getradio(this.queryParams.Sjldradio)
            }
        },

        jumpNameToWord(val) {
            switch (val) {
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
        initLineEquipment() {
            const myEcharts = echarts.init(this.$refs.Line_chart_equipment);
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
                xAxis: {
                    type: 'category',
                    data: this.waterStatisticsX
                },
                yAxis: [{
                    type: 'value',
                    name: '单位:万元'
                }],
                series: this.waterStatisticsY
            }, true);
        }
    }
};
</script>
<style>
ul {
    list-style-type: none;
    /* 去除项目符号 */
}

.nr {
    margin-top: 20px;
}
</style>
