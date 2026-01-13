<template>
    <div class="electric flex-between">
        <div class="electric-box">
            <div class="box-title">今日信息</div>
            <div class="electric-device flex-center">
                <div class="device-card flex-between" style="width: 100%; height: 45%; padding: 20px; box-sizing: border-box;">
                    <!-- 日期时间展示区域 -->
                    <div class="datetime-container">
                        <p class="date-text">{{ dateStr }}</p>
                        <p class="time-text">{{ timeStr }}</p>
                        <p class="week-text">星期{{ weekName }}</p>
                    </div>

                    <!-- 天气信息展示区域 -->
                    <div class="weather-container">
                        <div class="weather-main">
                            <span class="temp-text">{{ weatherData.temp }}°C</span>
                            <span class="weather-text">{{ weatherData.weather }}</span>
                        </div>
                        <div class="weather-detail">
                            <p>风向：{{ weatherData.windDir }} {{ weatherData.windScale }}级</p>
                            <p>风速：{{ weatherData.windSpeed }} km/h</p>
                            <p>湿度：{{ weatherData.humidity }}%</p>
                        </div>
                    </div>
                </div>
                <div class="device-card flex-between">
                    <div class="device-info">
                        <div class="device-title">今日在审实验</div>
                        <div class="device-value">
                            {{ deviceOverview.feifangbaogui }}
                            <span class="value-unit">个</span>
                        </div>
                    </div>
                </div>
                <div class="device-card flex-between" >
                    <div class="device-info">
                        <div class="device-title">今日通过实验</div>
                        <div class="device-value">
                            {{ deviceOverview.bianyaqi }}
                            <span class="value-unit">个</span>
                        </div>
                    </div>
                </div>
            </div>
            <div class="box-title">设备详情</div>
            <div class="overview-list"  ref="scrollContainer" >
                <div class="overview-card" v-for="(item, index) in legendList" :key="index"
                     @mouseenter="pauseListScroll"
                     @mouseleave="resumeListScroll">
                    <div class="card-main flex-between">
                        <div class="card-title">{{ item.label }}</div>
                        <div class="card-value"
                             :class="{
                            'card-value2': item.value== '运行中',
                          }">{{ item.value }}</div>
                    </div>
                </div>
            </div>
            <div class="box-title">
                近三个月完成报告数
            </div>
            <div class="electric-power">
<!--                <div ref="echartsRef" style="width: 100%; height: 100%"></div>-->
                <div ref="line-chart" style="width: 100%; height: 100%"></div>
            </div>
        </div>
        <div  style="height: 100%">
            <div  style="height: 66%;background: rgba(5, 25, 53, 0.6);margin: 0 10px;">
                <h1 style="text-align: center;margin: 0px;color:#FFFFFF">实验中心工作状态表</h1>
                <div class="experiment-table-container">
                    <!-- 表格容器：限制高度，超出显示纵向滚动条 -->
                     <div class="table-wrapper"
                          @mouseenter="pauseTableScroll"
                          @mouseleave="resumeTableScroll"
                     >
                        <el-table
                            :data="experimentTableData"
                            border
                            style="width: 100%"
                            :header-cell-style="{
                              background: '#092156', /* 表头背景色（暗色系，可自定义） */
                              color: '#ffffff',       /* 表头字体色（白色，可自定义） */
                              fontWeight: 'bold',
                              // borderColor: '#092156'  /* 表头边框色（暗色系配套，可自定义） */
                            }"
                            v-loading="tableLoading"
                            height="100%"
                            :row-style="{ 'height': 'auto' }"
                            :cell-style="{
                              'white-space': 'normal',
                              'word-wrap': 'break-word',
                              'word-break': 'break-all',
                              'padding': '12px 8px',
                              'text-align': 'center',
                              color: '#ffffff',        /* 内容字体色（白色，可自定义） */
                              // borderColor: '#092156'   /* 内容边框色（暗色系配套，可自定义） */
                            }"
                            :row-class-name="tableRowClassName"
                        >
                        <!-- 编号：对应数据列index（从1开始） -->
                            <el-table-column
                                label="编号"
                                prop="id"
                                min-width="50"
                            ></el-table-column>

                        <!-- 实验名称 -->
                        <el-table-column
                            label="实验名称"
                            prop="experimentName"
                            min-width="140"
                        ></el-table-column>

                        <!-- 接收时间 -->
                        <el-table-column
                            label="接收时间 /实验时间"
                            prop="receiveTime"
                            width="100"
                            align="center"
                        ></el-table-column>

                            <!-- 实验状态：带状态样式 -->
                            <el-table-column
                                label="实验状态"
                                prop="experimentStatus"
                                width="100"
                                align="center"
                            >
                                <template slot-scope="scope">
                                    <el-tag
                                        :type="getStatusTagType(scope.row.experimentStatus)"
                                        size="small"
                                    >
                                        {{ scope.row.experimentStatus }}
                                    </el-tag>
                                </template>
                            </el-table-column>
                        <!-- 标准要求 -->
                        <el-table-column
                            label="标准要求"
                            prop="experimentTime"
                            width="250"
                            align="center"
                        ></el-table-column>


                        <!-- 实验说明 -->
                        <el-table-column
                            label="检验结果"
                            prop="experimentDesc"
                            min-width="320"
                        ></el-table-column>

                        <!-- 说明信息 -->
                        <el-table-column
                            label="单项结论"
                            prop="explainInfo"
                            min-width="50"
                        ></el-table-column>
                        </el-table>
                    </div>
                </div>
            </div>
            <div class="electric-box electric-center flex-center">
                <div class="video-card" v-for="(item, index) in sipList" :key="index">
                    <div class="video-name">{{ item.deviceName }}</div>
                    <player width="490px" height="245px" :ref="`player_${index}`" :playerinfo="{ playtype: 'play', deviceId: item.deviceSipId, channelId: item.channelSipId }"></player>
                    <i class="el-icon-caret-right btn" @click="handlePlay($event, item, index)"></i>
                </div>
                <el-empty :image="nullIcon" :image-size="100" v-if="sipList.length == 0"></el-empty>
            </div>
        </div>
        <div class="electric-box">
            <div class="box-title">
                上海宝临防爆实验中心流程
            </div>
            <div  :style="{
                    width: '100%',
                    height: '91%',
                    position: 'relative' // 避免脱离文档流
                     }">
                <img
                    :src="require('../../assets/images/largeScreen/laboratory/img.png')"
                    style="width: 100%; height: 100%;"
                    alt="背景图"
                >
<!--                <ExplosionProofProcess />-->

            </div>
        </div>
    </div>
</template>

<script>
import * as echarts from 'echarts';
import axios from 'axios';
import player from '@/views/components/player/player.vue';
import ExplosionProofProcess from '@/views/largeScreen/ExplosionProofProcess.vue';
import {startPlay,closeStream,listChannel } from '@/api/iot/channel';
import nullIcon from '@/assets/icon/null.png';
import {getWeather } from '@/api/iot/dashBoard';

export default {
    name: 'Electric',
    components: {
        player,
        ExplosionProofProcess
    },
    data() {
        return {
            sipList: [],
            isScrollPaused: false, // 滚动暂停标识
            isListScrollPaused: false, // 设备列表滚动暂停标识

            tableLoading: false,
            experimentTableData: [], // 表格数据源
            scrollTimer: null, // 循环滚动定时器实例
            scrollStep: 1, // 每次滚动步长（像素）
            scrollInterval: 20, // 滚动间隔（毫秒，值越小滚动越流畅）

            legendList: [
                { label: '高低温交变湿热试验箱', value: "运行中" },
                { label: '积分球', value: "运行中" },
                { label: '水压试验机（电接点压力表）', value: "运行中" },
                { label: '落球冲击试验机', value: "运行中" },
                { label: '摆管淋雨试验装置', value: "运行中" },
                { label: '盐雾试验箱', value: "已停止" },
                { label: '卧式分布光度计', value: "已停止" },
                { label: '砂尘试验箱', value: "运行中" },
                { label: '紫外老化试验箱', value: "已停止" },
                { label: '热剧变试验箱', value: "运行中" },
            ],
            weatherTimer: null, // 定时器实例，用于清除定时器

            // 日期时间相关
            dateStr: "", // 年月日（格式：2025-12-23）
            timeStr: "", // 时分秒（格式：14:30:59）
            weekName: "", // 星期几
            weekList: ["日", "一", "二", "三", "四", "五", "六"], // 星期映射数组
            // 天气相关数据默认值
            weatherData: {
                temp: "--", // 温度
                weather: "未知", // 天气状况（晴/多云等）
                windDir: "--", // 风向
                windScale: "--", // 风力等级
                windSpeed: "--", // 风速
                humidity: "--" // 湿度
            },

            index:0,
            dateList:[],
            currentYear:0,
            timer: null,
            // 设备统计
            deviceOverview: {
                duanluqi: '232', //智能断路器
                fangbaogui: '232', //防爆配电柜
                feifangbaogui: '3', //非防爆配电柜
                bianyaqi: '2', //变压器
            },
            allElectricList:[],
            realAxisData: ['1月', '3月', '5月', '7月', '9月', '11月', '12月'], //X轴
            realSeriesData: [820, 932, 901, 934, 1290, 1330, 1320],
            jianData: [],
            fengData: [],
            pingData: [],
            guData: [],
            //设备状态
            deviceData: [
                {
                    area: '宝临厂房',
                    online: 70,
                    underline: 30,
                    danger: 10,
                    warning: 20,
                },
                {
                    area: '酒钢检修箱',
                    online: 70,
                    underline: 30,
                    danger: 10,
                    warning: 20,
                },
                {
                    area: '宝临园区',
                    online: 70,
                    underline: 30,
                    danger: 10,
                    warning: 20,
                },
                {
                    area: '宝临厂房',
                    online: 70,
                    underline: 30,
                    danger: 10,
                    warning: 20,
                },
                {
                    area: '宝临厂房',
                    online: 70,
                    underline: 30,
                    danger: 10,
                    warning: 20,
                },
            ],
            // // 能耗用电统计
            // powerAxisData: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'], //X轴
            // powerSeriesData: [820, 932, 901, 934, 1290, 1330, 1320, 932, 901, 1290, 1330,932 ], //数据
            // 能耗用电统计
            powerAxisData: [  '11', '12','1'], //X轴
            powerSeriesData: [ 17,18,15], //数据
            //中间数据统计
            deviceStatus: {
                online: 48,
                underline: 24,
                danger: 10,
            },
            // 告警记录数据
            warningData: [],
            // 轻微问题
            slightData: [
                {
                    content: 'AI摄像头主动告警',
                    device: '1#静止无功发生器',
                    time: '2025-08-27 13:32:03',
                },
                {
                    content: 'AI摄像头主动告警',
                    device: '1#静止无功发生器',
                    time: '2025-08-27 13:32:03',
                },
                {
                    content: 'AI摄像头主动告警',
                    device: '1#静止无功发生器',
                    time: '2025-08-27 13:32:03',
                },
                {
                    content: 'AI摄像头主动告警',
                    device: '1#静止无功发生器',
                    time: '2025-08-27 13:32:03',
                },
                {
                    content: 'AI摄像头主动告警',
                    device: '1#静止无功发生器',
                    time: '2025-08-27 13:32:03',
                },
                {
                    content: 'AI摄像头主动告警',
                    device: '1#静止无功发生器',
                    time: '2025-08-27 13:32:03',
                },
                {
                    content: 'AI摄像头主动告警',
                    device: '1#静止无功发生器',
                    time: '2025-08-27 13:32:03',
                },
                {
                    content: 'AI摄像头主动告警',
                    device: '1#静止无功发生器',
                    time: '2025-08-27 13:32:03',
                },
                {
                    content: 'AI摄像头主动告警',
                    device: '1#静止无功发生器',
                    time: '2025-08-27 13:32:03',
                },
            ],
            // 能耗排行
            rankSeriesData: [

            ], //数据
            colorList: [
                //用rgba颜色 设置色板，浅色为亮色
                { point: '#0676f7', none: 'rgba(6, 121, 255, 0)', dark: 'rgba(6, 121, 255, 0.2)' }, //深蓝
                { point: '#00e4ff', none: 'rgba(0, 228, 255, 0)', dark: 'rgba(0, 228, 255, 0.2)' }, //浅蓝
                { point: '#46efb2', none: 'rgba(71, 239, 178, 0)', dark: 'rgba(71, 239, 178, 0.2)' }, //浅绿
                { point: '#d5de31', none: 'rgba(221, 228, 65, 0)', dark: 'rgba(221, 228, 65, 0.2)' }, //浅黄
                { point: '#f5821f', none: 'rgba(245, 130, 31, 0)', dark: 'rgba(245, 130, 31, 0.2)' }, //橙色
                { point: '#754ce3', none: 'rgba(145, 77, 238, 0)', dark: 'rgba(145, 77, 238, 0.2)' }, //紫色
            ],

            lineChart: null,
            lineChartValue: null,
            myChart: null,
            data2: [5869, 4695, 4213, 4025, 3865, 2985, 2795, 2730, 2670, 2580, 2480, 2380],
            xData: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
            offsetX: 10,
            offsetY: 5,
            dateType: 'month',
            nullIcon,
        };
    },
    created() {
        //获取视频列表
        this.listChannel();
    },

    methods:{
        initLineChart() {
            this.lineChart = this.$echarts.init(this.$refs['line-chart']);
            let option = {
                color: ['#45CDFA'],
                gird: {
                    left: '0%',
                    right: '0%',
                    bottom: '0%',
                    top: '0%',
                    containLabel: true,
                },
                tooltip: {
                    show: true, // 是否显示提示框
                    trigger: 'axis',
                },
                xAxis: {
                    type: 'category',
                    boundaryGap: false,
                    data: this.powerAxisData,
                    axisLabel: {
                        color: '#B5C5D4',
                        fontSize: 12,
                    },
                    axisLine: {
                        lineStyle: {
                            color: '#445668',
                        },
                    },
                },
                yAxis: {
                    type: 'value',
                    name: '实验数',
                    nameLocation: 'end',
                    nameTextStyle: {
                        color: '#B5C5D4',
                        fontSize: 14,
                    },
                    axisLabel: {
                        color: '#B5C5D4',
                        fontSize: 12,
                    },
                    axisLine: {
                        show: false,
                    },
                    splitLine: {
                        lineStyle: {
                            type: 'dashed',
                            color: 'rgba(178, 194, 211, 0.2)',
                        },
                    },
                },
                series: [
                    {
                        data: this.powerSeriesData,
                        type: 'line',
                        symbolSize: 8,
                        areaStyle: {
                            color: new echarts.graphic.LinearGradient(0, 1, 0, 0, [
                                {
                                    offset: 0,
                                    color: 'rgba(69, 205, 250,0)',
                                },
                                {
                                    offset: 0.3,
                                    color: 'rgba(69, 205, 250, 0.1)',
                                },
                                {
                                    offset: 1,
                                    color: 'rgba(69, 205, 250, 0.5)',
                                },
                            ]),
                        },
                    },
                ],
            };
            this.lineChart.setOption(option);
        },
        // initLineChart() {
        //     // 注册自定义图形
        //     this.registerCustomShapes();
        //     const container = this.$refs.echartsRef;
        //     const width = container.offsetWidth;
        //     const height = container.offsetHeight;
        //     this.myChart = echarts.init(container, null, {
        //         width: width,
        //         height: height,
        //     });
        //     // const option = this.getOption();
        //     this.updateBarChart();
        //
        //     // 监听窗口resize事件，让图表自适应
        //     window.addEventListener('resize', () => {
        //         if (this.myChart) {
        //             this.myChart.resize();
        //         }
        //     });
        // },
        registerCustomShapes() {
            // 绘制左侧面
            const CubeLeft = echarts.graphic.extendShape({
                shape: {
                    x: 0,
                    y: 0,
                },
                buildPath: (ctx, shape) => {
                    const xAxisPoint = shape.xAxisPoint;
                    const c0 = [shape.x, shape.y];
                    const c1 = [shape.x - this.offsetX, shape.y - this.offsetY];
                    const c2 = [xAxisPoint[0] - this.offsetX, xAxisPoint[1] - this.offsetY];
                    const c3 = [xAxisPoint[0], xAxisPoint[1]];
                    ctx.moveTo(c0[0], c0[1]).lineTo(c1[0], c1[1]).lineTo(c2[0], c2[1]).lineTo(c3[0], c3[1]).closePath();
                },
            }); // 绘制右侧面
            const CubeRight = echarts.graphic.extendShape({
                shape: {
                    x: 0,
                    y: 0,
                },
                buildPath: (ctx, shape) => {
                    const xAxisPoint = shape.xAxisPoint;
                    const c1 = [shape.x, shape.y];
                    const c2 = [xAxisPoint[0], xAxisPoint[1]];
                    const c3 = [xAxisPoint[0] + this.offsetX, xAxisPoint[1] - this.offsetY];
                    const c4 = [shape.x + this.offsetX, shape.y - this.offsetY];
                    ctx.moveTo(c1[0], c1[1]).lineTo(c2[0], c2[1]).lineTo(c3[0], c3[1]).lineTo(c4[0], c4[1]).closePath();
                },
            });

            // 绘制顶面
            const CubeTop = echarts.graphic.extendShape({
                shape: {
                    x: 0,
                    y: 0,
                },
                buildPath: (ctx, shape) => {
                    const c1 = [shape.x, shape.y];
                    const c2 = [shape.x + this.offsetX, shape.y - this.offsetY];
                    const c3 = [shape.x, shape.y - this.offsetX];
                    const c4 = [shape.x - this.offsetX, shape.y - this.offsetY];
                    ctx.moveTo(c1[0], c1[1]).lineTo(c2[0], c2[1]).lineTo(c3[0], c3[1]).lineTo(c4[0], c4[1]).closePath();
                },
            });

            // 注册三个面图形
            echarts.graphic.registerShape('CubeLeft', CubeLeft);
            echarts.graphic.registerShape('CubeRight', CubeRight);
            echarts.graphic.registerShape('CubeTop', CubeTop);
        },
        updateBarChart() {
            this.myChart.setOption(
                {
                    tooltip: {
                        show: true, // 是否显示提示框
                        trigger: 'axis',
                    },
                    grid: {
                        left: '3%',
                        right: '4%',
                        bottom: '10%',
                        top: '15%',
                        containLabel: true,
                    },
                    xAxis: {
                        type: 'category',
                        data: this.powerAxisData,
                        axisLine: { lineStyle: { color: '#ABCCDD' } },
                        axisLabel: { color: '#A5C9DB', fontSize: 18 },
                        axisTick: { show: false },
                    },
                    yAxis: {
                        type: 'value',
                        name: '试验个数',
                        nameTextStyle: {
                            color: '#A5C9DB',
                            fontSize: 14,
                            align: 'left',
                            padding: [0, 0, 0, -30],
                        },
                        axisLine: {
                            show: false,
                            lineStyle: { color: '#fff' },
                        },
                        min: 0,
                        axisLabel: { color: '#fff', fontSize: 14 },
                        splitLine: {
                            lineStyle: {
                                color: 'rgba(124, 148, 171, 0.6)',
                                type: 'dashed',
                            },
                        },
                    },
                    series: [
                        {
                            type: 'custom',
                            renderItem: (params, api) => {
                                const location = api.coord([api.value(0), api.value(1)]);
                                return {
                                    type: 'group',
                                    children: [
                                        {
                                            type: 'CubeLeft',
                                            shape: {
                                                api,
                                                xValue: api.value(0),
                                                yValue: api.value(1),
                                                x: location[0],
                                                y: location[1],
                                                xAxisPoint: api.coord([api.value(0), 0]),
                                            },
                                            style: {
                                                fill: '#5cc7e48a',
                                            },
                                        },
                                        {
                                            type: 'CubeRight',
                                            shape: {
                                                api,
                                                xValue: api.value(0),
                                                yValue: api.value(1),
                                                x: location[0],
                                                y: location[1],
                                                xAxisPoint: api.coord([api.value(0), 0]),
                                            },
                                            style: {
                                                fill: '#5cc7e48a',
                                            },
                                        },
                                        {
                                            type: 'CubeTop',
                                            shape: {
                                                api,
                                                xValue: api.value(0),
                                                yValue: api.value(1),
                                                x: location[0],
                                                y: location[1],
                                                xAxisPoint: api.coord([api.value(0), 0]),
                                            },
                                            style: {
                                                fill: '#5cc7e4',
                                            },
                                        },
                                    ],
                                };
                            },
                            data: this.powerSeriesData,
                        },
                    ],
                }
            );
        },
        getOption() {
            return ;
        },

        listChannel() {
            listChannel().then((res) => {
                console.log('视频列表res结果：', res);
                if (res.code === 200) {
                    this.sipList = res.rows.slice(1);
                    this.tempSipList = res.rows.slice(1);
                    this.handlePlay('', this.sipList[0], 0);
                    this.handlePlay('', this.sipList[1], 1);
                }
            });
        },
        // 播放
        handlePlay(event, item, index) {
            const _this = this;
            console.log(item);
            startPlay(item.deviceSipId, item.channelSipId).then((res) => {
                if (res.code === 200) {
                    if (!_this.$refs[`player_${index}`][0].isInit) {
                        _this.$refs[`player_${index}`][0].init();
                    }
                    _this.tempSipList[index].streamId = res.data.streamId;
                    _this.tempSipList[index].playurl = res.data.playurl;
                    console.log("res.data.playurl           ",res)
                    _this.$refs[`player_${index}`][0].play(res.data.playurl);
                    event.target.style.visibility = 'hidden';
                }
            });
        },
        // 关闭播放器
        handleClose() {
            if (this.sipList && this.sipList.length !== 0) {
                const _this = this;
                this.sipList.forEach((item, index) => {
                    if (_this.tempSipList[index].streamId) {
                        closeStream(item.deviceSipId, item.channelSipId, _this.tempSipList[index].streamId).then((res) => {});
                    }
                    _this.$refs[`player_${index}`][0] && _this.$refs[`player_${index}`][0].close();
                });
            }
        },
        // 1. 初始化表格测试数据（可替换为接口请求）
        initTableData() {
            this.tableLoading = true;
            // 模拟多组数据（超过容器高度，触发纵向滚动）
            const mockData =[
                {
                    "id": "1",
                    "experimentName": "（防爆LED照明灯40W）结构检查",
                    "receiveTime": "2026.1.22   —————   2026.1.23",
                    "experimentTime": "相关标准要求。",
                    "experimentStatus": "已完成",
                    "experimentDesc": "1.防爆结构符合标准要求;2.紧固件、接地、标志符合标准要求;3.隔爆接合面参数符合技术文件及标准规定;4.有外壳防护措施;",
                    "explainInfo": "合格"
                },
                {
                    "id": "2",
                    "experimentName": "（防爆LED照明灯40W）抗冲击试验",
                    "receiveTime": "2026.1.22   —————   ",
                    "experimentTime": "外壳、引入装置、观察窗等部分经1kg重锤，下落高度分别为0.7m/0.4m冲击试验，不应引起影响设备防爆型式失效的任何损伤。",
                    "experimentStatus": "待开始",
                    "experimentDesc": "",
                    "explainInfo": ""
                },
                {
                    "id": "3",
                    "experimentName": "（防爆LED照明灯60W）抗冲击试验",
                    "receiveTime": "2026.1.23   —————   2026.1.24",
                    "experimentTime": "外壳、引入装置、观察窗等部分经1kg重锤，下落高度分别为0.7m/0.4m冲击试验，不应引起影响设备防爆型式失效的任何损伤。",
                    "experimentStatus": "进行中",
                    "experimentDesc": "",
                    "explainInfo": ""
                },
                {
                    "id": "4",
                    "experimentName": "（防爆LED照明灯40W）热剧变试验",
                    "receiveTime": "2026.1.22   —————   2026.1.24",
                    "experimentTime": "在82.2℃温度下，用温度为10.0℃,直径为1mm的喷嘴对玻璃透明罩喷水，不发生可见损坏。",
                    "experimentStatus": "进行中",
                    "experimentDesc": "",
                    "explainInfo": ""

                },
                {
                    "id": "5",
                    "experimentName": "（防爆LED照明灯40W）外壳耐压试验",
                    "receiveTime": "2026.1.20   —————   2026.1.22",
                    "experimentTime": "试验后未发生与防爆型式失效的永久性变形或损坏，在结合面任何部位的间隙都不应有永久性的增大。",
                    "experimentStatus": "已完成",
                    "experimentDesc": "1.参考压力测定               接线腔：试验次数：5次       最高爆炸压力： 0.4130MP  ; 2) 电器腔：试验次数：5次  最高爆炸压力： 0.5663MPa  3) 光源腔：5次            最高爆炸压力： 0.577MPa     对样件实施1.5倍参考压力试验，历时10s无损坏",
                    "explainInfo": "合格"
                },
                {
                    "id": "6",
                    "experimentName": "（防爆LED照明灯40W）耐热试验",
                    "receiveTime": "2026.1.18   —————   2026.1.20",
                    "experimentTime": "密封垫、O形圈存放在相对湿度90%,温度为95℃的环境中672h,应无明显变化。",
                    "experimentStatus": "已完成",
                    "experimentDesc": "试验部件均无明显变化。",
                    "explainInfo": "合格"
                },
                {
                    "id": "7",
                    "experimentName": "（防爆LED照明灯40W）耐寒试验",
                    "receiveTime": "2026.1.18   —————   2026.1.19",
                    "experimentTime": "密封垫、O形圈存放在温度为-25℃的环境中24h,应无明显变化。",
                    "experimentStatus": "已完成",
                    "experimentDesc": "试验部件均无明显变化。",
                    "explainInfo": "合格"
                },
                {
                    "id": "8",
                    "experimentName": "（防爆LED照明灯60W）结构检查",
                    "receiveTime": "2026.1.18   —————   2026.1.20",
                    "experimentTime": "相关标准要求。",
                    "experimentStatus": "已完成",
                    "experimentDesc": "1.防爆结构符合标准要求；; 2.紧固件、接地、标志符合标准要求；; 3.隔爆接合面参数符合技术文件及标准规定；             4.有外壳防护措施 ；",
                    "explainInfo": "合格"
                },
                {
                    "id": "9",
                    "experimentName": "（防爆LED照明灯40W）外壳防护（IP）",
                    "receiveTime": "2026.1.18   —————   2026.1.20",
                    "experimentTime": "经IP6X防尘试验，外壳内应无明显的灰尘沉积。经IPX6防水试验，外壳内应无影响设备正常操作或安全的积水。",
                    "experimentStatus": "已完成",
                    "experimentDesc": "外壳内无粉尘。            外壳内无积水。            防护等级 IP66。           衬垫仍保持在原处。",
                    "explainInfo": "合格"
                },
                {
                    "id": "10",
                    "experimentName": "（防爆LED照明灯60W）外壳防护（IP）",
                    "receiveTime": "2026.1.15   —————   2026.1.17",
                    "experimentTime": "经IP6X防尘试验，外壳内应无明显的灰尘沉积。                 经IPX6防水试验，外壳内应无影响设备正常操作或安全的积水。",
                    "experimentStatus": "已完成",
                    "experimentDesc": "外壳内无粉尘。            外壳内无积水。            防护等级 IP66。           衬垫仍保持在原处。",
                    "explainInfo": "合格"
                },
                {
                    "id": "11",
                    "experimentName": "（防爆LED照明灯60W）外壳耐压试验",
                    "receiveTime": "2026.1.15   —————   2026.1.16",
                    "experimentTime": "试验后未发生与防爆型式失效的永久性变形或损坏，在结合面任何部位的间隙都不应有永久性的增大。",
                    "experimentStatus": "已完成",
                    "experimentDesc": "1.参考压力测定               接线腔：试验次数：5次       最高爆炸压力： 0.4130MP  ; 2) 电器腔：试验次数：5次  最高爆炸压力： 0.5663MPa  3) 光源腔：5次            最高爆炸压力： 0.577MPa     对样件实施1.5倍参考压力试验，历时10s无损坏",
                    "explainInfo": "合格"
                },
                {
                    "id": "12",
                    "experimentName": "（防爆LED照明灯60W）热剧变试验",
                    "receiveTime": "2026.1.15   —————   2026.1.17",
                    "experimentTime": "在82.2℃温度下，用温度为10.0℃,直径为1mm的喷嘴对玻璃透明罩喷水，不发生可见损坏。",
                    "experimentStatus": "已完成",
                    "experimentDesc": "Ⅱ类最高表面温度： 68.8℃;符合Ⅱ类设备T6温度组别。                  Ⅲ类最高表面 温度： 68.8℃;符合粉尘环境T80℃要求 。                   (环境温度按+40℃修正)",
                    "explainInfo": "合格"
                },
                {
                    "id": "13",
                    "experimentName": "（防爆LED照明灯60W）耐热试验",
                    "receiveTime": "2026.1.10   —————   2026.1.11",
                    "experimentTime": "密封垫、O形圈存放在相对湿度90%,温度为95℃的环境中672h,应无明显变化。",
                    "experimentStatus": "已完成",
                    "experimentDesc": "试验部件均无明显变化。",
                    "explainInfo": "合格"
                },
                {
                    "id": "14",
                    "experimentName": "（防爆LED照明灯60W）耐寒试验",
                    "receiveTime": "2026.1.10   —————   2026.1.12",
                    "experimentTime": "密封垫、O形圈存放在温度为-25℃的环境中24h,应无明显变化。",
                    "experimentStatus": "已完成",
                    "experimentDesc": "试验部件均无明显变化。",
                    "explainInfo": "合格"
                },
                {
                    "id": "15",
                    "experimentName": "（防爆防腐操作柱BZC8050）结构检查",
                    "receiveTime": "2026.1.10   —————   2026.1.11",
                    "experimentTime": "相关标准要求。",
                    "experimentStatus": "已完成",
                    "experimentDesc": "1.防爆结构符合标准要求；; 2.紧固件、接地、标志符合标准要求；; 3.有外壳防护措施 ；",
                    "explainInfo": "合格"
                },
                {
                    "id": "16",
                    "experimentName": "（防爆防腐操作柱BZC8050）抗冲击试验",
                    "receiveTime": "2025.12.30   —————   2025.12.31",
                    "experimentTime": "外壳分别在 87.0℃和-45℃下承受质量为 1kg; 的试验物体，垂直落下高度为 0.7m 的冲击试; 验，结果均无损坏。",
                    "experimentStatus": "已完成",
                    "experimentDesc": "未损伤，防爆型式未失效。",
                    "explainInfo": "合格"
                },
                {
                    "id": "17",
                    "experimentName": "（防爆防腐操作柱BZC8050）外壳防护（IP）",
                    "receiveTime": "2025.12.30   —————   2026.1.1",
                    "experimentTime": "经IP6X防尘试验，外壳内应无明显的灰尘沉积。                 经IPX6防水试验，外壳内应无影响设备正常操作或安全的积水。",
                    "experimentStatus": "已完成",
                    "experimentDesc": "外壳内无粉尘。            外壳内无积水。            防护等级 IP66。           衬垫仍保持在原处。",
                    "explainInfo": "合格"
                },
                {
                    "id": "18",
                    "experimentName": "（防爆防腐操作柱BZC8050）耐热试验",
                    "receiveTime": "2025.12.30   —————   2025.12.31",
                    "experimentTime": "密封垫、O形圈存放在相对湿度90%,温度为95℃的环境中672h,应无明显变化。",
                    "experimentStatus": "已完成",
                    "experimentDesc": "试验部件均无明显变化。",
                    "explainInfo": "合格"
                },
                {
                    "id": "19",
                    "experimentName": "（防爆防腐操作柱BZC8050）耐寒试验",
                    "receiveTime": "2025.12.30   —————   2026.1.1",
                    "experimentTime": "密封垫、O形圈存放在温度为-25℃的环境中24h,应无明显变化。",
                    "experimentStatus": "已完成",
                    "experimentDesc": "试验部件均无明显变化。",
                    "explainInfo": "合格"
                },
                {
                    "id": "20",
                    "experimentName": "（防爆接线盒BHD51）结构检查",
                    "receiveTime": "2025.12.25   —————   2025.12.26",
                    "experimentTime": "相关标准要求。",
                    "experimentStatus": "已完成",
                    "experimentDesc": "1.防爆结构符合标准要求；; 2.紧固件、接地、标志符合标准要求；; 3.隔爆接合面参数符合技术文件及标准规定；             4.有外壳防护措施 ；",
                    "explainInfo": "合格"
                },
                {
                    "id": "21",
                    "experimentName": "（防爆接线盒BHD51）抗冲击试验",
                    "receiveTime": "2025.12.25   —————   2025.12.27",
                    "experimentTime": "外壳、引入装置、观察窗等部分经1kg重锤，下落高度分别为0.7m/0.4m冲击试验，不应引起影响设备防爆型式失效的任何损伤。",
                    "experimentStatus": "已完成",
                    "experimentDesc": "未损伤，防爆型式未失效。",
                    "explainInfo": "合格"
                },
                {
                    "id": "22",
                    "experimentName": "（防爆接线盒BHD51）外壳防护（IP）",
                    "receiveTime": "2025.12.25   —————   2025.12.26",
                    "experimentTime": "经IP6X防尘试验，外壳内应无明显的灰尘沉积。                 经IPX6防水试验，外壳内应无影响设备正常操作或安全的积水。",
                    "experimentStatus": "已完成",
                    "experimentDesc": "外壳内无粉尘。            外壳内无积水。            防护等级 IP66。           衬垫仍保持在原处。",
                    "explainInfo": "合格"
                },
                {
                    "id": "23",
                    "experimentName": "（防爆接线盒BHD51）外壳耐压试验",
                    "receiveTime": "2025.12.25   —————   2025.12.27",
                    "experimentTime": "试验后未发生与防爆型式失效的永久性变形或损坏，在结合面任何部位的间隙都不应有永久性的增大。",
                    "experimentStatus": "已完成",
                    "experimentDesc": "1.参考压力测定                 ;  电器腔：试验次数：5次  最高爆炸压力： 0.466MPa       对样件实施1.5倍参考压力试验，历时10s无损坏",
                    "explainInfo": "合格"
                },
                {
                    "id": "24",
                    "experimentName": "（防爆接线盒BHD51）耐热试验",
                    "receiveTime": "2025.12.20   —————   2025.12.21",
                    "experimentTime": "密封垫、O形圈存放在相对湿度90%,温度为95℃的环境中672h,应无明显变化。",
                    "experimentStatus": "已完成",
                    "experimentDesc": "试验部件均无明显变化。",
                    "explainInfo": "合格"
                },
                {
                    "id": "25",
                    "experimentName": "（防爆接线盒BHD51）耐寒试验",
                    "receiveTime": "2025.12.20   —————   2025.12.22",
                    "experimentTime": "密封垫、O形圈存放在温度为-25℃的环境中24h,应无明显变化。",
                    "experimentStatus": "已完成",
                    "experimentDesc": "试验部件均无明显变化。",
                    "explainInfo": "合格"
                },
                {
                    "id": "26",
                    "experimentName": "（防爆防腐接线箱BXJ8050）结构检查",
                    "receiveTime": "2025.12.20   —————   2025.12.21",
                    "experimentTime": "相关标准要求。",
                    "experimentStatus": "已完成",
                    "experimentDesc": "1.防爆结构符合标准要求；; 2.紧固件、接地、标志符合标准要求；; 3.有外壳防护措施 ；",
                    "explainInfo": "合格"
                },
                {
                    "id": "27",
                    "experimentName": "（防爆防腐接线箱BXJ8050）抗冲击试验",
                    "receiveTime": "2025.12.20   —————   2025.12.22",
                    "experimentTime": "外壳分别在 87.0℃和-45℃下承受质量为 1kg; 的试验物体，垂直落下高度为 0.7m 的冲击试; 验，结果均无损坏。",
                    "experimentStatus": "已完成",
                    "experimentDesc": "未损伤，防爆型式未失效。",
                    "explainInfo": "合格"
                },
                {
                    "id": "28",
                    "experimentName": "（防爆防腐接线箱BXJ8050）外壳防护（IP）",
                    "receiveTime": "2025.12.15   —————   2025.12.16",
                    "experimentTime": "经IP6X防尘试验，外壳内应无明显的灰尘沉积。                 经IPX6防水试验，外壳内应无影响设备正常操作或安全的积水。",
                    "experimentStatus": "已完成",
                    "experimentDesc": "外壳内无粉尘。            外壳内无积水。            防护等级 IP66。           衬垫仍保持在原处。",
                    "explainInfo": "合格"
                },
                {
                    "id": "29",
                    "experimentName": "（防爆防腐接线箱BXJ8050）耐热试验",
                    "receiveTime": "2025.12.15   —————   2025.12.17",
                    "experimentTime": "密封垫、O形圈存放在相对湿度90%,温度为95℃的环境中672h,应无明显变化。",
                    "experimentStatus": "已完成",
                    "experimentDesc": "试验部件均无明显变化。",
                    "explainInfo": "合格"
                },
                {
                    "id": "30",
                    "experimentName": "（防爆防腐接线箱BXJ8050）耐寒试验",
                    "receiveTime": "2025.12.15   —————   2025.12.16",
                    "experimentTime": "密封垫、O形圈存放在温度为-25℃的环境中24h,应无明显变化。",
                    "experimentStatus": "已完成",
                    "experimentDesc": "试验部件均无明显变化。",
                    "explainInfo": "合格"
                },
                {
                    "id": "31",
                    "experimentName": "（防爆LED照明灯100W）结构检查",
                    "receiveTime": "2025.12.15   —————   2025.12.17",
                    "experimentTime": "相关标准要求。",
                    "experimentStatus": "已完成",
                    "experimentDesc": "1.防爆结构符合标准要求；; 2.紧固件、接地、标志符合标准要求；; 3.隔爆接合面参数符合技术文件及标准规定；             4.有外壳防护措施 ；",
                    "explainInfo": "合格"
                },
                {
                    "id": "32",
                    "experimentName": "（防爆LED照明灯100W）抗冲击试验",
                    "receiveTime": "2025.12.10   —————   2025.12.11",
                    "experimentTime": "外壳、引入装置、观察窗等部分经1kg重锤，下落高度分别为0.7m/0.4m冲击试验，不应引起影响设备防爆型式失效的任何损伤。",
                    "experimentStatus": "已完成",
                    "experimentDesc": "未损伤，防爆型式未失效。",
                    "explainInfo": "合格"
                },
                {
                    "id": "33",
                    "experimentName": "（防爆LED照明灯100W）外壳防护（IP）",
                    "receiveTime": "2025.12.10   —————   2025.12.12",
                    "experimentTime": "经IP6X防尘试验，外壳内应无明显的灰尘沉积。                 经IPX6防水试验，外壳内应无影响设备正常操作或安全的积水。",
                    "experimentStatus": "已完成",
                    "experimentDesc": "外壳内无粉尘。            外壳内无积水。            防护等级 IP66。           衬垫仍保持在原处。",
                    "explainInfo": "合格"
                },
                {
                    "id": "34",
                    "experimentName": "（防爆LED照明灯100W）外壳耐压试验",
                    "receiveTime": "2025.12.10   —————   2025.12.11",
                    "experimentTime": "试验后未发生与防爆型式失效的永久性变形或损坏，在结合面任何部位的间隙都不应有永久性的增大。",
                    "experimentStatus": "已完成",
                    "experimentDesc": "1.参考压力测定               接线腔：试验次数：5次       最高爆炸压力： 0.6130MP  ; 2) 电器腔：试验次数：5次  最高爆炸压力： 0.7663MPa  3) 光源腔：5次            最高爆炸压力： 0.677MPa     对样件实施1.5倍参考压力试验，历时10s无损坏",
                    "explainInfo": "合格"
                },
                {
                    "id": "35",
                    "experimentName": "（防爆LED照明灯100W）热剧变试验",
                    "receiveTime": "2025.12.10   —————   2025.12.12",
                    "experimentTime": "在82.2℃温度下，用温度为10.0℃,直径为1mm的喷嘴对玻璃透明罩喷水，不发生可见损坏。",
                    "experimentStatus": "已完成",
                    "experimentDesc": "Ⅱ类最高表面温度： 68.8℃;符合Ⅱ类设备T6温度组别。                  Ⅲ类最高表面 温度： 68.8℃;符合粉尘环境T80℃要求 。                   (环境温度按+40℃修正)",
                    "explainInfo": "合格"
                },
                {
                    "id": "36",
                    "experimentName": "（防爆LED照明灯100W）耐热试验",
                    "receiveTime": "2025.12.5   —————   2025.12.6",
                    "experimentTime": "密封垫、O形圈存放在相对湿度90%,温度为95℃的环境中672h,应无明显变化。",
                    "experimentStatus": "已完成",
                    "experimentDesc": "试验部件均无明显变化。",
                    "explainInfo": "合格"
                },
                {
                    "id": "37",
                    "experimentName": "（防爆LED照明灯100W）耐寒试验",
                    "receiveTime": "2025.12.5   —————   2025.12.7",
                    "experimentTime": "密封垫、O形圈存放在温度为-25℃的环境中24h,应无明显变化。",
                    "experimentStatus": "已完成",
                    "experimentDesc": "试验部件均无明显变化。",
                    "explainInfo": "合格"
                }
            ];
            // 模拟接口延迟
            setTimeout(() => {
                this.experimentTableData = mockData;
                this.tableLoading = false;
            }, 500);
        },
        // 2. 根据试验状态返回el-tag对应类型
        getStatusTagType(status) {
            switch (status) {
                case "进行中":
                    return "primary";
                case "已完成":
                    return "success";
                case "待开始":
                    return "info";
                case "异常":
                    return "danger";
                default:
                    return "warning";
            }
        },

        // 单双行类名分配（用于区分颜色）
        tableRowClassName({ row, rowIndex }) {
            // 偶数索引（第2、4、6...行，索引从0开始）返回even-row，奇数索引返回odd-row
            return rowIndex % 2 === 0 ? 'even-row' : 'odd-row';
        },
        // 3. 开启表格实时循环滚动
        startTableScroll() {
            // 确保表格渲染完成后再获取滚动容器
            this.$nextTick(() => {
                const tableWrapper = document.querySelector(".table-wrapper .el-table__body-wrapper");
                if (!tableWrapper) return; // 未获取到滚动容器则不执行

                this.scrollTimer = setInterval(() => {
                    if (!this.isScrollPaused) {
                        // 滚动条滚动
                        tableWrapper.scrollTop += this.scrollStep;

                        // 判断是否滚动到底部，若是则重置滚动条到顶部，实现循环滚动
                        const isScrollToBottom = tableWrapper.scrollTop + tableWrapper.clientHeight >= tableWrapper.scrollHeight - 10;
                        if (isScrollToBottom) {
                            // 平滑重置到顶部（可选：直接赋值0则瞬间跳转）
                            tableWrapper.scrollTop = 0;
                            // 若需要延迟重置（更自然的循环），可注释上面一行，启用下面代码
                            // setTimeout(() => {
                            //   tableWrapper.scrollTop = 0;
                            // }, 1000);
                        }
                    }
                }, this.scrollInterval);
            });
        },
        // 暂停表格滚动（鼠标悬浮时调用）
        pauseTableScroll() {
            this.isScrollPaused = true;
        },

        // 恢复表格滚动（鼠标离开时调用）
        resumeTableScroll() {
            this.isScrollPaused = false;
        },
        // 暂停表格滚动（鼠标悬浮时调用）
        pauseListScroll() {
            this.isListScrollPaused = true;
        },

        // 恢复表格滚动（鼠标离开时调用）
        resumeListScroll() {
            this.isListScrollPaused = false;
        },
        startAutoScroll() {
            const container = this.$refs.scrollContainer;
            if (!container) return;

            this.scrollTimer = setInterval(() => {
                    if (!this.isListScrollPaused) {
                        // 每次向下滚动指定步长
                        container.scrollTop += this.scrollStep;

                        // 判断是否滚动到底部（滚动距离 + 容器高度 >= 内容总高度）
                        const isBottom = container.scrollTop + container.clientHeight >= container.scrollHeight - 1;
                        if (isBottom) {
                            // 滚动到底部后，返回顶部（可以加个缓动效果，这里直接回到顶部）
                            container.scrollTop = 0;
                        }
                    }
            }, this.scrollInterval);
        },
        // 调用彩云API获取上海宝山实时天气
        async getCaiyunRealTimeWeather() {
            try {
                // 动态拼接彩云天气接口地址
                // let apiUrl = `/caiyun-api/v2.5/gDhcQTNNcy3rCKMu/121.48,31.41/realtime`;
                //
                // // 发起GET请求，获取天气数据
                // const response = await axios.get(apiUrl, {
                //     params: {
                //         lang: 'zh_CN' // 指定返回中文数据
                //     }
                // });
                getWeather()
                    .then((response) => {
                console.log("response:",response);
                // 校验接口响应是否成功
                if (response.data && response.code === 200) {

                    const weatherInfo = JSON.parse(response.data);
                    console.log("weatherInfo:",weatherInfo);
                    // 关键调整：提取实时天气数据（多了一层 data 嵌套）
                    const realTimeData = weatherInfo.result.realtime;

                    // 给weatherData赋值（字段映射不变，仅调整了realTimeData的提取路径）
                    this.weatherData.temp = realTimeData.temperature.toFixed(1); // 温度保留1位小数
                    this.weatherData.weather = this.convertWeatherText(realTimeData.skycon); // 转换天气文字
                    this.weatherData.windDir = this.convertWindDir(realTimeData.wind.direction); // 转换风向
                    this.weatherData.windScale = this.convertWindScale(realTimeData.wind.speed); // 转换风力等级
                    this.weatherData.windSpeed = (realTimeData.wind.speed * 3.6).toFixed(1); // 风速转换为km/h（m/s → km/h）
                    this.weatherData.humidity = (realTimeData.humidity * 100).toFixed(0); // 湿度转换为百分比（0-1 → %）
                }  else {
                    console.error('获取彩云天气失败：', response.status || '接口响应异常');
                }
                    })
            } catch (error) {
                // 异常处理（网络错误/接口报错）
                console.error('请求彩云API异常：', error.message || '网络错误');
                // 保留默认占位符，避免页面空白
            }
        },

        // 彩云天气状况编码转换为中文文字（如：CLEAR_DAY -> 晴）
        convertWeatherText(skycon) {
            const weatherMap = {
                'CLEAR_DAY': '晴',
                'CLEAR_NIGHT': '晴',
                'PARTLY_CLOUDY_DAY': '多云',
                'PARTLY_CLOUDY_NIGHT': '多云',
                'CLOUDY': '阴',
                'RAIN': '雨',
                'SNOW': '雪',
                'SLEET': '雨夹雪',
                'WIND': '大风',
                'FOG': '雾',
                'HAZE': '霾'
            };
            return weatherMap[skycon] || '未知';
        },

        // 风向角度转换为中文方向（如：0° -> 北风，90° -> 东风）
        convertWindDir(degree) {
            const dirs = ['北风', '东北风', '东风', '东南风', '南风', '西南风', '西风', '西北风'];
            const index = Math.round(degree / 45) % 8;
            return dirs[index] || '未知风向';
        },

        // 风速（m/s）转换为风力等级
        convertWindScale(speed) {
            if (speed < 0.3) return '0';
            if (speed < 1.6) return '1';
            if (speed < 3.4) return '2';
            if (speed < 5.5) return '3';
            if (speed < 8.0) return '4';
            if (speed < 10.8) return '5';
            if (speed < 13.9) return '6';
            if (speed < 17.2) return '7';
            if (speed < 20.8) return '8';
            return '9+';
        },
        /**
         * 更新日期时间和星期
         */
        updateDatetime() {
            const now = new Date();
            const year = now.getFullYear();
            const month = (now.getMonth() + 1).toString().padStart(2, "0");
            const day = now.getDate().toString().padStart(2, "0");
            this.dateStr = `${year}-${month}-${day}`;

            const hours = now.getHours().toString().padStart(2, "0");
            const minutes = now.getMinutes().toString().padStart(2, "0");
            const seconds = now.getSeconds().toString().padStart(2, "0");
            this.timeStr = `${hours}:${minutes}:${seconds}`;

            this.weekName = this.weekList[now.getDay()];
        },

        resize() {}
    },
    beforeDestroy() {
        // 组件销毁时清除定时器，防止内存泄漏
        clearInterval(this.timer);
        // 组件销毁前清除定时器，防止内存泄漏
        if (this.weatherTimer) {
            clearInterval(this.weatherTimer);
        }
        if (this.scrollTimer) {
            clearInterval(this.scrollTimer);
            this.scrollTimer = null;
        }
    },
    mounted() {

        this.initLineChart();
        // 初始化表格数据
        this.initTableData();
        // 开启表格实时循环滚动
        this.startTableScroll();
        //设备滚动
        this.startAutoScroll();
        // 初始化时间
        this.updateDatetime();
        this.timer = setInterval(() => {
            this.updateDatetime();
        }, 1000);
// 初始化彩云天气数据
        this.getCaiyunRealTimeWeather();
        // 配置每1小时（3600000毫秒）更新一次天气
        this.weatherTimer = setInterval(() => {
            this.getCaiyunRealTimeWeather();
        }, 3600000);
    },
};
</script>

<style scoped lang="scss">
#app .large-screen.layout {
    .electric {
        width: 100%;
        height: 100%;

        .box-title {
            width: 100%;
            height: 58px;
            box-sizing: border-box;
            padding-left: 43px;
            line-height: 54px;
            font-size: 18px;
            text-align: left;
            color: #f6f9fe;
            text-shadow: 2px 3px 1px rgba(22, 22, 19, 0.27);
            font-weight: 750;
            background: url('../../assets/images/largeScreen/box-title.png') no-repeat;
            background-position: 0% 75%;
            position: relative;

            .title-select {
                position: absolute;
                right: 45px;
                top: 50%;
                transform: translate(0, -50%);

                .select-btn {
                    width: 65px;
                    height: 27px;
                    background: url('../../assets/images/largeScreen/electric/title-btn-bg.png') no-repeat 100% 100% / 100% 100%;
                    margin-left: 15px;

                    &.no-active {
                        background: none;

                        .btn-text {
                            color: rgba(41, 131, 204, 0.6);
                        }
                    }

                    .btn-text {
                        font-size: 12px;
                        margin-right: 6px;
                        margin-left: 6px;
                        font-weight: 400;
                        color: #01f0ff;
                    }

                    .btn-point2 {
                        width: 5.69px;
                        height: 11.19px;
                        transform: rotate(180deg);
                    }
                    .btn-point {
                        width: 5.69px;
                        height: 11.19px;
                    }
                }
            }
        }

        .electric-box {
            backdrop-filter: blur(4px);
            -webkit-backdrop-filter: blur(4px);
            &.electric-center {
                width: 98%;
                align-self: flex-end;
                max-height: 33%;
                padding: 10px;
                margin: 10px;
                justify-content: space-around;
                background: rgba(5, 25, 53, 0.6);
                .center-card {
                    width: 211px;
                    height: 221px;
                    font-family: 'yanfan-ysbth';
                    text-align: center;
                    .center-value {
                        background: linear-gradient(0deg, #6a6a6a, #ffffff);
                        font-size: 26px;
                        font-weight: 800;
                        line-height: 135px;
                        -webkit-background-clip: text;
                        -webkit-text-fill-color: transparent;
                        background-clip: text; // 背景仅作用于文字区域
                        color: transparent;
                    }
                    .center-title {
                        font-size: 22px;
                        font-weight: 400;
                        color: #ffffff;
                        line-height: 95px;
                    }
                }
            }

            width: 403px;
            height: 100%;
            background-color: rgba(5, 25, 53, 0.6);
            border-radius: 6px;
            box-sizing: border-box;
            padding: 0 33px 0 20px;

            .electric-device {
                width: 100%;
                height: 260px;
                flex-wrap: wrap;

                .device-card {
                    width: 50%;
                    height: 50%;
                    position: relative;
                    justify-content: flex-start;
                    .device-icon {
                        width: 105px;
                        height: 85px;
                        margin-right: 10px;
                    }

                    .device-info {
                        text-align: center;

                        .device-title {
                            width: 100px;
                            font-size: 24px;
                            font-weight: 400;
                            color: #50e0ff;
                            line-height: 20px;
                            margin: 10px 0 5px;
                            background: url('../../assets/images/largeScreen/electric/device-title-bg.png') no-repeat 100% 100% / 100% 100%;
                            white-space: nowrap;
                        }
                        .device-value {
                            width: 100%;
                            margin-top: 35px;
                            margin-left: 32px;
                            font-size: 71.81px;
                            text-align: center;
                            font-weight: 400;
                            color: #00fcff;
                            line-height: 21px;
                            white-space: nowrap;
                            .value-unit {
                                display: inline-block;
                                margin-left: 5px;
                                color: #10e4e5;
                                font-size: 10.58px;
                            }
                        }
                    }
                    .flex-between2{

                    }
                }
            }

            .electric-status {
                height: 240px;
                box-sizing: border-box;
                padding-top: 15px;

                .status-main {
                    width: 100%;
                    height: 100%;
                    overflow-y: auto;

                    &::-webkit-scrollbar {
                        width: 5px;
                        border-radius: 2.2px;
                        border: 0.5px solid #00e4ff;
                    }

                    &::-webkit-scrollbar-thumb {
                        width: 2px;
                        border-radius: 2.2px;
                        background: #64e7ff;
                    }

                    .status-row {
                        width: 100%;
                        margin-bottom: 24px;
                        height: 50px;
                        justify-content: flex-end;
                        background: url('../../assets/images/largeScreen/electric/status-row-bg.png') no-repeat;
                        padding-left: 65px;
                        box-sizing: border-box;

                        .status-td {
                            width: 60px;
                            text-align: left;
                            font-size: 12px;
                            color: #ffffff;

                            .status-value {
                                color: #00e4e2;
                            }
                        }

                        .status-name {
                            padding: 0 12px;
                            line-height: 21px;
                            font-size: 12px;
                            font-weight: 400;
                            color: #ffffff;
                            margin: 0 auto;
                            background: url('../../assets/images/largeScreen/electric/status-name-bg.png') no-repeat 100% 100% / 100% 100%;
                        }
                    }
                }
            }

            .electric-warn {
                width: 100%;
                height: 250px;
                overflow-y: auto;

                .warn-record {
                    padding: 6px;
                    position: relative;

                    .warn-line {
                        width: 100%;
                        height: 1px;
                        position: absolute;
                        left: 0;
                        bottom: 0;
                        background: linear-gradient(to right, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0.74) 30%, rgba(255, 255, 255, 0) 90%, rgba(255, 255, 255, 0) 100%);
                    }

                    .warn-icon {
                        width: 45px;
                        height: 47px;
                        margin-right: 28px;
                        background: url('../../assets/images/largeScreen/electric/warn-icon.png') no-repeat 100% 100% / 100% 100%;
                        font-size: 16.44px;
                        font-family: 'yanfan-xiehei';
                        color: #f6f9fe;

                        &.slight {
                            background: url('../../assets/images/largeScreen/electric/slight-icon.png') no-repeat 100% 100% / 100% 100%;
                            color: #ecbc15;
                        }
                    }

                    .warn-content {
                        width: calc(100% - 45px - 28px);

                        .warn-title {
                            font-size: 14px;
                            font-weight: 400;
                            color: #00e4e2;
                            line-height: 35px;
                        }

                        .warn-info {
                            font-size: 12px;
                            font-weight: 400;
                            color: #b9ccdf;
                        }
                    }
                }

                &::-webkit-scrollbar {
                    width: 0;
                }
            }

            .electric-online {
                width: 100%;
                height: 274px;
                flex-wrap: wrap;

                .online-card {
                    width: 50%;
                    height: 50%;
                    position: relative;

                    .online-chart {
                        width: 102px;
                        height: 102px;
                        margin-right: 30px;
                        border-radius: 50%;
                        background: linear-gradient(to bottom, rgba(98, 220, 255, 0.1) 0%, rgba(98, 220, 255, 0.1) 50%, rgba(98, 220, 255, 0) 80%, rgba(98, 220, 255, 0) 100%);
                    }

                    .online-label {
                        position: absolute;
                        right: 0;
                        bottom: 0;
                        height: 30px;
                        /* transform: translate(50%, 0); */
                        background: linear-gradient(to right, rgba(53, 148, 255, 0) 0%, rgba(53, 148, 255, 0) 10%, rgba(53, 148, 255, 0.3) 50%, rgba(53, 148, 255, 0) 90%, rgba(53, 148, 255, 0) 100%);

                        .label-content {
                            width: 80px;
                            text-align: center;
                            font-size: 11px;
                            font-weight: 400;
                            color: #50e0ff;
                        }

                        .label-line {
                            width: 2px;
                            height: 22px;
                            background: #3dbdff;
                            border-radius: 1px;
                        }
                    }
                }
            }

            .electric-rate {
                height: 220px;
                box-sizing: border-box;
                padding-top: 6px;

                .rate-top {
                    background: linear-gradient(to right, rgba(53, 148, 255, 0) 0%, rgba(53, 148, 255, 0) 10%, rgba(53, 148, 255, 0.1) 50%, rgba(53, 148, 255, 0) 90%, rgba(53, 148, 255, 0) 100%);
                    margin-bottom: 5px;
                    height: 48px;

                    .rate-icon {
                        width: 65px;
                        height: 48px;
                    }

                    .rate-value {
                        font-family: 'yanfan-ysbth';

                        .value-label {
                            font-size: 13.5px;
                            font-weight: 400;
                            color: #d1d6df;
                            margin-right: 7px;
                        }

                        .value-num {
                            font-size: 15px;
                            font-weight: 400;
                            color: #3affdc;

                            &.sum {
                                color: #3affdc;
                            }

                            &.on {
                                color: #3dbdff;
                            }

                            &.off {
                                color: #ffae3a;
                            }
                        }
                    }
                }

                .rate-main {
                    height: calc(100% - 53px);

                    .rate-left {
                        width: 207px;
                        height: 100%;
                        position: relative;

                        .rate-value {
                            color: #1afcff;
                            font-weight: 700;
                            line-height: 30px;
                            font-size: 29.94px;
                            letter-spacing: 3px;
                            text-align: center;
                            margin-bottom: 10px;

                            .value-unit {
                                font-size: 20.92px;
                            }

                            &.off {
                                color: #0679ff;
                            }
                        }

                        .rate-label {
                            font-size: 12.83px;
                            font-weight: 400;
                            color: #88b1d0;
                            line-height: 17px;
                            text-align: center;
                            margin-bottom: 10px;
                        }

                        .rate-img {
                            width: 100%;
                            height: 100%;
                            position: absolute;
                            left: 0;
                            top: 0;
                            z-index: 1;
                        }
                    }

                    .rate-legend {
                        width: calc(100% - 232px);
                        height: 100%;
                        flex-direction: column;
                        margin-left: 25px;

                        .legend-option {
                            width: 100%;
                            height: 40px;
                            box-sizing: border-box;
                            border-left: 2.66px solid #19a4ff;
                            background: rgba(1, 42, 85, 0.4);

                            &:first-child {
                                margin-bottom: 25px;
                            }

                            .legend-icon {
                                width: 46px;
                                height: 40px;
                                background: #012a55;

                                .legend-point {
                                    width: 15px;
                                    height: 15px;
                                    background-color: #7cecff;

                                    &.off {
                                        background-color: #0679ff;
                                    }
                                }
                            }

                            .legend-line {
                                width: 50px;
                                height: 0;
                                border-top: 2px dotted #03dde3;
                            }

                            .legend-text {
                                color: #03dde3;
                                font-size: 12px;
                                font-weight: 400;
                            }
                        }
                    }
                }
            }

            .electric-current {
                height: 274px;
            }

            .electric-power {
                height: 32%;
            }
        }
    }
}
/* 日期时间样式 */
.datetime-container {
    text-align: left;
    width: 47%;
}
.date-text {
    font-size: 20px;
    color: #ffffff;
    margin: 0 0 8px 0;
}
.time-text {
    font-size: 28px;
    font-weight: bold;
    color: #ffffff;
    margin: 0 0 8px 0;
}
.week-text {
    font-size: 16px;
    color: #ffffff;
    margin: 0;
}

/* 天气信息样式 */
.weather-container {
    text-align: right;
    width: 50%;
}
.weather-main {
    margin-bottom: 12px;
}
.temp-text {
    font-size: 28px;
    font-weight: bold;
    color: #e53e3e;
    margin-right: 8px;
}
.weather-text {
    font-size: 18px;
    color: #ffffff;
}
.weather-detail p {
    font-size: 14px;
    color: #ffffff;
    margin: 4px 0;
    line-height: 1.4;
}
.overview-list::-webkit-scrollbar {
    width: 6px; /* 滚动条宽度 */
}
.overview-list::-webkit-scrollbar-track {
    background: #092156 !important;
    border-radius: 3px;
}
.overview-list::-webkit-scrollbar-thumb {
    background: #172E59 !important;
    border-radius: 3px;
}
.overview-list {
    padding: 0 10px;
    font-size: 0;
    height: 250px;
    /* 2. 纵向溢出显示滚动条，横向溢出隐藏（避免横向滚动） */
    overflow-y: auto;
    overflow-x: hidden;
    .overview-card {
        display: inline-block;
        width: 100%;
        height: 45px;
        margin: 5px 0;

        background: url('../../assets/images/largeScreen/fire/overview-border.png') no-repeat 100% 100% / 100% 100%;

        &:nth-child(2n) {
            margin-right: 0;
        }

        .card-main {
            width: 100%;
            height: 100%;
            padding: 12px;

            .card-title {
                font-size: 12px;
                font-weight: 400;
                color: #d1d6df;
            }

            .card-value {
                font-size: 16.66px;
                font-weight: 400;
                color: #d1d6df;
            }
            .card-value2 {
                font-size: 16.66px;
                font-weight: 400;
                color: #0fb269;
            }
        }
    }
}
.experiment-table-container {
    width: 100%;
    /* 可自定义容器高度，例如：800px / 80vh 等 */
    height: 600px;
    padding: 10px;
    box-sizing: border-box;
    background-color:#092156
}

/* 表格包裹层：关键样式，实现固定表头+纵向滚动 */
.table-wrapper {
    width: 100%;
    height: 100%;
    overflow: hidden; /* 隐藏容器多余部分 */
}
/* ########## 颜色修改区域 ########## */
/* 1. 偶数行样式（可在此修改偶数行颜色） */
::v-deep .el-table__row.even-row {
    //background-color: #102040 !important; /* 偶数行背景色（暗色系，可自定义） */
    background-color: #092156 !important; /* 偶数行背景色（暗色系，可自定义） */
}
::v-deep th.el-table__cell gutter {
    background-color: #111827 !important;
}

/* 2. 奇数行样式（可在此修改奇数行颜色） */
::v-deep .el-table__row.odd-row {
    background-color: #172E59 !important; /* 奇数行背景色（暗色系，可自定义） */
}

/* 核心修改：叠加多层 el-table 内置类名 + 元素选择器，拉满权重 */
::v-deep .el-table .el-table__body .el-table__row.even-row:hover > td.el-table__cell,
::v-deep .el-table .el-table__body .el-table__row.odd-row:hover > td.el-table__cell {
    background-color: #172E59 !important; /* 悬浮背景色，可自定义 */
}
/* 滚动条轨道 */
::v-deep .el-table__body-wrapper::-webkit-scrollbar {
    width: 15px;
    height: 6px;
    background-color: #092156 !important;
}
/* 滚动条滑块 */
::v-deep .el-table__body-wrapper::-webkit-scrollbar-thumb {
    border-radius: 3px;
    background-color: #172E59 !important;
}

/* 2. 修复表头右上角白色区域（核心样式） */
/* 2.1 针对固定表头的右侧留白（el-table__header-wrapper 的伪元素/右侧容器） */
::v-deep .el-table__header-wrapper {
    position: relative;
    /* 隐藏默认留白，或覆盖其背景色 */
    overflow: hidden !important;
}
/* 2.2 关键：覆盖表头右侧滚动条占位的白色背景（与表头背景一致） */
::v-deep .el-table__header,
::v-deep .el-table__header-wrapper,
    /* 针对有边框的表格，表头右侧的空白单元格 */
::v-deep .el-table__header-wrapper .el-table__cell:last-child,
    /* 终极兜底：表头右侧的占位区域 */
::v-deep .el-table__header-right {
    background-color: #092156 !important; /* 与表头背景色一致（或渐变背景） */
    /* 若表头是渐变背景，需同步设置渐变，与表头样式保持一致 */
    /* background: linear-gradient(to right, #204386 0%, #152950 20%) !important; */
}

/* 2.3 调整表头右侧留白宽度，与滚动条宽度完全匹配 */
::v-deep .el-table__header-right {
    width: 15px !important; /* 与滚动条宽度一致（核心：确保视觉对齐） */
    border-left: 1px solid #092156 !important; /* 与表头边框色一致，更协调 */
}

/* ################################# */


/* 固定表头：el-table设置height后自动生效，此处加固样式 */
::v-deep .el-table__header-wrapper {
    overflow: hidden;
}

.video-card {
    display: inline-block;
    width: calc((100% - 20px) / 2);
    height: 100%;
    margin: 0 20px;
    position: relative;
    background: url('../../assets/images/largeScreen/security/video-img.png') no-repeat 100% 100% / 100% 100%;
    padding: 10px;
    box-sizing: border-box;
    .video-name {
        font-size: 14px;
        line-height: 20px;
        color: #00fcff;
        font-weight: 550;
        margin-bottom: 10px;
        text-align: center;
    }
    .el-icon-caret-right.btn {
        position: absolute;
        left: 15px;
        bottom: 15px;
        z-index: 99999;
        border-radius: 50%;
        background: #fff;
        padding: 5px;
        cursor: pointer;
        color: #606266;
    }
    .video-img {
        width: 100%;
        height: 100%;
    }
    &:nth-child(2n) {
        margin-right: 0;
    }
    .root {
        margin: 0;
        width: 100%;
    }
    .container-shell{
        width: 100%;

    }
}

::v-deep .el-table tr td{
    border: #092156  !important;
}
::v-deep.el-table .cell{
    padding: 0px;
}
</style>
