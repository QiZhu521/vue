<template>
    <div class="common_page">
        <el-card class="main-card" shadow="never">
            <div class="card_top">
                <div class="card_title">运维分析</div>
                <div class="card_btn">
                    <timeType :typeList="timeTypeList" @setType="setType" @selectTime="selectTime"></timeType>
                </div>
            </div>
            <div class="echarts_box">
                <div class="left_echat">
                    <!-- <div class="common_title">运维情况</div> -->
                    <div style="height: 320px; width: 100%" v-loading="charts1">
                        <div ref="devops_situation" style="height: 320px; width: 100%"></div>
                    </div>
                </div>
                <div class="right_echat">
                    <div class="common_title">在线情况</div>
                    <div style="height: 246px; width: 100%" v-loading="charts2">
                        <div ref="online_situation" style="height: 246px; width: 100%"></div>
                    </div>
                </div>
            </div>
        </el-card>
        <el-card class="main-card" shadow="never">
            <div class="card_top">
                <div class="card_title">设备列表</div>
            </div>
            <el-form :model="queryParams" ref="queryForm" :inline="true" label-width="75px"
                style="margin-bottom: -20px">
                <el-row>
                    <el-col :span="5">
                        <el-form-item label="设备名称" prop="deviceName">
                            <el-input v-model="queryParams.deviceName" placeholder="请输入设备名称"
                                @keyup.enter.native="handleQuery" style="width: 200px" />
                        </el-form-item>
                    </el-col>
                    <el-col :span="5">
                        <el-form-item label="产品" prop="productId">
                            <el-select v-model="queryParams.productId" filterable placeholder="请选择" clearable
                                style="width: 200px">
                                <el-option v-for="dict in categoryList" :key="dict.id" :label="dict.number"
                                    :value="dict.id" />
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="5">
                        <el-form-item label="状态" prop="status">
                            <el-select v-model="queryParams.status" filterable allow-create default-first-option
                                placeholder="请选择" clearable style="width: 200px">
                                <el-option v-for="dict in dict.type.iot_device_status" :key="dict.value"
                                    :label="dict.label" :value="dict.value" />
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="5">
                        <el-form-item label="设备组" prop="groupId">
                            <el-select v-model="queryParams.groupId" filterable allow-create default-first-option
                                placeholder="请选择" clearable style="width: 200px">
                                <el-option v-for="dict in technologyList" :key="dict.id" :label="dict.number"
                                    :value="dict.id" />
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="4">
                        <el-form-item label="">
                            <div class="flex-between" style="width: 120%; height: 100%">
                                <el-button type="primary" icon="el-icon-search" size="mini"
                                    v-hasPermi="['energy:equimentEnergy:query']" @click="search">{{ $t('search')
                                    }}</el-button>
                                <el-tooltip class="item" effect="dark" :content="isExpansion ? '隐藏' : '展开'"
                                    placement="top">
                                    <el-button size="mini" circle
                                        :icon="isExpansion ? 'el-icon-arrow-up' : 'el-icon-arrow-down'"
                                        @click="changeExpansion" />
                                </el-tooltip>
                            </div>
                        </el-form-item>
                    </el-col>
                    <el-col :span="5" v-if="isExpansion">
                        <el-form-item label="安装机位" prop="placement">
                            <el-select v-model="queryParams.placement" filterable allow-create default-first-option
                                placeholder="请选择" clearable style="width: 200px">
                                <el-option v-for="(dict, index) in positionList" :key="index" :label="dict.number"
                                    :value="dict.number" />
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="5" v-if="isExpansion">
                        <el-form-item label="激活时间" prop="date">
                            <el-date-picker v-model="queryParams.date" type="daterange" format="yyyy-MM-dd"
                                value-format="yyyy-MM-dd" range-separator="至" style="width: 250px" @change="DateChange"
                                start-placeholder="开始日期" end-placeholder="结束日期"></el-date-picker>
                        </el-form-item>
                    </el-col>
                </el-row>
            </el-form>

            <div class="page_content" style="width: 100%">
                <div class="card-toolbar mb20 flex-between" style="width: 100%">
                    <el-button v-hasPermi="['equipment:device:add']" type="primary" icon="el-icon-plus" size="mini"
                        @click="toAddOrEdit(0)">{{ $t('add') }}</el-button>
                    <div>
                        <el-tooltip class="item" effect="dark" content="重置" placement="top">
                            <el-button size="mini" circle icon="el-icon-refresh" v-hasPermi="['equipment:device:query']"
                                @click="resetQuery" />
                        </el-tooltip>
                    </div>
                </div>
                <div class="page_content_bottom">
                    <sysTable :data="deviceList" :columns="setTableColumns" :curr-page="queryParams.pageNum"
                        :total-page="total" :page-size="queryParams.pageSize" @sizeChange="sizeChange"
                        @currentChange="currentChange">
                        <template #status="scope">
                            <div :class="jumpClass(scope.scope.row.status)">{{ jumpState(scope.scope.row.status) }}
                            </div>
                        </template>
                        <template #devcieStatus="scope">
                            <div :class="jumpLifeCycleClass(scope.scope.row.devcieStatus)">{{
                                jumpDevcieStatus(scope.scope.row.devcieStatus) }}</div>
                        </template>
                        <template #operation="scope">
                            <el-button type="primary" plain style="padding: 5px" icon="el-icon-view"
                                v-hasPermi="['energy:energyProcureManage:remove']"
                                @click="toDetail(scope.scope.row)">详情</el-button>
                            <el-button type="primary" plain style="padding: 5px" icon="el-icon-edit"
                                v-hasPermi="['energy:energyProcureManage:edit']"
                                @click="toAddOrEdit(1, scope.scope.row)">编辑</el-button>
                        </template>
                    </sysTable>
                </div>
            </div>
        </el-card>
    </div>
</template>

<script>
import { getDeviceList, getgroupList, getPosition, getTypeList, getOperationsituation, getStatisticNew } from '../api/maintain/device';
import { delDevice } from '@/api/iot/device';
import { delSipDeviceBySipId } from '@/api/iot/sipdevice';
import timeType from '../components/timeType';
import sysTable from '../components/SysTable';

export default {
    name: 'Device',
    dicts: ['iot_device_status', 'iot_is_enable', 'iot_location_way'],
    components: {
        sysTable,
        timeType,
    },
    data() {
        return {
            // 遮罩层
            loading: true,
            // 总条数
            total: 0,
            // 设备列表数据
            deviceList: [],
            setTableColumns: [
                {
                    label: '设备名称',
                    prop: 'deviceName',
                    width: '200',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: '设备编号',
                    prop: 'serialNumber',
                    minWidth: '180',
                    align: 'center',
                    fixed: 'left',
                    showOverflowTooltip: true,
                },
                {
                    label: '类别',
                    prop: 'productName',
                    width: '200',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: '运行状态',
                    prop: 'status',
                    width: '200',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: '设备状态',
                    prop: 'devcieStatus',
                    width: '200',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: '设备组',
                    prop: 'groupName',
                    width: '200',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: '安装机位',
                    prop: 'placement',
                    width: '200',
                    align: 'center',
                    showOverflowTooltip: true,
                },

                {
                    label: '出厂时间',
                    prop: 'leaveDate',
                    width: '200',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: '操作',
                    prop: 'operation',
                    width: '200',
                    align: 'center',
                    fixed: 'right',
                },
            ],
            // 我的分组列表数据
            myGroupList: [],
            // 根路径
            baseUrl: process.env.VUE_APP_BASE_API,
            // 查询参数
            queryParams: {
                pageNum: 1,
                pageSize: 10,
                beginDate: '',
                endDate: '',
                deviceName: '',
                productId: '',
                status: '',
                groupId: '',
                placement: '',
                date: [],
                breakDeviceFlag: null,
            },
            isExpansion: false,
            // 工艺下拉
            technologyList: [],
            // 类别
            categoryList: [],
            // 位置
            positionList: [],
            // 日期种类list
            dateTypeList: [
                {
                    name: '日',
                    value: 1,
                },
                {
                    name: '周',
                    value: 2,
                },
                {
                    name: '月',
                    value: 3,
                },
            ],
            // 当前日期type
            nowTypeValue: 1,
            pieEquipentY: [
                { value: 0, name: '在线' },
                { value: 0, name: '离线' },
                { value: 0, name: '故障' },
                { value: 0, name: '未激活' },
            ],
            monthData: [],
            gasStatisticsY: {
                inspection: [], // 巡检
                upkeep: [], // 保养
                repair: [], //维修
            },
            charts1: false,
            charts2: false,
            //顶部查询数据
            topSearch: {
                dateType: 1,
                beginDate: '',
                endDate: '',
                deviceName: '',
                productId: '',
                status: '',
                groupId: '',
                placement: '',
                chartBeginDate: '',
                breakDeviceFlag: null,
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
        };
    },
    created() {
        // 产品筛选
        // let productId = this.$route.query.productId
        // if (productId != null) {
        //     this.queryParams.productId = Number(productId);
        //     this.queryParams.groupId = null;
        //     this.queryParams.serialNumber = null;
        // }
        // // 分组筛选
        // let groupId = this.$route.query.groupId
        // if (groupId != null) {
        //     this.queryParams.groupId = Number(groupId);
        //     this.queryParams.productId = null;
        //     this.queryParams.serialNumber = null;
        // }
        // // 设备编号筛选
        // let sn = this.$route.query.sn
        // if (sn != null) {
        //     this.queryParams.serialNumber = sn;
        //     this.queryParams.productId = null;
        //     this.queryParams.groupId = null;
        // }
        // this.connectMqtt();
        this.connectMqtt(); // 后期可能有用暂时注释掉
    },
    mounted() {
        if (this.$route.query && this.$route.query.typess) {
            const typess = this.$route.query.typess;
            if (typess == 'onLine') {
                this.queryParams.status = '3';
            } else if (typess == 'offLine') {
                this.queryParams.status = '4';
            } else if (typess == 'alarm') {
                this.queryParams.breakDeviceFlag = 1;
            } else {
                this.queryParams.status = '';
            }
        }
        this.getList();
        this.getTechnology();
        this.getCategory();
        this.getPosition();
        this.getStatisticNew();
        this.getOperationsituation();
        // this.initPieMqtt()
        // this.initgasStatistics()
    },
    activated() {
        const time = this.$route.query.t;
        if (time != null && time != this.uniqueId) {
            this.getList();
        }
        if (this.$route.query && this.$route.query.typess) {
            const typess = this.$route.query.typess;
            if (typess == 'onLine') {
                this.queryParams.status = '3';
            } else if (typess == 'offLine') {
                this.queryParams.status = '4';
            } else if (typess == 'alarm') {
                this.queryParams.breakDeviceFlag = 1;
            } else {
                this.queryParams.status = '';
            }
            this.getList();
            this.getStatisticNew();
            this.getOperationsituation();
        }
    },
    methods: {
        search() {
            this.loading = true;
            // this.queryParams.params = {};
            // this.getGroupList(); //暂时注释
            getDeviceList(this.queryParams).then((response) => {
                this.deviceList = response.rows || [];
                this.total = response.total;
                this.loading = false;
            });
        },
        /* 连接Mqtt消息服务器 */
        async connectMqtt() {
            if (this.$mqttTool.client == null) {
                await this.$mqttTool.connect();
            }
            this.mqttCallback();
            this.getList();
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
                if (topics[3] == 'status') {
                    console.log('接收到【设备状态】主题：', topic);
                    console.log('接收到【设备状态】内容：', message);
                    // 更新列表中设备的状态
                    for (let i = 0; i < this.deviceList.length; i++) {
                        if (this.deviceList[i].serialNumber == deviceNum) {
                            this.deviceList[i].status = message.status;
                            this.deviceList[i].isShadow = message.isShadow;
                            this.deviceList[i].rssi = message.rssi;
                            return;
                        }
                    }
                }
            });
        },
        /* 订阅消息 */
        mqttSubscribe(list) {
            // 订阅当前页面设备状态和实时监测
            let topics = [];
            for (let i = 0; i < list.length; i++) {
                let topicStatus = '/' + list[i].productId + '/' + list[i].serialNumber + '/status/post';
                topics.push(topicStatus);
            }
            this.$mqttTool.subscribe(topics);
        },
        /** 查询设备分组列表 */
        // getGroupList() {
        //     this.loading = true;
        //     let queryParams = {
        //         pageSize: 10,
        //         pageNum: 1,
        //         userId: this.$store.state.user.userId
        //     }
        //     listGroup(queryParams).then(response => {
        //         this.myGroupList = response.rows;
        //     });
        // },
        /** 查询所有简短设备列表 */
        getList() {
            this.loading = true;
            // this.queryParams.params = {};
            // this.getGroupList(); //暂时注释
            getDeviceList(this.queryParams).then((response) => {
                this.deviceList = response.rows || [];
                this.total = response.total;
                this.loading = false;
            });
        },
        sizeChange(val) {
            this.queryParams.pageSize = val;
            this.getList();
        },
        currentChange(val) {
            this.queryParams.pageNum = val;
            this.getList();
        },
        /** 搜索按钮操作 */
        handleQuery() {
            this.queryParams.pageNum = 1;
            this.getList();
            this.getStatisticNew();
            this.getOperationsituation();
        },
        /** 重置按钮操作 */
        resetQuery() {
            this.queryParams = {
                pageNum: 1,
                pageSize: 10,
                beginDate: '',
                endDate: '',
                deviceName: '',
                craftId: '',
                systemId: '',
                categoryId: '',
                plantId: '',
                workshopId: '',
                status: '',
                artsVisionId: '',
                deptId: '',
                groupsId: '',
                date: [],
                breakDeviceFlag: null,
            };
            this.topSearch = {
                dateType: 1,
                beginDate: '',
                endDate: '',
                deviceName: '',
                productId: '',
                status: '',
                groupId: '',
                placement: '',
                chartBeginDate: '',
                breakDeviceFlag: null,
            };
            // this.getStatisticNew()
            // this.getOperationsituation()
            this.handleQuery();
        },
        /** 收起展开操作按钮操作 */
        changeExpansion() {
            this.isExpansion = !this.isExpansion;
        },
        toDetail(row) {
            this.$router.push({
                path: '/device-maintain/device-detail',
                query: {
                    deviceId: row.deviceId,
                    pageNum: this.queryParams.pageNum,
                },
            });
        },
        toAddOrEdit(type, val) {
            this.$router.push({
                path: '/iot/device-edit',
                query: {
                    deviceId: val?.deviceId || 0,
                },
            });
        },
        /** 修改按钮操作 */
        handleEditDevice(row, activeName) {
            let deviceId = 0;
            if (row != 0) {
                deviceId = row.deviceId || this.ids;
            }
            this.$router.push({
                path: '/device-monitor/device-detail',
                query: {
                    deviceId: deviceId,
                    pageNum: this.queryParams.pageNum,
                    activeName: activeName,
                },
            });
        },
        /** 删除按钮操作 */
        handleDelete(row) {
            const deviceIds = row.deviceId || this.ids;
            this.$modal
                .confirm('是否确认删除设备编号为"' + deviceIds + '"的数据项？')
                .then(function () {
                    if (row.deviceType === 3) {
                        delSipDeviceBySipId(row.serialNumber);
                    }
                    return delDevice(deviceIds);
                })
                .then(() => {
                    this.getList();
                    this.$modal.msgSuccess('删除成功');
                })
                .catch(() => { });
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
        jumpLifeCycleClass(val) {
            switch (val) {
                case 1:
                    return 'completes';
                case 2:
                    return 'waits';
                case 3:
                    return 'pro';
                case 4:
                    return 'processs';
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
        /** 时间变动了 */
        DateChange(val) {
            if (val || val.length > 0) {
                this.queryParams.beginDate = val[0];
                this.queryParams.endDate = val[1];
                this.topSearch.beginDate = val[0];
                this.topSearch.endDate = val[1];
                this.topSearch.dateType = 5;
            } else {
                this.queryParams.beginDate = '';
                this.queryParams.endDate = '';
                this.topSearch.beginDate = '';
                this.topSearch.endDate = '';
                this.topSearch.dateType = 1;
            }
        },
        /** 获取设备组下拉 */
        getTechnology() {
            getgroupList().then((res) => {
                console.log(res, '设备组');
                this.technologyList = res.data || [];
            });
        },

        /** 类别下拉 */
        getCategory() {
            getTypeList().then((res) => {
                console.log(res, '类别');
                this.categoryList = res.data || [];
            });
        },

        /** 位置下拉 */
        getPosition() {
            getPosition().then((res) => {
                this.positionList = res.data.data || [];
            });
        },

        setType(val) {
            this.topSearch.dateType = val;
            this.getOperationsituation();
        },
        selectTime(val) {
            this.topSearch.dateType = val.value;
            this.topSearch.chartBeginDate = val.dates[0];
            this.topSearch.chartEndDate = val.dates[1];
            this.getOperationsituation();
        },

        // 在线情况日周月切换
        chagneDateType(val) {
            this.nowTypeValue = val;
        },
        // 获取在线情况图表信息
        getStatisticNew() {
            this.charts2 = true;
            this.topSearch.deviceName = this.queryParams.deviceName;
            this.topSearch.productId = this.queryParams.productId;
            this.topSearch.status = this.queryParams.status;
            this.topSearch.groupId = this.queryParams.groupId;
            this.topSearch.placement = this.queryParams.placement;
            this.topSearch.breakDeviceFlag = this.queryParams.breakDeviceFlag;
            getStatisticNew(this.topSearch).then((res) => {
                console.log(res, '在线情况');
                this.pieEquipentY[0].value = res.data.deviceOnlineCount;
                this.pieEquipentY[1].value = res.data.deviceOffLineCount;
                this.pieEquipentY[2].value = res.data.deviceBreakdownCount;
                this.pieEquipentY[3].value = res.data.deviceInactiveCount;
                this.initPieMqtt();
            });
        },
        // 获取运维情况图表信息
        getOperationsituation() {
            this.charts1 = true;
            (this.gasStatisticsY = {
                inspection: [], // 巡检
                upkeep: [], // 保养
                repair: [], //维修
            }),
                (this.topSearch.deviceName = this.queryParams.deviceName);
            this.topSearch.productId = this.queryParams.productId;
            this.topSearch.status = this.queryParams.status;
            this.topSearch.groupId = this.queryParams.groupId;
            this.topSearch.placement = this.queryParams.placement;
            this.topSearch.breakDeviceFlag = this.queryParams.breakDeviceFlag;
            getOperationsituation(this.topSearch).then((res) => {
                if (this.topSearch.dateType == 4) {
                    this.monthData = Object.keys(res.data.inspection ? res.data.inspection : []);
                } else {
                    this.monthData = Object.keys(res.data.inspection ? res.data.inspection : []).sort();
                }
                console.log(res, '折线图', this.monthData);
                this.monthData.map((item) => {
                    this.gasStatisticsY.inspection.push(res.data.inspection[item]);
                    this.gasStatisticsY.repair.push(res.data.repair[item]);
                    this.gasStatisticsY.upkeep.push(res.data.upkeep[item]);
                });
                console.log(this.gasStatisticsY, '处理后数据');
                this.initgasStatistics();
            });
        },
        // 初始化在线情况
        initPieMqtt() {
            const myEcharts = this.$echarts.init(this.$refs.online_situation);
            myEcharts.setOption(
                {
                    color: ['rgba(0, 178, 74, 0.5)', 'rgba(255,119,51,0.5)', 'rgba(200, 153, 255, 0.5)', 'rgba(51, 153, 255, 0.5)'],
                    backgroundColor: '#fff',
                    legend: {
                        bottom: '0%',
                        left: 'center',
                    },
                    grid: {
                        left: '3%',
                        right: '4%',
                        bottom: '0%',
                        top: '2%',
                        containLabel: true,
                    },
                    series: [
                        {
                            type: 'pie',
                            radius: ['40%', '60%'],
                            // center: ['30%', '50%'],
                            selectedMode: 'single',
                            avoidLabelOverlap: false,
                            data: this.pieEquipentY,
                            itemStyle: {
                                borderRadius: 2,
                                borderColor: '#fff',
                                borderWidth: 2,
                            },
                            label: {
                                formatter: '{d}%',
                            },
                            emphasis: {
                                label: {
                                    fontSize: 26,
                                    fontWeight: 'bold',
                                },
                            },
                        },
                    ],
                },
                true
            );
            this.charts2 = false;
            myEcharts.resize();
            window.onresize = () => {
                myEcharts.resize();
            };
        },
        // 运维情况初始化
        initgasStatistics() {
            const myEcharts = this.$echarts.init(this.$refs.devops_situation);
            myEcharts.setOption({
                color: ['rgba(13, 108, 242, 1)', 'rgba(255, 119, 51, 1)', 'rgba(0, 178, 74, 1)'],
                backgroundColor: '#fff',
                tooltip: {
                    trigger: 'item',
                    formatter: ' {b} : {a} : {c}',
                },
                legend: {
                    data: ['巡检', '保养', '维修'],
                    y: 'top',
                    padding: [0, 0, 10, 0],
                    itemWidth: 20,
                    // icon: 'circle',
                    // type: 'scroll',
                    itemHeight: 2,
                    icon: 'roundRect',
                    textStyle: {
                        color: '#333333',
                        fontSize: '14px',
                    },
                },
                grid: {
                    left: '3%',
                    right: '4%',
                    bottom: '3%',
                    top: '13%',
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
            myEcharts.resize();
            window.onresize = () => {
                myEcharts.resize();
            };
        },
    },
};
</script>

<style lang="scss" scoped>
.common_page {
    height: 100%;
    width: 100%;
    background: #f3f4f5;
    overflow: auto;
    padding: 20px;
}

.page_content {
    background: #fff;
    padding-bottom: 30px;
    box-sizing: border-box;
    padding: 20px 20px 30px 20px;
    border-radius: 8px;
}

.card-item {
    border-radius: 15px;
}

.echarts_box {
    height: 320px;
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;

    // padding: 20px;
    .left_echat {
        flex: 1;
    }

    .right_echat {
        width: 460px;
        height: 100%;
        // padding: 0 20px;
        padding-left: 20px;
        border-left: 1px solid rgba(0, 0, 0, 0.08);

        .right_echat_head {
            display: flex;
            align-items: center;
            justify-content: space-between;

            .dateType_box {
                width: 136px;
                display: flex;
                align-items: center;
                justify-content: space-between;

                .single_dateType {
                    width: 40px;
                    height: 28px;
                    background: #ffffff;
                    border-radius: 4px 4px 4px 4px;
                    opacity: 1;
                    border: 1px solid rgba(0, 0, 0, 0.08);
                    font-size: 14px;
                    font-weight: 400;
                    color: #666666;
                    line-height: 28px;
                    text-align: center;
                    cursor: pointer;
                }

                .active_dateType {
                    border-color: rgba(0, 85, 255, 0.5);
                    color: #3399ff;
                }
            }
        }
    }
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

.pro {
    width: 58px;
    height: 28px;
    line-height: 28px;
    text-align: center;
    background: rgba(200, 153, 255, 0.1);
    border-radius: 4px 4px 4px 4px;
    color: rgba(200, 153, 255);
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

.common_title {
    font-size: 20px;
    font-weight: 600;
    color: #333333;
    line-height: 30px;
    // margin-bottom: 20px;
}

::v-deep .el-form {
    .el-form-item {
        .el-form-item__content {
            line-height: 32px;
        }
    }
}
</style>
