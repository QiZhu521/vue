<template>
    <div class="common_pages pa_scrollbar_primary">
        <el-card class="main-card">
            <div id="basic">
                <div class="basicData_content">
                    <div class="basicData_content_left">
                        <el-image :src="deviceLogo" fit="cover" style="width: 120px; height: 120px; border-radius: 4px"></el-image>
                        <div class="basicData_left_left">
                            <div class="basicData_left_title">{{ form.deviceName }}</div>
                            <div class="basicData_left_content">
                                <div class="basicData_left_content_item">
                                    <div class="basicData_left_data">
                                        设备状态：
                                        <div :class="jumpDevcieClass(form.devcieStatus)" class="basicData_left_value">
                                            {{ jumpDevcieStatus(form.devcieStatus) }}
                                        </div>
                                    </div>
                                    <div class="basicData_left_data">
                                        运行状态：
                                        <div :class="jumpClass(form.status)" class="basicData_left_value">{{ jumpState(form.status) }}</div>
                                    </div>
                                </div>
                                <div class="basicData_left_content_item">
                                    <div class="basicData_left_data">
                                        创建人：
                                        <div class="basicData_left_value">{{ form.createBy }}</div>
                                    </div>
                                    <div class="basicData_left_data">
                                        创建时间：
                                        <div class="basicData_left_value">{{ parseTime(form.createTime, '{y}-{m}-{d}') }}</div>
                                    </div>
                                </div>
                                <div class="basicData_left_content_item">
                                    <div class="basicData_left_data">
                                        存放位置：
                                        <div class="basicData_left_value">{{ form.placement }}</div>
                                    </div>
                                    <div class="basicData_left_data">
                                        更新时间：
                                        <div class="basicData_left_value">{{ parseTime(form.updateTime, '{y}-{m}-{d}') }}</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="basicData_content_right flex-center">
                        <div class="device-info">
                            <div class="device-ercode">
                                <div class="ercode-tag" style="margin-right: 12px" v-hasPermi="['iot:device:query']" @click="handleViewMqtt">
                                    <div class="tag-icon flex-center">
                                        <img src="../../../assets/icon/icon-info.png" alt="" />
                                    </div>
                                    <div class="tag-label">认证信息</div>
                                </div>
                                <div class="ercode-tag" v-hasPermi="['iot:device:query']" @click="openSummaryDialog">
                                    <div class="tag-icon flex-center">
                                        <img src="../../../assets/icon/icon-ercode.png" alt="" />
                                    </div>
                                    <div class="tag-label">二维码</div>
                                </div>
                            </div>
                            <div class="device-switch" style="display: flex">
                                <div class="switch_box" style="margin-right: 12px">
                                    设备影子：
                                    <el-switch v-model="form.isShadow" :active-value="1" :inactive-value="0" :width="50" active-color="#3a9afc" @change="setShadow(form.isShadow)"></el-switch>
                                </div>
                                <div class="switch_box">
                                    禁用设备：
                                    <el-switch v-model="form.status" :active-value="2" :inactive-value="4" :width="50" active-color="#3a9afc" @change="disableDevice"></el-switch>
                                </div>
                            </div>
                        </div>
                        <div>
                            <div :style="{ backgroundImage: `url(${deviceBackground})` }" class="type_box">
                                <div class="type_number">{{ form.score }}</div>
                            </div>
                            <div class="type_name">
                                <el-popover placement="top" trigger="hover" width="100">
                                    <p>优秀：100分</p>
                                    <p>良好：80分</p>
                                    <p>一般：60分</p>
                                    <p>较差：30分</p>
                                    <p>故障：0分</p>
                                    <i slot="reference" class="el-icon-question"></i>
                                </el-popover>
                                {{ jumpscore(form.score) }}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="special_basicData">
                <el-tabs v-model="activeName" @tab-click="handleTabClick">
                    <el-tab-pane label="基础信息" name="first"></el-tab-pane>
                    <el-tab-pane label="设备用户" name="second"></el-tab-pane>
                    <el-tab-pane label="设备定时" name="third"></el-tab-pane>
                    <el-tab-pane label="运行状态" name="fourth"></el-tab-pane>
                    <el-tab-pane label="设备日志" name="fifth"></el-tab-pane>
                    <el-tab-pane label="实时监控" name="eighth"></el-tab-pane>
                    <el-tab-pane label="监控统计" name="ninth"></el-tab-pane>
                    <el-tab-pane label="运行分析" name="analysis"></el-tab-pane>
                    <el-tab-pane label="购置信息" name="purchase"></el-tab-pane>
                    <el-tab-pane label="设备图片" name="imgs"></el-tab-pane>
                    <el-tab-pane label="关联备件" name="parts"></el-tab-pane>
                    <el-tab-pane label="维修记录" name="service"></el-tab-pane>
                    <el-tab-pane label="保养记录" name="maintain"></el-tab-pane>
                    <el-tab-pane label="巡检记录" name="inspection"></el-tab-pane>
                    <el-tab-pane label="点检记录" name="spot"></el-tab-pane>
                    <el-tab-pane label="生命周期" name="operate"></el-tab-pane>
                </el-tabs>
            </div>
        </el-card>
        <device-basics v-show="activeName == 'first'" id="device-basics" ref="deviceBasics" :device.sync="form" @save="getDevice(form.deviceId)" />
        <device-user v-show="activeName == 'second'" ref="deviceUser" :device="form" @userEvent="getUserData($event)" />
        <device-timer v-show="activeName == 'third'" ref="deviceTimer" :device="form" />
        <running-status v-show="activeName == 'fourth'" ref="runningStatus" :device="form" @statusEvent="getDeviceStatusData($event)" />
        <device-log v-show="activeName == 'fifth'" ref="deviceLog" :device="form" />
        <device-monitor v-show="activeName == 'eighth'" ref="deviceMonitor" :device="form" />
        <device-statistic v-show="activeName == 'ninth'" ref="deviceStatistic" :device="form" />
        <div class="device-detail-page" v-show="activeName == 'analysis'">
            <el-card class="main-card">
                <div class="echarts_head">
                    <div class="common_title">运行分析</div>
                    <div class="echarts_head_right" style="display: flex">
                        <timeType :typeList="timeTypeList" @selectTime="selectTime" @setType="setType"></timeType>
                        <el-button icon="el-icon-plus" plain size="mini" style="margin-left: 20px" type="primary" @click="addTaskData">添加运维任务</el-button>
                    </div>
                </div>
            </el-card>
            <el-card class="main-card">
                <div v-loading="charts1" style="height: 246px; width: 48%">
                    <div ref="devops_situation" style="height: 246px; width: 100%"></div>
                </div>
            </el-card>
            <el-card class="main-card">
                <div v-loading="charts2" style="height: 246px; width: 48%">
                    <div ref="online_situation" style="height: 246px; width: 100%"></div>
                </div>
            </el-card>
        </div>
        <device-purchase v-show="activeName == 'purchase'" ref="devicePurchase" :device.sync="form"></device-purchase>
        <device-imgs v-show="activeName == 'imgs'" ref="deviceImgs" :device="form"></device-imgs>
        <device-parts v-show="activeName == 'parts'" ref="deviceParts" :device="form"></device-parts>
        <device-service v-show="activeName == 'service'" ref="deviceService" :device="form"></device-service>
        <device-maintain v-show="activeName == 'maintain'" ref="deviceMaintain" :device="form"></device-maintain>
        <device-inspection v-show="activeName == 'inspection'" ref="deviceInspection" :device="form"></device-inspection>
        <device-spot v-show="activeName == 'spot'" ref="deviceSpot" :device="form"></device-spot>
        <device-operate v-show="activeName == 'operate'" ref="deviceOperate" :device="form"></device-operate>
        <el-card style="text-align: center; margin-top: 20px">
            <el-button @click="closeDetail">关 闭</el-button>
        </el-card>
        <!-- 发布任务弹窗 -->
        <el-dialog :visible.sync="showAddTask" append-to-body title="发布任务" width="648px">
            <el-form ref="form" :model="formData" label-width="100px">
                <el-row>
                    <el-col :span="24">
                        <el-form-item label="任务名称" prop="taskName">
                            <el-input v-model="formData.taskName" placeholder="请输入" />
                        </el-form-item>
                    </el-col>
                    <el-col :span="24">
                        <el-form-item label="任务类型" prop="taskType">
                            <el-select v-model="formData.taskType" allow-create clearable default-first-option filterable placeholder="请选择" style="width: 100%" @change="jumpType">
                                <el-option v-for="dict in dict.type.devops_task_type" :key="dict.value" :label="dict.label" :value="dict.value" />
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24">
                        <el-form-item label="负责人" prop="principal">
                            <el-select v-model="formData.principal" clearable filterable placeholder="请选择" style="width: 100%">
                                <el-option v-for="item in principalList" :key="item.userId" :label="item.nickName" :value="item.userId" />
                            </el-select>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row v-if="formData.taskType == '3' || formData.taskType == '1'">
                    <el-col v-for="(item, index) in formData.devices" :key="index" :span="24">
                        <el-form-item label="关联设备" prop="mode">
                            <el-select v-model="item.productId" disabled placeholder="请选择" style="width: 42%">
                                <el-option v-for="ite in item.correlation1" :key="ite.updateTime" :label="ite.productName" :value="ite.productId" />
                            </el-select>
                            <el-select v-model="item.deviceId" disabled placeholder="请选择" style="width: 42%; margin: 0 6px">
                                <el-option v-for="ite in item.correlation2" :key="ite.deviceId" :label="ite.deviceName" :value="ite.deviceId" />
                            </el-select>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row v-if="formData.taskType == '2'">
                    <el-col :span="24">
                        <el-form-item label="关联路线" prop="mode">
                            <el-select v-model="formData.routesId" clearable placeholder="请选择" style="width: 42%" @change="changeRoute">
                                <el-option v-for="item in route1" :key="item.id" :label="item.name" :value="item.id" />
                            </el-select>
                            <el-input v-model="formData.routesNumber" disabled placeholder="请输入" style="width: 42%; margin: 0 6px" />
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row v-if="formData.taskType == '1'">
                    <el-col v-for="(item, index) in formData.sparePartsList" :key="index" :span="24">
                        <el-form-item label="关联零备件" prop="mode">
                            <el-select v-model="item.id" clearable placeholder="请选择" style="width: 42%" @change="changeSpare(item, index)">
                                <el-option v-for="ite in spareParts1" :key="ite.id" :label="ite.partName" :value="ite.id" />
                            </el-select>
                            <el-input v-model="item.stockQuantity" disabled placeholder="请输入" style="width: 42%; margin: 0 6px" />
                            <div class="operation_btn">
                                <div class="operation_btn_content">
                                    <el-image :src="commonAdd" style="width: 25px; height: 25px; cursor: pointer" @click="addOneSpare"></el-image>
                                    <el-image
                                        v-if="formData.sparePartsList && formData.sparePartsList.length > 1"
                                        :src="commonDel"
                                        style="width: 25px; height: 25px; margin-left: 5px; cursor: pointer"
                                        @click="delOneSpare"
                                    ></el-image>
                                </div>
                            </div>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="24">
                        <el-form-item label="任务时间" prop="dates">
                            <el-date-picker
                                v-model="formData.dates"
                                end-placeholder="结束日期"
                                format="yyyy-MM-dd HH:mm:ss"
                                range-separator="至"
                                start-placeholder="开始日期"
                                style="width: 100%"
                                type="datetimerange"
                                value-format="yyyy-MM-dd HH:mm:ss"
                                @change="addDateChange"
                            ></el-date-picker>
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
        <!-- 二维码 -->
        <el-dialog :visible.sync="openSummary" append-to-body class="qcode-dialog" title="设备二维码" width="500px">
            <div id="printQcode" ref="printRef">
                <table border="0" cellpadding="0" cellspacing="0" class="qcode-table">
                    <tbody>
                        <tr>
                            <td>设备名称</td>
                            <td colspan="2">{{ form.deviceName }}</td>
                        </tr>
                        <tr>
                            <td style="width: 120px">设备编号</td>
                            <td style="width: 150px">{{ form.serialNumber }}</td>
                            <td rowspan="4" style="width: 190px">
                                <vue-qr :size="180" :text="qrText"></vue-qr>
                            </td>
                        </tr>
                        <tr>
                            <td>规格型号</td>
                            <td>{{ form.modelName }}</td>
                        </tr>
                        <tr>
                            <td>设备类型</td>
                            <td>
                                <dict-tag :options="dict.type.iot_device_type" :value="form.deviceType" />
                            </td>
                        </tr>
                        <tr>
                            <td>存放位置</td>
                            <td></td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <div v-if="false" style="border: 1px solid #ccc; width: 220px; text-align: center; margin: 0 auto; margin-top: -15px">
                <vue-qr :size="200" :text="qrText"></vue-qr>
                <div style="padding-bottom: 10px">设备二维码</div>
            </div>
            <span slot="footer" class="dialog-footer">
                <el-button @click="openSummary = false">取 消</el-button>
                <el-button type="primary" @click="printQrcode">打 印</el-button>
            </span>
        </el-dialog>
        <el-dialog :visible.sync="openViewMqtt" append-to-body title="Mqtt连接参数" width="600px">
            <el-form ref="listQuery" :model="listQuery" :rules="rules" label-width="150px">
                <el-form-item label="clientId" prop="clientId">
                    <el-input v-model="listQuery.clientId" disabled style="width: 80%" />
                </el-form-item>
                <el-form-item label="username" prop="username">
                    <el-input v-model="listQuery.username" disabled style="width: 80%" />
                </el-form-item>
                <el-form-item label="passwd" prop="passwd">
                    <el-input v-model="listQuery.passwd" clearable disabled style="width: 80%"></el-input>
                </el-form-item>
                <el-form-item label="port" prop="port">
                    <el-input v-model="listQuery.port" clearable disabled style="width: 80%"></el-input>
                </el-form-item>
            </el-form>
            <div slot="footer" class="dialog-footer">
                <el-button class="btns" type="primary" @click="doCopy(2)">一键复制</el-button>
                <el-button @click="closeSummaryDialog">关 闭</el-button>
            </div>
        </el-dialog>
    </div>
</template>

<script>
import JsonViewer from 'vue-json-viewer';
import 'vue-json-viewer/style.css';
import productList from '@/views/iot/device/product-list';
import deviceLog from '@/views/iot/device/device-log';
import deviceUser from '@/views/iot/device/device-user';
import runningStatus from '@/views/iot/device/running-status';
import deviceMonitor from '@/views/iot/device/device-monitor';
import deviceStatistic from '@/views/iot/device/device-statistic';
import deviceTimer from '@/views/iot/device/device-timer';
import deviceBasics from './device-basics.vue';
import channel from '@/views/iot/sip/channel';
import sipid from '../sip/sipid-dialog';
import timeType from '../components/timeType';
import vueQr from 'vue-qr';
import print from 'print-js';

import { addDevice, deviceSynchronization, generatorDeviceNum, getDeviceRunningStatus, getMqttConnect, updateDevice } from '@/api/iot/device';
import { cacheJsonThingsModel } from '@/api/iot/model';
import { listUser } from '@/api/system/user';
import { addTask, correlationList1, correlationList2, getSpareParts } from '../api/maintain/devops';
import { getDeviceDetail, getFailureSituation, getOperationsituation, getTechnology, getWorkshop } from '../api/maintain/device';

import { mapGetters } from 'vuex';
import Device from '../../iot/device/index.vue';
import DevicePurchase from './device-purchase.vue';
import DeviceImgs from './device-imgs.vue';
import DeviceInspection from './device-inspection.vue';
import DeviceSpot from './device-spot.vue';
import DeviceOperate from './device-operate.vue';
import DeviceMaintain from './device-maintain.vue';
import spareParts from '../spareParts/list.vue';
import DeviceService from './device-service.vue';
import DeviceParts from '@/views/maintain/device/device-parts.vue';

export default {
    name: 'DeviceEdit',
    dicts: ['iot_device_type', 'iot_device_status', 'iot_location_way', 'devops_task_type'],
    components: {
        DeviceParts,
        DeviceService,
        spareParts,
        DeviceMaintain,
        DeviceOperate,
        DeviceSpot,
        DeviceInspection,
        DeviceImgs,
        DevicePurchase,
        Device,
        deviceLog,
        deviceUser,
        deviceMonitor,
        deviceStatistic,
        runningStatus,
        productList,
        deviceTimer,
        JsonViewer,
        vueQr,
        channel,
        sipid,
        deviceBasics,
        timeType,
    },
    computed: {
        ...mapGetters(['theme']),
        deviceStatus: {
            set(val) {
                if (val == 1) {
                    // 1-未激活，2-禁用，3-在线，4-离线
                    this.form.status = 2;
                } else if (val == 0) {
                    this.form.status = 4;
                } else {
                    this.form.status = this.oldDeviceStatus;
                }
            },
            get() {
                if (this.form.status == 2) {
                    return 1;
                }
                return 0;
            },
        },
    },
    data() {
        return {
            // 二维码内容
            qrText: 'longde-smart',
            // 打开设备配置对话框
            openSummary: false,
            openViewMqtt: false,
            //mqtt参数查看
            listQuery: {
                clientId: 0,
                username: '',
                passwd: '',
                port: '',
            },
            // 生成设备编码是否禁用
            genDisabled: false,
            serverType: 1,
            // 选中选项卡
            activeName: 'first',
            // 遮罩层
            loading: true,
            // 设备开始状态
            oldDeviceStatus: null,
            deviceLogo: require('@/assets/images/product.png'),
            deviceBackground: require('../images/device_type.png'),
            commonAdd: require('../images/common_add.png'),
            commonDel: require('../images/common_del.png'),
            // 表单参数
            form: {
                productId: 0,
                status: 1,
                locationWay: 1,
                firmwareVersion: 1.0,
                serialNumber: '',
            },
            // 设备摘要
            summary: [],
            // 地址
            baseUrl: process.env.VUE_APP_BASE_API,
            // 地图相关
            map: null,
            mk: null,
            latitude: '',
            longitude: '',
            // 表单校验
            rules: {
                deviceName: [
                    {
                        required: true,
                        message: '设备名称不能为空',
                        trigger: 'blur',
                    },
                    {
                        min: 2,
                        max: 32,
                        message: '设备名称长度在 2 到 32 个字符',
                        trigger: 'blur',
                    },
                ],
                firmwareVersion: [
                    {
                        required: true,
                        message: '固件版本不能为空',
                        trigger: 'blur',
                    },
                ],
            },
            isMediaDevice: false,
            sidebarList: [
                {
                    name: '基本信息',
                    id: 'basic',
                    ref: 'basic',
                },
                {
                    name: '运行状态',
                    id: 'runStatus',
                    ref: 'runStatus',
                },
                // {
                //   name: '设备开关',
                //   id: 'monitoring',
                //   ref: 'monitoring'
                // },
                {
                    name: '设备定时',
                    id: 'timing',
                    ref: 'timing',
                },
                {
                    name: '设备用户',
                    id: 'users',
                    ref: 'users',
                },
                {
                    name: '告警配置',
                    id: 'alert',
                    ref: 'alert',
                },
                {
                    name: '设备日志',
                    id: 'logs',
                    ref: 'logs',
                },
                {
                    name: '实时监测',
                    id: 'monitoring',
                    ref: 'monitoring',
                },
                {
                    name: '监测统计',
                    id: 'statistics',
                    ref: 'statistics',
                },
            ],
            nowChooseSidebar: 'basic',
            // deviceStatus: 0,
            thingsModelList: [],
            // 工艺下拉
            technologyList: [],
            // 区域
            workshopList: [],
            charts2: false,
            charts1: false,
            monthData: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
            gasStatisticsY: {
                inspection: [], // 巡检
                upkeep: [], // 保养
                repair: [], //维修
            },
            gasFailureY: {
                report: [], // 事件上报
                online: [], // 设备上线
                callData: [], // 调用功能
            },

            //  shadowss: false,
            //  disableDevice: false,
            //顶部查询数据
            topSearch: {
                dateType: 1,
                beginDate: '',
                endDate: '',
                deviceId: '',
                taskStatus: '',
            },
            topRightSeach: {
                dateType: 1,
                beginDate: '',
                endDate: '',
                deviceId: '',
            },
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
            // 发布任务数据
            formData: {
                taskName: '',
                taskType: '',
                principal: '',
                taskBegin: '',
                taskEnd: '',
                content: '',
                dates: [],
                routesId: '',
                routesNumber: '',
                devices: [],
                sparePartsList: [],
            },
            // 关联设备1
            correlation1: [],
            // 关联设备2
            correlation2: [],
            // 关联路线1
            route1: [],
            // 零备件1
            spareParts1: [],
            // 负责人下拉
            principalList: [],
        };
    },
    created() {
        // 跳转选项卡
        // let activeName = this.$route.query.activeName
        // if (activeName != null && activeName != "") {
        //     this.activeName = activeName;
        // }
        // 获取设备信息
        this.form.deviceId = this.$route.query && this.$route.query.deviceId;
        this.topSearch.deviceId = this.form.deviceId;
        this.topRightSeach.deviceId = this.form.deviceId;
        if (this.form.deviceId != 0) {
            this.connectMqtt();
            this.getDevice(this.form.deviceId);
        }
    },
    mounted() {
        this.getTechnology();
        this.getWorkshop();
        // this.getOperationsituation()
        // this.getFailureSituation()
        this.userList();
    },
    // activated() {
    //     // 跳转选项卡
    //     let activeName = this.$route.query.activeName
    //     if (activeName != null && activeName != "") {
    //         this.activeName = activeName;
    //     }

    // },
    destroyed() {
        // 取消订阅主题
        this.mqttUnSubscribe(this.form);
    },
    methods: {
        closeDetail() {
            this.$router.push(`./device`);
        },
        /* 连接Mqtt消息服务器 */
        async connectMqtt() {
            if (this.$mqttTool.client == null) {
                await this.$mqttTool.connect(this.vuex_token);
            }
            this.mqttCallback();
        },
        /* Mqtt回调处理  */
        mqttCallback() {
            this.$mqttTool.client.on('message', (topic, message, buffer) => {
                let topics = topic.split('/');
                let productId = topics[1];
                let deviceNum = topics[2];
                message = !!message.toString() && JSON.parse(message.toString());
                if (!message) {
                    return;
                }
                if (topics[3] == 'status' || topics[2] == 'status') {
                    console.log('接收到【设备状态-详情】主题：', topic);
                    console.log('接收到【设备状态-详情】内容：', message);
                    // 更新列表中设备的状态
                    if (this.form.serialNumber == deviceNum) {
                        this.oldDeviceStatus = message.status;
                        this.form.status = message.status;
                        this.form.isShadow = message.isShadow;
                        this.form.rssid = message.rssid;
                    }
                }
                //不是modbus不转发到子页面，其他设备的页面有回调方法
                if (this.isSubDev) {
                    /*发送设备上报到子模块*/
                    if (topic.endsWith('ws/service')) {
                        this.$busEvent.$emit('updateData', {
                            serialNumber: topics[2],
                            productId: this.form.productId,
                            data: message,
                        });
                    }
                    if (topic.endsWith('service/reply')) {
                        this.$busEvent.$emit('updateLog', {
                            serialNumber: topics[2],
                            productId: this.form.productId,
                            data: message,
                        });
                    }
                }
                /*发送设备上报到子模块*/
                if (topic.endsWith('ws/post/simulate')) {
                    this.$busEvent.$emit('logData', {
                        serialNumber: topics[1],
                        productId: this.form.productId,
                        data: message,
                    });
                }
            });
        },
        /** Mqtt订阅主题 */
        mqttSubscribe(device) {
            // 订阅当前设备状态和实时监测
            let topicStatus = '/' + device.productId + '/' + device.serialNumber + '/status/post';
            let topicProperty = '/' + device.productId + '/' + device.serialNumber + '/property/post';
            let topicFunction = '/' + device.productId + '/' + device.serialNumber + '/function/post';
            let topicMonitor = '/' + device.productId + '/' + device.serialNumber + '/monitor/post';
            let topicReply = '/' + device.productId + '/' + device.serialNumber + '/service/reply';
            let topics = [];
            let serviceTop = '/' + device.productId + '/' + device.serialNumber + '/ws/service';
            topics.push(serviceTop);

            topics.push(topicStatus);
            topics.push(topicFunction);
            topics.push(topicMonitor);
            topics.push(topicReply);
            /*modbus设备不订阅此topic*/
            if (!this.isSubDev) {
                // topics.push(topicProperty);
            }
            this.$mqttTool.subscribe(topics);
        },
        /** Mqtt取消订阅主题 */
        mqttUnSubscribe(device) {
            // 订阅当前设备状态和实时监测
            let topicStatus = '/' + device.productId + '/' + device.serialNumber + '/status/post';
            let topicProperty = '/' + device.productId + '/' + device.serialNumber + '/property/post';
            let topicFunction = '/' + device.productId + '/' + device.serialNumber + '/function/post';
            let topicMonitor = '/' + device.productId + '/' + device.serialNumber + '/monitor/post';
            let topicReply = '/' + device.productId + '/' + device.serialNumber + '/service/reply';
            let topics = [];
            let serviceTop = '/' + device.productId + '/' + device.serialNumber + '/ws/service';
            topics.push(serviceTop);

            topics.push(topicStatus);
            topics.push(topicFunction);
            topics.push(topicMonitor);
            topics.push(topicReply);
            /*modbus设备不订阅此topic*/
            if (!this.isSubDev) {
                /*通过网关再转发*/
                // topics.push(topicProperty);
            }
            this.$mqttTool.unsubscribe(topics);
        },

        // 获取子组件订阅的设备状态
        getDeviceStatusData(status) {
            this.form.status = status;
        },
        /** 数据同步*/
        deviceSynchronization() {
            deviceSynchronization(this.form.serialNumber).then(async (response) => {
                // 获取缓存物模型
                response.data.cacheThingsModel = await this.getCacheThingsModdel(response.data.productId);
                // 获取设备运行状态
                response.data.thingsModels = await this.getDeviceStatus(this.form);
                // 格式化物模型，拆分出监测值,数组添加前缀
                this.formatThingsModel(response.data);
                this.form = response.data;
                // 选项卡切换
                this.activeName = 'runningStatus';
                this.oldDeviceStatus = this.form.status;
            });
        },
        /**获取设备详情*/
        getDevice(deviceId) {
            getDeviceDetail(deviceId).then(async (response) => {
                // 获取缓存物模型
                response.data.cacheThingsModel = await this.getCacheThingsModdel(response.data.productId);
                // 获取设备运行状态
                response.data.thingsModels = await this.getDeviceStatus(this.form);
                // 格式化物模型，拆分出监测值,数组添加前缀
                this.formatThingsModel(response.data);
                this.form = response.data;
                // 解析设备摘要
                if (this.form.summary != null && this.form.summary != '') {
                    this.summary = JSON.parse(this.form.summary);
                }
                this.oldDeviceStatus = this.form.status;
                //Mqtt订阅
                this.mqttSubscribe(this.form);
                this.getSpareParts();
                this.correlationList1();
                this.correlationList2();
                this.$refs.deviceBasics.getProduct(this.form.productId);
                this.$refs.deviceImgs.getImgs(this.form.deviceId);
            });
        },
        /** 获取缓存物模型*/
        getCacheThingsModdel(productId) {
            return new Promise((resolve, reject) => {
                cacheJsonThingsModel(productId)
                    .then((response) => {
                        resolve(JSON.parse(response.data));
                    })
                    .catch((error) => {
                        reject(error);
                    });
            });
        },
        /**获取设备运行状态*/
        getDeviceStatus(data) {
            const params = {
                deviceId: data.deviceId,
                slaveId: data.slaveId,
            };
            return new Promise((resolve, reject) => {
                getDeviceRunningStatus(params)
                    .then((response) => {
                        resolve(response.data.thingsModels);
                    })
                    .catch((error) => {
                        reject(error);
                    });
            });
        },
        formatThingsModel(data) {
            data.chartList = [];
            data.monitorList = [];
            data.staticList = [];
            // 物模型格式化
            for (let i = 0; i < data.thingsModels.length; i++) {
                // 数字类型设置默认值并转换未数值
                if (data.thingsModels[i].datatype.type == 'integer' || data.thingsModels[i].datatype.type == 'decimal') {
                    if (data.thingsModels[i].shadow == '') {
                        data.thingsModels[i].shadow = Number(data.thingsModels[i].datatype.min);
                    } else {
                        data.thingsModels[i].shadow = Number(data.thingsModels[i].shadow);
                    }
                }

                // 物模型分类放置
                if (data.thingsModels[i].datatype.type == 'array') {
                    if (data.thingsModels[i].datatype.arrayType == 'object') {
                        for (let k = 0; k < data.thingsModels[i].datatype.arrayParams.length; k++) {
                            for (let j = 0; j < data.thingsModels[i].datatype.arrayParams[k].length; j++) {
                                // 数组元素中参数ID添加前缀，例如：array_00_
                                let index = k > 9 ? String(k) : '0' + k;
                                let prefix = 'array_' + index + '_';
                                data.thingsModels[i].datatype.arrayParams[k][j].id = prefix + data.thingsModels[i].datatype.arrayParams[k][j].id;
                                // 图表、实时监测、监测统计分类放置
                                if (data.thingsModels[i].datatype.arrayParams[k][j].isChart == 1) {
                                    // 图表
                                    data.thingsModels[i].datatype.arrayParams[k][j].name = '[' + data.thingsModels[i].name + (k + 1) + '] ' + data.thingsModels[i].datatype.arrayParams[k][j].name;
                                    data.thingsModels[i].datatype.arrayParams[k][j].datatype.arrayType = 'object';
                                    data.chartList.push(data.thingsModels[i].datatype.arrayParams[k][j]);
                                    if (data.thingsModels[i].datatype.arrayParams[k][j].isHistory == 1) {
                                        // 监测统计
                                        data.staticList.push(data.thingsModels[i].datatype.arrayParams[k][j]);
                                    }
                                    if (data.thingsModels[i].datatype.arrayParams[k][j].isMonitor == 1) {
                                        // 实时监测
                                        data.monitorList.push(data.thingsModels[i].datatype.arrayParams[k][j]);
                                    }
                                    data.thingsModels[i].datatype.arrayParams[k].splice(j--, 1);
                                }
                            }
                        }
                    } else {
                        // 字符串拆分为物模型数组 model=id/name/type/isReadonly/value/shadow
                        let values = data.thingsModels[i].value != '' ? data.thingsModels[i].value.split(',') : [];
                        let shadows = data.thingsModels[i].shadow != '' ? data.thingsModels[i].shadow.split(',') : [];
                        for (let j = 0; j < data.thingsModels[i].datatype.arrayCount; j++) {
                            if (!data.thingsModels[i].datatype.arrayModel) {
                                data.thingsModels[i].datatype.arrayModel = [];
                            }
                            // 数组里面的ID需要添加前缀和索引，例如：array_00_temperature
                            let index = j > 9 ? String(j) : '0' + j;
                            let prefix = 'array_' + index + '_';
                            data.thingsModels[i].datatype.arrayModel[j] = {
                                id: prefix + data.thingsModels[i].id,
                                name: data.thingsModels[i].name,
                                type: data.thingsModels[i].type,
                                isReadonly: data.thingsModels[i].isReadonly,
                                value: values[j] ? values[j] : '',
                                shadow: shadows[j] ? shadows[j] : '',
                            };
                        }
                    }
                } else if (data.thingsModels[i].datatype.type == 'object') {
                    for (let j = 0; j < data.thingsModels[i].datatype.params.length; j++) {
                        // 图表、实时监测、监测统计分类放置
                        if (data.thingsModels[i].datatype.params[j].isChart == 1) {
                            // 图表
                            data.thingsModels[i].datatype.params[j].name = '[' + data.thingsModels[i].name + '] ' + data.thingsModels[i].datatype.params[j].name;
                            data.chartList.push(data.thingsModels[i].datatype.params[j]);
                            if (data.thingsModels[i].datatype.params[j].isHistory == 1) {
                                // 监测统计
                                data.staticList.push(data.thingsModels[i].datatype.params[j]);
                            }
                            if (data.thingsModels[i].datatype.params[j].isMonitor == 1) {
                                // 实时监测
                                data.monitorList.push(data.thingsModels[i].datatype.params[j]);
                            }
                            data.thingsModels[i].datatype.params.splice(j--, 1);
                        }
                    }
                } else if (data.thingsModels[i].isChart == 1) {
                    // // 图表、实时监测、监测统计分类放置
                    data.chartList.push(data.thingsModels[i]);
                    if (data.thingsModels[i].isHistory == 1) {
                        // 监测统计
                        data.staticList.push(data.thingsModels[i]);
                    }
                    if (data.thingsModels[i].isMonitor == 1) {
                        // 实时监测
                        data.monitorList.push(data.thingsModels[i]);
                    }
                    // 使用i--解决索引变更问题
                    data.thingsModels.splice(i--, 1);
                }
            }
        },
        // 表单重置
        reset() {
            this.form = {
                deviceId: 0,
                deviceName: null,
                productId: null,
                productName: null,
                userId: null,
                userName: null,
                tenantId: null,
                tenantName: null,
                serialNumber: '',
                firmwareVersion: 1.0,
                status: 1,
                rssi: null,
                networkAddress: null,
                networkIp: null,
                longitude: null,
                latitude: null,
                activeTime: null,
                createBy: null,
                createTime: null,
                updateBy: null,
                updateTime: null,
                remark: null,
                locationWay: 1,
            };
            this.deviceStatus = 0;
            this.resetForm('form');
        },
        /** 提交按钮 */
        submitForm() {
            if (this.form.serialNumber == null || this.form.serialNumber == 0) {
                this.$modal.alertError('设备编号不能为空');
                return;
            }
            let reg = /^[0-9a-zA-Z]+$/;
            if (!reg.test(this.form.serialNumber)) {
                this.$modal.alertError('设备编号只能是字母和数字');
                return;
            }
            if (this.form.productId == null || this.form.productId == 0) {
                this.$modal.alertError('所属产品不能为空');
                return;
            }

            this.$refs['form'].validate((valid) => {
                if (valid) {
                    if (this.form.deviceId != 0) {
                        updateDevice(this.form).then((response) => {
                            if (response.data == 0) {
                                this.$modal.alertError(response.msg);
                            } else {
                                this.$modal.alertSuccess('修改成功');
                                this.form = JSON.parse(JSON.stringify(this.form));
                            }
                        });
                    } else {
                        addDevice(this.form).then((response) => {
                            this.form = response.data;
                            this.oldDeviceStatus = this.form.status;
                            if (this.form.deviceId == null || this.form.deviceId == 0) {
                                this.$modal.alertError('设备编号已经存在，添加设备失败');
                            } else {
                                if (this.form.status == 2) {
                                    this.deviceStatus = 1;
                                }
                                this.$modal.alertSuccess('添加设备成功');
                            }
                        });
                    }
                }
            });
        },
        /**选择产品 */
        selectProduct() {
            this.$refs.productList.open = true;
            this.$refs.productList.getList();
        },
        genSipID() {
            this.$refs.sipidGen.open = true;
        },
        /**获取选中的产品 */
        getProductData(product) {
            this.form.productId = product.productId;
            this.form.productName = product.productName;
            this.form.deviceType = product.deviceType;
            this.form.tenantId = product.tenantId;
            this.form.tenantName = product.tenantName;
        },
        getSipIDData(devsipid) {
            this.form.serialNumber = devsipid;
        },
        // 获取选中的用户
        getUserData(user) {},
        setShadow(val) {
            const isShadow = val;
            const obj = {
                isShadow: isShadow,
                status: this.form.status,
                deviceId: this.form.deviceId,
            };
            updateDevice(obj).then((res) => {
                this.getDevice(this.form.deviceId);
            });
        },
        disableDevice(val) {
            console.log(val, '33333');
            // const isDisAble = val == 1? '2' : '4'
            const isDisAble = val + '';
            const obj = {
                status: isDisAble,
                deviceId: this.form.deviceId,
                isShadow: this.form.isShadow,
            };
            updateDevice(obj).then((res) => {
                this.getDevice(this.form.deviceId);
            });
        },
        /**打开二维码 */
        openSummaryDialog() {
            let json = {
                type: 1, // 1=扫码关联设备
                deviceNumber: this.form.serialNumber,
                productId: this.form.productId,
                productName: this.form.productName,
            };
            this.qrText = JSON.stringify(json);
            this.openSummary = true;
        },
        /**关闭物模型 */
        closeSummaryDialog() {
            this.openSummary = false;
            this.openViewMqtt = false;
        },
        //mqtt参数查看
        handleViewMqtt() {
            this.openViewMqtt = true;
            this.loading = true;
            const params = {
                deviceId: this.form.deviceId,
            };
            getMqttConnect(params).then((response) => {
                if (response.code == 200) {
                    this.listQuery = response.data;
                    this.loading = false;
                }
            });
        },
        doCopy(type) {
            if (type == 2) {
                const input = document.createElement('input');
                input.value = '{clientId:' + this.listQuery.clientId + ',username:' + this.listQuery.username + ',passwd:' + this.listQuery.passwd + ',port:' + this.listQuery.port + '}';
                document.body.appendChild(input);
                input.select(); //选中输入框
                document.execCommand('Copy'); //复制当前选中文本到前切板
                document.body.removeChild(input);
                this.$message.success('复制成功');
            }
        },
        // 生成随机字母和数字
        generateNum() {
            if (!this.form.productId || this.form.productId == 0) {
                this.$modal.alertError('请先选择产品');
                return;
            }
            this.genDisabled = true;
            const params = { type: this.serverType };
            generatorDeviceNum(params).then((response) => {
                this.form.serialNumber = response.data;
                this.genDisabled = false;
            });
        },
        /** 获取工艺下拉 */
        getTechnology() {
            getTechnology().then((res) => {
                this.technologyList = res.data.list || [];
            });
        },
        /** 区域下拉 */
        getWorkshop() {
            getWorkshop().then((res) => {
                this.workshopList = res.data || [];
            });
        },

        setType(val) {
            this.topSearch.dateType = val;
            this.topRightSeach.dateType = val;

            this.getOperationsituation();
            this.getFailureSituation();
        },
        selectTime(val) {
            this.topSearch.dateType = val.value;
            this.topSearch.beginDate = val.dates[0];
            this.topSearch.endDate = val.dates[1];

            this.topRightSeach.dateType = val.value;
            this.topRightSeach.beginDate = val.dates[0];
            this.topRightSeach.endDate = val.dates[1];
            this.getOperationsituation();
            this.getFailureSituation();
        },
        // 获取运维情况图表信息
        getOperationsituation() {
            this.charts1 = true;
            (this.gasStatisticsY = {
                inspection: [], // 巡检
                upkeep: [], // 保养
                repair: [], //维修
            }),
                getOperationsituation(this.topSearch).then((res) => {
                    if (this.topSearch.dateType == 4) {
                        this.monthData = Object.keys(res.data.inspection ? res.data.inspection : []);
                    } else {
                        this.monthData = Object.keys(res.data.inspection ? res.data.inspection : []).sort();
                    }

                    this.monthData.map((item) => {
                        this.gasStatisticsY.inspection.push(res.data.inspection[item]);
                        this.gasStatisticsY.repair.push(res.data.repair[item]);
                        this.gasStatisticsY.upkeep.push(res.data.upkeep[item]);
                    });
                    this.initgasStatistics();
                });
        },
        // 获取故障情况图表
        getFailureSituation() {
            this.charts2 = true;
            (this.gasFailureY = {
                report: [], // 事件上报
                online: [], // 设备上线
                callData: [], // 调用功能
            }),
                getFailureSituation(this.topRightSeach).then((res) => {
                    const dataList = Object.keys(res.data);
                    if (this.topSearch.dateType == 4) {
                        this.monthData = Object.keys(res.data[dataList[0]] ? res.data[dataList[0]] : []);
                    } else {
                        this.monthData = Object.keys(res.data[dataList[0]] ? res.data[dataList[0]] : []).sort();
                    }

                    this.monthData.map((item) => {
                        this.gasFailureY.report.push(res.data[dataList[1]][item]);
                        this.gasFailureY.online.push(res.data[dataList[2]][item]);
                        this.gasFailureY.callData.push(res.data[dataList[0]][item]);
                    });
                    console.log(this.gasFailureY, '处理后数据');
                    this.initgasStatisticss();
                });
        },
        // 运维情况初始化
        initgasStatistics() {
            const myEcharts = this.$echarts.init(this.$refs.devops_situation);
            myEcharts.setOption({
                color: ['#0D6CF2', '#FF7733', '#00B24A'],
                backgroundColor: '#fff',
                tooltip: {
                    trigger: 'item',
                    formatter: ' {b} : {a} : {c}',
                },
                legend: {
                    data: ['巡检', '保养', '维修'],
                    y: 'bottom',
                    padding: [15, 0, 0, 0],
                    icon: 'roundRect',
                    textStyle: {
                        color: '#333333',
                        fontSize: '14px',
                    },
                },
                grid: {
                    left: '3%',
                    right: '4%',
                    bottom: '13%',
                    top: '5%',
                    containLabel: true,
                },
                xAxis: [
                    {
                        type: 'category',
                        data: this.monthData,
                        axisTick: {
                            alignWithLabel: true,
                        },
                        axisLabel: {
                            textStyle: {
                                color: '#606266',
                                fontSize: '12px',
                            },
                        },
                    },
                ],
                yAxis: [
                    {
                        type: 'value',
                        splitLine: {
                            show: false,
                        },
                        axisLabel: {
                            textStyle: {
                                color: '#606266',
                                fontSize: '12px',
                            },
                        },
                    },
                ],
                series: [
                    {
                        name: '巡检',
                        type: 'line',
                        showSymbol: false,
                        smooth: true,
                        data: this.gasStatisticsY.inspection,
                    },
                    {
                        name: '保养',
                        type: 'line',
                        showSymbol: false,
                        smooth: true,
                        data: this.gasStatisticsY.upkeep,
                    },
                    {
                        name: '维修',
                        type: 'line',
                        showSymbol: false,
                        smooth: true,
                        data: this.gasStatisticsY.repair,
                    },
                ],
            });
            this.charts1 = false;
        },
        // 运维情况初始化
        initgasStatisticss() {
            const myEcharts = this.$echarts.init(this.$refs.online_situation);
            myEcharts.setOption({
                color: ['#0D6CF2', '#FF7733', '#00B24A'],
                backgroundColor: '#fff',
                tooltip: {
                    trigger: 'item',
                    formatter: ' {b} : {a} : {c}',
                },
                legend: {
                    data: ['设备事件', '设备上线', '设备调用'],
                    y: 'bottom',
                    padding: [15, 0, 0, 0],
                    icon: 'roundRect',
                    textStyle: {
                        color: '#333333',
                        fontSize: '14px',
                    },
                },
                grid: {
                    left: '3%',
                    right: '4%',
                    bottom: '13%',
                    top: '5%',
                    containLabel: true,
                },
                xAxis: [
                    {
                        type: 'category',
                        data: this.monthData,
                        axisTick: {
                            alignWithLabel: true,
                        },
                        axisLabel: {
                            textStyle: {
                                color: '#606266',
                                fontSize: '12px',
                            },
                        },
                    },
                ],
                yAxis: [
                    {
                        type: 'value',
                        splitLine: {
                            show: false,
                        },
                        axisLabel: {
                            textStyle: {
                                color: '#606266',
                                fontSize: '12px',
                            },
                        },
                    },
                ],
                series: [
                    {
                        name: '设备事件',
                        type: 'line',
                        showSymbol: false,
                        smooth: true,
                        data: this.gasFailureY.report,
                    },
                    {
                        name: '设备上线',
                        type: 'line',
                        showSymbol: false,
                        smooth: true,
                        data: this.gasFailureY.online,
                    },
                    {
                        name: '设备调用',
                        type: 'line',
                        showSymbol: false,
                        smooth: true,
                        data: this.gasFailureY.callData,
                    },
                ],
            });
            this.charts2 = false;
        },

        // 显示运维任务弹窗
        addTaskData() {
            this.showAddTask = true;
        },
        // 判断发布哪种任务
        jumpType(val) {
            this.formData.sparePartsList = [];
            this.formData.devices = [];
            (this.formData.routesId = ''), (this.formData.routesNumber = '');

            if (val == 1) {
                this.formData.devices.push({
                    deviceId: this.form.deviceId,
                    productId: this.form.productId,
                    correlation1: this.correlation1,
                    correlation2: this.correlation2,
                });
                this.formData.sparePartsList.push({
                    id: '',
                    stockQuantity: '',
                });
            } else if (val == 2) {
            } else {
                this.formData.devices.push({
                    deviceId: this.form.deviceId,
                    productId: this.form.productId,
                    correlation1: this.correlation1,
                    correlation2: this.correlation2,
                });
                console.log(this.formData.devices, '1111111111111111111');
            }
        },

        // 取消发布任务
        addTaskCancel() {
            this.showAddTask = false;
            this.formData = {
                taskName: '',
                taskType: '',
                principal: '',
                taskBegin: '',
                taskEnd: '',
                content: '',
                dates: [],
                routesId: '',
                routesNumber: '',
                devices: [],
                sparePartsList: [],
            };
        },
        // 提交发布任务
        addTaskSubmit() {
            addTask(this.formData).then((res) => {
                console.log(res, '新增');
                if (res.code == 200) {
                    this.$message.success('新增成功');
                    this.addTaskCancel();
                }
            });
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
            });
        },
        // 关联设备2下拉
        correlationList2() {
            const obj = {
                productId: this.form.productId,
            };
            correlationList2(obj).then((res) => {
                this.correlation2 = res.rows || [];
            });
        },
        // 获取备品备件下拉
        getSpareParts() {
            const obj = {};
            getSpareParts(obj).then((res) => {
                this.spareParts1 = res.data || [];
            });
        },
        jumpDevcieStatus(val) {
            switch (val) {
                case 1:
                    return '未安装';
                case 2:
                    return '安装中';
                case 3:
                    return '维修中';
                case 4:
                    return '报废';
                case 5:
                    return '正常';
                default:
                    return '-';
            }
        },
        jumpState(val) {
            switch (val) {
                case 1:
                    return '未激活';
                case 2:
                    return '禁用';
                case 3:
                    return '在线';
                case 4:
                    return '离线';
                default:
                    return '-';
            }
        },
        jumpClass(val) {
            switch (val) {
                case 1:
                    return 'waits';
                case 2:
                    return 'waits';
                case 3:
                    return 'completes';
                case 4:
                    return 'processs';
                default:
                    return '-';
            }
        },
        jumpDevcieClass(val) {
            switch (val) {
                case 1:
                    return 'waits';
                case 2:
                    return 'waitsw';
                case 3:
                    return 'processs';
                case 4:
                    return 'compcf';
                case 5:
                    return 'completes';
                default:
                    return '-';
            }
        },
        jumpscore(val) {
            switch (val) {
                case 100:
                    return '优秀';
                case 80:
                    return '良好';
                case 60:
                    return '一般';
                case 30:
                    return '较差';
                case 0:
                    return '故障';
                default:
                    return '-';
            }
        },
        handleTabClick() {
            if (this.activeName === 'analysis') {
                this.getOperationsituation();
                this.getFailureSituation();
            }
            if (this.activeName === 'operate') {
                console.log('this.$refs.deviceOperate', this.$refs.deviceOperate);

                this.$refs.deviceOperate.getList();
            }
        },
        printQrcode() {
            print({
                printable: 'printQcode',
                type: 'html',
                documentTitle: this.form.deviceName,
                style: `
        table  { border-collapse: collapse;border-bottom: 1px solid black;border-right: 1px solid black; text-align: center;}
        table tr { height: 40px; border-collapse: separate; }
        table td { border-top: 1px solid black;border-left: 1px solid black; border-collapse: separate;}
        `,
            });
        },
    },
};
</script>
<style lang="scss" scoped>
.common_pages {
    height: 100%;
    padding: 20px;
    background-color: #f8f8f8;
    overflow: auto;
}

.basicData {
    background: #fff;
    box-sizing: border-box;
    padding: 20px;
    //margin-bottom: 20px;
    ::v-deep .el-tabs {
        .el-tabs__header {
            background: #fff;
            padding: 0px 0 0 20px;
            margin-left: 0px;
            /* box-shadow: 0px 2px 5px rgba(170, 170, 170, 0.4); */
            border-bottom-left-radius: 5px;
            border-bottom-right-radius: 5px;

            .el-tabs__active-bar {
                height: 4px;
                background-color: transparent;
            }

            .el-tabs__nav-wrap::after {
                height: 0px !important;
            }

            // .el-tabs__item {
            //   height: 50px;
            //   line-height: 50px;
            // }
        }

        .el-tabs__content {
            /* box-shadow: 0px 0px 5px rgba(170, 170, 170, 0.4); */
            border-radius: 5px;
        }

        .el-tabs__item {
            font-size: 17px;
            height: 45px;
            line-height: 45px;
        }
    }
}

#basic {
    margin-bottom: 20px;
}

.common_title {
    font-size: 20px;
    line-height: 20px;
    border-left: 4px solid #3399ff;
    padding-left: 10px;
    color: #000;
    font-weight: 500;
    margin-bottom: 20px;
}

.basicData_content {
    // border-top: 1px solid rgba(0,0,0,0.08);
    // border-bottom: 1px solid rgba(0,0,0,0.08);
    // border: 1px solid rgba(0,0,0,0.08);
    //padding: 20px;
    display: flex;
    align-items: center;
    justify-content: space-between;

    .basicData_content_left {
        display: flex;
        flex: 1;

        .basicData_left_left {
            margin-left: 20px;
            flex: 1;
            display: flex;
            flex-direction: column;

            .basicData_left_title {
                font-size: 20px;
                font-weight: 600;
                color: #333333;
                line-height: 30px;
                margin-bottom: 10px;
            }

            .basicData_left_content {
                display: flex;
                justify-content: space-between;
                padding-right: 20px;
                flex: 1;

                .basicData_left_content_item {
                    flex-direction: column;
                    justify-content: space-evenly;
                    display: flex;
                }
            }

            .basicData_left_data {
                margin-bottom: 10px;
                display: flex;
                align-items: center;
                font-size: 14px;
                font-weight: 400;
                color: #999999;
                line-height: 20px;

                .basicData_left_value {
                    color: #333333;
                }
            }

            .basicData_left_data:last-of-type {
                margin-bottom: 0px;
            }
        }
    }

    .basicData_content_right {
        width: 405px;
        height: 120px;
        .device-info {
            width: 265px;
            height: 100%;
            box-sizing: border-box;
            padding-right: 20px;
            margin-right: 20px;
            border-right: 1px solid rgba(0, 0, 0, 0.08);
            .device-ercode {
                margin: 12.5px 0 24px;
                display: flex;
                justify-content: flex-end;
                .ercode-tag {
                    padding: 5px 16px;
                    border: 1px solid #dcdfe6;
                    display: flex;
                    &:hover {
                        border: 1px solid #0147eb;
                        .tag-label {
                            color: #0147eb;
                        }
                    }
                    .tag-icon {
                        width: 14px;
                        height: 22px;
                        margin-right: 6px;
                        img {
                            width: 100%;
                        }
                    }
                    .tag-label {
                        line-height: 22px;
                        color: #606266;
                        font-size: 14px;
                        font-style: normal;
                        font-weight: 500;
                    }
                }
            }
            .device-switch {
                display: flex;
                justify-content: flex-end;
                .switch_box {
                    display: flex;
                    align-items: center;
                    color: #909399;
                    font-size: 12px;
                    line-height: 20px;
                }
            }
        }
        .type_box {
            height: 100px;
            width: 100px;
            background-repeat: no-repeat;
            background-size: cover;
            .type_number {
                height: 100%;
                font-size: 32px;
                font-weight: 900;
                text-align: center;
                color: #0147eb;
                display: flex;
                align-items: center;
                justify-content: center;
            }
        }
        .type_name {
            height: 22px;
            text-align: center;
            font-size: 12px;
            color: #666666;
            display: flex;
            align-items: center;
            justify-content: center;
            line-height: 22px;
        }
    }
}

.basicData_status {
    border-bottom: none;
}

.page_content {
    position: relative;
    width: 100%;
    height: 100%;
    // padding-right: 140px;
}

.echarts_box {
    .echarts_head {
        display: flex;
        align-items: center;
        justify-content: space-between;
    }

    .echarts_content {
        display: flex;
        align-items: center;
        justify-content: space-between;
    }

    .echarts_head_right {
        display: flex;
        align-items: center;
    }
}

.special_basicData {
    padding: 0px;
    margin-bottom: 0px;
    background: unset;
}

.processs {
    width: 58px;
    height: 28px;
    line-height: 28px;
    text-align: center;
    background: rgba(255, 119, 51, 0.1);
    border-radius: 4px 4px 4px 4px;
    color: #ff7733 !important;
    font-size: 14px;
    margin: 0 auto;
}

.waitsw {
    width: 58px;
    height: 28px;
    line-height: 28px;
    text-align: center;
    background: rgba(255, 207, 51, 0.1);
    border-radius: 4px 4px 4px 4px;
    color: #ffcf33 !important;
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
    color: #3399ff !important;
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
    color: #00b24a !important;
    font-size: 14px;
    margin: 0 auto;
}

.compcf {
    width: 58px;
    height: 28px;
    line-height: 28px;
    text-align: center;
    background: rgba(255, 0, 29, 0.1);
    border-radius: 4px 4px 4px 4px;
    color: #f40026 !important;
    font-size: 14px;
    margin: 0 auto;
}

.common_back {
    background: white;
    border-radius: 5px;
    padding-top: 20px;
    padding-bottom: 20px;
    min-height: 500px;

    ::v-deep .el-tabs {
        background-color: transparent;

        .el-tabs__header {
            box-shadow: none;
            border-radius: 0;
            border-bottom: 1px solid #e8e8e8;
        }

        .el-tabs__content {
            box-shadow: none;
            border-radius: 0;

            .special_class {
                background-color: transparent !important;
                padding-top: 0;

                .card_block {
                    padding-top: 0;
                }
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

::v-deep.el-switch {
    .el-switch__core {
        height: 25px;
        line-height: 25px;
        border-radius: 5px;
    }

    .el-switch__core::after {
        height: 18px;
        width: 18px;
        top: 2px;
    }
}

.qcode-dialog {
    .qcode-table {
        width: 100%;
        text-align: center;
        border-collapse: collapse; /* 消除双边框效果 */
        border-bottom: 1px solid black;
        border-right: 1px solid black;

        tr {
            height: 40px;
            border-collapse: separate;

            td {
                border-top: 1px solid black;
                border-left: 1px solid black;
                border-collapse: separate;
            }
        }
    }
}
</style>
