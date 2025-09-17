<template>
    <div class="common_page">
        <el-card class="main-card" shadow="never">
            <div class="main_content_head">
                <Ntitle titles="省钱设定" />
                <sysTable :data="setTableData" :columns="setTableColumns" :curr-page="setSerach.pageNum"
                    :total-page="setDataTotal" :page-size="setSerach.pageSize" :show-pagination="false">
                    <template #operation="scope">
                        <el-button size="small" type="danger" plain style="padding: 5px"
                            v-hasPermi="['energy:energyCostsSet:set']" @click="toDetail(scope.scope.row)">编辑</el-button>
                    </template>
                </sysTable>
            </div>
        </el-card>
        <el-card class="main-card">
            <el-form :model="bottomQuery" ref="queryForm" :inline="true" label-width="68px" style="margin-bottom: 20px">
                <el-form-item label="设备名称" prop="deviceName">
                    <el-input v-model="bottomQuery.deviceName" placeholder="请输入告警名称" clearable
                        @keyup.enter.native="handleQuery" />
                </el-form-item>
                <el-form-item label="楼栋" prop="buildingId">
                    <el-select v-model="searchData.buildingId" filterable clearable @change="buildChange"
                        placeholder="请选择">
                        <el-option v-for="item in buildList" :key="item.buildId" :label="item.buildName"
                            :value="item.buildId" />
                    </el-select>
                </el-form-item>
                <el-form-item label="楼层" prop="floorId">
                    <el-select v-model="bottomQuery.floorId" filterable clearable @change="floorChange"
                        placeholder="请选择">
                        <el-option v-for="item in floorList" :key="item.id" :label="item.name" :value="item.id" />
                    </el-select>
                </el-form-item>
                <el-form-item label="区域" prop="workshopId">
                    <el-select v-model="bottomQuery.workshopId" filterable clearable placeholder="请选择">
                        <el-option v-for="item in workShopList" :key="item.id" :label="item.shopName"
                            :value="item.id" />
                    </el-select>
                </el-form-item>
                <el-form-item style="float: right">
                    <el-button type="primary" icon="el-icon-search" size="mini">{{ $t('search') }}</el-button>
                    <el-button icon="el-icon-refresh" size="mini">{{ $t('reset') }}</el-button>
                </el-form-item>
            </el-form>
            <sysTable :data="tableData" :columns="tableColumns" :curr-page="bottomQuery.pageNum" :total-page="dataTotal"
                :page-size="bottomQuery.pageSize" @sizeChange="sizeChange" @currentChange="currentChange">
                <template #operation="scope">
                    <el-button size="small" type="primary" plain style="padding: 5px" icon="el-icon-edit"
                        v-hasPermi="['energy:energyCostsSet:set']" @click="toDeviceEdit(scope.scope.row)">编辑</el-button>
                </template>
            </sysTable>
            <!-- 添加或修改用户配置对话框 -->
            <el-dialog :title="title" class="set_dialog" :visible.sync="open" append-to-body @close="cancel">
                <el-form ref="form" :model="submitData" label-width="140px">
                    <el-row>
                        <el-col :span="12">
                            <el-form-item label="楼栋：" prop="buildingId">
                                <el-select v-model="submitData.buildingId" clearable @change="buildChange"
                                    placeholder="请选择">
                                    <el-option v-for="item in buildList" :key="item.buildId" :label="item.buildName"
                                        :value="item.buildId" />
                                </el-select>
                            </el-form-item>
                        </el-col>
                        <el-col :span="12">
                            <el-form-item label="楼层：" prop="floorId">
                                <el-select v-model="submitData.floorId" clearable @change="floorChange"
                                    placeholder="请选择">
                                    <el-option v-for="item in floorList" :key="item.id" :label="item.name"
                                        :value="item.id" />
                                </el-select>
                            </el-form-item>
                        </el-col>
                        <el-col :span="12">
                            <el-form-item label="区域：" prop="workshopId">
                                <el-select v-model="submitData.workshopId" clearable @change="workShopChange"
                                    placeholder="请选择">
                                    <el-option v-for="item in workShopList" :key="item.id" :label="item.shopName"
                                        :value="item.id" />
                                </el-select>
                            </el-form-item>
                        </el-col>
                        <el-col :span="12">
                            <el-form-item label="费用类型：" prop="costTypes">
                                <el-select v-model="submitData.costTypes" clearable placeholder="请选择">
                                    <el-option v-for="dict in dict.type.cost_type" :key="dict.value" :value="dict.value"
                                        :label="dict.label"></el-option>
                                </el-select>
                            </el-form-item>
                        </el-col>

                        <!-- <el-col :span="12">
            <el-form-item label="费用标准(日)：" prop="day">
              <el-input v-model="submitData.day" style="width: unset" placeholder="请输入" clearable  />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="费用标准(日)：" prop="month">
              <el-input v-model="submitData.month" style="width: unset" placeholder="请输入" clearable  />
            </el-form-item>
          </el-col> -->
                    </el-row>
                    <el-row v-for="(item, index) in submitData.costList" :key="index">
                        <el-col :span="12">
                            <el-form-item label="费用标准(日):" prop="day">
                                <el-input v-model="item.day" style="width: 200px" placeholder="请输入"
                                    @change="setCostDay2(item, index)" clearable />
                            </el-form-item>
                        </el-col>
                        <el-col :span="12">
                            <el-form-item label="费用标准(月):" prop="month">
                                <el-input v-model="item.month" style="width: 200px" placeholder="请输入"
                                    @change="setCostMonth2(item, index)" clearable />
                            </el-form-item>
                        </el-col>
                    </el-row>
                </el-form>
                <div class="submit_bottom">
                    <el-form ref="form" :model="bottomBottomData" label-width="100px">
                        <el-row>
                            <el-col :span="16">
                                <el-form-item label="区域：" prop="areaType">
                                    <el-select v-model="bottomBottomData.areaType"
                                        style="width: 200px; margin-right: 20px" filterable clearable
                                        @change="togetLevelData" placeholder="请选择">
                                        <el-option v-for="item in bottomAreaList" :key="item.dictValue"
                                            :label="item.dictLabel" :value="item.dictValue" />
                                    </el-select>
                                    <el-select v-model="bottomBottomData.areaValue" style="width: 200px" filterable
                                        clearable placeholder="请选择">
                                        <el-option v-for="item in bottomLevelList" :key="item.k" :label="item.v"
                                            :value="item.k" />
                                    </el-select>
                                </el-form-item>
                            </el-col>
                            <el-col :span="8">
                                <el-form-item>
                                    <el-button type="primary" icon="el-icon-search" @click="dialogSearch" size="mini">{{
                                        $t('search') }}</el-button>
                                    <el-button icon="el-icon-refresh" size="mini" @click="dialogResetFields">{{
                                        $t('reset')
                                        }}</el-button>
                                </el-form-item>
                            </el-col>
                        </el-row>
                    </el-form>
                    <sysTable :data="bottomBottomTableData" :columns="bottomBottomColumns"
                        :curr-page="bottomBottomData.pageNum" :total-page="bottomBottomTotal"
                        :page-size="bottomBottomData.pageSize" :showPagination="false">
                        <template #dateType="scope">
                            <div>{{ scope.scope.row.dateType == 1 ? '日' : '月' }}</div>
                        </template>
                    </sysTable>
                </div>
                <div slot="footer" class="dialog-footer">
                    <el-button type="primary" @click="submitForm">确 定</el-button>
                    <el-button @click="cancel">取 消</el-button>
                </div>
            </el-dialog>
            <!-- 添加或修改用户配置对话框 -->
            <el-dialog title="设备省钱标准" class="set_dialog" :visible.sync="bottomOpen" append-to-body
                @close="bottomCancel">
                <el-form ref="form" :model="bottomData" label-width="140px">
                    <el-row>
                        <el-col :span="12">
                            <el-form-item label="设备编号：" prop="serialNumber">
                                <el-input v-model="bottomData.serialNumber" style="width: 200px" placeholder="请输入"
                                    clearable />
                            </el-form-item>
                        </el-col>
                        <el-col :span="12">
                            <el-form-item label="设备名称：" prop="deviceName">
                                <el-input v-model="bottomData.deviceName" style="width: 200px" placeholder="请输入"
                                    clearable />
                            </el-form-item>
                        </el-col>
                        <el-col :span="12">
                            <el-form-item label="区域：" prop="shopName">
                                <el-input v-model="bottomData.shopName" style="width: 200px" placeholder="请输入"
                                    clearable />
                            </el-form-item>
                        </el-col>
                        <el-col :span="12">
                            <el-form-item label="费用类型：" prop="costType">
                                <!-- <el-select v-model="bottomData.costType" multiple collapse-tags style="width: 200px" clearable placeholder="请选择">
                <el-option
                  v-for="item in buildList"
                  :key="item.buildId"
                  :label="item.buildName"
                  :value="item.buildId"
                />
              </el-select> -->
                                <el-select v-model="bottomData.costType" multiple collapse-tags style="width: 200px"
                                    clearable placeholder="请选择" @change="costTypeChange">
                                    <el-option v-for="dict in dict.type.cost_type" :key="dict.value" :value="dict.value"
                                        :label="dict.label"></el-option>
                                </el-select>
                            </el-form-item>
                        </el-col>
                    </el-row>
                    <el-row v-for="(item, index) in bottomData.costList" :key="index">
                        <el-col :span="12">
                            <el-form-item :label="jumpCostType(item.type) + '费用标准(日):'" prop="taskTypeName">
                                <el-input v-model="item.day" style="width: 200px" placeholder="请输入"
                                    @change="setCostDay(item, index)" clearable />
                            </el-form-item>
                        </el-col>
                        <el-col :span="12">
                            <el-form-item :label="jumpCostType(item.type) + '费用标准(月):'" prop="principalName">
                                <el-input v-model="item.month" style="width: 200px" placeholder="请输入"
                                    @change="setCostMonth(item, index)" clearable />
                            </el-form-item>
                        </el-col>
                    </el-row>
                </el-form>
                <div class="submit_bottom">
                    <el-form ref="form" :model="bottomBottomData" label-width="100px">
                        <el-row>
                            <el-col :span="16">
                                <el-form-item label="区域：" prop="areaType">
                                    <el-select v-model="bottomBottomData.areaType"
                                        style="width: 200px; margin-right: 20px" filterable clearable
                                        @change="togetLevelData" placeholder="请选择">
                                        <el-option v-for="item in bottomAreaList" :key="item.dictValue"
                                            :label="item.dictLabel" :value="item.dictValue" />
                                    </el-select>
                                    <el-select v-model="bottomBottomData.areaValue" style="width: 200px" filterable
                                        clearable placeholder="请选择">
                                        <el-option v-for="item in bottomLevelList" :key="item.k" :label="item.v"
                                            :value="item.k" />
                                    </el-select>
                                </el-form-item>
                            </el-col>
                            <el-col :span="8">
                                <el-form-item>
                                    <el-button type="primary" icon="el-icon-search" @click="dialogSearch" size="mini">{{
                                        $t('search') }}</el-button>
                                    <el-button icon="el-icon-refresh" size="mini" @click="dialogResetFields">{{
                                        $t('reset')
                                        }}</el-button>
                                </el-form-item>
                            </el-col>
                        </el-row>
                    </el-form>
                    <sysTable :data="bottomBottomTableData" :columns="bottomBottomColumns"
                        :curr-page="bottomBottomData.pageNum" :total-page="bottomBottomTotal"
                        :page-size="bottomBottomData.pageSize" :showPagination="false">
                        <template #dateType="scope">
                            <div>{{ scope.scope.row.dateType == 1 ? '日' : '月' }}</div>
                        </template>
                    </sysTable>
                </div>
                <div slot="footer" class="dialog-footer">
                    <el-button type="primary" @click="bottomSubmitForm">提 交</el-button>
                    <el-button @click="bottomCancel">取 消</el-button>
                </div>
            </el-dialog>
        </el-card>
    </div>
</template>

<script>
import Ntitle from '../components/Title';
import sysTable from '../components/SysTable';
import { unitPriceSet, unitPriceSetRecord, putUnitPriceSet, electricitySelect, priceEcho } from '../api/energy/energyCostsSet';
import { getbuildingList, getFloorList, getWorkShopList } from '../api/energy/equipmentEnergy';
import { getPurchaseList, getPurchaseDeviceList, getAeeaList, getSecondLevelList, getDialogBottomList, getPurchaseDeviceDetail, getPurchaseDeviceEdit } from '../api/energy/saveMoney';
export default {
    name: 'energyCostsSet',
    components: {
        Ntitle,
        sysTable,
    },
    dicts: ['cost_type'],
    data() {
        return {
            setSerach: {
                pageNum: 1,
                pageSize: 10,
            },

            options: [],
            setTableData: [],
            setDataTotal: 0,
            setTableColumns: [
                {
                    label: '时间',
                    prop: 'datetypess',
                    minWidth: '180',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: '采购费(元)',
                    prop: 'month',
                    minWidth: '180',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: '操作',
                    prop: 'operation',
                    minWidth: '90',
                    fixed: 'right',
                    align: 'center',
                },
            ],
            searchData: {
                pageNum: 1,
                pageSize: 10,
                name: '',
                buildingId: '',
                workshopIds: [],
                floor: '',
            },

            tableColumns: [
                {
                    label: '设备编号',
                    prop: 'serialNumber',
                    minWidth: '220',
                    align: 'center',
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
                    prop: 'shopName',
                    width: '180',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: '费用标准(日)',
                    prop: 'day',
                    width: '180',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: '费用标准(月)',
                    prop: 'month',
                    width: '180',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: '操作',
                    prop: 'operation',
                    minWidth: '90',
                    fixed: 'right',
                    align: 'center',
                },
            ],
            open: false,
            title: '采购省钱设定',
            form: {
                list: [],
            },
            listBackup: [],
            // 页面新增数据
            buildList: [],
            floorList: [],
            workShopList: [],
            submitData: {
                buildingId: '',
                floorId: '',
                workshopId: '',
                costTypes: '',
                costType: [],
                serialNumber: '',
                deviceName: '',
                shopName: '',
                costList: [],
            },
            // 页面设备列表请求参数
            bottomQuery: {
                deviceName: '',
                buildingId: '',
                floorId: '',
                workshopId: '',
                pageNum: 1,
                pageSize: 10,
            },
            tableData: [],
            dataTotal: 0,
            // 页面下面设备
            bottomOpen: false,
            bottomData: {
                serialNumber: '',
                deviceName: '',
                shopName: '',
                costType: [],
                costList: [],
            },
            bottomBottomData: {
                areaType: '',
                areaValue: '',
                pageNum: 1,
                pageSize: 10,
            },
            bottomBottomTotal: 0,
            bottomBottomTableData: [],
            bottomBottomColumns: [
                {
                    label: ' ',
                    prop: 'dateType',
                    minWidth: '180',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: '水费',
                    prop: 'waterCost',
                    width: '180',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: '电费',
                    prop: 'electricityCost',
                    width: '180',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: '气费',
                    prop: 'gasCost',
                    width: '180',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: '采购',
                    prop: 'purchaseCost',
                    width: '180',
                    align: 'center',
                    showOverflowTooltip: true,
                },
            ],
            bottomAreaList: [],
            bottomLevelList: [],
            // 查询详情参数
            getDetailQuery: {
                deviceId: '',
                purchaseSign: '', // 1采购 ， 0设备
                workshopId: '',
            },
            previousCostType: [],
        };
    },
    mounted() {
        this.getUnitPriceSet();
        this.getUnitPriceSetRecord();
        // this.getSelectList()
        this.getbuildingList();
    },
    methods: {
        getSelectList() {
            electricitySelect({ cId: 2 }).then((res) => {
                console.log(res, '电类下拉');
                res.data.map((item) => {
                    item.label = item.date;
                    item.value = item.count;
                });
                this.options = res.data;
            });
        },
        getUnitPriceSet() {
            getPurchaseList(this.setSerach).then((response) => {
                response.data.map((item) => {
                    if(item){
                        item.datetypess = '月';
                    }
                });
                this.setTableData = response.data || [];
                this.setDataTotal = this.setTableData.length;
            });
        },
        getUnitPriceSetRecord() {
            getPurchaseDeviceList(this.bottomQuery).then((response) => {
                const res = response.data;
                console.log(res, 'bottom列表');
                this.tableData = res.list || [];
                this.dataTotal = res.total;
            });
        },
        sizeChange(val) {
            this.bottomQuery.pageSize = val;
            this.getUnitPriceSetRecord();
        },
        currentChange(val) {
            this.bottomQuery.pageNum = val;
            this.getUnitPriceSetRecord();
        },
        toDetail(val) {
            console.log(val, '数据33');
            // this.submitData = JSON.parse(JSON.stringify(val))
            this.open = true;
            this.getAeeaList();
            this.getDialogBottomList();
        },
        toDeviceEdit(val) {
            console.log(val, '设备编辑');
            this.getDetailQuery.purchaseSign = 0;
            this.getDetailQuery.deviceId = val.deviceId;
            getPurchaseDeviceDetail(this.getDetailQuery).then((res) => {
                this.bottomOpen = true;
                this.bottomData = res.data || {};
                console.log(this.bottomData, '处理之后的详情数据');
                this.getAeeaList();
                this.getDialogBottomList();
            });
        },
        jumpType(val, type) {
            console.log(val, '3333');
            switch (val) {
                case 4:
                    return 'compressedAir';
                case 5:
                    return type ? '燃气' : 'naturalGas';
                case 6:
                    return 'steam';
                case 7:
                    return type ? '尖电' : 'spikesPrice';
                case 8:
                    return type ? '峰电' : 'peaksPrice';
                case 9:
                    return type ? '平电' : 'parityPrice';
                case 10:
                    return type ? '谷电' : 'lowEbbPrice';
                case 11:
                    return 'airHeat';
                case 2:
                    return 'softeningType';
            }
        },
        // 取消按钮
        cancel() {
            console.log('2222');
            this.open = false;
            this.submitData = {
                buildingId: '',
                floorId: '',
                workshopId: '',
                costTypes: '',
                costType: [],
                serialNumber: '',
                deviceName: '',
                shopName: '',
                costList: [],
            };
            this.form.list = this.listBackup;
            this.bottomBottomTableData = [];
            this.bottomBottomData = {
                areaType: '',
                areaValue: '',
                pageNum: 1,
                pageSize: 10,
            };
        },
        submitForm() {
            const obj = JSON.parse(JSON.stringify(this.submitData));
            obj.purchaseSign = 1;
            obj.costList[0].type = obj.costTypes;
            obj.costType.push(obj.costTypes);
            getPurchaseDeviceEdit(obj).then((res) => {
                this.$message.success(res.msg);
                this.cancel();
                this.setSerach.pageNum = 1;
                this.getUnitPriceSet();
            });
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
                console.log(res, '楼层列表');
                this.floorList = res.data || [];
            });
        },
        getWorkShopList(val) {
            const obj = {
                buildingId: val,
            };
            getWorkShopList(obj).then((res) => {
                console.log(res.data, '3333');
                this.workShopList = res.data || [];
            });
        },
        buildChange(val) {
            this.workShopList = [];
            this.deviceList = [];
            this.floorList = [];
            this.searchData.floor = null;
            this.searchData.workshopIds = [];
            if (val) {
                this.getFloorList(val);
            }
        },
        floorChange(val) {
            console.log(val, '变化数据');
            this.workShopList = [];
            this.deviceList = [];
            this.searchData.workshopIds = [];
            if (val) {
                this.getWorkShopList(val);
            }
        },
        workShopChange(val) {
            console.log(val, '2', this.submitData, '数据333');
            this.getDetailQuery = {
                deviceId: '',
                purchaseSign: 1, // 1采购 ， 0设备
                workshopId: this.submitData.workshopId,
            };
            getPurchaseDeviceDetail(this.getDetailQuery).then((res) => {
                if (res.data) {
                    this.submitData.costList.push({
                        dateType: '',
                        day: res.data.day,
                        month: res.data.month,
                        shopName: '',
                        type: '',
                    });
                } else {
                    this.submitData.costList.push({
                        dateType: '',
                        day: '',
                        month: '',
                        shopName: '',
                        type: '',
                    });
                }
            });
        },
        bottomSubmitForm() {
            console.log(this.bottomData, '数据332211');
            const obj = JSON.parse(JSON.stringify(this.bottomData));
            obj.purchaseSign = 0;
            getPurchaseDeviceEdit(obj).then((res) => {
                console.log(res, '编辑');
                this.$message.success(res.msg);
                this.bottomCancel();
                this.bottomQuery.pageNum = 1;
                this.getUnitPriceSetRecord();
            });
        },
        bottomCancel() {
            this.bottomOpen = false;
            this.bottomBottomData = {
                areaType: '',
                areaValue: '',
                pageNum: 1,
                pageSize: 10,
            };
            this.bottomData = {
                serialNumber: '',
                deviceName: '',
                shopName: '',
                costType: [],
                costList: [],
            };
            this.bottomBottomTableData = [];
        },

        costTypeChange(val) {
            console.log(val, '332211');
            if (val.length == 0) {
                this.bottomData.costList = [];
            } else {
                if (this.previousCostType.length > val) {
                    const indexList = val.map((item) => {
                        let indexs = this.previousCostType.findIndex((ite) => ite.type == item);
                        if (indexs == -1) {
                            return item;
                        }
                    });
                    console.log(indexList, '332211312312');
                } else {
                    val.map((item) => {
                        console.log(this.bottomData, '332211');
                        let indexs = this.bottomData.costList.findIndex((ite) => ite.type == item);
                        if (indexs == -1) {
                            this.bottomData.costList.push({
                                dateType: '',
                                day: '',
                                month: '',
                                shopName: '',
                                type: item,
                            });
                        }
                    });
                }
            }

            console.log(this.bottomData.costList, '处理之后的数据');
        },

        setCostDay(val, index) {
            val.dateType = '1';
            val.month = (val.day - 0) * this.jumpNowMonthDay();
            this.$set(this.bottomData.costList, index, val);
        },

        setCostMonth(val, index) {
            val.dateType = '2';
            console.log();
            val.day = (val.month - 0) / this.jumpNowMonthDay();
            this.$set(this.bottomData.costList, index, val);
        },

        setCostDay2(val, index) {
            val.dateType = '1';
            val.month = (val.day - 0) * this.jumpNowMonthDay();
            this.$set(this.submitData.costList, index, val);
        },

        setCostMonth2(val, index) {
            val.dateType = '2';
            console.log();
            val.day = (val.month - 0) / this.jumpNowMonthDay();
            this.$set(this.submitData.costList, index, val);
        },

        jumpCostType(val) {
            switch (val) {
                case '1':
                    return '水';
                case '2':
                    return '电';
                case '3':
                    return '气';
                case '4':
                    return '其他';
            }
        },
        jumpNowMonthDay() {
            let date = new Date();
            date.setMonth(date.getMonth() + 1); // 先设置为下个月
            date.setDate(0); // 再置0，变成当前月最后一天
            console.log(date.getDate()); // 当前月最后一天即当前月拥有的天数
            return date.getDate();
        },
        // 获取
        getDialogBottomList() {
            getDialogBottomList(this.bottomBottomData).then((res) => {
                this.bottomBottomTableData = res.data || [];
                this.bottomBottomTotal = this.bottomBottomTableData.length || 0;
            });
        },
        dialogSearch() {
            this.getDialogBottomList();
        },
        dialogResetFields() {
            this.bottomBottomData = {
                areaType: '',
                areaValue: '',
                pageNum: 1,
                pageSize: 10,
            };
            this.getDialogBottomList();
        },
        getAeeaList() {
            getAeeaList().then((res) => {
                this.bottomAreaList = res.rows || [];
            });
        },
        togetLevelData(val) {
            const obj = {
                areaType: val,
            };
            getSecondLevelList(obj).then((res) => {
                this.bottomLevelList = res.data || [];
            });
        },
    },
};
</script>

<style lang="scss" scoped>
.common_page {
    height: 100%;
    background: #f3f4f5;
}

.main_content {
    width: 100%;
    height: 100%;
    // background: #fff;
    padding: 20px;

    .main_content_head {
        background: #fff;
        margin-bottom: 30px;
        padding: 16px;
    }

    .main_content_bottom {
        background: #fff;
        padding: 16px;
    }
}

.set_dialog {
    ::v-deep .el-dialog {
        .el-dialog__body {
            // padding: 0px 20px !important;
            // padding-top: 10px;
        }
    }

    .submit_bottom {
        border-top: 1px solid #eee;
        padding-top: 20px;
    }
}

.dialog_content_top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-top: 20px;
    margin-bottom: 20px;

    .dialog_top_item {
        display: flex;
        align-items: center;
    }
}

.dialog_content_bottom {
    height: 480px;
    display: flex;
    flex-direction: column;
    flex-wrap: wrap;

    .single_bottom_data {
        margin-bottom: 15px;
    }
}
</style>
