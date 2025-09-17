<template>
    <div class="common_page special_class">
        <div class="card_block">
            <div class="card_top">
                <div class="card_btn">
                    <el-button v-hasPermi="['maintain:devOps:list']" :loading="buttonLoading" icon="el-icon-search"
                        size="mini" type="primary" @click="search">查询</el-button>
                    <el-button v-hasPermi="['maintain:devOps:list']" :loading="buttonLoading" icon="el-icon-refresh"
                        size="mini" @click="resetFields">{{ $t('reset') }}</el-button>
                    <el-button v-if="false" v-hasPermi="['maintain:devOps:add']" :loading="buttonLoading"
                        icon="el-icon-plus" plain size="mini" type="primary" @click="addTask">发布任务</el-button>
                </div>
            </div>
            <el-form ref="queryForm" :inline="true" :model="searchData" label-width="80px" style="margin-bottom: 10px">
                <el-row>
                    <el-col :span="6">
                        <el-form-item label="任务名称" prop="name">
                            <el-input v-model="searchData.name" placeholder="请输入内容"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="6">
                        <el-form-item label="负责人" prop="executor">
                            <el-select v-model="searchData.executor" clearable filterable placeholder="请选择">
                                <el-option v-for="item in principalList" :key="item.userId" :label="item.nickName"
                                    :value="item.userId" />
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                        <el-form-item label="任务时间" prop="dates">
                            <el-date-picker v-model="searchData.dates" end-placeholder="结束日期"
                                format="yyyy-MM-dd HH:mm:ss" range-separator="至" start-placeholder="开始日期"
                                style="width: 250px" type="datetimerange" value-format="yyyy-MM-dd HH:mm:ss"
                                @change="dateChange"></el-date-picker>
                        </el-form-item>
                    </el-col>
                </el-row>
            </el-form>
        </div>
        <div class="page_content_bottom">
            <sysTable :columns="setTableColumns" :curr-page="searchData.currPage" :data="setTableData"
                :page-size="searchData.pageSize" :total-page="pageTotal" @currentChange="currentChange"
                @sizeChange="sizeChange">
                <template #state="scope">
                    <div :class="jumpClass(scope.scope.row.state)">{{ jumpState(scope.scope.row.state) }}</div>
                </template>
                <template #operation="scope">
                    <el-button v-hasPermi="['maintain:devOps:list']" class="ope_btn" type="text"
                        @click="showDetail(scope.scope.row)">查看详情</el-button>
                </template>
            </sysTable>
        </div>
        <!-- 发布任务弹窗 -->
        <el-dialog :visible.sync="showAddTask" append-to-body title="发布任务" width="648px">
            <el-form ref="form" :model="formData" :rules="rules" label-width="100px">
                <el-row>
                    <el-col :span="24">
                        <el-form-item label="巡检名称：" prop="taskName">
                            <el-input v-model="formData.taskName" placeholder="请输入" />
                        </el-form-item>
                    </el-col>
                    <el-col :span="24">
                        <el-form-item label="任务类型" prop="taskType">
                            <el-select v-model="formData.taskType" allow-create clearable default-first-option disabled
                                filterable placeholder="请选择" style="width: 100%">
                                <el-option v-for="dict in dict.type.devops_task_type" :key="dict.value"
                                    :label="dict.label" :value="dict.value" />
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24">
                        <el-form-item label="负责人" prop="principal">
                            <el-select v-model="formData.principal" clearable filterable placeholder="请选择"
                                style="width: 100%">
                                <el-option v-for="item in principalList" :key="item.userId" :label="item.nickName"
                                    :value="item.userId" />
                            </el-select>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="24">
                        <el-form-item label="关联路线" prop="mode">
                            <el-select v-model="formData.routesId" clearable filterable placeholder="请选择"
                                style="width: 42%" @change="changeRoute">
                                <el-option v-for="item in route1" :key="item.id" :label="item.name" :value="item.id" />
                            </el-select>
                            <el-input v-model="formData.routesNumber" disabled placeholder="请输入"
                                style="width: 42%; margin: 0 6px" />
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="24">
                        <el-form-item label="任务时间" prop="dates">
                            <el-date-picker v-model="formData.dates" end-placeholder="结束日期" format="yyyy-MM-dd HH:mm:ss"
                                range-separator="至" start-placeholder="开始日期" style="width: 100%" type="datetimerange"
                                value-format="yyyy-MM-dd HH:mm:ss" @change="addDateChange"></el-date-picker>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="24">
                        <el-form-item label="任务内容" prop="content">
                            <el-input v-model="formData.content" placeholder="请输入" rows="4" type="textarea" />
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
        <el-dialog :visible.sync="showDetailTask" append-to-body title="任务详情" width="648px">
            <el-form ref="form" :model="detailData" label-width="100px">
                <el-row>
                    <el-col :span="24">
                        <el-form-item label="巡检名称：" prop="taskName">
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
                    <div v-for="(item, index) in detailData.taskProgresses" :key="index" class="single_progress">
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
            <div v-if="detailData.imgLists && detailData.imgLists.length > 0" class="detail_bottom special_bottom">
                <div class="detail_bottom_title">图片</div>
                <imageUpload ref="image-upload" :disabled="true" :fileSize="2" :limit="detailData.imgLists.length"
                    :value="detailData.imgLists"></imageUpload>
            </div>
            <div slot="footer" class="dialog-footer">
                <el-button @click="detailTaskCancel">取 消</el-button>
            </div>
        </el-dialog>
    </div>
</template>

<script>
import { addTask, getDetails, getInspectionList, getRouteList } from '../api/maintain/devops';
import { listUser } from '@/api/system/user';
import sysTable from '../components/SysTable';
import Title from '../components/Title';
import imageUpload from "@/components/ImageUpload" // 图片上传组件

export default {
    name: 'equipmentEnergy',
    dicts: ['devops_task_type', 'devops_task_status'],
    components: {
        sysTable,
        Title,
        imageUpload
    },
    props: {
        // 巡检
        taskType: {
            type: String,
            default: null,
        },
        device: {
            type: Object,
            default: {},
        },
    },
    data() {
        return {
            searchData: {
                pageSize: 10,
                currPage: 1,
                taskType: '2',
                name: '',
                executor: '',
                beginDate: '',
                endDate: '',
                dates: [],
            },
            setTableData: [],
            pageTotal: 0,
            buildList: [],
            setTableColumns: [
                {
                    label: '任务单号',
                    prop: 'number',
                    minWidth: '180',
                    align: 'center',
                    fixed: 'left',
                    showOverflowTooltip: true,
                },
                {
                    label: '任务名称',
                    prop: 'name',
                    width: '200',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: '负责人',
                    prop: 'principal',
                    width: '200',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: '关联路线',
                    prop: 'routesName',
                    width: '200',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: '签到偏差距离',
                    prop: 'checkInDeviation',
                    width: '200',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: '处理意见',
                    prop: 'recommended',
                    width: '200',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: '完成时间',
                    prop: 'finishTime',
                    width: '200',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: '操作',
                    prop: 'operation',
                    minWidth: '200',
                    fixed: 'right',
                    align: 'center',
                },
            ],
            buttonLoading: false,
            // 类型下拉
            typeList: [],
            // 负责人下拉
            principalList: [],
            formData: {
                taskType: '2',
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
            // 关联路线1
            route1: [],
            // 任务详情弹窗
            showDetailTask: false,
        };
    },
    mounted() {
        if (this.taskType == '4') {
            this.searchData.type = 2;
        }
        if (this.taskType == '2') {
            this.searchData.type = 1;
        }
        this.getPageList();
        this.userList();
        this.getRouteList();
    },
    methods: {
        search() {
            this.buttonLoading = true;
            this.searchData.currPage = 1;
            this.getPageList();
        },
        resetFields() {
            this.searchData = {
                pageSize: 10,
                currPage: 1,
                taskType: '2',
                name: '',
                executor: '',
                beginDate: '',
                endDate: '',
                dates: [],
            };
            if (this.taskType == '4') {
                this.searchData.type = 2;
            }
            if (this.taskType == '2') {
                this.searchData.type = 1;
            }
            this.search();
        },
        sizeChange(val) {
            this.searchData.pageSize = val;
            this.getPageList();
        },
        currentChange(val) {
            this.searchData.currPage = val;
            this.getPageList();
        },
        getPageList() {
            if (this.device && this.device.deviceId) {
                this.searchData.deviceId = this.device.deviceId;
            }
            getInspectionList(this.searchData)
                .then((res) => {
                    console.log(res.data, '数据');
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
                    return 'processs ';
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
                this.searchData.beginDate = val[0];
                this.searchData.endDate = val[1];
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
        // 获取路线下拉
        getRouteList() {
            const obj = {};
            getRouteList(obj).then((res) => {
                console.log(res, '22');
                this.route1 = res.data?.list || [];
            });
        },
        // 路线下拉变动
        changeRoute(val) {
            this.route1.map((item) => {
                if (item.id == val) {
                    this.formData.routesNumber = item.routeList?.length || 0;
                }
            });
        },
        // 发布任务
        addTask() {
            this.showAddTask = true;
        },
        // 取消发布任务
        addTaskCancel() {
            this.showAddTask = false;
            this.formData = {
                taskType: '2',
            };
        },
        // 提交发布任务
        addTaskSubmit() {
            addTask(this.formData).then((res) => {
                if (res.code == 200) {
                    this.$message.success('新增成功');
                    this.addTaskCancel();
                    this.searchData.currPage = 1;
                    this.getPageList();
                }
            });
        },
        // 查看详情
        showDetail(val) {
            const obj = {
                taskType: '2',
                id: val.id,
            };
            getDetails(obj).then((res) => {
                this.detailData = res.data || {};
                this.detailData.imgLists = [];
                if (this.detailData.imageUrlList && this.detailData.imageUrlList.length > 0) {
                    this.detailData.imageUrlList.map((item) => {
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
    /* background: #f3f4f5 !important;
  padding: 16px 20px; */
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
