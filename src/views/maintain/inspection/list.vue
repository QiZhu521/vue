<template>
    <div class="common_page special_class">
        <!-- 故障报修列表 -->
        <el-card class="main-card">
            <el-tabs v-model="activeName">
                <el-tab-pane label="巡检任务" name="xjrw"></el-tab-pane>
                <el-tab-pane label="巡检路线" name="xjlx"></el-tab-pane>
            </el-tabs>
            <el-form v-if="activeName == 'xjlx'" :model="xjlxSearchData" ref="xjlxSearchForm" :inline="true"
                label-width="80px" style="margin-bottom: -20px">
                <el-form-item label="巡检路线" prop="name">
                    <el-input placeholder="请输入内容" v-model="xjlxSearchData.name"></el-input>
                </el-form-item>
                <el-form-item label="点位数量" prop="number">
                    <el-input placeholder="请输入内容" v-model="xjlxSearchData.number"></el-input>
                </el-form-item>
                <el-form-item>
                    <el-button v-hasPermi="['inspection:route:query']" type="primary" icon="el-icon-search" size="mini"
                        :loading="buttonLoading" @click="xjlxCurrentChange(1)">{{ $t('search') }}</el-button>
                    <el-button v-hasPermi="['inspection:route:query']" icon="el-icon-refresh" size="mini"
                        :loading="buttonLoading" @click="xjlxResetFields">{{ $t('reset') }}</el-button>
                </el-form-item>
            </el-form>
        </el-card>
        <el-card class="main-card" v-if="activeName == 'xjrw'">
            <el-row class="mb20">
                <el-col :span="18">
                    <el-row>
                        <el-col :span="24">
                            <el-button type="primary" size="mini" icon="el-icon-plus" :loading="buttonLoading"
                                @click="toAddPage">新建</el-button>
                            <!-- <el-button v-if="false" size="mini" :loading="buttonLoading" @click="changeTask">调整任务</el-button>
                            <el-button v-if="false" type="primary" plain size="mini" :loading="buttonLoading">审核验证</el-button>
                            <el-button v-if="false" type="primary" plain size="mini" :loading="buttonLoading">导出</el-button> -->
                        </el-col>
                    </el-row>
                </el-col>
                <el-col :span="6" class="search-btns">
                    <el-input placeholder="请输入内容" v-model="searchData.searchValue">
                        <el-button slot="append" icon="el-icon-search" @click="currentChange(1)"></el-button>
                    </el-input>
                </el-col>
            </el-row>
            <sysTable :data="setTableData" :columns="setTableColumns" :curr-page="searchData.pageNum"
                :total-page="pageTotal" :page-size="searchData.pageSize" @sizeChange="sizeChange"
                @currentChange="currentChange">
                <template #header="scope">
                    <div :class="jumpClass(scope.scope.row.state)">{{ jumpState(scope.scope.row.state) }}</div>
                </template>
                <template #operation="scope">
                    <el-button size="small" type="primary" plain style="padding: 5px" icon="el-icon-view"
                        @click="showDetail(scope.scope.row)">详情</el-button>
                </template>
            </sysTable>
        </el-card>
        <el-card class="main-card" v-else>
            <div class="mb20">
                <el-button type="primary" v-hasPermi="['inspection:route:add']" icon="el-icon-plus" size="mini"
                    @click="addRoute('')" :loading="buttonLoading">{{ $t('add') }}</el-button>
            </div>
            <sysTable :data="xjlxSetTableData" :columns="xjlxSetTableColumns" :curr-page="xjlxSearchData.currPage"
                :total-page="xjlxPageTotal" :page-size="xjlxSearchData.pageSize" @sizeChange="xjlxSizeChange"
                @currentChange="xjlxCurrentChange">
                <template #state="scope">
                    <div :class="jumpClass(scope.scope.row.state)">{{ jumpState(scope.scope.row.state) }}</div>
                </template>
                <template #operation="scope">
                    <el-button v-hasPermi="['inspection:route:edit']" size="small" type="primary" plain
                        style="padding: 5px" icon="el-icon-edit" @click="showEdit(scope.scope.row)">编辑</el-button>
                    <el-button v-hasPermi="['inspection:route:list']" size="small" type="primary" plain
                        style="padding: 5px" icon="el-icon-view"
                        @click="showRouteDetail(scope.scope.row)">详情</el-button>
                    <el-button v-hasPermi="['inspection:route:detail']" size="small" type="danger" plain
                        style="padding: 5px" icon="el-icon-delete" @click="delRoute(scope.scope.row)">删除</el-button>
                </template>
            </sysTable>
        </el-card>
        <!-- 发布任务弹窗 -->
        <el-dialog title="任务调整" :visible.sync="showAddTask" width="800px" append-to-body>
            <el-form ref="form" :model="formData" :rules="rules" label-width="100px">
                <el-row>
                    <el-col :span="12">
                        <el-form-item label="任务编号" prop="taskName">
                            <el-input v-model="formData.taskName" placeholder="请输入" />
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="任务名称" prop="taskType">
                            <el-input v-model="formData.taskName" disabled placeholder="请输入" />
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="计划名称" prop="principal">
                            <el-input v-model="formData.taskName" disabled placeholder="请输入" />
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="计划序号" prop="principal">
                            <el-input v-model="formData.taskName" disabled placeholder="请输入" />
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="计划开始时间" prop="principal">
                            <el-input v-model="formData.taskName" disabled placeholder="请输入" />
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="计划结束时间" prop="principal">
                            <el-input v-model="formData.taskName" disabled placeholder="请输入" />
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="巡检班组" prop="principal">
                            <el-input v-model="formData.taskName" disabled placeholder="请输入" />
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="巡检负责人" prop="principal">
                            <el-input v-model="formData.taskName" disabled placeholder="请输入" />
                        </el-form-item>
                    </el-col>

                    <el-col :span="12">
                        <el-form-item label="调整类型" prop="dates">
                            <el-select v-model="formData.principal" filterable clearable style="width: 100%"
                                placeholder="请选择">
                                <el-option v-for="item in principalList" :key="item.userId" :label="item.nickName"
                                    :value="item.userId" />
                            </el-select>
                        </el-form-item>
                    </el-col>

                    <el-col :span="12">
                        <el-form-item label="调整日期" prop="dates">
                            <el-date-picker v-model="formData.dates" type="datetimerange" format="yyyy-MM-dd HH:mm:ss"
                                value-format="yyyy-MM-dd HH:mm:ss" @change="addDateChange" style="width: 100%"
                                range-separator="至" start-placeholder="开始日期" end-placeholder="结束日期"></el-date-picker>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="开始时间" prop="dates">
                            <el-date-picker v-model="formData.dates" type="datetimerange" format="yyyy-MM-dd HH:mm:ss"
                                value-format="yyyy-MM-dd HH:mm:ss" @change="addDateChange" style="width: 100%"
                                range-separator="至" start-placeholder="开始日期" end-placeholder="结束日期"></el-date-picker>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="结束时间" prop="dates">
                            <el-date-picker v-model="formData.dates" type="datetimerange" format="yyyy-MM-dd HH:mm:ss"
                                value-format="yyyy-MM-dd HH:mm:ss" @change="addDateChange" style="width: 100%"
                                range-separator="至" start-placeholder="开始日期" end-placeholder="结束日期"></el-date-picker>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24">
                        <el-form-item label="调整原因" prop="content">
                            <el-input v-model="formData.content" type="textarea" rows="4" placeholder="请输入" />
                        </el-form-item>
                    </el-col>
                </el-row>
            </el-form>
            <div slot="footer" class="dialog-footer">
                <el-button @click="addTaskCancel">取 消</el-button>
                <el-button type="primary" @click="addTaskSubmit">提 交</el-button>
            </div>
        </el-dialog>
        <el-dialog :title="addOrEditTitle" :visible.sync="shwoAddRoute" width="560px" @close="addRouteCancel"
            append-to-body>
            <el-form ref="xjlxFormData" :model="xjlxFormData" label-width="80px">
                <el-row>
                    <el-col :span="24">
                        <el-form-item label="线路名称" prop="name">
                            <el-input v-model="xjlxFormData.name" placeholder="请输入" style="width: 265px" />
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="24">
                        <el-form-item label="线路简介" style="margin-bottom: 0px" prop="remark">
                            <el-input v-model="xjlxFormData.remark" type="textarea" rows="2" placeholder="请输入"
                                style="width: 265px" />
                        </el-form-item>
                    </el-col>
                </el-row>
                <div class="route_bottom">
                    <div class="common_titless alone_title">巡检路线</div>
                    <el-row>
                        <el-col :span="24" v-for="(item, index) in xjlxFormData.routeList" :key="index">
                            <el-form-item label="关联设备" prop="mode">
                                <el-select v-model="item.productId" @change="correlationList2(item, index)" filterable
                                    clearable style="width: 42%" placeholder="请选择">
                                    <el-option v-for="ite in item.correlation1" :key="ite.updateTime"
                                        :label="ite.productName" :value="ite.productId" />
                                </el-select>
                                <el-select v-model="item.deviceId" clearable filterable
                                    style="width: 42%; margin: 0 6px" placeholder="请选择">
                                    <el-option v-for="ite in item.correlation2" :key="ite.deviceId"
                                        :label="ite.deviceName" :value="ite.deviceId" />
                                </el-select>
                                <div class="operation_btn">
                                    <div class="operation_btn_content">
                                        <el-image style="width: 25px; height: 25px; cursor: pointer" :src="commonAdd"
                                            @click="addOneCorrelation"></el-image>
                                        <el-image v-if="xjlxFormData.routeList.length > 1"
                                            style="width: 25px; height: 25px; margin-left: 5px; cursor: pointer"
                                            :src="commonDel" @click="delOneCorrelation(index)"></el-image>
                                    </div>
                                </div>
                            </el-form-item>
                        </el-col>
                    </el-row>
                </div>
            </el-form>
            <div slot="footer" class="dialog-footer">
                <el-button @click="addRouteCancel">取 消</el-button>
                <el-button type="primary" @click="addRouteSubmit">提 交</el-button>
            </div>
        </el-dialog>
        <el-dialog :title="detailTitle" class="special_line_detail" :visible.sync="routeDetail" width="748px"
            append-to-body>
            <div class="routeDetailBox">
                <div class="single_detail_route" v-for="(item, index) in xjlxDetailData.routeList" :key="index">
                    <div v-if="index != 0" class="single_detail_line"></div>
                    <div class="single_detail_data">
                        <div class="single_detail_num">{{ index + 1 }}</div>
                        <div class="single_detail_name">{{ item.name }}</div>
                    </div>
                </div>
            </div>
            <div slot="footer" class="dialog-footer">
                <el-button @click="routeDetailCancel">取 消</el-button>
            </div>
        </el-dialog>
    </div>
</template>

<script>
import { addTask, correlationList1, correlationList2, getDetails, getInspectionList, getMaintenanceList, getSpareParts } from '../api/maintain/devops';
import { listUser } from '@/api/system/user';
import sysTable from '../components/SysTable';
import Title from '../components/Title';
import InspectionRoute from '@/views/maintain/inspection/InspectionRoute.vue';
import InspectionTask from '@/views/maintain/inspection/InspectionTask.vue';
import InspectionPlan from '@/views/maintain/inspection/InspectionPlan.vue';
import inspectionSchedule from '@/views/maintain/inspection/inspectionSchedule.vue';
import { addInspectionRoute, delInspectionRoute, editInspectionRoute, getInspectionPlanList, getInspectionRouteList, getInspectionTask } from '@/views/maintain/api/maintain';

export default {
    name: 'equipmentEnergy',
    dicts: ['devops_task_type', 'devops_task_status'],
    components: {
        inspectionSchedule,
        InspectionPlan,
        InspectionTask,
        InspectionRoute,
        sysTable,
        Title,
    },
    data() {
        ////
        return {
            searchData: {
                pageSize: 10,
                currPage: 1,
                pageNum: 1,
                number: '',
                name: '',
                rule: '',
                total: '',
                regular: '',
            },
            setTableData: [],
            activeName: 'xjrw',
            pageTotal: 0,
            buildList: [],
            setTableColumns: [
                {
                    label: '序号',
                    width: '50',
                    align: 'center',
                    type: 'index',
                    fixed: 'left',
                },
                {
                    label: '任务编号',
                    prop: 'number',
                    width: '220',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: '任务名称',
                    prop: 'name',
                    width: '220',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: '状态',
                    prop: 'state',
                    minWidth: '80',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: '设备名称',
                    prop: 'deviceName',
                    width: '220',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: '设备编号',
                    prop: 'deviceSerialNumber',
                    width: '220',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: '巡检人',
                    prop: 'executorName',
                    width: '120',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: '负责人',
                    prop: 'principalName',
                    width: '120',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: '路线名称',
                    prop: 'routesName',
                    width: '120',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: '开始时间',
                    prop: 'beginDate',
                    width: '180',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: '结束时间',
                    prop: 'endDate',
                    width: '180',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: '操作',
                    prop: 'operation',
                    width: '100',
                    align: 'center',
                    fixed: 'right',
                },
            ],
            buttonLoading: false,
            // 类型下拉
            typeList: [],
            // 负责人下拉
            principalList: [],
            formData: {
                devices: [
                    {
                        deviceId: '',
                        productName: '',
                        correlation1: this.correlation1,
                        correlation2: [],
                    },
                ],
                taskType: '1',
                sparePartsList: [
                    {
                        id: '',
                        stockQuantity: '',
                    },
                ],
            },
            // 处理意见数据
            dealData: {},
            // 详情数据
            detailData: {},
            rules: {},
            commonAdd: require('../images/common_add.png'),
            commonDel: require('../images/common_del.png'),
            // 发布任务
            showAddTask: false,
            // 关联设备1
            correlation1: [],
            // 零备件1
            spareParts1: [],
            // 任务详情弹窗
            showDetailTask: false,
            routeDetail: false,
            shwoAddRoute: false,
            addOrEditTitle: '新增巡检路线',
            detailTitle: '',
            xjlxDetailData: {},
            xjlxFormData: {
                name: '',
                remark: '',
                routeList: [
                    {
                        deviceId: '',
                        productId: '',
                        correlation1: [],
                        correlation2: [],
                    },
                ],
            },
            xjlxSetTableData: [],
            xjlxSetTableColumns: [
                {
                    label: '序号',
                    prop: 'index',
                    type: 'index',
                    align: 'center',
                    fixed: 'left',
                },
                {
                    label: '线路名称',
                    prop: 'name',
                    minWidth: '180',
                    align: 'center',
                    fixed: 'left',
                    showOverflowTooltip: true,
                },
                {
                    label: '简介',
                    prop: 'remark',
                    width: '180',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: '点位数量',
                    prop: 'numberPoints',
                    width: '180',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: '创建人',
                    prop: 'createdBy',
                    width: '180',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: '创建时间',
                    prop: 'createdDate',
                    width: '180',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: '状态',
                    prop: 'state',
                    width: '180',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: '操作',
                    prop: 'operation',
                    minWidth: '240',
                    fixed: 'right',
                    align: 'center',
                },
            ],
            xjlxSearchData: {
                pageSize: 10,
                currPage: 1,
                pageNum: 1,
                name: '',
                number: '',
            },
            xjlxPageTotal: 0,
        };
    },
    mounted() {
        this.getPageList();
        this.userList();
        this.correlationList1();
        this.getRoutePageList();
    },
    methods: {
        toAddPage() {
            this.$router.push(`./inspection-add?id=0`);
        },
        resetFields() {
            this.searchData = {
                pageSize: 10,
                currPage: 1,
                pageNum: 1,
                taskType: 2,
                taskName: '',
                principal: '',
                taskBegin: '',
                taskEnd: '',
                dates: [],
            };
            this.search();
        },
        sizeChange(val) {
            this.searchData.pageSize = val;
            this.getPageList();
        },
        currentChange(val) {
            this.searchData.currPage = val;
            this.searchData.pageNum = val;
            this.getPageList();
        },
        getPageList() {
            if (this.device && this.device.deviceId) {
                this.searchData.deviceId = this.device.deviceId;
            }
            getInspectionList(this.searchData)
                .then((res) => {
                    this.setTableData = res.data.list || [];
                    this.pageTotal = res.data.total || 0;
                    this.buttonLoading = false;
                })
                .finally(() => {
                    this.buttonLoading = false;
                });
        },
        jumpState(val) {
            switch (val) {
                case 0:
                    return '停用';
                case 1:
                    return '启用';
                default:
                    return '-';
            }
        },
        jumpClass(val) {
            switch (val) {
                case 0:
                    return 'processs';
                case 1:
                    return 'waits';
                // case 3:
                //   return 'completes waits'
                default:
                    return '-';
            }
        },
        dateChange(val) {
            if (val && val.length > 1) {
                this.searchData.taskBegin = val[0];
                this.searchData.taskEnd = val[1];
            }
        },
        addDateChange(val) {
            if (val && val.length > 1) {
                this.formData.taskBegin = val[0];
                this.formData.taskEnd = val[1];
            } else {
                this.formData.taskBegin = '';
                this.formData.taskEnd = '';
            }
        },
        // 负责人下拉
        userList() {
            listUser().then((res) => {
                this.principalList = res.rows || [];
            });
        },
        // 关联设备1下拉
        correlationList1() {
            correlationList1().then((res) => {
                this.correlation1 = res.rows || [];
                this.xjlxFormData.routeList[0].correlation1 = this.correlation1;
            });
        },
        // 关联设备2下拉
        correlationList2(item, index) {
            item.correlation2 = [];
            const obj = {
                productId: item.productId,
                deviceId: item.deviceId,
            };
            correlationList2(obj).then((res) => {
                item.correlation2 = res.rows || [];
                if (item.correlation2.length > 0) {
                    item.deviceId = item.correlation2[0].deviceId;
                }
                this.$set(this.xjlxFormData.routeList, index, item);
            });
        },
        // 获取备品备件下拉
        getSpareParts() {
            const obj = {};
            getSpareParts(obj).then((res) => {
                console.log(res, '备品备件');
                this.spareParts1 = res.data || [];
            });
        },
        // 发布任务
        addTask() {
            this.$router.push(`/device-maintain/inspection-detail?id=0`);
        },
        // 零备件下拉变动
        changeSpare(item, index) {
            const datas = JSON.parse(JSON.stringify(item));
            this.spareParts1.map((ite) => {
                if (ite.id == datas.id) {
                    datas.stockQuantity = ite.stockQuantity;
                    this.$set(this.formData.sparePartsList, index, datas);
                }
            });
        },
        // 新增一项零备件
        addOneSpare() {
            this.formData.sparePartsList.push({
                id: '',
                stockQuantity: '',
            });
        },
        // 删除一项零备件
        delOneSpare(val) {
            this.formData.sparePartsList.splice(val, 1);
        },
        // 取消发布任务
        addTaskCancel() {
            this.showAddTask = false;
            this.formData = {
                devices: [
                    {
                        deviceId: '',
                        productName: '',
                        correlation1: this.correlation1,
                        correlation2: [],
                    },
                ],
                taskType: '1',
                sparePartsList: [
                    {
                        id: '',
                        stockQuantity: '',
                    },
                ],
            };
        },
        changeTask() {
            this.showAddTask = true;
            this.formData = {
                devices: [
                    {
                        deviceId: '',
                        productName: '',
                        correlation1: this.correlation1,
                        correlation2: [],
                    },
                ],
                taskType: '1',
                sparePartsList: [
                    {
                        id: '',
                        stockQuantity: '',
                    },
                ],
            };
        },
        // 提交发布任务
        addTaskSubmit() {
            addTask(this.formData).then((res) => {
                if (res.code == 200) {
                    this.$message.success('新增成功');
                    this.addTaskCancel();
                    this.searchData.pageNum = 1;
                    this.getPageList();
                }
            });
        },
        // 查看详情
        showDetail(val) {
            this.$router.push(`./inspection-detail?id=${val.id}`);
        },
        addRouteSubmit() {
            debugger;
            if (!this.xjlxFormData.id) {
                addInspectionRoute(this.xjlxFormData).then((res) => {
                    if (res.code == 200) {
                        this.$message.success('新增成功');
                        this.addRouteCancel();
                        this.searchData.currPage = 1;
                        this.searchData.pageNum = 1;
                        this.getRoutePageList();
                    }
                });
            } else {
                editInspectionRoute(this.xjlxFormData).then((res) => {
                    if (res.code == 200) {
                        this.$message.success('编辑成功');
                        this.addRouteCancel();
                        this.searchData.currPage = 1;
                        this.searchData.pageNum = 1;
                        this.getRoutePageList();
                    }
                });
            }
        },
        addRouteCancel() {
            this.shwoAddRoute = false;
            this.xjlxFormData = {
                name: '',
                remark: '',
                routeList: [
                    {
                        deviceId: '',
                        productId: '',
                        correlation1: this.correlation1,
                        correlation2: [],
                    },
                ],
            };
        },
        routeDetailCancel() {
            this.routeDetail = false;
            this.routedataList = [
                {
                    value: '',
                },
            ];
        },
        // 新增一项关联设备
        addOneCorrelation() {
            this.xjlxFormData.routeList.push({
                deviceId: '',
                productId: '',
                correlation1: this.correlation1,
                correlation2: [],
            });
        },
        // 删除一项关联设备
        delOneCorrelation(val) {
            this.xjlxFormData.routeList.splice(val, 1);
        },
        addRoute(val) {
            this.addRouteCancel();
            this.addOrEditTitle = '新增巡检路线';
            this.shwoAddRoute = true;
        },
        getRoutePageList() {
            getInspectionRouteList(this.xjlxSearchData)
                .then((res) => {
                    this.xjlxSetTableData = res.data.list || [];
                    this.xjlxPageTotal = res.data.total || 0;
                    this.buttonLoading = false;
                })
                .finally(() => {
                    this.buttonLoading = false;
                });
        },
        xjlxSizeChange(val) {
            this.xjlxSearchData.pageSize = val;
            this.getRoutePageList();
        },
        xjlxCurrentChange(val) {
            this.xjlxSearchData.currPage = val;
            this.xjlxSearchData.pageNum = 1;
            this.getRoutePageList();
        },
        showEdit(val) {
            this.addOrEditTitle = '编辑巡检路线';
            this.xjlxFormData = JSON.parse(JSON.stringify(val));
            this.xjlxFormData.routeList.forEach((item, index) => {
                item.correlation1 = this.correlation1;
                this.correlationList2(item, index);
            });

            if (this.xjlxFormData.routeList.length == 0) {
                this.xjlxFormData.routeList.push({
                    deviceId: '',
                    productId: '',
                    correlation1: [],
                    correlation2: [],
                });
            }
            this.shwoAddRoute = true;
        },
        showRouteDetail(val) {
            this.xjlxDetailData = val;
            this.detailTitle = this.xjlxDetailData.name + '-巡检路线详情';
            this.routeDetail = true;
        },
        delRoute(val) {
            this.$confirm('此操作将永久删除该条数据, 是否继续?', '提示', {
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                type: 'warning',
            })
                .then(() => {
                    const obj = {
                        id: val.id,
                    };
                    delInspectionRoute(obj).then((res) => {
                        if (res.code == 200) {
                            this.$message.success('删除成功');
                            this.xjlxSearchData.pageNum = 1;
                            this.getRoutePageList();
                        } else {
                            this.$message.error('删除失败');
                        }
                    });
                })
                .catch(() => {
                    this.$message({
                        type: 'info',
                        message: '已取消删除',
                    });
                });
        },
        xjlxResetFields() {
            this.$refs.xjlxSearchForm.resetFields();
            this.xjlxCurrentChange(1);
        },
    },
};
</script>

<style lang="scss" scoped>
.common_page {
    height: 100%;
    overflow: hidden !important;
}

.special_class {
    background: #f3f4f5 !important;
    padding: 16px 20px;
    overflow: auto !important;
}

.page_content_bottom {
    background: #fff;
    padding: 15px;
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
    background: #fff;

    .special_form_item {
        .el-form-item__content {
            height: 35px !important;
            line-height: 35px !important;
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

.alone_title {
    margin: 20px 0;
}

.route_bottom_data {
    .single_route {
        display: flex;
        align-items: center;
        margin-bottom: 10px;

        .single_route_num {
            height: 24px;
            width: 24px;
            background: #3399ff;
            border-radius: 4px 0px 0px 4px;
            color: #fff;
            line-height: 24px;
            font-size: 14px;
            text-align: center;
        }

        .single_route_icon {
            cursor: pointer;
        }
    }
}

.add_box {
    display: flex;
    align-items: center;
    margin-top: 18px;
    cursor: pointer;

    .add_box_title {
        margin-left: 4px;
        line-height: 20px;
        color: #3399ff;
        font-size: 14px;
    }
}

::v-deep.special_line_detail {
    .el-dialog__body {
        min-height: 200px;
    }
}

.routeDetailBox {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    margin-bottom: 10px;

    .single_detail_route {
        display: flex;
        align-items: center;
        margin-bottom: 10px;

        .single_detail_line {
            width: 20px;
            height: 2px;
            background: #3399ff;
        }

        .single_detail_data {
            display: flex;
            align-items: center;
            margin: 0 4px;

            .single_detail_num {
                width: 24px;
                height: 24px;
                background: #3399ff;
                border-radius: 4px 0px 0px 4px;
                font-size: 14px;
                color: #fff;
                line-height: 24px;
                text-align: center;
            }

            .single_detail_name {
                width: 66px;
                height: 24px;
                border-radius: 0px 4px 4px 0px;
                box-sizing: border-box;
                opacity: 1;
                border: 1px solid #3399ff;
                font-size: 14px;
                color: #333;
                line-height: 24px;
                text-align: center;
            }
        }
    }
}

.common_line {
    margin-bottom: 20px;
    height: 1px;
    background: rgba(0, 0, 0, 0.08);
}

.customize_box {
    display: flex;
    align-items: center;
}

.check_box {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    margin-bottom: 10px;

    .single_check_item {
        margin-bottom: 10px;
    }
}

.maintenan_item {
    .maintenan_item_tips {
        color: #999999;
        line-height: 20px;
        font-size: 14px;
        margin: 20px 0px;
    }

    .maintenan_item_data {
        display: flex;
        align-items: center;
        flex-wrap: wrap;

        .single_maintenan_item {
            background: #ffffff;
            border-radius: 4px 4px 4px 4px;
            border: 1px solid #3399ff;
            min-width: 52px;
            // height: 36px;
            padding: 8px 12px;
            font-size: 14px;
            color: #3399ff;
            text-align: center;
            margin-right: 10px;
            margin-bottom: 10px;
        }
    }
}

.single_check_item {
    margin-right: 10px;
    margin-bottom: 10px;
    display: flex;
    align-items: center;
    padding: 0 6px 0px 12px;
    background: rgba(51, 153, 255, 0.1);
    border-radius: 4px 4px 4px 4px;
    line-height: 14px;
    height: 24px;
    font-size: 14px;
    color: #333;
}

.card_block {
    background: #fff;
    padding: 15px 15px 0px 15px;
    margin-bottom: 20px;
}

.operation_btn {
    position: absolute;
    right: 0px;
    top: 0px;

    .operation_btn_content {
        height: 33px;
        display: flex;
        align-items: center;
    }
}

.detail_bottom {
    height: 200px;
    background: #f7f8f9;
    border: 1px solid rgba(0, 0, 0, 0.08);
    padding: 20px;
    margin-bottom: 20px;

    .detail_bottom_title {
        font-size: 14px;
        font-weight: 400;
        color: #333333;
        line-height: 20px;
        margin-bottom: 10px;
    }

    .detail_bottom_content {
        height: 130px;
        overflow: auto;

        .single_progress {
            height: 40px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 10px;
            background: #ffffff;
            border-radius: 4px 4px 4px 4px;
            border: 1px solid rgba(0, 0, 0, 0.08);
            position: relative;
            margin-bottom: 10px;

            .single_progress_left {
                display: flex;
                align-items: center;

                .single_progress_serial {
                    width: 20px;
                    height: 20px;
                    background: #3399ff;
                    border-radius: 10px 10px 10px 10px;
                    line-height: 20px;
                    text-align: center;
                    color: #fff;
                }

                .single_progress_text {
                    margin-left: 10px;
                    font-size: 14px;
                    font-weight: 400;
                    color: #333333;
                    line-height: 20px;
                }
            }

            .single_progress_time {
                font-size: 14px;
                font-weight: 400;
                color: #999999;
                line-height: 20px;
            }

            .single_progress_line {
                position: absolute;
                width: 1px;
                height: 10px;
                background: rgba(0, 0, 0, 0.08);
                left: 20px;
                bottom: -10px;
            }
        }

        .single_progress:last-of-type {
            .single_progress_line {
                display: none;
            }
        }
    }
}

.special_bottom {
    height: unset;
}
</style>
