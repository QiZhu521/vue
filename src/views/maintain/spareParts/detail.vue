<template>
    <div class="common_page">
        <div ref="mainContent" class="main_content">
            <el-card :body-style="{ padding: '0px' }" style="margin-bottom: 10px; border: 0">
                <div class="top">
                    <div class="top-title">
                        <div class="title">
                            <img height="50" src="../images/parts.svg" width="50" />
                            <span>备件名称</span>
                        </div>
                        <div class="oper-btn">
                            <el-button plain type="primary" @click="sparePartsOut">出库</el-button>
                            <el-button plain type="primary" @click="sparePartsIn">入库</el-button>
                        </div>
                    </div>
                    <div class="top-content">
                        <div class="item">
                            <div class="item-label">创建人：{{ formData.createName }}</div>
                            <div class="item-text">创建时间：{{ formData.createTime }}</div>
                        </div>
                        <div class="item">
                            <div class="item-label">更新人：{{ formData.updateName }}</div>
                            <div class="item-text">更新时间：{{ formData.updateTime }}</div>
                        </div>
                    </div>
                    <div class="common_line"></div>
                    <div class="top-tabs">
                        <el-tabs v-model="activeName" @tab-click="handleTabClick">
                            <el-tab-pane label="备件信息" name="bjxx"></el-tab-pane>
                            <el-tab-pane label="库存信息" name="kcxx"></el-tab-pane>
                            <el-tab-pane label="出库明细" name="ckmx"></el-tab-pane>
                            <el-tab-pane label="入库明细" name="rkmx"></el-tab-pane>
                            <el-tab-pane label="关联设备" name="glsb"></el-tab-pane>
                            <el-tab-pane label="备件图片" name="bjtp"></el-tab-pane>
                        </el-tabs>
                    </div>
                </div>
            </el-card>

            <el-card v-if="activeName == 'bjxx'" style="margin-bottom: 10px">
                <div class="common_titless alone_title">
                    <span>备件信息</span>
                    <div class="btns">
                        <el-button v-if="!bjxxEdit" type="primary" @click="bjxxEditClick">修改</el-button>
                        <el-button v-if="bjxxEdit" @click="bjxxCencelClick">取消</el-button>
                        <el-button v-if="bjxxEdit" type="success" @click="bjxxSaveClick">保存</el-button>
                    </div>
                </div>
                <div class="common_line"></div>
                <el-form ref="queryForm" :model="formData" label-width="150px">
                    <el-row>
                        <el-col :span="12">
                            <el-form-item label="备件编码:" prop="partNumber">
                                <el-input v-if="bjxxEdit" v-model="formData.partNumber"></el-input>
                                <div v-else class="detail_info">{{ formData.partNumber || '-' }}</div>
                            </el-form-item>
                        </el-col>
                        <el-col :span="12">
                            <el-form-item label="备件名称:" prop="partName">
                                <el-input v-if="bjxxEdit" v-model="formData.partName"></el-input>
                                <div v-else class="detail_info">{{ formData.partName || '-' }}</div>
                            </el-form-item>
                        </el-col>
                        <el-col :span="12">
                            <el-form-item label="规格型号:" prop="model">
                                <el-input v-if="bjxxEdit" v-model="formData.model"></el-input>
                                <div v-else class="detail_info">{{ formData.model || '-' }}</div>
                            </el-form-item>
                        </el-col>
                        <el-col :span="12">
                            <el-form-item label="备品类型:" prop="partType">
                                <el-input v-if="bjxxEdit" v-model="formData.partType"></el-input>
                                <div v-else class="detail_info">{{ formData.partType || '-' }}</div>
                            </el-form-item>
                        </el-col>
                        <el-col :span="12">
                            <el-form-item label="备件单位:" prop="partUnit">
                                <el-input v-if="bjxxEdit" v-model="formData.partUnit"></el-input>
                                <div v-else class="detail_info">{{ formData.partUnit || '-' }}</div>
                            </el-form-item>
                        </el-col>
                        <el-col :span="12">
                            <el-form-item label="生产厂商:" prop="partFactory">
                                <el-input v-if="bjxxEdit" v-model="formData.partFactory"></el-input>
                                <div v-else class="detail_info">{{ formData.partFactory || '-' }}</div>
                            </el-form-item>
                        </el-col>
                        <el-col :span="24">
                            <el-form-item label="备注:" prop="remark">
                                <el-input v-if="bjxxEdit" v-model="formData.remark" type="textarea"></el-input>
                                <div v-else class="detail_info">{{ formData.remark || '-' }}</div>
                            </el-form-item>
                        </el-col>
                    </el-row>
                </el-form>
            </el-card>
            <div v-if="activeName == 'kcxx'">
                <el-card style="margin-bottom: 10px">
                    <div class="common_titless alone_title">
                        <span>库存信息</span>
                        <div class="btns">
                            <el-button v-if="!kcxxEdit" type="primary" @click="kcxxEditClick">修改</el-button>
                            <el-button v-if="kcxxEdit" @click="kcxxCencelClick">取消</el-button>
                            <el-button v-if="kcxxEdit" type="success" @click="kcxxSaveClick">保存</el-button>
                        </div>
                    </div>
                    <div class="common_line"></div>
                    <el-form ref="queryForm" :model="formData" label-width="150px">
                        <el-row>
                            <el-col :span="12">
                                <el-form-item label="库存上限:" prop="stockMax">
                                    <el-input v-if="kcxxEdit" v-model="formData.stockMax"></el-input>
                                    <div v-else class="detail_info">{{ formData.stockMax || '-' }}</div>
                                </el-form-item>
                            </el-col>
                            <el-col :span="12">
                                <el-form-item label="库存下限:" prop="stockMin">
                                    <el-input v-if="kcxxEdit" v-model="formData.stockMin"></el-input>
                                    <div v-else class="detail_info">{{ formData.stockMin || '-' }}</div>
                                </el-form-item>
                            </el-col>
                            <el-col :span="12">
                                <el-form-item label="总库存:" prop="stockQuantity">
                                    <el-input v-if="kcxxEdit" v-model="formData.stockQuantity"></el-input>
                                    <div v-else class="detail_info">{{ formData.stockQuantity || '-' }}</div>
                                </el-form-item>
                            </el-col>
                            <el-col :span="12">
                                <el-form-item label="库存金额（元）:" prop="stockAmount">
                                    <el-input v-if="kcxxEdit" v-model="formData.stockAmount"></el-input>
                                    <div v-else class="detail_info">{{ formData.stockAmount || '-' }}</div>
                                </el-form-item>
                            </el-col>
                            <el-col :span="12">
                                <el-form-item label="最后出库时间:" prop="lastOutTime">
                                    <div class="detail_info">{{ formData.lastOutTime || '-' }}</div>
                                </el-form-item>
                            </el-col>
                            <el-col :span="12">
                                <el-form-item label="最后入库库时间:" prop="lastInTime">
                                    <div class="detail_info">{{ formData.lastInTime || '-' }}</div>
                                </el-form-item>
                            </el-col>
                            <el-col :span="12">
                                <el-form-item label="更换周期:" prop="partCycle">
                                    <el-input v-if="kcxxEdit" v-model="formData.partCycle"></el-input>
                                    <div v-else class="detail_info">{{ formData.partCycle || '-' }}</div>
                                </el-form-item>
                            </el-col>
                        </el-row>
                    </el-form>
                </el-card>
                <el-card v-if="false">
                    <div class="page_content" style="width: 100%">
                        <div class="common_titless alone_title">库存明细</div>
                        <div class="page_content_bottom">
                            <sysTable
                                :columns="kcxxTableColumns"
                                :curr-page="kcxxTable.pageNum"
                                :data="kcxxTableData"
                                :page-size="kcxxTable.pageSize"
                                :total-page="kcxxTable.pageTotal"
                                @currentChange="kcxxCurrentChange"
                                @sizeChange="kcxxSizeChange"
                            ></sysTable>
                        </div>
                    </div>
                </el-card>
            </div>
            <el-card v-if="activeName == 'ckmx'">
                <div class="page_content" style="width: 100%">
                    <div class="common_titless alone_title">
                        <span>出库信息</span>
                        <div class="btns">
                            <el-button icon="el-icon-refresh" plain size="mini" type="info" @click="ckmxTableList"></el-button>
                        </div>
                    </div>
                    <div class="page_content_bottom">
                        <sysTable
                            :columns="ckmxTableColumns"
                            :curr-page="ckmxTable.pageNum"
                            :data="ckmxTableData"
                            :page-size="ckmxTable.pageSize"
                            :total-page="ckmxTable.pageTotal"
                            @currentChange="ckmxCurrentChange"
                            @sizeChange="ckmxSizeChange"
                        ></sysTable>
                    </div>
                </div>
            </el-card>
            <el-card v-if="activeName == 'rkmx'">
                <div class="page_content" style="width: 100%">
                    <div class="common_titless alone_title">
                        <span>入库信息</span>
                        <div class="btns">
                            <el-button icon="el-icon-refresh" plain size="mini" type="info" @click="rkmxTableList"></el-button>
                        </div>
                    </div>
                    <div class="page_content_bottom">
                        <sysTable
                            :columns="rkmxTableColumns"
                            :curr-page="rkmxTable.pageNum"
                            :data="rkmxTableData"
                            :page-size="rkmxTable.pageSize"
                            :total-page="rkmxTable.pageTotal"
                            @currentChange="rkmxCurrentChange"
                            @sizeChange="rkmxSizeChange"
                        ></sysTable>
                    </div>
                </div>
            </el-card>
            <el-card v-if="activeName == 'glsb'">
                <div class="page_content" style="width: 100%">
                    <div class="common_titless alone_title">
                        <span>关联设备</span>
                        <div class="btns">
                            <el-button type="primary" @click="glsbClick">添加</el-button>
                            <el-button icon="el-icon-refresh" plain type="info" @click="glsbTableList">刷新</el-button>
                        </div>
                    </div>
                    <div class="page_content_bottom">
                        <sysTable
                            :columns="glsbTableColumns"
                            :curr-page="glsbTable.pageNum"
                            :data="glsbTableData"
                            :page-size="glsbTable.pageSize"
                            :total-page="glsbTable.pageTotal"
                            @currentChange="glsbCurrentChange"
                            @sizeChange="glsbSizeChange"
                        >
                            <template #operation="scope">
                                <el-button type="text" @click="glsbCancelAsso(scope.scope.row)">取消</el-button>
                            </template>
                        </sysTable>
                    </div>
                </div>
            </el-card>
            <el-card v-if="activeName == 'bjtp'" style="margin-bottom: 10px">
                <div class="common_titless alone_title">
                    <span>备件图片</span>
                    <div class="btns">
                        <el-button type="success" @click="bjtpSaveClick">保存</el-button>
                    </div>
                </div>
                <div class="common_line" style="margin-bottom: 15px"></div>
                <el-row>
                    <el-col :span="24">
                        <image-upload ref="image-upload" v-model="partImgs" :fileSize="10" :limit="10"></image-upload>
                    </el-col>
                </el-row>
            </el-card>
            <el-card style="text-align: center">
                <el-button @click="closeDetail">关 闭</el-button>
            </el-card>
        </div>

        <!-- 设备列表 -->
        <deviceList ref="deviceList" @deviceEvent="getSelectProductDevice($event, 1)"></deviceList>

        <el-dialog :title="outOrInTitle" :visible.sync="outLibraryDialog" class="outLibrary_dialog" width="500px" @close="outCancel" append-to-body>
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
                <el-row style="margin-bottom: 10px">
                    <el-col :span="24">
                        <el-form-item :label="outOrInTitles" prop="quantity">
                            <el-input v-model="outLibraryData.quantity" placeholder="请输入" type="number" />
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="24">
                        <el-form-item label="关联订单号" prop="name">
                            <el-input v-model="outLibraryData.relatedOrderNo" placeholder="请输入" />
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
import { assoDevice, cancelAssoDevice, editSpareParts, generateNum, getSparePartsDetail, outOrInLibrary, outOrInLibraryLog, partImgs, savePartImgs, sparePartsDeviceList } from '../api/maintain/spareParts';
import Title from '../components/Title';
import sysTable from '../components/SysTable';
import deviceList from '../device/device-list.vue';
import ImageUpload from '../components/ImageUpload';

export default {
    name: 'equipmentEnergy',
    components: {
        deviceList,
        sysTable,
        Title,
        ImageUpload,
    },
    data() {
        return {
            activeName: 'bjxx',
            searchData: {
                itemType: 1,
                itemId: '',
                operatorName: '',
                relatedOrderNo: '',
                type: '',
                date: [],
                dateBegin: '',
                dateEnd: '',
                pageSize: 10,
                pageNum: 1,
            },
            buildList: [
                {
                    buildName: '入库',
                    buildId: 1,
                },
                {
                    buildName: '出库',
                    buildId: 2,
                },
            ],
            setTableData: [],
            pageTotal: 0,
            setTableColumns: [
                {
                    label: '出入库',
                    prop: 'typeName',
                    minWidth: '180',
                    align: 'center',
                    fixed: 'left',
                    showOverflowTooltip: true,
                },
                {
                    label: '时间',
                    prop: 'createTime',
                    minWidth: '180',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: '操作人',
                    prop: 'operatorName',
                    minWidth: '180',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: '数量',
                    prop: 'quantity',
                    minWidth: '180',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: '库存',
                    prop: 'remainingStock',
                    minWidth: '180',
                    // fixed: 'right',
                    align: 'center',
                },
                {
                    label: '关联订单',
                    prop: 'relatedOrderNo',
                    minWidth: '180',
                    align: 'center',
                    showOverflowTooltip: true,
                },
            ],
            buttonLoading: false,
            formData: {},
            addOrEditTitle: '新增',
            addOrEditDialog: false,
            warehousingDialog: false,
            outLibraryDialog: false,
            materialNumber: '',
            isEdit: false,

            bjxxEdit: false,
            bjxxFormData: {},

            kcxxEdit: false,
            kcxxFormData: {},
            kcxxTable: {
                pageNum: 1,
                pageTotal: 0,
                pageSize: 10,
            },
            kcxxTableData: [],
            kcxxTableColumns: [
                { label: '仓库名称', prop: 'typeName', align: 'center' },
                { label: '库存', prop: 'typeName', align: 'center' },
                { label: '存放位置', prop: 'typeName', align: 'center' },
            ],

            ckmxTable: {
                itemType: 1,
                type: 2, // 出库
                pageNum: 1,
                pageTotal: 0,
                pageSize: 10,
            },
            ckmxTableData: [],
            ckmxTableColumns: [
                { label: '出库序号', prop: 'id', align: 'center' },
                { label: '出库日期', prop: 'createTime', align: 'center' },
                { label: '出库人员', prop: 'operatorName', align: 'center' },
                { label: '所在部门', prop: 'deptName', align: 'center' },
                { label: '出库类型', prop: 'relatedOrderType', align: 'center' },
                { label: '订单编号', prop: 'relatedOrderNo', align: 'center' },
                { label: '出库数量', prop: 'quantity', align: 'center' },
            ],

            rkmxTable: {
                itemType: 1,
                type: 1, // 入库
                pageNum: 1,
                pageTotal: 0,
                pageSize: 10,
            },
            rkmxTableData: [],
            rkmxTableColumns: [
                { label: '入库单号', prop: 'id', align: 'center' },
                { label: '入库日期', prop: 'createTime', align: 'center' },
                { label: '入库人员', prop: 'operatorName', align: 'center' },
                { label: '所在部门', prop: 'deptName', align: 'center' },
                { label: '入库类型', prop: 'relatedOrderType', align: 'center' },
                { label: '订单编号', prop: 'relatedOrderNo', align: 'center' },
                { label: '入库数量', prop: 'quantity', align: 'center' },
            ],

            glsbTable: {
                pageNum: 1,
                pageTotal: 0,
                pageSize: 10,
            },
            glsbTableData: [],
            glsbTableColumns: [
                { label: 'id', prop: 'id', align: 'center' },
                { label: '设备名称', prop: 'deviceName', align: 'center' },
                { label: '规格型号', prop: 'deviceModelName', align: 'center' },
                { label: '设备类型', prop: 'deviceProductName', align: 'center' },
                { label: '设备部位', prop: 'devicePlace', align: 'center' },
                { label: '存放位置', prop: 'devicePlacement', align: 'center' },
                { label: '设备状态', prop: 'deviceStatus', align: 'center' },
                { label: '使用部门', prop: 'deviceDeptName', align: 'center' },
                { label: '操作', prop: 'operation', align: 'center' },
            ],
            partImgs: [],

            outLibraryData: {
                inventoryNumber: '',
                itemType: 1,
                itemId: '',
                type: '',
                quantity: '',
                relatedOrderType: 4,
                relatedOrderNo: '',
                partName: '',
                model: '',
                brand: '',
            },
            outOrInTitle: '入库',
            outOrInTitles: '入库数量',
        };
    },
    mounted() {
        if (this.$route.query.id) {
            this.searchData.itemId = this.$route.query.id;
            this.getPageDetail(this.$route.query.id);
        }
    },
    methods: {
        search() {
            this.searchData.pageNum = 1;
            this.buttonLoading = true;
            this.getPageList();
        },
        resetFields() {
            this.searchData = {
                itemType: 1,
                itemId: '',
                operatorName: '',
                relatedOrderNo: '',
                type: '',
                date: [],
                dateBegin: '',
                dateEnd: '',
                pageSize: 10,
                pageNum: 1,
            };
            this.searchData.itemId = this.$route.query.id;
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
            outOrInLibraryLog(this.searchData).then((res) => {
                if (res.code == 200) {
                    this.setTableData = res.data.list || [];
                    this.pageTotal = res.data.total || 0;
                    this.buttonLoading = false;
                } else {
                    this.setTableData = [];
                    this.pageTotal = 0;
                    this.$message.error(res.msg);
                }
                this.buttonLoading = false;
            });
        },
        getPageDetail(val) {
            console.log(val);
            getSparePartsDetail(val).then((res) => {
                this.formData = res.data || {};
            });
        },
        dateChange(val) {
            if (val && val.length > 0) {
                this.searchData.dateBegin = val[0];
                this.searchData.dateEnd = val[1];
            }
        },

        jumpState(val) {
            switch (val) {
                case 1:
                    return '入库';
                case 2:
                    return '出库';
                default:
                    return '-';
            }
        },

        handleTabClick(tab) {
            switch (tab.name) {
                case 'ckmx': {
                    this.ckmxTableList();
                    break;
                }
                case 'rkmx': {
                    this.rkmxTableList();
                    break;
                }
                case 'glsb': {
                    this.glsbTableList();
                    break;
                }
                case 'bjtp': {
                    this.getImgs();
                    break;
                }
            }
        },
        bjxxEditClick() {
            this.bjxxEdit = true;
            this.bjxxFormData = JSON.parse(JSON.stringify(this.formData));
        },
        bjxxCencelClick() {
            this.bjxxEdit = false;
            this.formData = JSON.parse(JSON.stringify(this.bjxxFormData));
        },
        bjxxSaveClick() {
            this.bjxxEdit = false;
            editSpareParts(this.formData).then((resp) => {
                this.$modal.msgSuccess('修改成功');
            });
        },

        kcxxEditClick() {
            this.kcxxEdit = true;
            this.kcxxFormData = JSON.parse(JSON.stringify(this.formData));
        },
        kcxxCencelClick() {
            this.kcxxEdit = false;
            this.formData = JSON.parse(JSON.stringify(this.kcxxFormData));
        },
        kcxxSaveClick() {
            this.kcxxEdit = false;
            editSpareParts(this.formData).then((resp) => {
                this.$modal.msgSuccess('修改成功');
            });
        },
        // 库存明细
        kcxxSizeChange(val) {
            this.kcxxTable.pageSize = val;
            // this.kcxxTableList()
        },
        kcxxCurrentChange(val) {
            this.kcxxTable.pageNum = val;
        },
        // 出库明细
        ckmxTableList() {
            this.ckmxTable.itemId = this.formData.id;
            outOrInLibraryLog(this.ckmxTable).then((res) => {
                if (res.code == 200) {
                    this.ckmxTableData = res.rows || [];
                    this.ckmxTable.pageTotal = res.total || 0;
                } else {
                    this.ckmxTableData = [];
                    this.ckmxTable.pageTotal = 0;
                    this.$message.error(res.msg);
                }
            });
        },
        ckmxSizeChange(val) {
            this.ckmxTable.pageSize = val;
            this.ckmxTableList();
        },
        ckmxCurrentChange(val) {
            this.ckmxTable.pageNum = val;
            this.ckmxTableList();
        },
        // 入库明细
        rkmxTableList() {
            this.rkmxTable.itemId = this.formData.id;
            outOrInLibraryLog(this.rkmxTable).then((res) => {
                if (res.code == 200) {
                    this.rkmxTableData = res.rows || [];
                    this.rkmxTable.pageTotal = res.total || 0;
                } else {
                    this.rkmxTableData = [];
                    this.rkmxTable.pageTotal = 0;
                    this.$message.error(res.msg);
                }
            });
        },
        rkmxSizeChange(val) {
            this.rkmxTable.pageSize = val;
            this.rkmxTableList();
        },
        rkmxCurrentChange(val) {
            this.rkmxTable.pageNum = val;
            this.rkmxTableList();
        },

        // 关联设备
        glsbTableList() {
            this.glsbTable.partId = this.formData.id;
            sparePartsDeviceList(this.glsbTable).then((res) => {
                if (res.code == 200) {
                    this.glsbTableData = res.rows || [];
                    this.glsbTable.pageTotal = res.total || 0;
                } else {
                    this.glsbTableData = [];
                    this.glsbTable.pageTotal = 0;
                    this.$message.error(res.msg);
                }
            });
        },
        glsbSizeChange(val) {
            this.glsbTable.pageSize = val;
            this.glsbTableList();
        },
        glsbCurrentChange(val) {
            this.glsbTable.pageNum = val;
            this.glsbTableList();
        },

        glsbClick() {
            // 刷新子组件
            this.$refs.deviceList.queryParams.pageNum = 1;
            this.$refs.deviceList.openDeviceList = true;
            this.$refs.deviceList.getList();
        },
        glsbCancelAsso(row) {
            this.$modal.confirm('确认取消关联？').then(() => {
                cancelAssoDevice(row.id).then((resp) => {
                    this.glsbTableList();
                });
            });
        },
        /**获取选中的产品或设备
         * type 1=设备集合，2=产品
         */
        getSelectProductDevice(data, type) {
            if (data.deviceNums) {
                assoDevice(
                    data.deviceNums.map((id) => ({
                        partId: this.formData.id,
                        deviceId: id,
                    }))
                ).then((resp) => {
                    console.log(resp);
                    this.glsbTableList();
                });
            }
        },
        getImgs() {
            partImgs({
                id: this.formData.id,
            }).then((resp) => {
                const list = resp.rows;
                this.partImgs = list.map((row) => row.imgUrl);
                this.oldImgs = JSON.parse(JSON.stringify(this.partImgs));
            });
        },
        bjtpSaveClick() {
            if (this.partImgs && this.partImgs.length > 0) {
                const imgs = this.partImgs.split(',');
                const imgList = imgs.map((i) => ({
                    imgUrl: i,
                }));
                savePartImgs({
                    id: this.formData.id,
                    imageUrlList: imgList,
                }).then((resp) => {
                    this.$modal.msgSuccess('保存成功');
                });
            }
        },
        sparePartsOut() {
            const obj = {
                inOrOutType: '2',
            };
            generateNum(obj).then((res) => {
                this.outLibraryData.inventoryNumber = this.formData.partNumber;
                this.outLibraryData.itemId = this.formData.id;
                this.outLibraryData.type = '2';
                this.outLibraryData.partName = this.formData.partName;
                this.outLibraryData.model = this.formData.model;
                this.outLibraryData.brand = this.formData.brand;
                this.outLibraryData.relatedOrderType = 4;
                this.outOrInTitle = '出库';
                this.outOrInTitles = '出库数量';
                this.outLibraryDialog = true;
            });
        },
        sparePartsIn() {
            const obj = {
                inOrOutType: '1',
            };
            generateNum(obj).then((res) => {
                this.outLibraryData.inventoryNumber = this.formData.partNumber;
                this.outLibraryData.itemId = this.formData.id;
                this.outLibraryData.type = '1';
                this.outLibraryData.partName = this.formData.partName;
                this.outLibraryData.model = this.formData.model;
                this.outLibraryData.brand = this.formData.brand;
                this.outLibraryData.relatedOrderType = 4;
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

                    if (this.$route.query.id) {
                        this.searchData.itemId = this.$route.query.id;
                        this.getPageDetail(this.$route.query.id);
                    }
                }
            });
        },
    },
};
</script>

<style lang="scss" scoped>
.common_page {
    height: 100%;
    width: 100%;
    /* background: #f3f4f5; */
    overflow: auto;
}

.main_content {
    padding: 16px 20px;

    .top {
        .top-title {
            display: flex;
            justify-content: space-between;
            padding: 20px 20px 0 20px;

            .title {
                display: flex;
                align-items: center;
                height: 50px;
                font-size: 30px;
                font-weight: 700;

                span {
                    margin-left: 10px;
                }
            }

            .oper-btn {
            }
        }

        .top-content {
            padding: 0 20px;
            display: flex;

            .item {
                display: flex;
                width: 300px;
                line-height: 50px;
                flex-direction: column;

                .item-label {
                    width: 120px;
                }

                .item-text {
                    flex: 1;
                }
            }
        }

        .top-tabs {
            padding: 0 40px;

            ::v-deep .el-tabs__header {
                margin-bottom: 0;

                .el-tabs__item {
                    font-size: 15px;
                    height: 50px;
                    line-height: 50px;
                }
            }
        }
    }

    .common_titless {
        margin: 10px 0 15px;
        display: flex;
        justify-content: space-between;
        align-items: center;

        .btns {
            text-align: right;
        }
    }
}

::v-deep.el-card {
    border-radius: 8px;
}

.page_content {
    background: #fff;
    box-sizing: border-box;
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
    width: 44px;
    height: 28px;
    line-height: 28px;
    color: #3399ff;
    font-size: 14px;
    background: #ffffff;
    border-radius: 4px 4px 4px 4px;
    border: 1px solid rgba(0, 85, 255, 0.5);
    padding: 0px;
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

::v-deep.el-form {
    .el-form-item {
        .el-form-item__label {
            color: #666;
            font-size: 14px;
            font-weight: 400;
        }
    }
}

::v-deep.seach_form {
    .el-form-item {
        margin-bottom: 0px;
    }
}

.warehousing_dialog {
    ::v-deep.el-form {
        .el-form-item {
            margin-bottom: 10px;
        }

        .el-form-item:last-of-type {
            margin-bottom: 0px;
        }
    }
}

.outLibrary_dialog {
    ::v-deep.el-form {
        .el-form-item {
            margin-bottom: 10px;
        }

        .el-form-item:last-of-type {
            margin-bottom: 0px;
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

.alone_title {
    margin-bottom: 20px;
}

.common_line {
    margin: 0;
    height: 1px;
    background: rgba(0, 0, 0, 0.08);
}
</style>
