<template>
    <div class="common_page special_class">
        <!-- 保养计划列表 -->
        <el-card class="main-card">
            <div slot="header" class="clearfix">
                <span>保养管理</span>
            </div>
            <div class="page_content_bottom">
                <el-row>
                    <el-col :span="16">
                        <el-row>
                            <el-col :span="24">
                                <el-button type="primary" size="mini" :loading="buttonLoading" icon="el-icon-plus"
                                    @click="toAddPage">{{ $t('add') }}</el-button>
                                <el-button type="danger" size="mini" :disabled="ids.length == 0" @click="handleDelete"
                                    icon="el-icon-delete" :loading="buttonLoading">删除</el-button>
                            </el-col>
                        </el-row>
                    </el-col>
                    <el-col :span="8">
                        <el-row :gutter="10">
                            <el-col :span="20">
                                <el-input placeholder="请输入计划单号或计划主题">
                                    <el-button slot="append" v-model="searchData.searchValue" icon="el-icon-search"
                                        @click="getPageList"></el-button>
                                </el-input>
                            </el-col>
                            <el-col :span="2">
                                <el-popover placement="bottom-end" width="800" trigger="click">
                                    <el-form ref="searchData" :model="searchData" :rules="rules" label-width="100px">
                                        <el-row>
                                            <el-col :span="12">
                                                <el-form-item label="计划编号" prop="taskNumber">
                                                    <el-input v-model="searchData.taskNumber" placeholder="请输入" />
                                                </el-form-item>
                                            </el-col>
                                            <el-col :span="12">
                                                <el-form-item label="计划名称" prop="taskName">
                                                    <el-input v-model="searchData.taskName" placeholder="请输入" />
                                                </el-form-item>
                                            </el-col>
                                        </el-row>
                                        <el-row>
                                            <el-col :span="12">
                                                <el-form-item label="状态" prop="status">
                                                    <el-select v-model="searchData.status" placeholder="状态" clearable
                                                        size="small">
                                                        <el-option v-for="st in statusList" :key="st.id"
                                                            :label="st.name" :value="parseInt(st.id)" />
                                                    </el-select>
                                                </el-form-item>
                                            </el-col>
                                            <el-col :span="12">
                                                <el-form-item label="计划类型" prop="taskTypeId">
                                                    <el-radio-group v-model="searchData.taskTypeId">
                                                        <el-radio v-for="dict in dict.type.devops_maintain_type"
                                                            :key="dict.value" :label="dict.value">
                                                            {{ dict.label }}
                                                        </el-radio>
                                                    </el-radio-group>
                                                </el-form-item>
                                            </el-col>
                                        </el-row>
                                        <el-row>
                                            <el-col :span="12">
                                                <el-form-item label="设备名称" prop="deviceName">
                                                    <el-input v-model="searchData.deviceName" placeholder="请输入" />
                                                </el-form-item>
                                            </el-col>
                                            <el-col :span="12">
                                                <el-form-item label="设备编号" prop="serialNumber">
                                                    <el-input v-model="searchData.serialNumber" placeholder="请输入" />
                                                </el-form-item>
                                            </el-col>
                                        </el-row>
                                        <el-row>
                                            <el-col :span="12">
                                                <el-form-item label="设备类型" prop="productId">
                                                    <el-select v-model="searchData.productId" filterable clearable
                                                        style="width: 100%" placeholder="请选择">
                                                        <el-option v-for="ite in correlation1" :key="ite.updateTime"
                                                            :label="ite.productName" :value="ite.productId" />
                                                    </el-select>
                                                </el-form-item>
                                            </el-col>
                                        </el-row>
                                        <el-row>
                                            <el-col :span="12">
                                                <el-form-item label="创建时间" prop="dates">
                                                    <el-date-picker v-model="searchData.dates" type="datetimerange"
                                                        format="yyyy-MM-dd HH:mm:ss" value-format="yyyy-MM-dd HH:mm:ss"
                                                        @change="dateChange" style="width: 100%" range-separator="至"
                                                        start-placeholder="开始日期"
                                                        end-placeholder="结束日期"></el-date-picker>
                                                </el-form-item>
                                            </el-col>
                                        </el-row>
                                    </el-form>
                                    <div class="dialog-footer" style="text-align: right; margin: 0">
                                        <el-button type="primary" size="mini" @click="currentChange(1)">查 询</el-button>
                                        <el-button size="mini" @click="resetFields">清 空</el-button>
                                    </div>
                                    <el-button slot="reference" type="primary" icon="el-icon-more" plain
                                        size="medium" />
                                </el-popover>
                            </el-col>
                        </el-row>
                    </el-col>
                </el-row>
            </div>
            <div class="page_content_bottom">
                <sysTable :data="setTableData" :columns="setTableColumns" :curr-page="searchData.pageNum"
                    :total-page="pageTotal" :page-size="searchData.pageSize" @sizeChange="sizeChange"
                    @currentChange="currentChange" @selection-change="handleSelectionChange">
                    <template #status="{ scope }">
                        <el-tag v-if="scope.row.status" :type="statusList.find((st) => st.id == scope.row.status).type">
                            {{statusList.find((st) => st.id == scope.row.status).name}}
                        </el-tag>
                    </template>
                    <template #taskTypeId="scope">
                        <dict-tag :options="dict.type.devops_maintain_type" :value="scope.scope.row.taskTypeId" />
                    </template>
                    <template #operation="scope">
                        <el-button size="small" type="primary" plain style="padding: 5px" icon="el-icon-view"
                            @click="showDetail(scope.scope.row)">详情</el-button>
                    </template>
                </sysTable>
            </div>
        </el-card>
    </div>
</template>

<script>
import { correlationList1, deleteTaskByIds, taskList } from '../api/maintain/devops';
import sysTable from '../components/SysTable';
import Title from '../components/Title';

export default {
    name: 'equipmentEnergy',
    dicts: ['devops_maintain_type', 'devops_task_type', 'devops_task_status'],
    components: {
        sysTable,
        Title,
    },
    data() {
        ////
        return {
            searchData: {
                pageSize: 10,
                pageNum: 1,
                productId: null,
                taskNumber: null,
                taskName: '',
                principal: '',
                startTime: '',
                status: null,
                endTime: '',
                dates: [],
            },
            setTableData: [],
            pageTotal: 0,
            buildList: [],
            setTableColumns: [
                {
                    label: '选择',
                    width: '50',
                    align: 'center',
                    type: 'selection',
                    fixed: 'left',
                },
                {
                    label: '序号',
                    width: '50',
                    align: 'center',
                    type: 'index',
                    fixed: 'left',
                },
                {
                    label: '计划编号',
                    prop: 'taskNumber',
                    width: '220',
                    align: 'center',
                    // fixed: 'left',
                    showOverflowTooltip: true,
                },
                {
                    label: '计划名称',
                    prop: 'taskName',
                    width: '220',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: '状态',
                    prop: 'status',
                    width: '80',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: '计划类型',
                    prop: 'taskTypeId',
                    minWidth: '80',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: '周期',
                    prop: 'period',
                    minWidth: '60',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: '设备名称',
                    prop: 'device.deviceName',
                    width: '180',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: '设备编号',
                    prop: 'device.serialNumber',
                    width: '150',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: '规格型号',
                    prop: 'device.modelName',
                    width: '160',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: '设备类型',
                    prop: 'device.productName',
                    width: '180',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: '存放位置',
                    prop: 'device.placement',
                    width: '150',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: '计划开始时间',
                    prop: 'startTime',
                    width: '180',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: '计划结束时间',
                    prop: 'endTime',
                    width: '180',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: '创建人',
                    prop: 'createUserName',
                    width: '120',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: '创建时间',
                    prop: 'createDate',
                    width: '180',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: '操作',
                    prop: 'operation',
                    fixed: 'right',
                    width: '100',
                    align: 'center',
                },
            ],
            buttonLoading: false,
            // 类型下拉
            typeList: [],
            // 负责人下拉
            principalList: [],
            formData: {
                maintain: {},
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
            ids: [],
        };
    },
    mounted() {
        this.getPageList();
        this.correlationList1();
    },
    methods: {
        toAddPage() {
            this.$router.push(`/device-maintain/maintenance-add?id=0`);
        },
        // 关联设备1下拉
        correlationList1() {
            correlationList1().then((res) => {
                this.correlation1 = res.rows || [];
            });
        },
        resetFields() {
            this.$refs.searchData.resetFields();
            this.currentChange(1);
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
            taskList(this.searchData)
                .then((res) => {
                    console.log(res, '列表');
                    for (const re of res.rows) {
                        if (re.devices) {
                            re.device = re.devices[0];
                        }
                    }
                    this.setTableData = res.rows || [];
                    this.pageTotal = res.total || 0;
                    this.buttonLoading = false;
                })
                .finally(() => {
                    this.buttonLoading = false;
                });
        },
        dateChange(val) {
            if (val && val.length > 1) {
                this.searchData.startTime = val[0];
                this.searchData.endTime = val[1];
            } else {
                this.searchData.startTime = '';
                this.searchData.endTime = '';
            }
        },
        // 发布任务
        maintenanceDetail() {
            this.$router.push(`/device-maintain/maintenance-detail?id=0`);
        },
        // 查看详情
        showDetail(val) {
            this.$router.push(`/device-maintain/maintenance-detail?id=${val.id}`);
        },
        // 多选框选中数据
        handleSelectionChange(selection) {
            this.ids = selection.map((item) => item.id);
            // 未确认的数据
            const isShenHe = selection.every((e) => e.status === 5);
        },
        // 删除按钮操作
        handleDelete() {
            const ids = this.ids;
            this.$modal
                .confirm('确认删除保养任务以及关联信息，编号为"' + ids + '"的数据项？')
                .then(function () {
                    return deleteTaskByIds(ids);
                })
                .then(() => {
                    this.getPageList();
                    this.$modal.msgSuccess('删除成功');
                })
                .catch(() => { });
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
