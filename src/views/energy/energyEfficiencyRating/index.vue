<template>
    <div class="role-wrap" style="padding: 6px">
        <el-card class="main-card">
            <el-form :model="searchData" ref="queryForm" :inline="true" label-width="68px" style="margin-bottom: -20px">
                <el-form-item label="能效名称" prop="buildingId">
                    <el-input placeholder="请输入能效名称" v-model="searchData.name"></el-input>
                </el-form-item>
                <el-form-item label="能效分类" prop="workShop">
                    <el-select v-model="searchData.classifyId" clearable placeholder="请选择">
                        <el-option v-for="item in classifyList" :key="item.count" :label="item.date"
                            :value="item.count" />
                    </el-select>
                </el-form-item>
                <el-form-item label="能耗等级" prop="classifyId">
                    <el-select v-model="searchData.classifyId" clearable placeholder="请选择">
                        <el-option v-for="item in classifyList" :key="item.count" :label="item.date"
                            :value="item.count" />
                    </el-select>
                </el-form-item>
                <el-form-item label="" prop="templateNumber">
                    <el-button v-hasPermi="['energy:energyEfficiencyRating:query']" type="primary" icon="el-icon-search"
                        size="mini" @click="getUnitPriceSetRecord">{{ $t('search') }}</el-button>
                </el-form-item>
            </el-form>
        </el-card>
        <el-card class="main-card">
            <div class="card-toolbar mb20 flex-between" style="margin-top: 20px">
                <el-button v-hasPermi="['energy:energyEfficiencyRating:add']" type="primary" icon="el-icon-plus"
                    size="mini">{{ $t('add') }}</el-button>
                <el-tooltip class="item" effect="dark" content="重置" placement="top">
                    <el-button size="mini" circle icon="el-icon-refresh"
                        v-hasPermi="['energy:energyEfficiencyRating:query']" @click="resetQuery" />
                </el-tooltip>
            </div>
            <div class="main_content_bottom">
                <sysTable :data="tableData" :columns="tableColumns" :curr-page="searchData.currPage"
                    :total-page="dataTotal" :page-size="searchData.pageSize" @sizeChange="sizeChange"
                    @currentChange="currentChange"></sysTable>
            </div>
        </el-card>
    </div>
</template>

<script>
import sysTable from '../components/SysTable';
import { energyClassification } from '../api/energy/workShopEnergy';
import { getbuildingList, getWorkShopList } from '../api/energy/equipmentEnergy';
import { purchaseManage } from '../api/energy/energyProcureManage';
export default {
    name: 'energyCostsSet',
    components: {
        sysTable,
    },
    data() {
        return {
            searchData: {
                currPage: 1,
                pageSize: 10,
                date: [],
                name: '',
                classifyId: '',
                buildingId: '',
                workshopId: '',
            },
            tableData: [],
            dataTotal: 0,
            buildList: [],
            workShopList: [],
            classifyList: [],
            tableColumns: [
                {
                    label: '能源名称',
                    prop: 'typeName',
                    minWidth: '220',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: '采购数量',
                    prop: 'purchaseNumber',
                    width: '180',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: '单位',
                    prop: 'unit',
                    width: '180',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: '单价（元）',
                    prop: 'price',
                    width: '180',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: '总价（元）',
                    prop: 'countPrice',
                    width: '180',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: '采购时间',
                    prop: 'purchaseDate',
                    width: '180',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: '供应商',
                    prop: 'supplierName',
                    width: '180',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: '操作',
                    prop: 'operation',
                    width: '110',
                    fixed: 'right',
                    align: 'center',
                },
            ],
            falling: require('../images/falling.png'),
            rising: require('../images/rising.png'),
            title: '新增',
            open: false,
            formData: {},
        };
    },
    mounted() {
        this.getUnitPriceSetRecord();
        this.getbuildingList();
        this.getenergyClassification();
    },
    methods: {
        resetQuery() {
            this.searchData = {
                currPage: 1,
                pageSize: 10,
                date: [],
            };
            this.getUnitPriceSetRecord();
        },
        getUnitPriceSetRecord() {
            const obj = {
                currPage: this.searchData.currPage,
                pageSize: this.searchData.pageSize,
                begin: this.searchData.date.length > 0 ? this.searchData.date[0] : '',
                end: this.searchData.date.length > 0 ? this.searchData.date[1] : '',
            };
            purchaseManage(obj).then((response) => {
                const res = response.data;
                console.log(res, '3333');
                this.tableData = res.list || [];
                this.tableData.map((item) => {
                    item.startTime = item.startTime ? item.startTime.slice(11) : '';
                    item.endTime = item.endTime ? item.endTime.slice(11) : '';
                });
                this.dataTotal = res.total;
            });
        },
        sizeChange(val) {
            this.searchData.pageSize = val;
            this.getUnitPriceSetRecord();
        },
        currentChange(val) {
            this.searchData.currPage = val;
            this.getUnitPriceSetRecord();
        },
        getbuildingList() {
            getbuildingList().then((res) => {
                this.buildList = res.data || [];
            });
        },
        getWorkShopList(val) {
            const obj = {
                buildId: val,
            };
            getWorkShopList(obj).then((res) => {
                console.log(res.data, '3333');
                this.workShopList = res.data || [];
            });
        },
        getenergyClassification() {
            energyClassification().then((res) => {
                this.classifyList = res.data;
            });
        },
        buildChange(val) {
            this.workShopList = [];
            this.deviceList = [];
            this.searchData.workshopId = [];
            this.getWorkShopList(val);
        },
    },
};
</script>

<style lang="scss" scoped>
.main_content {
    width: 100%;
    height: 100%;
    background: #fff;
    padding: 20px;

    .main_content_head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 20px;
    }
}

.single_blokc {
    height: 88px;
    width: 210px;
    border-radius: 12px;
    background: #84d3f7;
    padding: 10px 10px;

    .single_block_title {
        font-size: 14px;
        color: #333;
        margin-bottom: 8px;
    }

    .single_block_bottom {
        display: flex;
        align-items: center;
        font-size: 32px;
        color: #000;

        .single_block_data {
            margin: 0 5px;
        }
    }
}
</style>
