<template>
    <div class="common_page">
        <el-card style="margin-bottom:10px;">
            <div class="main_content_top">
                <div class="main_content_top_left">
                    <div class="top_left_header">
                        <div class="top_left_title">简报</div>
                        <div class="change_date" :style="cssVars">
                            <el-button :class="{'date_active': briefNote === 0}" plain @click="briefNoteChange('day', 0)">日</el-button>
                            <el-button :class="{'date_active': briefNote === 1}" plain @click="briefNoteChange('week', 1)">周</el-button>
                            <el-button :class="{'date_active': briefNote === 2}" plain @click="briefNoteChange('month', 2)">月</el-button>
                        </div>
                    </div>
                    <div class="top_left_bottom">
                        <div class="top_left_value" v-for="(item, index) in briefNoteList" :key="index">
                            <div class="top_left_value_name">{{ item.name }}</div>
                            <div class="top_left_value_unit">
                                <div class="top_left_value_num">{{ item.num }}</div>
                                {{ item.unit }}
                            </div>
                        </div>
                    </div>
                </div>
                <div class="main_content_top_center">
                    <div class="top_left_header">
                        <div class="top_left_title">工种人数</div>
                    </div>
                    <div class="common_data">
                        <div ref="workers_number" style="width: 60%;height: 158px;" />
                        <div class="common_data_right">
                            <div class="common_data_single" v-for="(item,index) in pieEquipentY" :key="index">
                                <div>{{ item.value }}人</div>
                                <div>{{ (item.value/109*100).toFixed(2) }}%</div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="main_content_top_right">
                    <div class="top_left_header">
                        <div class="top_left_title">工位出勤统计</div>
                        <div class="change_date" :style="cssVars">
                            <el-button :class="{'date_active': beOnDuty === 0}" plain @click="beOnDutyChange('day', 0)">日</el-button>
                            <el-button :class="{'date_active': beOnDuty === 1}" plain @click="beOnDutyChange('week', 1)">周</el-button>
                            <el-button :class="{'date_active': beOnDuty === 2}" plain @click="beOnDutyChange('month', 2)">月</el-button>
                        </div>
                    </div>
                    <div class="common_data">
                        <div ref="station_attendance_statistics" style="width: 60%;height: 158px;" />
                        <div class="common_data_right">
                            <div class="common_data_single" v-for="(item,index) in pieEquipentYs" :key="index">
                                <div>{{ item.value }}人</div>
                                <div>{{ (item.value/109*100).toFixed(2) }}%</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </el-card>
        <el-card style="margin-bottom:10px;">
            <div class="card_top">
                <div class="card_title">运维分析</div>
                <div class="card_btn">
                    <timeType :typeList="timeTypeList" @setType="setType" @selectTime="selectTime"></timeType>
                </div>
            </div>
            <div class="echarts_box">
                <div class="left_echat">
                    <div style="height: 320px;width: 100%;" v-loading="charts1">
                        <div ref="devops_situation" style="height: 320px;width: 100%;"></div>
                    </div>
                </div>
                <div class="right_echat">
                    <div class="common_title">在线情况</div>
                    <div style="height: 246px;width: 100%;" v-loading="charts2">
                        <div ref="online_situation" style="height: 246px;width: 100%;"></div>
                    </div>
                </div>
            </div>
        </el-card>
    </div>
</template>

<script>
import {
    getOperationsituation,
    getStatisticNew,
} from '@/views/maintain/api/maintain/device';
import timeType from '@/views/maintain/components/timeType'
import sysTable from '@/views/maintain/components/SysTable'
import {attendanceStatistics, workersNumber} from "@/views/product/api/product";
import * as echarts from "echarts";

export default {
    name: "Device",
    dicts: ['iot_device_status', 'iot_is_enable', 'iot_location_way'],
    components: {
        sysTable,
        timeType
    },
    data() {
        return {
            pieEquipentL: ['数控人员', '操作人员', '保养人员', '维修人员'],
            pieEquipentYs: [
                {
                    value: 12,
                    name: '数控人员'
                },
                {
                    value: 22,
                    name: '操作人员'
                },
                {
                    value: 31,
                    name: '保养人员'
                },
                {
                    value: 44,
                    name: '维修人员'
                }
            ],
            ringEquipentL: [],
            ringEquipentY: [],
            briefNote: 0,
            beOnDuty: 0,
            briefNoteList: [
                {
                    name: '工位出勤率',
                    unit: '%',
                    num: '0',
                    id: 1
                },
                {
                    name: '到岗人次',
                    unit: '人',
                    num: '0',
                    id: 2
                },
                {
                    name: '开机数量',
                    unit: '台',
                    num: '0',
                    id: 3
                },
                {
                    name: '已完成任务总数',
                    unit: '个',
                    num: '0',
                    id: 4
                },
                {
                    name: '处理分段数量',
                    unit: '个',
                    num: '0',
                    id: 5
                },
                {
                    name: '平均批次处理时长',
                    unit: 'h/个',
                    num: '0',
                    id: 6
                }
            ],
            // 遮罩层
            loading: true,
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
                breakDeviceFlag: null
            },
            // 当前日期type
            nowTypeValue: 1,
            pieEquipentY: [
                {value: 0, name: '在线'},
                {value: 0, name: '离线'},
                {value: 0, name: '故障'},
                {value: 0, name: '未激活'},
            ],
            monthData: [],
            gasStatisticsY: {
                inspection: [], // 巡检
                upkeep: [], // 保养
                repair: [] //维修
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
                breakDeviceFlag: null
            },
            timeTypeList: [
                {
                    id: 1,
                    value: 1,
                    name: '今日'
                },
                {
                    id: 4,
                    value: 4,
                    name: '本周'
                },
                {
                    id: 2,
                    value: 2,
                    name: '本月'
                },
                {
                    id: 3,
                    value: 3,
                    name: '全年'
                },
                {
                    id: 666,
                    value: 5,
                    name: '自定义'
                },
            ],
            cssVars:''
        };
    },
    created() {
        this.attendanceStatisticsChart()
        this.attendanceStatistics()
        this.workersNumber()
    },
    mounted() {
        this.getStatisticNew()
        this.getOperationsituation()
    },
    methods: {
        attendanceStatisticsChart() {
            const obj = {
                dateType: this.beOnDuty
            }
            attendanceStatistics(obj).then(res=> {
                console.log(res, '777')
                this.ringEquipentL = []
                this.ringEquipentY = []
                res.data.list.map(item=> {
                    this.ringEquipentL.push(item.date)
                    const obj = {
                        value: item.count,
                        name: item.date
                    }
                    this.ringEquipentY.push(obj)
                })
                this.initStationAttendanceStatistics()
            })
        },
        initStationAttendanceStatistics() {
            const myEcharts = echarts.init(this.$refs.station_attendance_statistics);
            myEcharts.setOption({
                color: ["#FF7433","#FC7878","#C899FF","#00D073","#73C0DE","#3CA272","#FC8452","#9A60B4","#ea7ccc"],
                backgroundColor: '#fff',
                tooltip: {
                    trigger: 'item',
                    formatter: '{b} : {c} ({d}%)'
                },
                legend: {
                    data: this.ringEquipentL,
                    orient: 'vertical',
                    right: 0,
                    top: 25,
                    bottom: 20,
                    padding: [0, 0, 5, 0],
                    itemGap: 20,
                    itemHeight: 10,
                    itemWidth: 10,
                    icon: 'rect',
                    textStyle: {
                        color: '#333',
                        fontSize: '14px'
                    }
                },
                grid: {
                    left: '3%',
                    right: '4%',
                    bottom: '10%',
                    containLabel: true
                },
                series: [
                    {
                        type: 'pie',
                        radius: ['50%', '75%'],
                        center: ['30%', '50%'],
                        // selectedMode: 'single',
                        data: this.ringEquipentY,
                        label: {
                            show: false,
                            color: '#606266',
                            fontSize: '12px'
                        },
                        labelLine: {
                            show: false
                        },
                        emphasis: {
                            itemStyle: {
                                shadowBlur: 10,
                                shadowOffsetX: 0,
                                shadowColor: 'rgba(0, 0, 0, 0.5)'
                            }
                        }
                    }
                ]
            }, true)
        },
        workersNumber() {
            workersNumber().then(res=> {
                this.pieEquipentL = []
                this.pieEquipentY = []
                res.data.list.map(item=> {
                    this.pieEquipentL.push(item.date)
                    const obj = {
                        value: item.count,
                        name: item.date
                    }
                    this.pieEquipentY.push(obj)
                })
                this.initWorkersNumber()
            })
        },
        initWorkersNumber() {
            const myEcharts = echarts.init(this.$refs.workers_number);
            myEcharts.setOption({
                color: ["#FF7433","#FC7878","#C899FF","#00D073","#73C0DE","#3CA272","#FC8452","#9A60B4","#ea7ccc"],
                backgroundColor: '#fff',
                tooltip: {
                    trigger: 'item',
                    formatter: '{b} : {c} ({d}%)'
                },
                legend: {
                    data: this.pieEquipentL,
                    orient: 'vertical',
                    right: 0,
                    top: 25,
                    bottom: 20,
                    padding: [0, 0, 5, 0],
                    itemGap: 20,
                    itemHeight: 10,
                    itemWidth: 10,
                    icon: 'rect',
                    textStyle: {
                        color: '#333',
                        fontSize: '14px'
                    }
                },
                grid: {
                    left: '3%',
                    right: '4%',
                    bottom: '10%',
                    containLabel: true
                },
                series: [
                    {
                        type: 'pie',
                        radius: ['50%', '75%'],
                        center: ['30%', '50%'],
                        // selectedMode: 'single',
                        data: this.pieEquipentY,
                        label: {
                            show: false,
                            color: '#606266',
                            fontSize: '12px'
                        },
                        labelLine: {
                            show: false
                        },
                        emphasis: {
                            itemStyle: {
                                shadowBlur: 10,
                                shadowOffsetX: 0,
                                shadowColor: 'rgba(0, 0, 0, 0.5)'
                            }
                        }
                    }
                ]
            }, true)
        },
        beOnDutyChange(val, num) {
            this.beOnDuty = num
            this.attendanceStatisticsChart()
        },
        briefNoteChange(val, num) {
            this.briefNote = num
            this.attendanceStatistics()
        },
        attendanceStatistics() {
            const obj = {
                dateType: this.briefNote
            }
            attendanceStatistics(obj).then(res=> {
                console.log(res, '888')
                this.briefNoteList[0].num = res.data.rate
                this.briefNoteList[1].num = res.data.arrival
                this.briefNoteList[2].num = res.data.starting
                this.briefNoteList[3].num = res.data.task
                this.briefNoteList[4].num = res.data.processedBatch
                this.briefNoteList[5].num = res.data.avgProcessedTime
            })
        },
        jumpState(val) {
            switch (val) {
                case 1:
                    return '未激活'
                case 2:
                    return '禁用'
                case 3:
                    return '在线'
                case 4:
                    return '离线'
                default:
                    return '-'
            }
        },
        jumpClass(val) {
            switch (val) {
                case 1:
                    return 'waits'
                case 2:
                    return 'waits'
                case 3:
                    return 'completes'
                case 4:
                    return 'processs'
                default:
                    return '-'
            }
        },

        setType(val) {
            this.topSearch.dateType = val
            this.getOperationsituation()
        },
        selectTime(val) {
            this.topSearch.dateType = val.value
            this.topSearch.chartBeginDate = val.dates[0]
            this.topSearch.chartEndDate = val.dates[1]
            this.getOperationsituation()
        },

        // 在线情况日周月切换
        chagneDateType(val) {
            this.nowTypeValue = val
        },
        // 获取在线情况图表信息
        getStatisticNew() {
            this.charts2 = true
            this.topSearch.deviceName = this.queryParams.deviceName
            this.topSearch.productId = this.queryParams.productId
            this.topSearch.status = this.queryParams.status
            this.topSearch.groupId = this.queryParams.groupId
            this.topSearch.placement = this.queryParams.placement
            this.topSearch.breakDeviceFlag = this.queryParams.breakDeviceFlag
            getStatisticNew(this.topSearch).then(res => {
                console.log(res, '在线情况')
                this.pieEquipentY[0].value = res.data.deviceOnlineCount
                this.pieEquipentY[1].value = res.data.deviceOffLineCount
                this.pieEquipentY[2].value = res.data.deviceBreakdownCount
                this.pieEquipentY[3].value = res.data.deviceInactiveCount
                this.initPieMqtt()
            })
        },
        // 获取运维情况图表信息
        getOperationsituation() {
            this.charts1 = true
            this.gasStatisticsY = {
                inspection: [], // 巡检
                upkeep: [], // 保养
                repair: [] //维修
            },
                this.topSearch.deviceName = this.queryParams.deviceName
            this.topSearch.productId = this.queryParams.productId
            this.topSearch.status = this.queryParams.status
            this.topSearch.groupId = this.queryParams.groupId
            this.topSearch.placement = this.queryParams.placement
            this.topSearch.breakDeviceFlag = this.queryParams.breakDeviceFlag
            getOperationsituation(this.topSearch).then(res => {
                if (this.topSearch.dateType == 4) {
                    this.monthData = Object.keys(res.data.inspection ? res.data.inspection : [])
                } else {
                    this.monthData = Object.keys(res.data.inspection ? res.data.inspection : []).sort()
                }
                console.log(res, '折线图', this.monthData)
                this.monthData.map(item => {
                    this.gasStatisticsY.inspection.push(res.data.inspection[item])
                    this.gasStatisticsY.repair.push(res.data.repair[item])
                    this.gasStatisticsY.upkeep.push(res.data.upkeep[item])
                })
                console.log(this.gasStatisticsY, '处理后数据')
                this.initgasStatistics()
            })
        },
        // 初始化在线情况
        initPieMqtt() {
            const myEcharts = this.$echarts.init(this.$refs.online_situation);
            myEcharts.setOption({
                color: ["rgba(0, 178, 74, 0.5)", "rgba(255,119,51,0.5)", "rgba(200, 153, 255, 0.5)", "rgba(51, 153, 255, 0.5)"],
                backgroundColor: '#fff',
                legend: {
                    bottom: '0%',
                    left: 'center'
                },
                grid: {
                    left: '3%',
                    right: '4%',
                    bottom: '0%',
                    top: '2%',
                    containLabel: true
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
                            borderWidth: 2
                        },
                        label: {
                            formatter: '{d}%'

                        },
                        emphasis: {
                            label: {
                                fontSize: 26,
                                fontWeight: 'bold'
                            }
                        },
                    }
                ]
            }, true)
            this.charts2 = false
        },
        // 运维情况初始化
        initgasStatistics() {

            const myEcharts = this.$echarts.init(this.$refs.devops_situation);
            myEcharts.setOption({
                color: ['rgba(13, 108, 242, 1)', 'rgba(255, 119, 51, 1)', 'rgba(0, 178, 74, 1)'],
                backgroundColor: '#fff',
                tooltip: {
                    trigger: 'item',
                    formatter: ' {b} : {a} : {c}'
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
                        fontSize: '14px'
                    }
                },
                grid: {
                    left: '3%',
                    right: '4%',
                    bottom: '3%',
                    top: '13%',
                    containLabel: true
                },
                xAxis: [
                    {
                        type: 'category',
                        data: this.monthData,
                        axisTick: {
                            alignWithLabel: true
                        },
                        axisLabel: {
                            textStyle: {
                                color: '#606266',
                                fontSize: '12px'
                            }
                        }
                    }
                ],
                yAxis: [
                    {
                        type: 'value',
                        splitLine: {
                            show: false
                        },
                        axisLabel: {
                            textStyle: {
                                color: '#606266',
                                fontSize: '12px'
                            }
                        }
                    }
                ],
                series: [
                    {
                        name: '巡检',
                        type: 'line',
                        showSymbol: false,
                        smooth: true,
                        data: this.gasStatisticsY.inspection
                    },
                    {
                        name: '保养',
                        type: 'line',
                        showSymbol: false,
                        smooth: true,
                        data: this.gasStatisticsY.upkeep
                    },
                    {
                        name: '维修',
                        type: 'line',
                        showSymbol: false,
                        smooth: true,
                        data: this.gasStatisticsY.repair
                    },
                ]
            })
            this.charts1 = false
        },
    }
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
                    background: #FFFFFF;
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
                    color: #3399FF;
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
    color: #FF7733;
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
    color: #3399FF;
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
    color: #00B24A;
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
.main_content_top {
    width: 100%;
    margin-bottom: 10px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    .main_content_top_left {
        width: 33%;
        height: 238px;
        background: #fff;
        position: relative;
        box-sizing: border-box;
        padding: 20px;
        padding-bottom: 0px;
        box-shadow: 0px 2px 6px 0px rgba(0,0,0,0.02), 0px 10px 20px 0px rgba(0,0,0,0.05);
        border-radius: 8px 8px 8px 8px;

        .top_left_bottom {
            display: flex;
            flex-wrap: wrap;
            justify-content: space-between;
            .top_left_value {
                width: 33%;
                margin-bottom: 20px;
                .top_left_value_name {
                    font-size: 14px;
                    color: #666;
                    line-height: 20px;
                    margin-bottom: 4px;
                }
                .top_left_value_unit {
                    display: flex;
                    align-items: flex-end;
                    color: #333;
                    font-size: 14px;
                    .top_left_value_num {
                        font-size: 24px;
                        font-weight: bold;
                    }
                }
            }
        }
    }
    .main_content_top_center {
        width: 33%;
        height: 238px;
        padding: 20px;
        box-sizing: border-box;
        background: #fff;
        box-shadow: 0px 2px 6px 0px rgba(0,0,0,0.02), 0px 10px 20px 0px rgba(0,0,0,0.05);
        border-radius: 8px 8px 8px 8px;
    }
    .main_content_top_right {
        width: 33%;
        height: 238px;
        padding: 20px;
        box-sizing: border-box;
        background: #fff;
        box-shadow: 0px 2px 6px 0px rgba(0,0,0,0.02), 0px 10px 20px 0px rgba(0,0,0,0.05);
        border-radius: 8px 8px 8px 8px;
    }
    .top_left_header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 20px;
        .top_left_title {
            color: #000;
            font-size: 20px;
            font-weight: 600;
        }
    }
    .common_data {
        display: flex;
        align-items: center;
        justify-content: space-between;
        .common_data_right {
            width: 25%;
            .common_data_single {
                display: flex;
                align-items: center;
                justify-content: space-between;
                color: #333;
                font-weight: bold;
                font-size: 14px;
                margin-bottom: 15px;
            }
            .common_data_single:last-of-type {
                margin-bottom: 0px;
            }
        }
    }

}
.change_date {
    position: static;
    // right: 3px;
    // top: 0px;
    // border-color: var(--color) !important;
    border: none;
    overflow: visible;
    .el-button {
        width: 40px;
        height: 28px;
        line-height: 28px;
        border: 1px solid rgba(0,0,0,0.08);
        margin-right: 8px;
        border-radius: 4px;
    }
    .el-button:last-of-type {
        margin-right: 0px;
    }
    .date_active {
        border-color: var(--color) !important;
        color: var(--color) !important;
        background: #fff;
    }
}
</style>
