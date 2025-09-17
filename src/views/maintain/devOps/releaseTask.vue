<template>
    <div class="common_page special_class release-task">
        <el-card v-if="!taskType">
            <div class="card_block special_card">
                <div class="head_data">
                    <div class="card_top">
                        <div class="card_title">运行分析</div>
                        <div class="card_btn">
                            <timeType :typeList="timeTypeList" @setType="setType" @selectTime="selectTime"></timeType>
                        </div>
                    </div>
                    <div class="head_content">
                        <div class="single_content">
                            <div class="single_content_head flex-between">
                                <span>未完成任务</span>
                                <div class="single_head_data">
                                    {{ topData.unfinishedCount }}
                                    <div class="single_head_unit"></div>
                                </div>
                            </div>
                            <el-divider style="margin: 15px 0"></el-divider>
                            <div class="single_content_bottom" style="text-align: center">
                                <div class="single_bottom_data">
                                    <div class="single_bottom_title">巡检任务</div>
                                    <div class="single_bottom_value">{{ topData.inspectionUnfinished }}</div>
                                </div>
                                <div class="single_bottom_data">
                                    <div class="single_bottom_title">保养任务</div>
                                    <div class="single_bottom_value">{{ topData.upkeepUnfinished }}</div>
                                </div>
                                <div class="single_bottom_data">
                                    <div class="single_bottom_title">维修任务</div>
                                    <div class="single_bottom_value">{{ topData.repairUnfinished }}</div>
                                </div>
                            </div>
                        </div>
                        <div class="single_content">
                            <div class="single_content_head flex-between">
                                <span>进行中任务</span>

                                <div class="single_head_data">
                                    {{ topData.underWayCount }}
                                    <div class="single_head_unit"></div>
                                </div>
                            </div>
                            <el-divider style="margin: 15px 0"></el-divider>
                            <div class="single_content_bottom" style="text-align: center">
                                <div class="single_bottom_data">
                                    <div class="single_bottom_title">巡检任务</div>
                                    <div class="single_bottom_value">{{ topData.inspectionUnderWay }}</div>
                                </div>
                                <div class="single_bottom_data">
                                    <div class="single_bottom_title">保养任务</div>
                                    <div class="single_bottom_value">{{ topData.upkeepUnderWay }}</div>
                                </div>
                                <div class="single_bottom_data">
                                    <div class="single_bottom_title">维修任务</div>
                                    <div class="single_bottom_value">{{ topData.repairUnderWay }}</div>
                                </div>
                            </div>
                        </div>
                        <div class="single_content">
                            <div class="single_content_head flex-between">
                                <span>已完成任务</span>
                                <div class="single_head_data">
                                    {{ topData.finishedCount }}
                                    <div class="single_head_unit"></div>
                                </div>
                            </div>
                            <el-divider style="margin: 15px 0"></el-divider>
                            <div class="single_content_bottom" style="text-align: center">
                                <div class="single_bottom_data">
                                    <div class="single_bottom_title">巡检任务</div>
                                    <div class="single_bottom_value">{{ topData.inspectionFinished }}</div>
                                </div>
                                <div class="single_bottom_data">
                                    <div class="single_bottom_title">保养任务</div>
                                    <div class="single_bottom_value">{{ topData.upkeepFinished }}</div>
                                </div>
                                <div class="single_bottom_data">
                                    <div class="single_bottom_title">维修任务</div>
                                    <div class="single_bottom_value">{{ topData.repairFinished }}</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </el-card>
        <el-card v-if="!taskType" body-style="padding:0">
            <div class="card_block">
                <div v-if="false" class="card_top">
                    <div class="card_title"></div>
                    <div class="card_btn">
                        <el-button type="primary" icon="el-icon-search" size="mini" :loading="buttonLoading"
                            @click="search" v-hasPermi="['maintain:devOps:list']">查询</el-button>
                        <el-button icon="el-icon-refresh" size="mini" :loading="buttonLoading" @click="resetFields"
                            v-hasPermi="['maintain:devOps:list']">{{ $t('reset') }}</el-button>
                        <!--          <el-button type="primary" plain icon="el-icon-plus" size="mini" @click="addTask('')" :loading="buttonLoading"
                     v-hasPermi="['maintain:devOps:add']">发布任务
          </el-button>-->
                    </div>
                </div>
                <el-form :model="searchData" ref="queryForm" :inline="true" label-width="90px">
                    <el-row>
                        <el-col :span="5.5">
                            <el-form-item label="任务名称：" prop="taskName" label-width="60">
                                <el-input placeholder="请输入内容" v-model="searchData.taskName"></el-input>
                            </el-form-item>
                        </el-col>
                        <el-col :span="5.5">
                            <el-form-item label="状态：" prop="taskStatus" label-width="40">
                                <el-select v-model="searchData.taskStatus" filterable allow-create default-first-option
                                    placeholder="请选择" clearable>
                                    <el-option v-for="dict in dict.type.devops_task_status" :key="dict.value"
                                        :label="dict.label" :value="dict.value" />
                                </el-select>
                            </el-form-item>
                        </el-col>
                        <el-col :span="5.5">
                            <el-form-item label="负责员工：" prop="principal" label-width="60">
                                <el-select v-model="searchData.principal" filterable clearable placeholder="请选择">
                                    <el-option v-for="item in principalList" :key="item.userId" :label="item.nickName"
                                        :value="item.userId" />
                                </el-select>
                            </el-form-item>
                        </el-col>
                        <el-col v-if="false" :span="5">
                            <el-form-item label="类型：" prop="taskType" label-width="40">
                                <el-select v-model="searchData.taskType" filterable allow-create default-first-option
                                    placeholder="请选择" clearable>
                                    <el-option v-for="dict in dict.type.devops_task_type" :key="dict.value"
                                        :label="dict.label" :value="dict.value" />
                                </el-select>
                            </el-form-item>
                        </el-col>
                        <el-col :span="5.5">
                            <el-form-item label="任务时间：" prop="batchNumber" label-width="60">
                                <el-date-picker v-model="searchData.dates" type="datetimerange"
                                    format="yyyy-MM-dd HH:mm:ss" value-format="yyyy-MM-dd HH:mm:ss" @change="dateChange"
                                    style="width: 250px" range-separator="至" start-placeholder="开始日期"
                                    end-placeholder="结束日期"></el-date-picker>
                            </el-form-item>
                        </el-col>
                        <el-col :span="2.5" class="flex-between ml20" style="height: 35px">
                            <el-button type="primary" icon="el-icon-search" size="mini" :loading="buttonLoading"
                                @click="search" v-hasPermi="['maintain:devOps:list']">查询</el-button>
                            <el-button icon="el-icon-refresh" size="mini" :loading="buttonLoading" @click="resetFields"
                                v-hasPermi="['maintain:devOps:list']">{{ $t('reset') }}</el-button>
                            <!--            <el-button type="primary" plain icon="el-icon-plus" size="mini" @click="addTask('')"
                       :loading="buttonLoading" v-hasPermi="['maintain:devOps:add']">发布任务
            </el-button>-->
                        </el-col>
                    </el-row>
                </el-form>
            </div>
        </el-card>
        <el-card style="border: 0" class="main-card">
            <sysTable :data="setTableData" :columns="setTableColumns" :curr-page="searchData.pageNum"
                :total-page="pageTotal" :page-size="searchData.pageSize" @sizeChange="sizeChange"
                @currentChange="currentChange">
                <template #taskStatus="scope">
                    <div :class="jumpClass(scope.scope.row.taskStatus)">{{ jumpState(scope.scope.row.taskStatus) }}
                    </div>
                </template>
                <template #operation="scope">
                    <!-- statusList: [
                 {id: 1, name: '已提交'},
                 {id: 2, name: '未指派'},
                 {id: 3, name: '未接单'},
                 {id: 4, name: '处理中'},
                 {id: 5, name: '未确认'},
                 {id: 6, name: '已确认'},
                 {id: 7, name: '已驳回'},
             ],-->
                    <!--          <el-button type="text" class="ope_btn" v-if="scope.scope.row.taskStatus == 1"
                     @click="addTask(scope.scope.row)" v-hasPermi="['maintain:devOps:edit']">编辑
          </el-button>
          <el-button type="text" class="ope_btn" v-if="scope.scope.row.taskStatus == 2"
                     @click="addTask(scope.scope.row)" v-hasPermi="['maintain:devOps:edit']">审核/指派
          </el-button>
          <el-button type="text" class="ope_btn" v-if="scope.scope.row.taskStatus == 3"
                     @click="taskBegin(scope.scope.row)" v-hasPermi="['maintain:devOps:edit']">任务开始
          </el-button>
          <el-button type="text" class="ope_btn" v-if="scope.scope.row.taskStatus == 4"
                     @click="dealOpinion(scope.scope.row)" v-hasPermi="['maintain:devOps:edit']">处理意见
          </el-button>
          <el-button type="text" class="ope_btn" v-if="scope.scope.row.taskStatus == 5"
                     @click="addTask(scope.scope.row)" v-hasPermi="['maintain:devOps:edit']">任务确认
          </el-button>-->
                    <el-button size="small" type="primary" plain style="padding: 5px" icon="el-icon-view"
                        @click="showDetail(scope.scope.row)" v-hasPermi="['maintain:devOps:list']">详情</el-button>
                </template>
            </sysTable>
        </el-card>
        <!-- 发布任务弹窗 -->
        <el-dialog :title="addOrEditTask" :visible.sync="showAddTask" width="648px" append-to-body
            @close="addTaskCancel">
            <el-form ref="form" :model="formData" :rules="rules" label-width="100px">
                <el-row>
                    <el-col :span="24">
                        <el-form-item label="任务名称" prop="taskName">
                            <el-input v-model="formData.taskName" placeholder="请输入" />
                        </el-form-item>
                    </el-col>
                    <el-col v-if="!taskType" :span="24">
                        <el-form-item label="任务类型" prop="taskType">
                            <el-select v-model="formData.taskType" filterable allow-create @change="jumpType"
                                style="width: 100%" default-first-option placeholder="请选择" clearable>
                                <el-option v-for="dict in dict.type.devops_task_type" :key="dict.value"
                                    :label="dict.label" :value="dict.value" />
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24">
                        <el-form-item v-if="formData.taskStatus == 1" label="负责员工" prop="principal">
                            <el-select v-model="formData.repair.repairPerson" filterable clearable style="width: 100%"
                                @change="changePrincipal" placeholder="请选择">
                                <el-option v-for="item in principalList" :key="item.userId" :label="item.nickName"
                                    :value="item.userId" />
                            </el-select>
                        </el-form-item>
                        <el-form-item v-if="formData.taskStatus == 2" label="负责员工" prop="principal">
                            <el-select v-model="formData.inspection.executor" filterable clearable style="width: 100%"
                                @change="changePrincipal" placeholder="请选择">
                                <el-option v-for="item in principalList" :key="item.userId" :label="item.nickName"
                                    :value="item.userId" />
                            </el-select>
                        </el-form-item>
                        <el-form-item v-else-if="formData.taskStatus == 3" label="负责员工" prop="principal">
                            <el-select v-model="formData.maintain.staffId" filterable clearable style="width: 100%"
                                @change="changePrincipal" placeholder="请选择">
                                <el-option v-for="item in principalList" :key="item.userId" :label="item.nickName"
                                    :value="item.userId" />
                            </el-select>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row v-if="formData.taskType == '3' || formData.taskType == '1'">
                    <el-col :span="24" v-for="(item, index) in formData.devices" :key="index">
                        <el-form-item label="关联设备" prop="mode">
                            <el-select v-model="item.productId" @change="correlationList2(item, index)" filterable
                                clearable style="width: 42%" placeholder="请选择">
                                <el-option v-for="ite in item.correlation1" :key="ite.updateTime"
                                    :label="ite.productName" :value="ite.productId" />
                            </el-select>
                            <el-select v-model="item.deviceId" filterable clearable style="width: 42%; margin: 0 6px"
                                placeholder="请选择">
                                <el-option v-for="ite in item.correlation2" :key="ite.deviceId" :label="ite.deviceName"
                                    :value="ite.deviceId" />
                            </el-select>
                            <div class="operation_btn" v-if="formData.taskType == 3">
                                <div class="operation_btn_content">
                                    <el-image style="width: 25px; height: 25px; cursor: pointer" :src="commonAdd"
                                        @click="addOneCorrelation"></el-image>
                                    <el-image v-if="formData.devices.length > 1"
                                        style="width: 25px; height: 25px; margin-left: 5px; cursor: pointer"
                                        :src="commonDel" @click="delOneCorrelation(index)"></el-image>
                                </div>
                            </div>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row v-if="formData.taskType == '2' || formData.taskType == '4'">
                    <el-col :span="24">
                        <el-form-item label="关联路线" prop="mode">
                            <el-select v-model="formData.routesId" @change="changeRoute" filterable clearable
                                style="width: 42%" placeholder="请选择">
                                <el-option v-for="item in route1" :key="item.id" :label="item.name" :value="item.id" />
                            </el-select>
                            <el-input v-model="formData.routesNumber" style="width: 42%; margin: 0 6px" disabled
                                placeholder="请输入" />
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row v-if="formData.taskType == '1'">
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
                        <el-form-item label="任务时间123" prop="dates">
                            {{ formData.taskBegin }}
                            {{ formData.taskEnd }}
                            {{ formData.dates }}
                            <el-date-picker v-model="dates" type="datetimerange" format="yyyy-MM-dd HH:mm:ss"
                                value-format="yyyy-MM-dd HH:mm:ss" @input="addDateChange" style="width: 100%"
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

                <!-- statusList: [
               {id: 1, name: '已提交'},
               {id: 2, name: '未指派'},
               {id: 3, name: '未接单'},
               {id: 4, name: '处理中'},
               {id: 5, name: '未确认'},
               {id: 6, name: '已确认'},
               {id: 7, name: '已驳回'},
           ],-->
                <template v-if="formData.taskStatus == 2">
                    <el-button type="warning" @click="auditTaskSubmit(1)">驳 回</el-button>
                    <el-button type="primary" @click="auditTaskSubmit(3)">通 过</el-button>
                </template>
                <template v-if="formData.taskStatus == 5">
                    <el-button type="warning" @click="auditTaskSubmit(4)">驳 回</el-button>
                    <el-button type="primary" @click="auditTaskSubmit(6)">通 过</el-button>
                </template>
                <template v-else>
                    <el-button type="primary" @click="addTaskSubmit">提 交</el-button>
                </template>
            </div>
        </el-dialog>
        <!-- 任务详情弹窗 -->
        <el-dialog title="任务详情" :visible.sync="showDetailTask" width="648px" append-to-body>
            <el-form ref="form" :model="detailData" label-width="100px">
                <el-row>
                    <el-col :span="24">
                        <el-form-item label="任务名称：" prop="taskName">
                            <div class="detail_info">{{ detailData.taskName || '-' }}</div>
                        </el-form-item>
                    </el-col>
                    <el-col v-if="!taskType" :span="24">
                        <el-form-item label="任务类型：" prop="taskTypeName">
                            <div class="detail_info">{{ detailData.taskTypeName || '-' }}</div>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24">
                        <el-form-item label="负责员工：" prop="principalName">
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
        <!-- 发布任务弹窗 -->
        <el-dialog title="处理意见" :visible.sync="showDeal" width="648px" append-to-body>
            <el-form ref="form" :model="dealData" label-width="100px">
                <el-row>
                    <el-col :span="24">
                        <el-form-item label="任务内容" prop="remarks">
                            <el-input v-model="dealData.handlingOpinion" type="textarea" rows="4" placeholder="请输入" />
                        </el-form-item>
                    </el-col>
                    <el-col :span="24">
                        <el-form-item label="任务内容" prop="imageUrlList">
                            <imageUpload ref="image-upload" :value="imageUrlList" :fileSize="2" :limit="3"
                                @input="getImagePath($event)"></imageUpload>
                        </el-form-item>
                    </el-col>
                </el-row>
            </el-form>
            <div slot="footer" class="dialog-footer">
                <el-button @click="dealCancel">取 消</el-button>
                <template v-if="formData.taskStatus == 4">
                    <el-button type="warning" @click="auditTaskSubmit(4)">驳 回</el-button>
                    <el-button type="primary" @click="auditTaskSubmit(6)">通 过</el-button>
                </template>
                <el-button type="success" @click="dealSubmit">保 存</el-button>
            </div>
        </el-dialog>
    </div>
</template>

<script>
import { addTask, beginTask, correlationList1, correlationList2, dealOpinions, endTask, getDetails, getPageList, getPageTopdata, getRouteList, getSpareParts, putTask } from '../api/maintain/devops';
import { listUser } from '@/api/system/user';
import timeType from '../components/timeType';
import sysTable from '../components/SysTable';
import Title from '../components/Title';
import imageUpload from "@/components/ImageUpload" // 图片上传组件

export default {
    name: 'releaseTask',
    dicts: ['devops_task_type', 'devops_task_status'],
    components: {
        timeType,
        sysTable,
        Title,
        imageUpload
    },
    props: {
        taskType: {
            type: String,
            default: '',
        },
        device: {
            type: Object,
            default: () => ({}),
        },
    },
    watch: {
        taskType: {
            handler(newVal, oldVal) {
                if (newVal == '4') {
                    this.searchData.taskType = '2';
                    this.searchData.type = '2';
                    this.formData.taskType = '2';
                    this.formData.type = '2';
                } else {
                    this.searchData.taskType = newVal;
                    this.searchData.type = '1';
                    this.formData.taskType = newVal;
                    this.formData.type = '1';
                }
            },
            immediate: true,
        },
    },
    data() {
        return {
            //顶部查询数据
            topSearch: {
                dateType: 1,
                beginDate: '',
                endDate: '',
            },
            topData: {
                unfinishedCount: 0,
                inspectionUnfinished: 0,
                upkeepUnfinished: 0,
                repairUnfinished: 0,
                underWayCount: 0,
                inspectionUnderWay: 0,
                upkeepUnderWay: 0,
                repairUnderWay: 0,
                finishedCount: 0,
                inspectionFinished: 0,
                upkeepFinished: 0,
                repairFinished: 0,
            },
            searchData: {
                pageSize: 10,
                pageNum: 1,
                taskName: '',
                taskStatus: '',
                principal: '',
                taskType: '',
                type: '',
                taskBegin: null,
                taskEnd: null,
                dates: [],
            },
            setTableData: [],
            pageTotal: 0,
            buildList: [],
            setTableColumns: [
                {
                    label: '任务单号',
                    prop: 'taskNumber',
                    minWidth: '180',
                    align: 'center',
                    fixed: 'left',
                    showOverflowTooltip: true,
                },
                {
                    label: '任务名称',
                    prop: 'taskName',
                    width: '180',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: '任务类型',
                    prop: 'taskTypeName',
                    width: '120',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: '负责员工',
                    prop: 'principalName',
                    width: '140',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: '任务状态',
                    prop: 'taskStatus',
                    width: '120',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: '任务内容',
                    prop: 'taskContent',
                    width: '180',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: '任务时间',
                    prop: 'taskBegin',
                    width: '180',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: '完成时间',
                    prop: 'taskEnd',
                    width: '180',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: '创建人',
                    prop: 'createdUserName',
                    width: '140',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: '操作',
                    prop: 'operation',
                    minWidth: '150',
                    fixed: 'right',
                    align: 'center',
                },
            ],
            buttonLoading: false,
            // 状态list
            statusList: [],
            // 类型下拉
            typeList: [],
            // 负责员工下拉
            principalList: [],
            dates: [],
            formData: {
                taskName: '',
                taskType: '',
                principal: '',
                taskBegin: null,
                taskEnd: null,
                content: '',
                type: '',
                routesId: '',
                routesNumber: '',
                devices: [],
                sparePartsList: [],
            },
            addOrEditTask: '发布任务',
            // 详情数据
            detailData: {},
            imageUrlList: [],
            // 处理意见数据
            dealData: {
                imageUrlList: [],
                handlingOpinion: '',
            },
            rules: {
                principal: {
                    required: true,
                },
            },
            commonAdd: require('../images/common_add.png'),
            commonDel: require('../images/common_del.png'),
            timeTypeList: [
                {
                    id: 1,
                    value: 1,
                    name: '今日',
                },
                {
                    id: 4,
                    value: 4,
                    name: '本周',
                },
                {
                    id: 2,
                    value: 2,
                    name: '本月',
                },
                {
                    id: 3,
                    value: 3,
                    name: '全年',
                },
                {
                    id: 666,
                    value: 5,
                    name: '自定义',
                },
            ],
            // 发布任务
            showAddTask: false,
            // 关联设备1
            correlation1: [],
            // 关联路线1
            route1: [],
            // 零备件1
            spareParts1: [],
            // 任务详情弹窗
            showDetailTask: false,
            // 处理意见弹窗
            showDeal: false,
        };
    },
    mounted() {
        if (this.taskType) {
            if (this.taskType == '2') {
                this.searchData.taskType = '2';
                this.searchData.type = '1';
                this.formData.taskType = '2';
                this.formData.type = '1';
            }

            if (this.taskType == '4') {
                this.searchData.taskType = '2';
                this.searchData.type = '2';
                this.formData.taskType = '2';
                this.formData.type = '2';
            } else {
                this.searchData.taskType = this.taskType;
                this.formData.taskType = this.taskType;
            }
        }
        this.getTopData();
        this.userList();
        this.getPageList();
        this.getRouteList();
        this.getSpareParts();
        // this.correlationList1()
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
                taskName: '',
                taskStatus: '',
                principal: '',
                taskType: '',
                type: '',
                taskBegin: null,
                taskEnd: null,
                deviceId: null,
                dates: [],
            };

            if (this.taskType == '2') {
                this.searchData.taskType = '2';
                this.searchData.type = '1';
            }
            if (this.taskType == '4') {
                this.searchData.taskType = '2';
                this.searchData.type = '2';
            }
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
            console.log(this.device, '==============');
            if (this.device && this.device.deviceId) {
                this.searchData.deviceId = this.device.deviceId;
            }
            getPageList(this.searchData)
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
                case 1:
                    return '已提交';
                case 2:
                    return '未指派';
                case 3:
                    return '未接单';
                case 4:
                    return '处理中';
                case 5:
                    return '未确认';
                case 6:
                    return '已确认';
                case 7:
                    return '已驳回';
                default:
                    return '-';
            }
        },
        jumpClass(val) {
            switch (val) {
                case 1:
                    return 'submitted';
                case 2:
                    return 'submitted';
                case 3:
                    return 'waits';
                case 4:
                    return 'waits';
                case 5:
                    return 'completes';
                case 6:
                    return 'completes';
                case 7:
                    return 'rejected';
                default:
                    return '-';
            }
        },
        dateChange(val) {
            if (val && val.length > 1) {
                this.searchData.taskBegin = val[0];
                this.searchData.taskEnd = val[1];
            } else {
                this.searchData.taskBegin = '';
                this.searchData.taskEnd = '';
            }
        },
        addDateChange(val) {
            if (val && val.length > 1) {
                this.$set(this.formData, 'taskBegin', val[0]);
                this.$set(this.formData, 'taskEnd', val[1]);
            } else {
                this.$set(this.formData, 'taskBegin', null);
                this.$set(this.formData, 'taskEnd', null);
            }
            this.$forceUpdate();
        },
        setType(val) {
            this.topSearch.dateType = val;
            this.getTopData();
        },
        selectTime(val) {
            this.topSearch.dateType = val.value;
            this.topSearch.chartBeginDate = val.dates[0];
            this.topSearch.chartEndDate = val.dates[1];
            this.getTopData();
        },
        // 获取顶部数据接口
        getTopData() {
            getPageTopdata(this.topSearch).then((res) => {
                if (res.code == 200) {
                    this.topData = res.data || {};
                    // this.$message.success('查询成功');
                }
            });
        },
        // 负责员工下拉
        userList() {
            listUser().then((res) => {
                this.principalList = res.rows || [];
            });
        },
        // 关联设备1下拉
        correlationList1() {
            correlationList1().then((res) => {
                this.correlation1 = res.rows || [];
                this.formData.devices.map((item) => {
                    item.correlation1 = this.correlation1;
                });
            });
        },
        // 关联设备2下拉
        correlationList2(item, index) {
            const datas = item;
            datas.correlation2 = [];
            datas.deviceId = '';
            const obj = {
                productId: item.productId,
            };
            correlationList2(obj).then((res) => {
                datas.correlation2 = res.rows || [];
                this.$set(this.formData.devices, index, datas);
            });
        },
        // 获取路线下拉
        getRouteList() {
            const obj = {};
            getRouteList(obj).then((res) => {
                this.route1 = res.data?.list || [];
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
        addTask(val) {
            if (val) {
                const obj = {
                    taskType: val.taskType,
                    id: val.id,
                };
                getDetails(obj).then((res) => {
                    this.formData = JSON.parse(JSON.stringify(res.data || {}));
                    this.formData.taskType = this.formData.taskType + '';
                    if (this.formData.taskBegin && this.formData.taskEnd) {
                        this.dates = [this.formData.taskBegin, this.formData.taskEnd];
                    }
                    if (this.formData.taskType == '2') {
                        this.route1.map((item) => {
                            if (item.id == this.formData.routesId) {
                                this.formData.routesNumber = item.routeList?.length || 0;
                            }
                        });
                    } else if (this.formData.taskType == '1') {
                        this.correlationList1();
                        this.formData.devices.map((item, index) => {
                            item.correlation1 = this.correlation1;
                            const obj = {
                                productId: item.productId,
                            };
                            correlationList2(obj).then((res) => {
                                item.correlation2 = res.rows || [];
                                this.$set(this.formData.devices, index, item);
                            });
                        });
                    } else {
                        this.correlationList1();
                        this.formData.devices.map((item, index) => {
                            item.correlation1 = this.correlation1;
                            const obj = {
                                productId: item.productId,
                            };
                            correlationList2(obj).then((res) => {
                                item.correlation2 = res.rows || [];
                                this.$set(this.formData.devices, index, item);
                            });
                            console.log(item, '便利的数据');
                        });
                    }
                    this.addOrEditTask = '编辑任务';
                    this.showAddTask = true;
                });
            } else {
                this.addOrEditTask = '发布任务';
                this.showAddTask = true;
            }
        },

        // 判断发布哪种任务
        jumpType(val) {
            this.formData.sparePartsList = [];
            this.formData.devices = [];
            (this.formData.routesId = ''), (this.formData.routesNumber = '');

            if (val == 1) {
                this.correlationList1();
                this.formData.devices.push({
                    deviceId: '',
                    productId: '',
                    correlation1: this.correlation1,
                    correlation2: [],
                });
                this.formData.sparePartsList.push({
                    id: '',
                    stockQuantity: '',
                });
            } else if (val == 2) {
            } else {
                this.correlationList1();
                this.formData.devices.push({
                    deviceId: '',
                    productId: '',
                    correlation1: this.correlation1,
                    correlation2: [],
                });
            }
        },
        // 新增一项关联设备
        addOneCorrelation() {
            this.formData.devices.push({
                deviceId: '',
                productId: '',
                correlation1: this.correlation1,
                correlation2: [],
            });
        },
        // 删除一项关联设备
        delOneCorrelation(val) {
            this.formData.devices.splice(val, 1);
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
        // 路线下拉变动
        changeRoute(val) {
            this.route1.map((item) => {
                if (item.id == val) {
                    this.formData.routesNumber = item.routeList?.length || 0;
                }
            });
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
        // 取消发布任务
        addTaskCancel() {
            this.showAddTask = false;
            this.formData = {
                taskName: '',
                taskType: this.taskType,
                type: this.type,
                principal: '',
                taskBegin: null,
                taskEnd: null,
                content: '',
                dates: [],
                routesId: '',
                routesNumber: '',
                devices: [],
                sparePartsList: [],
            };

            if (this.taskType == '2') {
                this.formData.taskType = '2';
                this.formData.type = '1';
            }
            if (this.taskType == '4') {
                this.formData.taskType = '2';
                this.formData.type = '2';
            }
        },
        // 提交发布任务
        addTaskSubmit() {
            if (this.taskType == '2') {
                this.formData.taskType = '2';
                this.formData.type = '1';
            }
            if (this.taskType == '4') {
                this.formData.taskType = '2';
                this.formData.type = '2';
            }

            if (this.formData.id) {
                putTask(this.formData).then((res) => {
                    if (res.code == 200) {
                        this.$message.success('编辑成功');
                        this.addTaskCancel();
                        this.searchData.pageNum = 1;
                        this.getPageList();
                    }
                });
            } else {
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
            }
        },
        // 任务开始
        taskBegin(val) {
            const obj = {
                taskType: val.taskType,
                id: val.id,
            };
            beginTask(obj).then((res) => {
                if (res.code == 200) {
                    this.searchData.pageNum = 1;
                    this.getPageList();
                }
            });
        },
        // 任务完成
        taskComplete(val) {
            const obj = {
                taskType: val.taskType,
                id: val.id,
            };
            endTask(obj).then((res) => {
                if (res.code == 200) {
                    this.searchData.pageNum = 1;
                    this.getPageList();
                }
            });
        },
        // 审核任务
        auditTaskSubmit(status) {
            this.formData.taskStatus = status;
            putTask(this.formData).then((res) => {
                if (res.code == 200) {
                    this.$message.success('操作成功');
                    this.addTaskCancel();
                    this.searchData.pageNum = 1;
                    this.getPageList();
                }
            });
        },
        // 驳回任务
        rejectedTaskSubmit(val) {
            this.formData.taskStatus = 4;
            putTask(this.formData).then((res) => {
                if (res.code == 200) {
                    this.$message.success('操作成功');
                    this.addTaskCancel();
                    this.searchData.pageNum = 1;
                    this.getPageList();
                }
            });
        },
        // 审核通过
        waitsTaskSubmit(val) {
            this.formData.taskStatus = 6;
            putTask(this.formData).then((res) => {
                if (res.code == 200) {
                    this.$message.success('操作成功');
                    this.addTaskCancel();
                    this.searchData.pageNum = 1;
                    this.getPageList();
                }
            });
        },
        // 查看详情
        showDetail(val) {
            const obj = {
                taskType: val.taskType,
                id: val.id,
            };
            getDetails(obj).then((res) => {
                this.detailData = res.data || {};
                this.detailData.imgLists = [];
                if (this.detailData.imageUrlList && this.detailData.imageUrlList.length > 0) {
                    this.detailData.imageUrlList.forEach((item) => {
                        this.detailData.imgLists.push(item.imgUrl);
                    });
                }
                this.showDetailTask = true;
            });
        },
        // 详情弹窗关闭
        detailTaskCancel() {
            this.showDetailTask = false;
        },
        // 处理意见
        dealOpinion(val) {
            this.showDeal = true;
            this.dealData.taskType = val.taskType;
            this.dealData.id = val.id;
            const obj = {
                taskType: val.taskType,
                id: val.id,
            };
            getDetails(obj).then((res) => {
                this.formData = JSON.parse(JSON.stringify(res.data || {}));
                this.formData.taskType = this.formData.taskType + '';
                if (this.formData.taskBegin && this.formData.taskEnd) {
                    this.dates = [this.formData.taskBegin, this.formData.taskEnd];
                }

                this.dealData.handlingOpinion = this.formData.recommended;
                if (this.formData.taskType == '2') {
                    this.route1.map((item) => {
                        if (item.id == this.formData.routesId) {
                            this.formData.routesNumber = item.routeList?.length || 0;
                        }
                    });
                } else if (this.formData.taskType == '1') {
                    this.correlationList1();
                    this.formData.devices.map((item, index) => {
                        item.correlation1 = this.correlation1;
                        const obj = {
                            productId: item.productId,
                        };
                        correlationList2(obj).then((res) => {
                            item.correlation2 = res.rows || [];
                            this.$set(this.formData.devices, index, item);
                        });
                    });
                } else {
                    this.correlationList1();
                    this.formData.devices.map((item, index) => {
                        item.correlation1 = this.correlation1;
                        const obj = {
                            productId: item.productId,
                        };
                        correlationList2(obj).then((res) => {
                            item.correlation2 = res.rows || [];
                            this.$set(this.formData.devices, index, item);
                        });
                        console.log(item, '便利的数据');
                    });
                }
            });
        },
        // 处理意见取消
        dealCancel() {
            this.dealData = {};
            this.showDeal = false;
        },
        // 处理意见提交
        dealSubmit() {
            dealOpinions(this.dealData).then((res) => {
                if (res.code == 200) {
                    this.searchData.pageNum = 1;
                    this.getPageList();
                    this.showDeal = false;
                    this.$message.success('操作成功');
                }
            });
        },
        // 处理意见上传
        getImagePath(val) {
            this.dealData.imageUrlList = [];
            if (val) {
                const arr = val.split(',');
                arr.map((item) => {
                    this.dealData.imageUrlList.push({
                        imgUrl: item,
                    });
                });
            }
        },
        changePrincipal() {
            if (this.formData.taskStatus == 1) {
                this.formData.repair.repairPersonName = this.principalList.find((u) => u.userId === this.formData.repair.repairPerson).nickName;
            } else if (this.formData.taskStatus == 2) {
                // this.formData.inspection.principalName = this.principalList.find(u => u.userId === this.formData.inspection.executor).nickName;
            } else if (this.formData.taskStatus == 3) {
                // this.formData.maintain.maintainHumanName = this.principalList.find(u => u.userId === this.formData.maintain.staffId).nickName;
            }
        },
    },
};
</script>

<style lang="scss" scoped>
.common_page {
    height: 100%;
    // background: #fff !important;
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
    background: rgba(213, 148, 51, 0.1);
    border-radius: 4px 4px 4px 4px;
    color: #ffa733;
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

.submitted {
    width: 58px;
    height: 28px;
    line-height: 28px;
    text-align: center;
    background: rgba(120, 119, 119, 0.1);
    border-radius: 4px 4px 4px 4px;
    color: #656565;
    font-size: 14px;
    margin: 0 auto;
}

.rejected {
    width: 58px;
    height: 28px;
    line-height: 28px;
    text-align: center;
    background: rgba(248, 108, 108, 0.1);
    border-radius: 4px 4px 4px 4px;
    color: #fa4c4c;
    font-size: 14px;
    margin: 0 auto;
}

::v-deep .el-form {
    background: #fff;

    .el-form-item__label {
        text-align: left;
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
    /* margin-bottom: 20px; */
}

.special_card {
    padding-bottom: 15px;
}

.head_content {
    display: flex;
    align-items: center;
    justify-content: space-between;

    .single_content {
        width: 32%;
        height: 140px;
        padding: 20px;
        background: #f7f8f9;
        border: 1px solid rgba(0, 0, 0, 0.08);

        .single_content_head {
            display: flex;
            align-items: flex-end;
            font-size: 16px;
            font-weight: 500;
            color: #333333;
            line-height: 24px;
            margin-bottom: 15px;

            .single_head_data {
                display: flex;
                align-items: flex-end;
                margin-left: 20px;
                font-size: 26px;
                font-weight: bold;
                color: #3399ff;
                line-height: 30px;

                .single_head_unit {
                    font-size: 16px;
                    line-height: 21px;
                }
            }
        }

        .single_content_bottom {
            display: flex;
            align-items: center;
            justify-content: space-between;

            .single_bottom_data {
                width: 33%;
                height: 40px;
                border-left: 1px solid rgba(0, 0, 0, 0.08);
                padding-left: 16px;

                .single_bottom_title {
                    font-size: 14px;
                    font-weight: 400;
                    color: #333333;
                    line-height: 20px;
                }

                .single_bottom_value {
                    font-size: 20px;
                    font-weight: bold;
                    color: #3399ff;
                    line-height: 30px;
                }
            }

            .single_bottom_data:first-of-type {
                border-left: none;
                padding-left: 0px;
            }
        }
    }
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
