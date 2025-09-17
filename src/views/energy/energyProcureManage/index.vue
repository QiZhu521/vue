<template>
    <div class="common_page">
        <el-card class="main-card" shadow="never">
            <el-form :model="searchData" ref="searchData" :inline="true" label-width="68px"
                style="margin-bottom: -20px">
                <el-form-item :label="$t('index.energy.20250324-10')" prop="date">
                    <el-date-picker v-model="searchData.date" type="daterange" value-format="yyyy-MM-dd"
                        :end-placeholder="$t('index.time.20250324-03')" format="yyyy-MM-dd"
                        :range-separator="$t('index.time.20250324-04')"
                        :start-placeholder="$t('index.time.20250324-02')"></el-date-picker>
                    <el-button style="margin-left: 10px" type="primary" icon="el-icon-search" size="mini"
                        v-hasPermi="['energy:energyProcureManage:query']" @click="getUnitPriceSetRecord">{{ $t('search')
                        }}</el-button>
                </el-form-item>
            </el-form>
        </el-card>
        <el-card class="main-card">
            <div class="card-toolbar mb20">
                <el-button type="primary" size="mini" icon="el-icon-plus"
                    v-hasPermi="['energy:energyProcureManage:add']" @click="addNew">{{ $t('add') }}</el-button>
                <el-tooltip class="item" effect="dark" :content="$t('refresh')" placement="top">
                    <el-button size="mini" circle icon="el-icon-refresh"
                        v-hasPermi="['energy:energyProcureManage:query']" />
                </el-tooltip>
            </div>
            <sysTable :data="tableData" :columns="tableColumns" :curr-page="searchData.currPage" :total-page="dataTotal"
                :page-size="searchData.pageSize" @sizeChange="sizeChange" @currentChange="currentChange">
                <template #operation="scope">
                    <el-button size="small" type="primary" icon="el-icon-edit" plain style="padding: 5px"
                        v-hasPermi="['energy:energyProcureManage:edit']" @click="editData(scope.scope.row)">{{
                            $t('edit') }}</el-button>
                    <el-button size="small" type="danger" icon="el-icon-delete" plain style="padding: 5px"
                        v-hasPermi="['energy:energyProcureManage:remove']" @click="delOne(scope.scope.row)">{{ $t('del')
                        }}</el-button>
                </template>
            </sysTable>
        </el-card>
        <!-- 添加或修改采购数据对话框 -->
        <el-dialog :title="title" :visible.sync="open" width="800px" @close="cancel" append-to-body>
            <el-form ref="form" :model="formData" :rules="rules" label-width="100px">
                <div style="opacity: 0">{{ jumpPrice }}1</div>
                <el-row>
                    <el-col :span="12">
                        <el-form-item :label="$t('index.energy.20250324-29')" prop="type">
                            <el-select v-model="formData.type" :placeholder="$t('pleaseSelect')" clearable
                                style="width: 265px">
                                <el-option v-for="item in energyNameList" :key="item.id" :label="item.number"
                                    :value="item.id" />
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item :label="$t('index.energy.20250324-30')" prop="purchaseNumber">
                            <el-input v-model="formData.purchaseNumber" type="number" :placeholder="$t('pleaseSelect')"
                                style="width: 135px" />
                            <el-select v-model="formData.unit" :placeholder="$t('pleaseSelect')" clearable
                                style="width: 120px; margin-left: 10px">
                                <el-option v-for="item in unitList" :key="item.id" :label="item.name"
                                    :value="item.name" />
                            </el-select>
                            <!-- <el-input v-model="formData.unit" disabled placeholder="请输入单位" style="width:120px;margin-left: 10px;" /> -->
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <!-- <el-col :span="12">
             <el-form-item label="单位" prop="unit">
               <el-input v-model="formData.unit" disabled placeholder="请输入单位" style="width:265px;" />
             </el-form-item>
           </el-col> -->
                    <el-col :span="12">
                        <el-form-item :label="$t('index.energy.20250324-31')" prop="price">
                            <el-input v-model="formData.price" type="number" disabled :placeholder="$t('pleaseSelect')"
                                style="width: 265px" />
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item :label="$t('index.energy.20250324-32')" prop="countPrice">
                            <el-input v-model="formData.countPrice" type="number" :placeholder="$t('pleaseSelect')"
                                style="width: 265px" />
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item :label="$t('index.energy.20250324-2')" prop="buildingId">
                            <el-select v-model="formData.buildingId" clearable :placeholder="$t('pleaseSelect')"
                                @change="getDialogWorkShop" style="width: 265px">
                                <el-option v-for="item in localstorageList" :key="item.id" :label="item.name"
                                    :value="item.id" />
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item :label="$t('index.energy.20250324-33')" prop="workshopId">
                            <el-select v-model="formData.workshopId" clearable :placeholder="$t('pleaseSelect')"
                                style="width: 265px">
                                <el-option v-for="item in workShopList" :key="item.id" :label="item.name"
                                    :value="item.id" />
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item :label="$t('index.energy.20250324-34')" prop="supplierName">
                            <el-input v-model="formData.supplierName" :placeholder="$t('pleaseSelect')"
                                style="width: 265px" />
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item :label="$t('index.energy.20250324-35')" prop="principal">
                            <el-select v-model="formData.principal" filterable clearable
                                :placeholder="$t('pleaseSelect')" style="width: 265px">
                                <el-option v-for="item in maintenancePerson" :key="item.userId" :label="item.nickName"
                                    :value="item.userId" />
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item :label="$t('index.energy.20250324-36')" prop="telephone">
                            <el-input v-model="formData.telephone" :placeholder="$t('pleaseSelect')"
                                style="width: 265px" />
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item :label="$t('index.energy.20250324-37')" prop="purchaseDate">
                            <el-date-picker v-model="formData.purchaseDate" type="month" format="yyyy-MM"
                                value-format="yyyy-MM" style="width: 265px"
                                :placeholder="$t('pleaseSelect')"></el-date-picker>
                        </el-form-item>
                    </el-col>
                </el-row>
            </el-form>

            <div slot="footer" class="dialog-footer">
                <el-button type="primary" @click="submitForm">{{ $t('confirm') }}</el-button>
                <el-button @click="cancel">{{ $t('cancel') }}</el-button>
            </div>
        </el-dialog>
    </div>
</template>

<script>
import sysTable from '../components/SysTable';
import { getComboBoxLinkage } from '../../maintain/api/maintain/index';
import { listUser } from '@/api/system/user';
import { purchaseManage, addPurchaseManage, putPurchaseManage, delPurchaseManage, getPurchaseManageNameList } from '../api/energy/energyProcureManage';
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
            },
            tableData: [],
            dataTotal: 0,
            tableColumns: [
                {
                    label: this.$t('index.energy.20250324-29'),
                    prop: 'typeName',
                    minWidth: '200',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: this.$t('index.energy.20250324-30'),
                    prop: 'purchaseNumber',
                    width: '180',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: this.$t('index.energy.20250324-31'),
                    prop: 'unit',
                    width: '180',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: this.$t('index.energy.20250324-38'),
                    prop: 'price',
                    width: '180',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: this.$t('index.energy.20250324-39'),
                    prop: 'countPrice',
                    width: '150',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: this.$t('index.energy.20250324-37'),
                    prop: 'purchaseDate',
                    width: '200',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: this.$t('index.energy.20250324-34'),
                    prop: 'supplierName',
                    width: '180',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: this.$t('opation'),
                    prop: 'operation',
                    width: '150',
                    fixed: 'right',
                    align: 'center',
                },
            ],
            falling: require('../images/falling.png'),
            rising: require('../images/rising.png'),
            title: '新增',
            open: false,
            formData: {
                unit: '',
                buildingId: '',
                workshopId: '',
                principal: '',
            },
            energyNameList: [],
            localstorageList: [],
            workShopList: [],
            maintenancePerson: [],
            unitList: [
                {
                    id: 1,
                    name: '立方米',
                },
                {
                    id: 2,
                    name: '千瓦时',
                },
            ],
            rules: {
                type: [
                    { required: true, message: "请选择", trigger: 'blur' },
                ],
                purchaseNumber: [
                    { required: true, message: "请选择", trigger: 'blur' },
                ],
                countPrice: [
                    { required: true, message: "请选择", trigger: 'blur' },
                ],
                buildingId: [
                    { required: true, message: "请选择", trigger: 'blur' },
                ],
                workshopId: [
                    { required: true, message: "请选择", trigger: 'blur' },
                ],
                purchaseDate: [
                    { required: true, message: "请选择", trigger: 'blur' },
                ],
                principal: [
                    { required: true, message: "请选择", trigger: 'blur' },
                ]
            }
        };
    },
    computed: {
        jumpPrice() {
            if (this.formData.purchaseNumber && this.formData.countPrice) {
                const purchaseNumber = JSON.parse(JSON.stringify(this.formData.purchaseNumber - 0));
                const countPrice = JSON.parse(JSON.stringify(this.formData.countPrice));
                this.formData.price = countPrice / purchaseNumber || '';
                return countPrice / purchaseNumber || '';
            }
        },
    },
    mounted() {
        this.getUnitPriceSetRecord();
        this.getPurchaseManageNameList();
        this.getlocalstorage();
        this.userList();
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
        addNew() {
            this.title = this.$t('add');
            this.open = true;
        },
        editData(val) {
            this.title = this.$t('edit');
            this.open = true;
            this.formData = JSON.parse(JSON.stringify(val));
            this.formData.principal = this.formData.principal - 0;
            this.getDialogWorkShop(this.formData.buildingId, true);

            console.log(this.formData, '详情数据');
        },
        delOne(val) {
            this.$confirm('此操作将永久删除该条数据, 是否继续?', '提示', {
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                type: 'warning',
            })
                .then(() => {
                    const obj = {
                        id: val.id,
                    };
                    delPurchaseManage(obj).then((res) => {
                        this.open = false;
                        this.formData = {
                            unit: '',
                            buildingId: '',
                            workshopId: '',
                            principal: '',
                        };
                        this.currentChange(1);
                        this.$message({
                            type: 'success',
                            message: '删除成功!',
                        });
                    });
                })
                .catch(() => {
                    this.$message({
                        type: 'info',
                        message: '已取消删除',
                    });
                });
        },
        submitForm() {
            this.$refs.form.validate((valid) => {
                if (!valid) return;
                if (this.title == this.$t('add')) {
                    addPurchaseManage(this.formData).then((res) => {
                        this.$message({
                            type: 'success',
                            message: '新增成功!',
                        });
                        this.open = false;
                        this.formData = {
                            unit: '',
                            buildingId: '',
                            workshopId: '',
                            principal: '',
                        };
                        this.currentChange(1);
                    });
                } else {
                    putPurchaseManage(this.formData).then((res) => {
                        this.$message({
                            type: 'success',
                            message: '编辑成功!',
                        });
                        this.open = false;
                        this.formData = {
                            unit: '',
                            buildingId: '',
                            workshopId: '',
                            principal: '',
                        };
                        this.currentChange(1);
                    });
                }
            });
        },
        cancel() {
            this.open = false;
            this.formData = {
                unit: '',
                buildingId: '',
                workshopId: '',
                principal: '',
            };
        },
        getPurchaseManageNameList() {
            getPurchaseManageNameList().then((res) => {
                this.energyNameList = res.data || [];
            });
        },
        getlocalstorage() {
            const obj = {
                type: 1,
            };
            getComboBoxLinkage(obj).then((res) => {
                this.localstorageList = res.data || [];
            });
        },
        getDialogWorkShop(val, isClear) {
            if (!isClear) {
                this.formData.workshopId = '';
            }
            const obj = {
                type: 2,
                k: val,
            };
            getComboBoxLinkage(obj).then((res) => {
                this.workShopList = res.data || [];
            });
        },
        userList() {
            listUser().then((res) => {
                this.maintenancePerson = res.rows || [];
            });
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

::v-deep.el-form {
    .el-form-item {
        .el-form-item__content {
            line-height: 32px;
        }
    }
}
</style>
