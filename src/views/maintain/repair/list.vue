<template>
    <div class="common_page special_class">
        <!-- 故障报修列表 -->
        <el-card class="main-card" shadow="never">
            <div slot="header" class="clearfix">
                <span>故障报修</span>
            </div>
            <div class="mb20">
                <el-row>
                    <el-col :span="16">
                        <el-row>
                            <el-col :span="24">
                                <el-button type="primary" size="mini" icon="el-icon-plus" :loading="buttonLoading"
                                    @click="add">{{ $t('add') }}</el-button>
                                <!--                                <el-button type="error" plain size="mini" :loading="buttonLoading" @click="del">删除</el-button>-->
                                <!--<el-button type="primary" plain size="mini" @click="addTask" :loading="buttonLoading">审核</el-button>-->
                            </el-col>
                        </el-row>
                    </el-col>
                    <el-col :span="8">
                        <el-row>
                            <el-col :span="24">
                                <el-input placeholder="请输入报修单或报修主题">
                                    <el-button slot="append" icon="el-icon-search" @click="getPageList"></el-button>
                                </el-input>
                            </el-col>
                            <el-col v-if="false" :span="2">
                                <el-popover placement="bottom-end" width="800" trigger="click">
                                    <el-form ref="form" :model="formData" :rules="rules" label-width="100px">
                                        <el-row>
                                            <el-col :span="12">
                                                <el-form-item label="报修单号" prop="taskName">
                                                    <el-input v-model="formData.taskName" placeholder="请输入" />
                                                </el-form-item>
                                            </el-col>
                                            <el-col :span="12">
                                                <el-form-item label="报修主题" prop="taskType">
                                                    <el-select v-model="formData.taskType" filterable disabled
                                                        allow-create style="width: 100%" default-first-option
                                                        placeholder="请选择" clearable>
                                                        <el-option v-for="dict in dict.type.devops_task_type"
                                                            :key="dict.value" :label="dict.label" :value="dict.value" />
                                                    </el-select>
                                                </el-form-item>
                                            </el-col>
                                            <el-col :span="12">
                                                <el-form-item label="状态" prop="principal">
                                                    <el-select v-model="formData.principal" filterable clearable
                                                        style="width: 100%" placeholder="请选择">
                                                        <el-option v-for="item in principalList" :key="item.userId"
                                                            :label="item.nickName" :value="item.userId" />
                                                    </el-select>
                                                </el-form-item>
                                            </el-col>
                                            <el-col :span="12">
                                                <el-form-item label="报修人" prop="principal">
                                                    <el-input v-model="formData.taskName" placeholder="请输入" />
                                                </el-form-item>
                                            </el-col>
                                            <el-col :span="12">
                                                <el-form-item label="所属部门" prop="principal">
                                                    <el-input v-model="formData.taskName" placeholder="请输入" />
                                                </el-form-item>
                                            </el-col>
                                            <el-col :span="12">
                                                <el-form-item label="报修时间" prop="dates">
                                                    <el-date-picker v-model="formData.dates" type="datetimerange"
                                                        format="yyyy-MM-dd HH:mm:ss" value-format="yyyy-MM-dd HH:mm:ss"
                                                        @change="addDateChange" style="width: 100%" range-separator="至"
                                                        start-placeholder="开始日期"
                                                        end-placeholder="结束日期"></el-date-picker>
                                                </el-form-item>
                                            </el-col>
                                            <el-col :span="12">
                                                <el-form-item label="故障时间" prop="dates">
                                                    <el-date-picker v-model="formData.dates" type="datetimerange"
                                                        format="yyyy-MM-dd HH:mm:ss" value-format="yyyy-MM-dd HH:mm:ss"
                                                        @change="addDateChange" style="width: 100%" range-separator="至"
                                                        start-placeholder="开始日期"
                                                        end-placeholder="结束日期"></el-date-picker>
                                                </el-form-item>
                                            </el-col>
                                            <el-col :span="12">
                                                <el-form-item label="故障等级" prop="principal">
                                                    <el-select v-model="formData.principal" filterable clearable
                                                        style="width: 100%" placeholder="请选择">
                                                        <el-option v-for="item in principalList" :key="item.userId"
                                                            :label="item.nickName" :value="item.userId" />
                                                    </el-select>
                                                </el-form-item>
                                            </el-col>
                                            <el-col :span="12">
                                                <el-form-item label="故障类型" prop="principal">
                                                    <el-select v-model="formData.principal" filterable clearable
                                                        style="width: 100%" placeholder="请选择">
                                                        <el-option v-for="item in principalList" :key="item.userId"
                                                            :label="item.nickName" :value="item.userId" />
                                                    </el-select>
                                                </el-form-item>
                                            </el-col>
                                            <el-col :span="12">
                                                <el-form-item label="设备名称" prop="content">
                                                    <el-input v-model="formData.content" placeholder="请输入" />
                                                </el-form-item>
                                            </el-col>
                                            <el-col :span="12">
                                                <el-form-item label="设备类型" prop="principal">
                                                    <el-select v-model="formData.principal" filterable clearable
                                                        style="width: 100%" placeholder="请选择">
                                                        <el-option v-for="item in principalList" :key="item.userId"
                                                            :label="item.nickName" :value="item.userId" />
                                                    </el-select>
                                                </el-form-item>
                                            </el-col>
                                            <el-col :span="12">
                                                <el-form-item label="存放位置" prop="principal">
                                                    <el-select v-model="formData.principal" filterable clearable
                                                        style="width: 100%" placeholder="请选择">
                                                        <el-option v-for="item in principalList" :key="item.userId"
                                                            :label="item.nickName" :value="item.userId" />
                                                    </el-select>
                                                </el-form-item>
                                            </el-col>
                                            <el-col :span="12">
                                                <el-form-item label="使用部门" prop="content">
                                                    <el-input v-model="formData.content" placeholder="请输入" />
                                                </el-form-item>
                                            </el-col>
                                        </el-row>
                                    </el-form>
                                    <div class="dialog-footer" style="text-align: right; margin: 0">
                                        <el-button @click="addTaskCancel">关 闭</el-button>
                                        <el-button type="primary" @click="addTaskSubmit">清 空</el-button>
                                        <el-button type="primary" @click="addTaskSubmit">查 询</el-button>
                                    </div>
                                    <el-button slot="reference" type="primary" icon="el-icon-more" plain
                                        size="medium" />
                                </el-popover>
                            </el-col>
                        </el-row>
                    </el-col>
                </el-row>
            </div>

            <div>
                <sysTable :data="setTableData" :columns="setTableColumns" :curr-page="searchData.pageNum"
                    :total-page="pageTotal" :page-size="searchData.pageSize" @sizeChange="sizeChange"
                    @currentChange="currentChange">
                    <template #status="{ scope }">
                        <el-tag v-if="scope.row.status"
                            :type="statusList.find((st) => st.id == scope.row.status).type">{{statusList.find((st) =>
                                st.id == scope.row.status).name }}</el-tag>
                    </template>
                    <template #repairLevel="{ scope }">
                        <dict-tag :options="dict.type.devops_repair_level" :value="scope.row.repairLevel" />
                    </template>
                    <template #repairType="{ scope }">
                        <dict-tag :options="dict.type.devops_repair_type" :value="scope.row.repairType" />
                    </template>
                    <template #isReplaceParts="{ scope }">
                        <el-tag effect="plain" v-if="scope.row.isReplaceParts">{{isReplacePartsList.find((st) => st.id
                            == scope.row.isReplaceParts).name }}</el-tag>
                    </template>
                    <template #operation="scope">
                        <el-button size="small" type="primary" plain style="padding: 5px" icon="el-icon-view"
                            @click="showDetail(scope.scope.row)">详情</el-button>
                    </template>
                </sysTable>
            </div>
        </el-card>
        <!-- 发布任务弹窗 -->

        <el-dialog title="发布任务" :visible.sync="showAddTask" width="648px" append-to-body>
            <el-form ref="form" :model="formData" :rules="rules" label-width="100px">
                <el-row>
                    <el-col :span="24">
                        <el-form-item label="维修名称" prop="taskName">
                            <el-input v-model="formData.taskName" placeholder="请输入" />
                        </el-form-item>
                    </el-col>
                    <el-col :span="24">
                        <el-form-item label="任务类型" prop="taskType">
                            <el-select v-model="formData.taskType" filterable disabled allow-create style="width: 100%"
                                default-first-option placeholder="请选择" clearable>
                                <el-option v-for="dict in dict.type.devops_task_type" :key="dict.value"
                                    :label="dict.label" :value="dict.value" />
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24">
                        <el-form-item label="负责人" prop="principal">
                            <el-select v-model="formData.principal" filterable clearable style="width: 100%"
                                placeholder="请选择">
                                <el-option v-for="item in principalList" :key="item.userId" :label="item.nickName"
                                    :value="item.userId" />
                            </el-select>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="24" v-for="(item, index) in formData.devices" :key="index">
                        <el-form-item label="关联设备" prop="mode">
                            <el-select v-model="item.productId" @change="correlationList2(item, index)" filterable
                                clearable style="width: 42%" placeholder="请选择">
                                <el-option v-for="ite in item.correlation1" :key="ite.updateTime"
                                    :label="ite.productName" :value="ite.productId" />
                            </el-select>
                            <el-select v-model="item.deviceId" clearable filterable style="width: 42%; margin: 0 6px"
                                placeholder="请选择">
                                <el-option v-for="ite in item.correlation2" :key="ite.deviceId" :label="ite.deviceName"
                                    :value="ite.deviceId" />
                            </el-select>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="24" v-for="(item, index) in formData.sparePartsList" :key="index">
                        <el-form-item label="关联零备件" prop="mode">
                            <el-select v-model="item.id" clearable style="width: 42%" filterable
                                @change="changeSpare(item, index)" placeholder="请选择">
                                <el-option v-for="ite in spareParts1" :key="ite.id" :label="ite.partName"
                                    :value="ite.id" />
                            </el-select>
                            <el-input v-model="item.stockQuantity" style="width: 42%; margin: 0 6px" disabled
                                placeholder="请输入" />
                            <div class="operation_btn">
                                <div class="operation_btn_content">
                                    <el-image style="width: 25px; height: 25px; cursor: pointer" :src="commonAdd"
                                        @click="addOneSpare"></el-image>
                                    <el-image style="width: 25px; height: 25px; margin-left: 5px; cursor: pointer"
                                        :src="commonDel" @click="delOneSpare"></el-image>
                                </div>
                            </div>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="24">
                        <el-form-item label="任务时间" prop="dates">
                            <el-date-picker v-model="formData.dates" type="datetimerange" format="yyyy-MM-dd HH:mm:ss"
                                value-format="yyyy-MM-dd HH:mm:ss" @change="addDateChange" style="width: 100%"
                                range-separator="至" start-placeholder="开始日期" end-placeholder="结束日期"></el-date-picker>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="24">
                        <el-form-item label="任务内容" prop="content">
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
        <!-- 任务详情弹窗 -->
        <el-dialog title="任务详情" :visible.sync="showDetailTask" width="648px" append-to-body>
            <el-form ref="form" :model="detailData" label-width="100px">
                <el-row>
                    <el-col :span="24">
                        <el-form-item label="维修名称：" prop="taskName">
                            <div class="detail_info">{{ detailData.taskName || '-' }}</div>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24">
                        <el-form-item label="任务类型：" prop="taskTypeName">
                            <div class="detail_info">{{ detailData.taskTypeName || '-' }}</div>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24">
                        <el-form-item label="负责人：" prop="principalName">
                            <div class="detail_info">{{ detailData.principalName || '-' }}</div>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <!-- <el-col :span="24">
            <el-form-item label="关联设备：" prop="mode">
              <div class="detail_info">{{ detailData.equipmentName || '-' }}</div>
            </el-form-item>
          </el-col> -->
                    <el-col :span="24">
                        <el-form-item label="任务时间：" prop="brand">
                            <div class="detail_info">{{ detailData.taskBegin || '-' }} - {{ detailData.taskEnd || '-' }}
                            </div>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="24">
                        <el-form-item label="任务内容：" prop="remarks">
                            <div class="detail_info">{{ detailData.content || '-' }}</div>
                        </el-form-item>
                    </el-col>
                </el-row>
            </el-form>
            <div class="detail_bottom">
                <div class="detail_bottom_title">任务进度</div>
                <div class="detail_bottom_content pa_scrollbar_primary">
                    <div class="single_progress" v-for="(item, index) in detailData.taskProgresses" :key="index">
                        <div class="single_progress_left">
                            <div class="single_progress_serial">{{ index + 1 }}</div>
                            <div class="single_progress_text">{{ item.operatorName }}</div>
                            <div class="single_progress_text">-</div>
                            <div class="single_progress_text">{{ item.progressContent }}</div>
                        </div>
                        <div class="single_progress_time">{{ item.operationTime }}</div>
                        <div class="single_progress_line"></div>
                    </div>
                </div>
            </div>
            <div class="detail_bottom special_bottom" v-if="detailData.imgLists && detailData.imgLists.length > 0">
                <div class="detail_bottom_title">图片</div>
                <imageUpload ref="image-upload" :value="detailData.imgLists" :disabled="true" :fileSize="2"
                    :limit="detailData.imgLists.length"></imageUpload>
            </div>
            <div slot="footer" class="dialog-footer">
                <el-button @click="detailTaskCancel">取 消</el-button>
            </div>
        </el-dialog>
    </div>
</template>

<script>
import { addTask, correlationList1, correlationList2, getSpareParts } from '../api/maintain/devops';
import { listUser } from '@/api/system/user';
import sysTable from '../components/SysTable';
import Title from '../components/Title';
import { getEquipmentRepairList } from '@/views/maintain/api/maintain';
import imageUpload from "@/components/ImageUpload" // 图片上传组件

export default {
    name: 'equipmentEnergy',
    dicts: ['devops_task_type', 'devops_repair_level', 'devops_repair_type'],
    components: {
        sysTable,
        Title,
        imageUpload
    },
    data() {
        ////
        return {
            searchData: {
                pageSize: 10,
                pageNum: 1,
                taskType: 1,
                taskName: '',
                principal: '',
                taskBegin: '',
                taskEnd: '',
                dates: [],
            },
            setTableData: [],
            pageTotal: 0,
            buildList: [],
            setTableColumns: [
                {
                    label: '序号',
                    width: '50',
                    align: 'center',
                    type: 'index',
                    fixed: 'left',
                    showOverflowTooltip: true,
                },
                {
                    label: '报修单号',
                    prop: 'repairNumber',
                    width: '150',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: '报修主题',
                    prop: 'repairName',
                    width: '220',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: '状态',
                    prop: 'status',
                    align: 'center',
                    width: '100',
                    showOverflowTooltip: true,
                },
                {
                    label: '报修人',
                    prop: 'createName',
                    align: 'center',
                    width: '100',
                    showOverflowTooltip: true,
                },
                {
                    label: '报修时间',
                    prop: 'createTime',
                    align: 'center',
                    width: '200',
                    showOverflowTooltip: true,
                },
                {
                    label: '故障时间',
                    prop: 'repairDate',
                    align: 'center',
                    width: '200',
                    showOverflowTooltip: true,
                },
                {
                    label: '故障等级',
                    prop: 'repairLevel',
                    align: 'center',
                    width: '80',
                    showOverflowTooltip: true,
                },
                {
                    label: '故障类型',
                    prop: 'repairType',
                    align: 'center',
                    width: '80',
                    showOverflowTooltip: true,
                },
                {
                    label: '是否停机',
                    prop: 'isReplaceParts',
                    align: 'center',
                    width: '80',
                    showOverflowTooltip: true,
                },
                {
                    label: '设备名称',
                    prop: 'device.deviceName',
                    align: 'center',
                    width: '150',
                    showOverflowTooltip: true,
                },
                {
                    label: '设备编号',
                    prop: 'device.serialNumber',
                    align: 'center',
                    width: '180',
                    showOverflowTooltip: true,
                },
                {
                    label: '规格型号',
                    prop: 'device.modalName',
                    align: 'center',
                    width: '120',
                    showOverflowTooltip: true,
                },
                {
                    label: '设备类型',
                    prop: 'device.productName',
                    align: 'center',
                    width: '80',
                    showOverflowTooltip: true,
                },
                {
                    label: '存放位置',
                    prop: 'device.placement',
                    align: 'center',
                    width: '120',
                    showOverflowTooltip: true,
                },
                {
                    label: '操作',
                    prop: 'operation',
                    fixed: 'right',
                    width: '150',
                    align: 'center',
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

            statusList: [
                { id: 1, name: '已提交', type: 'info' },
                { id: 2, name: '未指派', type: 'warning' },
                { id: 3, name: '未接单', type: '' },
                { id: 4, name: '处理中', type: 'warning' },
                { id: 5, name: '未确认', type: '' },
                { id: 6, name: '已确认', type: 'success' },
                { id: 7, name: '已驳回', type: 'error' },
            ],
            isReplacePartsList: [
                { id: 1, name: '不停机' },
                { id: 2, name: '停机' },
            ],
        };
    },
    mounted() {
        this.getPageList();
        // this.userList();
        // this.correlationList1();
        // this.getSpareParts();
    },
    methods: {
        add() {
            this.$router.push(`/device-maintain/repair-add?id=0`);
        },
        resetFields() {
            this.searchData = {
                pageSize: 10,
                pageNum: 1,
                taskType: 1,
                taskName: '',
                principal: '',
                taskBegin: '',
                taskEnd: '',
                dates: [],
            };
            this.getPageList();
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
            if (this.device && this.device.deviceId) {
                this.searchData.deviceId = this.device.deviceId;
            }
            getEquipmentRepairList(this.searchData)
                .then((res) => {
                    console.log(res, '列表');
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
                this.formData.devices[0].correlation1 = this.correlation1;
            });
        },
        // 关联设备2下拉
        correlationList2(item, index) {
            const datas = item;
            datas.correlation2 = [];
            const obj = {
                productId: item.productId,
            };
            correlationList2(obj).then((res) => {
                datas.correlation2 = res.rows || [];
                this.$set(this.formData.devices, index, datas);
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
            this.$router.push(`/device-maintain/repair-detail?id=0`);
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
        // 提交发布任务
        addTaskSubmit() {
            if (this.device && this.device.deviceId) {
                this.formData.devices = [this.device];
            }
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
            this.$router.push(`/device-maintain/repair-detail?id=${val.id}`);
        },
        // 详情弹窗关闭
        detailTaskCancel() {
            this.showDetailTask = false;
        },
        del() { },
    },
};
</script>

<style lang="scss" scoped>
.common_page {
    height: 100%;
    overflow: hidden !important;
}

.special_class {
    /* background: #f3f4f5 !important; */
    /* padding: 16px 20px; */
    overflow: auto !important;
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
