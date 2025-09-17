<template>
    <div class="common_page special_class">
        <el-form class="device-detail-page" ref="form" :model="formData" :rules="rules" label-width="120px" style="background: none">
            <!-- 故障报修列表 -->
            <el-card class="box-card">
                <h2 style="margin: 0">新增报修</h2>
                <div class="common_titless alone_title">
                    <span>关联设备</span>
                    <div class="btns">
                        <el-button type="primary" @click="glsbClick">选择</el-button>
                    </div>
                </div>
                <div class="common_line"></div>
                <el-row>
                    <el-col :span="12">
                        <el-form-item label="设备名称" prop="device.deviceName">
                            <el-input v-model="formData.device.deviceName" :disabled="true" placeholder="请输入" />
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="设备编号" prop="device.serialNumber">
                            <el-input v-model="formData.device.serialNumber" :disabled="true" placeholder="请输入" />
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="规格型号" prop="device.modelName">
                            <el-input v-model="formData.device.modelName" :disabled="true" placeholder="请输入" />
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="设备类型" prop="device.productName">
                            <el-input v-model="formData.device.productName" :disabled="true" placeholder="请输入" />
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="存放位置" prop="device.placement">
                            <el-input v-model="formData.device.placement" :disabled="true" placeholder="请输入" />
                        </el-form-item>
                    </el-col>
                </el-row>
            </el-card>
            <el-card class="box-card">
                <div class="common_titless alone_title">
                    <span>报修信息</span>
                    <div class="btns"></div>
                </div>
                <el-row>
                    <el-col :span="12">
                        <el-form-item label="报修单号" prop="taskNumber">
                            <el-input v-model="formData.taskNumber" :disabled="true" placeholder="请输入" />
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="报修主题" prop="taskName">
                            <el-input v-model="formData.taskName" placeholder="请输入" />
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="报修人" prop="createName">
                            <el-input v-model="formData.createName" placeholder="请输入" @click.native="selectUser" />
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="所属部门" prop="deptName">
                            <el-input v-model="formData.deptName" :disabled="true" placeholder="请输入" />
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="联系方式" prop="telephone">
                            <el-input v-model="formData.telephone" placeholder="请输入" />
                        </el-form-item>
                    </el-col>
                </el-row>
            </el-card>
            <el-card class="box-card">
                <div class="common_titless alone_title">
                    <span>故障信息</span>
                </div>
                <el-row>
                    <el-col :span="12">
                        <el-form-item label="故障时间" prop="taskDate">
                            <el-date-picker v-model="formData.taskDate" format="yyyy-MM-dd HH:mm:ss" placeholder="选择日期" type="datetime" value-format="yyyy-MM-dd HH:mm:ss"></el-date-picker>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="故障等级" prop="repair.repairLevel">
                            <el-select v-model="formData.repair.repairLevel" clearable placeholder="请选择故障等级" size="small">
                                <el-option v-for="dict in dict.type.devops_repair_level" :key="dict.value" :label="dict.label" :value="parseInt(dict.value)" />
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="故障类型" prop="repair.repairType">
                            <el-select v-model="formData.repair.repairType" clearable placeholder="请选择故障类型" size="small">
                                <el-option v-for="dict in dict.type.devops_repair_type" :key="dict.value" :label="dict.label" :value="dict.value" />
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="是否更换备件" prop="repair.isDown">
                            <el-select v-model="formData.repair.isReplaceParts" clearable placeholder="请选择是否停机" size="small">
                                <el-option v-for="dict in dict.type.devops_repair_isdown" :key="dict.value" :label="dict.label" :value="parseInt(dict.value)" />
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24">
                        <el-form-item label="故障描述" prop="content">
                            <el-input v-model="formData.content" :rows="4" type="textarea"></el-input>
                        </el-form-item>
                    </el-col>
                </el-row>
            </el-card>
            <el-card style="margin-bottom: 10px">
                <div class="common_titless alone_title">故障图片</div>
                <div class="common_line"></div>
                <el-row>
                    <el-col :span="24">
                        <image-upload ref="image-upload" v-model="repairImgs" :fileSize="10" :limit="10"></image-upload>
                    </el-col>
                </el-row>
            </el-card>
            <div class="page_content_bottom">
                <el-row>
                    <el-col :span="24" class="text-center">
                        <el-button :loading="buttonLoading" @click="closeDetail">关闭</el-button>
                        <el-button :loading="buttonLoading" type="primary" @click="submitClick">提交</el-button>
                    </el-col>
                </el-row>
            </div>
        </el-form>

        <!-- 设备列表 -->
        <deviceList ref="deviceList" @deviceEvent="getSelectProductDevice($event, 1)"></deviceList>
        <!-- 选择用户 -->
        <user-list ref="userList" @userEvent="getUserData($event)" />
    </div>
</template>

<script>
import { addTask, correlationList1, correlationList2, getDetails, getMaintenanceList, getSpareParts } from '../api/maintain/devops';
import { listUser } from '@/api/system/user';
import sysTable from '../components/SysTable/index.vue';
import Title from '../components/Title/index.vue';
import ImageUpload from '../components/ImageUpload';
import deviceList from '@/views/maintain/device/device-list.vue';
import userList from '@/views/iot/sip/user-list.vue';

export default {
    name: 'equipmentEnergy',
    dicts: ['devops_repair_type', 'devops_repair_level', 'devops_repair_isdown'],
    components: {
        userList,
        sysTable,
        Title,
        ImageUpload,
        deviceList,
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
    watch: {
        taskType: {
            handler(newVal, oldVal) {
                this.searchData.taskType = newVal || 1;
                this.formData.taskType = newVal || 1;
            },
            immediate: true,
        },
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
            buttonLoading: false,
            // 类型下拉
            typeList: [],
            // 负责人下拉
            principalList: [],
            formData: {
                repair: {},
                device: {
                    deviceId: '',
                    productName: '',
                    correlation1: this.correlation1,
                    correlation2: [],
                },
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
            rules: {
                'device.deviceName': [{ required: true, message: '设备名称不能为空' }],
                'device.serialNumber': [{ required: true, message: '设备编号不能为空' }],
                taskName: [{ required: true, message: '报修主题不能为空' }],
                createName: [{ required: true, message: '报修人不能为空' }],
                taskDate: [{ required: true, message: '故障时间不能为空' }],
                'repair.repairLevel': [{ required: true, message: '故障等级不能为空' }],
                'repair.repairType': [{ required: true, message: '故障类别不能为空' }],
                'repair.isReplaceParts': [{ required: true, message: '是否停机不能为空' }],
                content: [{ required: true, message: '故障描述不能为空' }],
            },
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
            repairImgs: [],
        };
    },
    mounted() {
        this.getPageList();
        this.userList();
        this.correlationList1();
        this.getSpareParts();
    },
    methods: {
        closeDetail() {
            this.$router.push(`/device-maintain/repair-list`);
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
            if (this.device && this.device.deviceId) {
                this.searchData.deviceId = this.device.deviceId;
            }
            getMaintenanceList(this.searchData)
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
                this.formData.device.correlation1 = this.correlation1;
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
                this.$set(this.formData.device, index, datas);
            });
        },
        // 获取备品备件下拉
        getSpareParts() {
            const obj = {};
            getSpareParts(obj).then((res) => {
                this.spareParts1 = res.data || [];
            });
        },
        // 发布任务
        addTask() {
            this.showAddTask = true;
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
                device: {
                    deviceId: '',
                    productName: '',
                    correlation1: this.correlation1,
                    correlation2: [],
                },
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
                this.formData.device = this.device;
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
            const obj = {
                taskType: val.taskType,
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

        /**获取选中的产品或设备
         * type 1=设备集合，2=产品
         */
        getSelectProductDevice(data, type) {
            if (data.selectedDeviceList) {
                this.formData.device = data.selectedDeviceList[0];
            }
        },
        glsbClick() {
            // 刷新子组件
            this.$refs.deviceList.queryParams.pageNum = 1;
            this.$refs.deviceList.openDeviceList = true;
            this.$refs.deviceList.getList();
        },

        selectUser() {
            this.$refs.userList.open = true;
            this.$refs.userList.getList();
        },
        getUserData(user) {
            if (user) {
                this.$set(this.formData, 'creator', user.userId);
                this.$set(this.formData, 'createName', user.nickName);
                this.$set(this.formData, 'deptName', user.dept.deptName);
                this.$set(this.formData, 'telephone', user.phonenumber);
            }
        },
        submitClick() {
            this.formData.device.createTime = null;
            this.formData.devices = [this.formData.device];
            this.$refs.form.validate((valid) => {
                if (valid) {
                    if (this.repairImgs && this.repairImgs.length > 0) {
                        const imgs = this.repairImgs.split(',');
                        const imgList = imgs.map((i) => ({
                            imgUrl: i,
                        }));
                        this.formData.imageUrlList = imgList;
                    }
                    addTask(this.formData).then((resp) => {
                        this.$modal.msgSuccess('保存成功');
                        this.$router.go(-1);
                    });
                }
            });
        },
    },
};
</script>

<style lang="scss" scoped>
.el-card {
    margin-bottom: 20px;
}

.common_page {
    height: 100%;
    overflow: hidden !important;

    .common_titless {
        margin: 10px 0;
        display: flex;
        justify-content: space-between;
        align-items: center;

        .btns {
            text-align: right;
        }
    }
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
