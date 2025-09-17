<template>
    <div class="common_page special_class">
        <div class="common_page_content">
            <el-form ref="queryForm" :inline="true" :model="searchData" label-width="80px" style="margin-bottom: -20px">
                <el-form-item label="巡检路线" prop="name">
                    <el-input v-model="searchData.name" placeholder="请输入内容"></el-input>
                </el-form-item>
                <el-form-item label="点位数量" prop="batchNumber">
                    <el-input v-model="searchData.number" placeholder="请输入内容"></el-input>
                </el-form-item>
                <el-form-item>
                    <el-button v-hasPermi="['inspection:route:query']" :loading="buttonLoading" icon="el-icon-search"
                        size="mini" type="primary" @click="search">{{ $t('search') }}</el-button>
                    <el-button v-hasPermi="['inspection:route:query']" :loading="buttonLoading" icon="el-icon-refresh"
                        size="mini" @click="resetFields">{{ $t('reset') }}</el-button>
                </el-form-item>
            </el-form>

            <div class="page_content_bottom">
                <div class="mb20 mt20">
                    <el-button v-hasPermi="['inspection:route:add']" :loading="buttonLoading" icon="el-icon-plus" plain
                        size="mini" type="primary" @click="addRoute('')">新增线路</el-button>
                </div>
                <sysTable :columns="setTableColumns" :curr-page="searchData.currPage" :data="setTableData"
                    :page-size="searchData.pageSize" :total-page="pageTotal" @currentChange="currentChange"
                    @sizeChange="sizeChange">
                    <template #state="scope">
                        <div :class="jumpClass(scope.scope.row.state)">{{ jumpState(scope.scope.row.state) }}</div>
                    </template>
                    <template #operation="scope">
                        <el-button v-hasPermi="['inspection:route:edit']" class="ope_btn" type="text"
                            @click="showEdit(scope.scope.row)">编辑</el-button>
                        <el-button v-hasPermi="['inspection:route:list']" class="ope_btn" type="text"
                            @click="showRouteDetail(scope.scope.row)">详情</el-button>
                        <el-button v-hasPermi="['inspection:route:detail']" class="ope_btn" type="text"
                            @click="delRoute(scope.scope.row)">删除</el-button>
                    </template>
                </sysTable>
            </div>
        </div>
        <el-dialog :title="addOrEditTitle" :visible.sync="shwoAddRoute" append-to-body width="560px"
            @close="addRouteCancel">
            <el-form ref="form" :model="formData" label-width="80px">
                <el-row>
                    <el-col :span="24">
                        <el-form-item label="线路名称" prop="name">
                            <el-input v-model="formData.name" placeholder="请输入" style="width: 265px" />
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="24">
                        <el-form-item label="线路简介" prop="remark" style="margin-bottom: 0px">
                            <el-input v-model="formData.remark" placeholder="请输入" rows="2" style="width: 265px"
                                type="textarea" />
                        </el-form-item>
                    </el-col>
                </el-row>
            </el-form>
            <div class="route_bottom">
                <div class="common_titless alone_title">巡检路线</div>
                <!-- <div class="route_bottom_data">
          <div class="single_route" v-for="(item, index) in formData.routeList" :key="index">
            <div class="single_route_num">{{ index + 1 }}</div>
            <div class="single_route_value">
              <el-select v-model="item.id" clearable placeholder="请选择打卡点">
                <el-option
                  v-for="ite in punchInList"
                  :key="ite.id"
                  :label="ite.number"
                  :value="ite.id"
                />
              </el-select>
            </div>
            <div class="single_route_icon" v-if="index != 0" @click="delRouteLine(index)">
              <el-image style="width:20px;height: 20px;" :src="commonDel"></el-image>
            </div>
          </div>
        </div>
        <div class="add_box" @click="addRouteLine">
          <el-image style="width:20px;height: 20px;" :src="commonAdd"></el-image>
          <div class="add_box_title">添加触发规则</div>
        </div> -->
                <el-form ref="form" :model="formData" label-width="80px">
                    <el-row>
                        <el-col v-for="(item, index) in formData.routeList" :key="index" :span="24">
                            <el-form-item label="关联设备" prop="mode">
                                <el-select v-model="item.productId" clearable filterable placeholder="请选择"
                                    style="width: 42%" @change="correlationList2(item, index)">
                                    <el-option v-for="ite in item.correlation1" :key="ite.updateTime"
                                        :label="ite.productName" :value="ite.productId" />
                                </el-select>
                                <el-select v-model="item.deviceId" clearable filterable placeholder="请选择"
                                    style="width: 42%; margin: 0 6px">
                                    <el-option v-for="ite in item.correlation2" :key="ite.deviceId"
                                        :label="ite.deviceName" :value="ite.deviceId" />
                                </el-select>
                                <div class="operation_btn">
                                    <div class="operation_btn_content">
                                        <el-image :src="commonAdd" style="width: 25px; height: 25px; cursor: pointer"
                                            @click="addOneCorrelation"></el-image>
                                        <el-image v-if="formData.routeList.length > 1" :src="commonDel"
                                            style="width: 25px; height: 25px; margin-left: 5px; cursor: pointer"
                                            @click="delOneCorrelation(index)"></el-image>
                                    </div>
                                </div>
                            </el-form-item>
                        </el-col>
                    </el-row>
                </el-form>
            </div>
            <div slot="footer" class="dialog-footer">
                <el-button @click="addRouteCancel">取 消</el-button>
                <el-button type="primary" @click="addRouteSubmit">提 交</el-button>
            </div>
        </el-dialog>
        <el-dialog :title="detailTitle" :visible.sync="routeDetail" append-to-body class="special_line_detail"
            width="748px">
            <div class="routeDetailBox">
                <div v-for="(item, index) in this.detailData.routeList" :key="index" class="single_detail_route">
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
import { addInspectionRoute, delInspectionRoute, editInspectionRoute, getInspectionRouteList, getInspectionRoutePunch } from '../api/maintain/index';
import { correlationList1, correlationList2 } from '../api/maintain/devops';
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
            default: null,
        },
    },
    data() {
        return {
            searchData: {
                pageSize: 10,
                currPage: 1,
                name: '',
                number: '',
            },
            setTableData: [],
            pageTotal: 0,
            buildList: [],
            setTableColumns: [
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
            buttonLoading: false,
            formData: {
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
            // commonAdd: require('../images/common_add.png'),
            // commonDel: require('../images/common_del.png'),
            addOrEditTitle: '新增巡检路线',
            batchList: [],
            segmentList: [],
            taskList: false,
            // 巡检日程
            inspectionDateList: {},
            scheduleData: {
                date: '',
            },
            // 巡检日程end
            // 巡检线路
            shwoAddRoute: false,
            routeDetail: false,
            detailData: {},
            detailTitle: '',
            routedataList: [
                {
                    value: '',
                },
            ],
            routedataDetail: [
                {
                    id: 1,
                    name: '配电房1',
                },
                {
                    id: 2,
                    name: '配电房2',
                },
                {
                    id: 3,
                    name: '配电房3',
                },
                {
                    id: 4,
                    name: '配电房4',
                },
                {
                    id: 5,
                    name: '配电房5',
                },
                {
                    id: 6,
                    name: '配电房6',
                },
                {
                    id: 7,
                    name: '配电房7',
                },
            ],
            punchInList: [],
            commonAdd: require('../images/common_add.png'),
            commonDel: require('../images/common_del.png'),
            correlation1: [],
        };
    },
    mounted() {
        this.getPageList();
        this.getInspectionRoutePunch();
        this.correlationList1();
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
        currentChange(val) {
            this.searchData.currPage = val;
            this.getPageList();
        },
        getPageList() {
            // const objs = {
            //   pageSize: this.searchData.pageSize,
            //   currPage: this.searchData.currPage
            // }
            getInspectionRouteList(this.searchData)
                .then((res) => {
                    this.setTableData = res.data.list || [];
                    this.pageTotal = res.data.total || 0;
                    this.buttonLoading = false;
                })
                .finally(() => {
                    this.buttonLoading = false;
                });
        },
        // 获取新增打卡点
        getInspectionRoutePunch() {
            getInspectionRoutePunch().then((res) => {
                this.punchInList = res.data || [];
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

        handleClick(val) { },
        setData(val, index) {
            const vals = index.day.split('-')[2];
            return vals;
        },
        setTask(val, index) {
            const dataList = this.inspectionDateList[index.day] || [];
            return dataList;
        },
        showTaskList(val) {
            this.taskList = true;
        },
        // 巡检路线

        addRoute(val) {
            this.addRouteCancel();
            this.addOrEditTitle = '新增巡检路线';
            this.shwoAddRoute = true;
        },
        showEdit(val) {
            this.addOrEditTitle = '编辑巡检路线';
            this.formData = JSON.parse(JSON.stringify(val));
            this.formData.routeList.map((item, index) => {
                item.correlation1 = this.correlation1;
                this.correlationList2(item, index);
            });
            if (this.formData.routeList.length == 0) {
                this.formData.routeList.push({
                    deviceId: '',
                    productId: '',
                    correlation1: [],
                    correlation2: [],
                });
            }
            console.log(this.formData, '23423443242');
            this.shwoAddRoute = true;
            // const obj = {
            //   id: val.id
            // }
            // editInspectionRoute(obj).then(res=> {

            // })
        },
        showRouteDetail(val) {
            this.detailData = val;
            this.detailTitle = this.detailData.name + '-巡检路线详情';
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
                            this.searchData.pageNum = 1;
                            this.getPageList();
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
        addRouteLine() {
            this.formData.routeList.push({
                deviceId: '',
                productId: '',
                correlation1: this.correlation1,
                correlation2: [],
            });
        },
        delRouteLine(val) {
            this.formData.routeList.splice(val, 1);
        },
        addRouteSubmit() {
            if (this.addOrEditTitle == '新增巡检路线') {
                addInspectionRoute(this.formData).then((res) => {
                    if (res.code == 200) {
                        this.$message.success('新增成功');
                        this.addRouteCancel();
                        this.searchData.currPage = 1;
                        this.getPageList();
                    }
                });
            } else {
                editInspectionRoute(this.formData).then((res) => {
                    if (res.code == 200) {
                        this.$message.success('编辑成功');
                        this.addRouteCancel();
                        this.searchData.currPage = 1;
                        this.getPageList();
                    }
                });
            }
        },
        addRouteCancel() {
            this.shwoAddRoute = false;
            this.formData = {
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
        // end-巡检路线
        // 关联设备1下拉
        correlationList1() {
            correlationList1().then((res) => {
                this.correlation1 = res.rows || [];
                this.formData.routeList[0].correlation1 = this.correlation1;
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
                this.$set(this.formData.routeList, index, datas);
            });
        },
        // 新增一项关联设备
        addOneCorrelation() {
            this.formData.routeList.push({
                deviceId: '',
                productId: '',
                correlation1: this.correlation1,
                correlation2: [],
            });
        },
        // 删除一项关联设备
        delOneCorrelation(val) {
            this.formData.routeList.splice(val, 1);
        },
    },
};
</script>

<style lang="scss" scoped>
.common_page {
    height: 100%;
    background: #fff !important;
    overflow: hidden !important;
}

.special_class {
    overflow: hidden;
    /* background: #f3f4f5 !important;
  padding: 16px 20px; */

    .common_page_content {
        background: #fff;
        padding: 16px;
    }
}

.page_content_bottom {
    background: #fff;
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
                // width: 66px;
                padding: 0 10px;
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
</style>
