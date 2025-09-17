<template>
    <div class="common_page main_content">
        <el-card class="main-card" shadow="never">
            <div class="common_titless alone_title">备件台账</div>
            <div class="common_line"></div>

            <el-row class="search mb20" type="flex" justify="space-between">
                <el-col :span="12">
                    <el-button type="primary" size="mini" v-hasPermi="['spareParts:spareParts:add']" icon="el-icon-plus"
                        @click="sparePartsAdd" :loading="buttonLoading">{{ $t('add') }}</el-button>
                    <el-button type="primary" size="mini" v-hasPermi="['spareParts:spareParts:add']"
                        :disabled="selectionRows.length !== 1" @click="sparePartsOut"
                        :loading="buttonLoading">出库</el-button>
                    <el-button type="primary" size="mini" v-hasPermi="['spareParts:spareParts:add']"
                        :disabled="selectionRows.length !== 1" @click="sparePartsIn"
                        :loading="buttonLoading">入库</el-button>
                </el-col>
                <el-col :span="6" class="search-btns">
                    <el-input placeholder="请输入内容" v-model="searchData.partNumber">
                        <el-button slot="append" icon="el-icon-search" @click="search"></el-button>
                    </el-input>
                </el-col>
            </el-row>

            <div class="page_content_bottom">
                <sysTable ref="partTable" :data="setTableData" :columns="setTableColumns1"
                    :curr-page="searchData.pageNum" :total-page="pageTotal" :page-size="searchData.pageSize"
                    @sizeChange="sizeChange" @currentChange="currentChange" @row-click="rowClick"
                    @selection-change="selectionLineChangeHandle" highlight-current-row>
                    <template #operation="scope">
                        <!--<el-button v-hasPermi="['spareParts:spareParts:out']" type="text" class="ope_btn"
                                       @click="sparePartsOut(scope.scope.row)">出库
                            </el-button>
                            <el-button v-hasPermi="['spareParts:spareParts:in']" type="text" class="ope_btn"
                                       @click="sparePartsIn(scope.scope.row)">入库
                            </el-button>-->
                        <el-button v-hasPermi="['spareParts:spareParts:detail']" type="primary" plain
                            style="padding: 5px" size="small" icon="el-icon-view"
                            @click="sparePartsDetail(scope.scope.row)">详情</el-button>
                    </template>
                </sysTable>
            </div>
        </el-card>

        <el-dialog :title="addOrEditTitle" :visible.sync="addOrEditDialog" width="748px" @close="sparePartsAddCancel"
            append-to-body>
            <el-form ref="form" :model="formData" label-width="80px">
                <el-row>
                    <el-col :span="12">
                        <el-form-item label="备件编号" prop="partNumber">
                            <el-input v-model="formData.partNumber" placeholder="请输入" style="width: 265px" />
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="备件名称" prop="partName">
                            <el-input v-model="formData.partName" placeholder="请输入" style="width: 265px" />
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="备件品牌" prop="brand">
                            <el-input v-model="formData.brand" placeholder="请输入" style="width: 265px" />
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="备件型号" prop="model">
                            <el-input v-model="formData.model" placeholder="请输入" style="width: 265px" />
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="12">
                        <el-form-item label="备件规格" prop="specification">
                            <el-input v-model="formData.specification" placeholder="请输入" style="width: 265px" />
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="所属设备" prop="equipmentId">
                            <el-select v-model="formData.equipmentId" clearable style="width: 265px" placeholder="请选择">
                                <el-option v-for="item in equipmentList" :key="item.id" :label="item.name"
                                    :value="item.id" />
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="所属工艺" prop="processId">
                            <el-select v-model="formData.processId" clearable style="width: 265px" placeholder="请选择">
                                <el-option v-for="item in technologyList" :key="item.id" :label="item.number"
                                    :value="item.id" />
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="所属系统" prop="systemId">
                            <el-select v-model="formData.systemId" clearable style="width: 265px" placeholder="请选择">
                                <el-option v-for="item in systemList" :key="item.id" :label="item.name"
                                    :value="item.id" />
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="库存数量" prop="stockQuantity">
                            <el-input v-model="formData.stockQuantity" placeholder="请输入" style="width: 265px" />
                        </el-form-item>
                    </el-col>
                </el-row>
            </el-form>

            <div slot="footer" class="dialog-footer">
                <el-button @click="sparePartsAddCancel">取 消</el-button>
                <el-button type="primary" @click="sparePartsAddSubmit">提 交</el-button>
            </div>
        </el-dialog>
        <el-dialog :title="outOrInTitle" class="outLibrary_dialog" :visible.sync="outLibraryDialog" width="400px"
            @close="outCancel" append-to-body>
            <el-form ref="form" :model="outLibraryData" label-width="90px">
                <div class="dialog_content">
                    <div class="dialog_content_title">{{ outLibraryData.inventoryNumber || '-' }}</div>
                    <el-row>
                        <el-col :span="24">
                            <el-form-item label="备件名称:">
                                <div>{{ outLibraryData.partName || '-' }}</div>
                            </el-form-item>
                        </el-col>
                        <el-col :span="24">
                            <el-form-item label="型号:">
                                <div>{{ outLibraryData.model || '-' }}</div>
                            </el-form-item>
                        </el-col>
                        <el-col :span="24">
                            <el-form-item label="品牌:">
                                <div>{{ outLibraryData.brand || '-' }}</div>
                            </el-form-item>
                        </el-col>
                    </el-row>
                </div>
                <el-row>
                    <el-col :span="24">
                        <el-form-item :label="outOrInTitles" prop="quantity">
                            <el-input v-model="outLibraryData.quantity" type="number" placeholder="请输入"
                                style="width: 265px" />
                        </el-form-item>
                    </el-col>
                    <el-col :span="24">
                        <el-form-item label="关联订单号" prop="name">
                            <div class="common_form_item">
                                <el-select v-model="outLibraryData.relatedOrderType" clearable style="width: 100px"
                                    placeholder="请选择">
                                    <el-option v-for="item in correlationOrder" :key="item.id" :label="item.name"
                                        :value="item.id" />
                                </el-select>
                                <el-input v-model="outLibraryData.relatedOrderNo" placeholder="请输入"
                                    style="width: 155px; margin-left: 10px" />
                            </div>
                        </el-form-item>
                    </el-col>
                </el-row>
            </el-form>

            <div slot="footer" class="dialog-footer">
                <el-button @click="outCancel">取 消</el-button>
                <el-button type="primary" @click="outSubmitForm">提 交</el-button>
            </div>
        </el-dialog>
    </div>
</template>

<script>
import { getSparePartsList, getSystemList, getSparePartsDetail, getTechnologyList, addSpareParts, editSpareParts, delSpareParts, generateNum, outOrInLibrary } from '../api/maintain/spareParts';
import { getComboBoxLinkage, getMaintenanceOrder } from '../api/maintain/index';
import sysTable from '../components/SysTable';
import Title from '../components/Title';

export default {
    name: 'equipmentEnergy',
    components: {
        sysTable,
        Title,
    },
    props: {
        taskType: {
            type: String,
            default: '',
        },
        device: {
            type: Object,
            default(){
                return {};
            }
        },
    },
    data() {
        return {
            searchData: {
                pageSize: 10,
                pageNum: 1,
                partNumber: '',
                partName: '',
                lastInTime: '',
                lastOutTime: '',
                date: [],
            },
            setTableData: [],
            pageTotal: 0,
            buildList: [],
            setTableColumns1: [
                {
                    type: 'selection',
                },
                {
                    label: '备件编号',
                    prop: 'partNumber',
                    minWidth: '180',
                    align: 'center',
                    fixed: 'left',
                    showOverflowTooltip: true,
                },
                {
                    label: '备件名称',
                    prop: 'partName',
                    width: '180',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: '型号',
                    prop: 'model',
                    width: '180',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: '规格',
                    prop: 'specification',
                    width: '180',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: '品牌',
                    prop: 'brand',
                    width: '180',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                // {
                //   label: '所属工艺',
                //   prop: 'processName',
                //   width: '180',
                //   align: 'center',
                //   showOverflowTooltip: true
                // },
                // {
                //     label: '所属设备',
                //     prop: 'equipmentName',
                //     width: '180',
                //     align: 'center',
                //     showOverflowTooltip: true
                // },
                {
                    label: '备件数量',
                    prop: 'stockQuantity',
                    width: '180',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: '最后一次入库时间',
                    prop: 'lastInTime',
                    width: '220',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: '最后一次出库时间',
                    prop: 'lastOutTime',
                    width: '180',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: '操作',
                    prop: 'operation',
                    minWidth: '120',
                    fixed: 'right',
                    align: 'center',
                },
            ],
            buttonLoading: false,
            formData: {
                partNumber: '',
                partName: '',
                brand: '',
                model: '',
                specification: '',
                equipmentId: '',
                processId: '',
                systemId: '',
                stockQuantity: '',
            },
            outLibraryData: {
                inventoryNumber: '',
                itemType: 1,
                itemId: '',
                type: '',
                quantity: '',
                relatedOrderType: '',
                relatedOrderNo: '',
                partName: '',
                model: '',
                brand: '',
            },
            outOrInTitle: '入库',
            outOrInTitles: '入库数量',
            equipmentList: [],
            systemList: [],
            technologyList: [],
            correlationOrder: [], // 关联订单号
            // 备品备件
            addOrEditTitle: '新增',
            addOrEditDialog: false,
            outLibraryDialog: false,
            selectionRows: [],
        };
    },
    mounted() {
        if (this.device && this.device.deviceId) {
            this.searchData.equipmentId = this.device.deviceId;
        }
        this.getPageList();
        this.getEquipmentList();
        // this.getTechnologyList();
        this.getSystemList();
        // this.getMaintenanceOrder();
    },
    methods: {
        search() {
            this.buttonLoading = true;
            this.searchData.pageNum = 1;
            this.getPageList();
        },
        resetFields() {
            this.searchData = {
                pageSize: 10,
                pageNum: 1,
                orderNumber: '',
                batchNumber: '',
                person: '',
            };
            this.search();
        },
        sizeChange(val) {
            this.searchData.pageSize = val;
            this.getPageList();
        },
        rowClick(row) {
            this.$refs.partTable.$refs.table.clearSelection();
            this.$refs.partTable.$refs.table.toggleRowSelection(row);
        },
        // methods 添加方法
        selectionLineChangeHandle(val) {
            this.selectionRows = val; //通过这个变量获取保存的信息
        },
        currentChange(val) {
            this.searchData.pageNum = val;
            this.getPageList();
        },
        getPageList() {
            getSparePartsList(this.searchData)
                .then((res) => {
                    console.log(res, '322');
                    this.setTableData = res.data.list || [];
                    this.pageTotal = res.data.total || 0;
                    this.buttonLoading = false;
                })
                .finally(() => {
                    this.buttonLoading = false;
                });
        },
        dateChange(val) {
            if (val && val.length > 0) {
                this.searchData.lastInTime = val[0];
                this.searchData.lastOutTime = val[1];
            }
        },
        jumpState(val) {
            switch (val) {
                case 1:
                    return '使用中';
                case 2:
                    return '已结束';
                case 3:
                    return '未开始';
                default:
                    return '-';
            }
        },
        jumpClass(val) {
            switch (val) {
                case 1:
                    return 'waits';
                case 2:
                    return 'processs';
                case 3:
                    return 'completes';
                default:
                    return '-';
            }
        },
        handleClick(val) {
            console.log(val, '33');
        },
        // 备品备件
        sparePartsAdd() {
            this.$router.push(`/device-maintain/parts-add?id=0`);
        },
        sparePartsEdit(val) {
            getSparePartsDetail(val.id).then((res) => {
                this.formData = res.data || {};
                this.addOrEditTitle = '编辑';
                this.addOrEditDialog = true;
            });
        },

        sparePartsOut() {
            const val = this.selectionRows[0];
            const obj = {
                inOrOutType: '2',
            };
            generateNum(obj).then((res) => {
                this.outLibraryData.inventoryNumber = val.partNumber;
                this.outLibraryData.itemId = val.id;
                this.outLibraryData.type = '2';
                this.outLibraryData.partName = val.partName;
                this.outLibraryData.model = val.model;
                this.outLibraryData.brand = val.brand;
                this.outOrInTitle = '出库';
                this.outOrInTitles = '出库数量';
                this.outLibraryDialog = true;
            });
        },
        sparePartsIn() {
            const val = this.selectionRows[0];
            const obj = {
                inOrOutType: '1',
            };
            generateNum(obj).then((res) => {
                this.outLibraryData.inventoryNumber = val.partNumber;
                this.outLibraryData.itemId = val.id;
                this.outLibraryData.type = '1';
                this.outLibraryData.partName = val.partName;
                this.outLibraryData.model = val.model;
                this.outLibraryData.brand = val.brand;
                this.outOrInTitle = '入库';
                this.outOrInTitles = '入库数量';
                this.outLibraryDialog = true;
            });
        },
        outCancel() {
            this.outLibraryDialog = false;
            this.outLibraryData = {
                inventoryNumber: '',
                itemType: 1,
                itemId: '',
                type: '',
                quantity: '',
                relatedOrderType: '',
                relatedOrderNo: '',
                partName: '',
                model: '',
                brand: '',
            };
        },
        outSubmitForm() {
            outOrInLibrary(this.outLibraryData).then((res) => {
                if (res.code == 200) {
                    this.$message({
                        message: '操作成功',
                        type: 'success',
                    });
                    this.outCancel();
                    this.search();
                }
            });
        },
        sparePartsDetail(val) {
            this.$router.push(`/device-maintain/parts-detail?id=${val.id}`);
        },
        sparePartsAddCancel() {
            this.addOrEditDialog = false;
            this.formData = {
                partNumber: '',
                partName: '',
                brand: '',
                model: '',
                specification: '',
                equipmentId: '',
                processId: '',
                systemId: '',
                stockQuantity: '',
            };
        },
        sparePartsAddSubmit() {
            if (this.addOrEditTitle == '新增') {
                addSpareParts(this.formData).then((res) => {
                    if (res.code == 200) {
                        this.sparePartsAddCancel();
                        this.searchData.pageNum = 1;
                        this.getPageList();
                    }
                });
            } else {
                editSpareParts(this.formData).then((res) => {
                    if (res.code == 200) {
                        this.sparePartsAddCancel();
                        this.searchData.pageNum = 1;
                        this.getPageList();
                    }
                });
            }
        },
        getSystemList() {
            getSystemList().then((res) => {
                this.systemList = res.data || [];
            });
        },
        getTechnologyList() {
            getTechnologyList().then((res) => {
                this.technologyList = res.data.list || [];
            });
        },
        getEquipmentList() {
            const obj = {
                type: 3,
            };
            getComboBoxLinkage(obj).then((res) => {
                this.equipmentList = res.data || [];
            });
        },
        getMaintenanceOrder() {
            const obj = {
                type: '',
            };
            getMaintenanceOrder(obj).then((res) => {
                this.correlationOrder = res.data || [];
            });
        },
    },
};
</script>

<style lang="scss" scoped>
.common_page {
    height: 100%;
    width: 100%;
    overflow: unset !important;
}

.main_content {
    .search {
        align-items: end;
        margin-bottom: 20px;

        .search-btns {}
    }
}

.common_line {
    margin: 20px 0;
    height: 1px;
    background: rgba(0, 0, 0, 0.08);
}

::v-deep.el-card {
    border-radius: 8px;
}

.page_content {
    background: #fff;
    padding-bottom: 30px;
    box-sizing: border-box;
    padding: 20px 20px 30px 20px;
    border-radius: 8px;

    .page_content_head {
        display: flex;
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

.ope_btn {
    min-width: 44px;
    // padding: 0 6px;
    height: 28px;
    line-height: 28px;
    color: #3399ff;
    font-size: 14px;
    background: #ffffff;
    border-radius: 4px 4px 4px 4px;
    border: 1px solid rgba(0, 85, 255, 0.5);
    padding: 0px 6px;
}

.del_btn {
    width: 44px;
    height: 28px;
    background: #ffffff;
    line-height: 28px;
    color: #ff4c4d;
    font-size: 14px;
    border-radius: 4px 4px 4px 4px;
    opacity: 1;
    border: 1px solid rgba(255, 76, 77, 0.5);
    padding: 0px;
}

.processs {
    width: 58px;
    height: 28px;
    line-height: 28px;
    text-align: center;
    background: rgba(255, 119, 51, 0.1);
    border-radius: 4px 4px 4px 4px;
    color: #ff7733;
    font-size: 14px;
    margin: 0 auto;
}

.waits {
    width: 58px;
    height: 28px;
    line-height: 28px;
    text-align: center;
    background: rgba(51, 153, 255, 0.1);
    border-radius: 4px 4px 4px 4px;
    color: #3399ff;
    font-size: 14px;
    margin: 0 auto;
}

.completes {
    width: 58px;
    height: 28px;
    line-height: 28px;
    text-align: center;
    background: rgba(0, 178, 74, 0.1);
    border-radius: 4px 4px 4px 4px;
    color: #00b24a;
    font-size: 14px;
    margin: 0 auto;
}

::v-deep .el-form {
    .el-form-item {
        .el-form-item__content {
            line-height: 32px;
        }
    }
}

::v-deep.el-tabs {
    .el-tabs__nav-scroll {
        .el-tabs__item {
            color: #666666;
        }

        .is-active {
            color: #000000;
        }

        .el-tabs__item:hover {
            color: #000000;
        }
    }
}

.outLibrary_dialog {
    ::v-deep.el-form {
        .el-form-item {
            margin-bottom: 10px;
        }

        .el-form-item:last-of-type {
            // margin-bottom: 0px;
        }
    }
}

.dialog_content {
    background: #f3f4f5;
    width: 100%;
    padding: 10px;
    margin-bottom: 20px;

    .dialog_content_title {
        color: #333;
        font-size: 20px;
        font-weight: bold;
        line-height: 30px;
        margin-bottom: 10px;
    }
}
</style>
