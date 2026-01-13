<template>
    <div class="light flex-between">
        <div class="light-box">
            <div class="box-title">设备数量</div>
            <div class="light-device flex-center">
                <div class="device-card flex-center" @click="findDevice(deviceData.fangbaoProductId)">
                    <img src="../../assets/images/largeScreen/light/device-icon01.png" alt="" class="device-icon" />
                    <div class="device-info">
                        <div class="device-title">智能防爆灯</div>
                        <div class="device-value">
                            {{ deviceData.fangbao }}
                            <span class="value-unit">台</span>
                        </div>
                    </div>
                </div>
                <div class="device-card flex-center"  @click="findDevice(deviceData.shusanProductId)">
                    <img src="../../assets/images/largeScreen/light/device-icon02.png" alt="" class="device-icon" />
                    <div class="device-info">
                        <div class="device-title">智能路灯</div>
                        <div class="device-value">
                            {{ deviceData.shusan }}
                            <span class="value-unit">台</span>
                        </div>
                    </div>
                </div>
                <div class="device-card flex-center" @click="findDevice(deviceData.unFangbaoProductId)">
                    <img src="../../assets/images/largeScreen/light/device-icon03.png" alt="" class="device-icon" />
                    <div class="device-info">
                        <div class="device-title">智能非防爆灯</div>
                        <div class="device-value">
                            {{ deviceData.yingji }}
                            <span class="value-unit">台</span>
                        </div>
                    </div>
                </div>
                <div class="device-card flex-center" @click="findDevice(deviceData.qixiangProductId)">
                    <img src="../../assets/images/largeScreen/light/device-icon04.png" alt="" class="device-icon" />
                    <div class="device-info">
                        <div class="device-title">智能气象仪</div>
                        <div class="device-value">
                            {{ deviceData.qixiang }}
                            <span class="value-unit">台</span>
                        </div>
                    </div>
                </div>
            </div>
            <div class="box-title">当月用电统计</div>
            <div class="light-power">
                <div ref="line-chart" style="width: 100%; height: 100%"></div>
            </div>
            <div class="box-title">本年能耗</div>
            <div class="light-current">
                <div ref="bar-chart" style="width: 100%; height: 100%"></div>
            </div>
        </div>
        <div class="light-box light-center">
            <div class="box-title">区域设备</div>
            <div class="light-area flex-center">
                <div class="area-box" v-for="(area, index) in areaData" :key="index">
                    <div class="area-top flex-center">
                        <div class="area-name">{{ area.groupName }}</div>
                    </div>
                    <div class="area-main flex-between">
                        <img :src="area.areaIcon" class="area-img" alt="" />
                        <img src="@/assets/images/largeScreen/light/area-bg.png" class="area-bg" alt="" />
                        <div class="area-data">
                            <div class="data-list" :style="`top:-${(area.activeIndex - 1) * 48}px`">
                                <div class="data-option flex-between" v-for="(item, index2) in area.list" :key="index2" @click="areaChange(index, index2)">
                                    <div class="option-label">{{ item.name }}</div>
                                    <div class="option-bar flex-between" :style="`${area.activeIndex == index2 ? 'width:56px;' : ''}${barBg(index2)}`">
                                        <div class="option-point" :style="pointBg(index2)">
                                            <div class="point-inner" :style="ballBg(index2)"></div>
                                        </div>
                                        <div class="bar-point" :style="ballBg(index2)"></div>
                                    </div>
                                    <div class="option-value" :style="valueBg(index2)">
                                        {{ item.value }}台
                                        <div class="value-unit">{{ item.rate }}%</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div class="light-box">
            <div class="box-title">设备在线率</div>
            <div class="light-online flex-center">
                <div class="online-card flex-center">
                    <div class="online-chart">
                        <div ref="pie-chart01" style="width: 100%; height: 100%"></div>
                    </div>
                    <div class="online-label flex-between">
                        <div class="label-line"></div>
                        <div class="label-content">智能防爆灯</div>
                    </div>
                </div>
                <div class="online-card flex-center">
                    <div class="online-chart">
                        <div ref="pie-chart02" style="width: 100%; height: 100%"></div>
                    </div>
                    <div class="online-label flex-between">
                        <div class="label-line"></div>
                        <div class="label-content">智能路灯</div>
                    </div>
                </div>
                <div class="online-card flex-center">
                    <div class="online-chart">
                        <div ref="pie-chart03" style="width: 100%; height: 100%"></div>
                    </div>
                    <div class="online-label flex-between">
                        <div class="label-line"></div>
                        <div class="label-content">智能非防爆灯</div>
                    </div>
                </div>
                <div class="online-card flex-center">
                    <div class="online-chart">
                        <div ref="pie-chart04" style="width: 100%; height: 100%"></div>
                    </div>
                    <div class="online-label flex-between">
                        <div class="label-line"></div>
                        <div class="label-content">智能气象仪</div>
                    </div>
                </div>
            </div>
            <div class="box-title">设备亮灯率</div>
            <div class="light-rate">
                <div class="rate-top flex-between">
                    <img class="rate-icon" src="@/assets/images/largeScreen/light/rate-icon.png" alt="" />
                    <div class="rate-value flex-center">
                        <div class="value-label">总数</div>
                        <div class="value-num sum">{{ deviceRate.sum }}</div>
                    </div>
                    <div class="rate-value flex-center">
                        <div class="value-label">开灯</div>
                        <div class="value-num on">{{ deviceRate.online }}</div>
                    </div>
                    <div class="rate-value flex-center">
                        <div class="value-label">关灯</div>
                        <div class="value-num off">{{ deviceRate.underline }}</div>
                    </div>
                </div>
                <div class="rate-main flex-between">
                    <div class="rate-left flex-center">
                        <div>
                            <div class="rate-value">{{ deviceRate.rate }}</div>
                            <div class="rate-label">开灯</div>
                        </div>
                        <img class="rate-img" v-if="false" src="@/assets/images/largeScreen/light/light-on.png" alt="" />
                        <img class="rate-img" v-else src="@/assets/images/largeScreen/light/light-off.png" alt="" />
                    </div>

                    <div class="rate-legend flex-center">
                        <div class="legend-option flex-between">
                            <div class="legend-icon flex-center">
                                <div class="legend-point"></div>
                            </div>
                            <div class="legend-line"></div>
                            <div class="legend-text">开灯</div>
                        </div>
                        <div class="legend-option flex-between">
                            <div class="legend-icon flex-center">
                                <div class="legend-point off"></div>
                            </div>
                            <div class="legend-line"></div>
                            <div class="legend-text">关灯</div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="box-title">照明异常预警</div>
            <div class="light-warning">
                <div class="warning-table">
                    <div class="warning-head flex-between">
                        <div class="warning-td">级别</div>
                        <div class="warning-td">故障信息</div>
                        <div class="warning-td">发生时间</div>
                    </div>
                    <div class="warning-body">
                        <div class="warning-row flex-between" v-for="(item, index) in warningData" :key="index">
                            <div class="warning-td flex-center">
                                <div class="warning-tag">{{ item.level }}</div>
                            </div>
                            <div class="warning-td">{{ item.content }}</div>
                            <div class="warning-td">{{ item.date }}</div>
                        </div>
                        <el-empty :image="nullIcon" :image-size="100" v-if="warningData.length == 0"></el-empty>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import * as echarts from 'echarts';
import { getDeviceData, getDeviceRate, getAreaData, getOnlineRate, getAlertLog, getCurrentMonthElectricityStatistics, getAllLight } from '@/api/iot/dashBoard';

import { energyCostStatisticsTimeWindowsByType } from '@/views/energy/api/energy/energyStatistics';
import nullIcon from '@/assets/icon/null.png';
export default {
    name: 'Lighting',
    data() {
        return {
            timer: null,
            allLights: '',
            allLightList:[],
            // 设备数据
            deviceData: {
                fangbao: '232', //防爆灯
                shusan: '232', //疏散灯
                yingji: '232', //应急灯
                qixiang: '232', //气象灯
            },
            // 设备亮灯率
            deviceRate: {
                sum: 100,
                online: 70,
                underline: 30,
                rate: '70%',
            },
            // 当月用电统计
            powerAxisData: ['1月', '3月', '5月', '7月', '9月', '11月', '12月'], //X轴
            powerSeriesData: [820, 932, 901, 934, 1290, 1330, 1320], //数据
            // 本年用电量
            realAxisData: ['2019年', '2020年', '2021年', '2022年', '2023年'], //X轴
            realSeriesData: [319, 998, 512, 198, 766],
            jianData: [],
            fengData: [],
            pingData: [],
            guData: [],
            // 照明异常告警
            warningData: [
                {
                    level: '轻微',
                    content: '宝临厂区厂房00014DE设备离线超过32',
                    date: '2025-08-27',
                },
                {
                    level: '轻微',
                    content: '宝临厂区厂房00014DE设备离线超过32',
                    date: '2025-08-27',
                },
                {
                    level: '轻微',
                    content: '宝临厂区厂房00014DE设备离线超过32',
                    date: '2025-08-27',
                },
                {
                    level: '轻微',
                    content: '宝临厂区厂房00014DE设备离线超过32',
                    date: '2025-08-27',
                },
                {
                    level: '轻微',
                    content: '宝临厂区厂房00014DE设备离线超过32',
                    date: '2025-08-27',
                },
                {
                    level: '轻微',
                    content: '宝临厂区厂房00014DE设备离线超过32',
                    date: '2025-08-27',
                },
                {
                    level: '轻微',
                    content: '宝临厂区厂房00014DE设备离线超过32',
                    date: '2025-08-27',
                },
                {
                    level: '轻微',
                    content: '宝临厂区厂房00014DE设备离线超过32',
                    date: '2025-08-27',
                },
                {
                    level: '轻微',
                    content: '宝临厂区厂房00014DE设备离线超过32',
                    date: '2025-08-27',
                },
                {
                    level: '轻微',
                    content: '宝临厂区厂房00014DE设备离线超过32',
                    date: '2025-08-27',
                },
                {
                    level: '轻微',
                    content: '宝临厂区厂房00014DE设备离线超过32',
                    date: '2025-08-27',
                },
            ],
            // 设备在线率的数据
            pieChart01: null,
            pieChart02: null,
            pieChart03: null,
            pieChart04: null,
            pieChart01Value: null, //智能防爆
            pieChart02Value: null, //智能疏散
            pieChart03Value: null, //智能应急
            pieChart04Value: null, //智能气象
            colorList: [
                //用rgba颜色 设置色板，浅色为亮色
                { point: '#0676f7', none: 'rgba(6, 121, 255, 0)', dark: 'rgba(6, 121, 255, 0.2)' }, //深蓝
                { point: '#00e4ff', none: 'rgba(0, 228, 255, 0)', dark: 'rgba(0, 228, 255, 0.2)' }, //浅蓝
                { point: '#46efb2', none: 'rgba(71, 239, 178, 0)', dark: 'rgba(71, 239, 178, 0.2)' }, //浅绿
                { point: '#d5de31', none: 'rgba(221, 228, 65, 0)', dark: 'rgba(221, 228, 65, 0.2)' }, //浅黄
                { point: '#f5821f', none: 'rgba(245, 130, 31, 0)', dark: 'rgba(245, 130, 31, 0.2)' }, //橙色
                { point: '#754ce3', none: 'rgba(145, 77, 238, 0)', dark: 'rgba(145, 77, 238, 0.2)' }, //紫色
            ],
            // 区域设备的数据
            areaData: [
                {
                    groupName: '第一厂区',
                    areaIcon: require('@/assets/images/largeScreen/light/area-img01.png'),
                    list: [
                        {
                            name: '照明设备',
                            value: 745,
                            rate: '+45%',
                        },
                        {
                            name: '摄像设备',
                            value: 745,
                            rate: '+45%',
                        },
                        {
                            name: '气相设备',
                            value: 745,
                            rate: '+45%',
                        },
                        {
                            name: '电子设备',
                            value: 745,
                            rate: '+45%',
                        },
                        {
                            name: '物联设备',
                            value: 745,
                            rate: '+45%',
                        },
                    ],
                    activeIndex: 1,
                },
                {
                    groupName: '第二厂区',
                    areaIcon: require('@/assets/images/largeScreen/light/area-img02.png'),
                    list: [
                        {
                            name: '照明设备',
                            value: 745,
                            rate: '+45%',
                        },
                        {
                            name: '摄像设备',
                            value: 745,
                            rate: '+45%',
                        },
                        {
                            name: '气相设备',
                            value: 745,
                            rate: '+45%',
                        },
                        {
                            name: '电子设备',
                            value: 745,
                            rate: '+45%',
                        },
                        {
                            name: '物联设备',
                            value: 745,
                            rate: '+45%',
                        },
                    ],
                    activeIndex: 1,
                },
                {
                    groupName: '第三厂区',
                    areaIcon: require('@/assets/images/largeScreen/light/area-img03.png'),
                    list: [
                        {
                            name: '照明设备',
                            value: 745,
                            rate: '+45%',
                        },
                        {
                            name: '摄像设备',
                            value: 745,
                            rate: '+45%',
                        },
                        {
                            name: '气相设备',
                            value: 745,
                            rate: '+45%',
                        },
                        {
                            name: '电子设备',
                            value: 745,
                            rate: '+45%',
                        },
                        {
                            name: '物联设备',
                            value: 745,
                            rate: '+45%',
                        },
                    ],
                    activeIndex: 1,
                },
                {
                    groupName: '第四厂区',
                    areaIcon: require('@/assets/images/largeScreen/light/area-img01.png'),
                    list: [
                        {
                            name: '照明设备',
                            value: 745,
                            rate: '+45%',
                        },
                        {
                            name: '摄像设备',
                            value: 745,
                            rate: '+45%',
                        },
                        {
                            name: '气相设备',
                            value: 745,
                            rate: '+45%',
                        },
                        {
                            name: '电子设备',
                            value: 745,
                            rate: '+45%',
                        },
                        {
                            name: '物联设备',
                            value: 745,
                            rate: '+45%',
                        },
                    ],
                    activeIndex: 1,
                },
                {
                    areaIcon: require('@/assets/images/largeScreen/light/area-img02.png'),
                    groupName: '第五厂区',
                    list: [
                        {
                            name: '照明设备',
                            value: 745,
                            rate: '+45%',
                        },
                        {
                            name: '摄像设备',
                            value: 745,
                            rate: '+45%',
                        },
                        {
                            name: '气相设备',
                            value: 745,
                            rate: '+45%',
                        },
                        {
                            name: '电子设备',
                            value: 745,
                            rate: '+45%',
                        },
                        {
                            name: '物联设备',
                            value: 745,
                            rate: '+45%',
                        },
                    ],
                    activeIndex: 1,
                },
                {
                    groupName: '第六厂区',
                    areaIcon: require('@/assets/images/largeScreen/light/area-img03.png'),
                    list: [
                        {
                            name: '照明设备',
                            value: 745,
                            rate: '+45%',
                        },
                        {
                            name: '摄像设备',
                            value: 745,
                            rate: '+45%',
                        },
                        {
                            name: '气相设备',
                            value: 745,
                            rate: '+45%',
                        },
                        {
                            name: '电子设备',
                            value: 745,
                            rate: '+45%',
                        },
                        {
                            name: '物联设备',
                            value: 745,
                            rate: '+45%',
                        },
                    ],
                    activeIndex: 1,
                },
            ],
            lineChart: null,
            lineChartValue: null,
            barChart: null,
            nullIcon,
        };
    },
    created() {
        // 立即执行一次
        this.executeMethods();
        //
        // // 设置定时器，每10秒执行一次
        // this.timer = setInterval(() => {
        //     this.executeMethods();
        // }, 10000);

    },
    activated() {
        // 组件激活时（页面可见时）启动定时器
        this.timer = setInterval(() => {
            this.executeMethods();
        }, 10000);
    },
    deactivated() {
        // 组件失活时（页面不可见时）清除定时器
        if (this.timer) {
            clearInterval(this.timer);
            this.timer = null;
        }
    },
    beforeDestroy() {
        // 组件销毁时确保清除定时器
        if (this.timer) {
            clearInterval(this.timer);
        }
    },
    methods: {

        findDevice(productId) {
            this.$router.push({
                path: '/iotdev/iot/device',
                query: {
                    t: Date.now(),
                    productId: productId,
                },
            });
        },
        executeMethods(){
            //设备数量
            this.getDeviceData();
            //设备亮灯率
            this.getDeviceRate();
            //区域设备
            this.getAreaData();
            //设备在线率
            this.getOnlineRate();
            //照明异常预警
            this.getAlertLog();
            //当月用电统计
            this.getCurrentMonthElectricityStatistics();
            //本年能耗
            this.getPowerSeries();
        },
        getCurrentMonthElectricityStatistics() {
            // 1. 获取灯光数据
            getAllLight()
                .then((lightResponse) => {
                    this.allLights = lightResponse.data.join(',');
                    this.allLightList = lightResponse.data;

                    // 2. 发起统计请求并处理返回数据
                    return getCurrentMonthElectricityStatistics('month', '电', this.allLights,0);
                })
                .then((statsResponse) => {
                    // 3. 解析并存储统计结果
                    if (statsResponse && statsResponse.data) {
                        this.powerAxisData = statsResponse.data.xAxis || [];
                        this.powerSeriesData = statsResponse.data.data || [];
                        this.updateChart();
                        // // 4. 强制更新图表（Vue响应式可能不会立即更新）
                        // this.$nextTick(() => {
                        //     if (this.lineChart) {
                        //         this.lineChart.setOption({
                        //             xAxis: {
                        //                 data: this.powerAxisData,
                        //             },
                        //             series: [
                        //                 {
                        //                     data: this.powerSeriesData,
                        //                 },
                        //             ],
                        //         });
                        //     }
                        // });
                    }
                    console.log('Statistics response:', statsResponse);
                })
                .catch((error) => {
                    console.error('API Error:', error);
                    // 4. 错误时重置数据
                    this.powerAxisData = [];
                    this.powerSeriesData = [];
                });
        },
        getPowerSeries() {
            // 1. 获取灯光数据
            getAllLight()
                .then((lightResponse) => {
                    this.allLights = lightResponse.data.join(',');

                    // 2. 发起统计请求并处理返回数据
                    return getCurrentMonthElectricityStatistics('year', '电', this.allLights,0);
                })
                .then((statsResponse) => {
                    // 3. 解析并存储统计结果
                    if (statsResponse && statsResponse.data) {
                        this.realAxisData = statsResponse.data.xAxis || [];
                        this.realSeriesData = statsResponse.data.data || [];

                        const year = new Date().getFullYear();
                        const param = {
                            dateType: 'month',
                            begin: year + '-01-01',
                            end: year + '-12-31',
                            energyType: 7,
                            energyTypeList: null,
                            serialNumberList:this.allLightList,
                            typeList: [1, 2, 3, 4],
                        };
                        return energyCostStatisticsTimeWindowsByType(param);
                    }
                })
                .then((powerResponse) => {
                    const keys = Object.keys(powerResponse.data);
                    console.log('powerResponse keys :', keys);

                    keys.forEach((key, index) => {
                        const data = powerResponse.data[key];
                        const value = this.energyData(data, 'month');
                        if (index === 0) {
                            // 折线图y轴数据
                            this.pingData = value;
                        } else if (index === 1) {
                            // 折线图y轴数据
                            this.guData = value;
                        } else if (index === 2) {
                            // 折线图y轴数据
                            this.fengData = value;
                        } else if (index === 3) {
                            // 折线图y轴数据
                            this.jianData = value;
                        }
                    });

                    // console.log('this.realAxisData : ', this.realAxisData);
                    // console.log('this.realSeriesData : ', this.realSeriesData);
                    // console.log('this.jianData : ', this.jianData);
                    // console.log('this.fengData : ', this.fengData);
                    // console.log('this.pingData : ', this.pingData);
                    // console.log('this.guData : ', this.guData);
                    this.updateBarChart();
                    // 4. 强制更新图表（Vue响应式可能不会立即更新）
                    // this.$nextTick(() => {
                    //     if (this.barChart) {
                    //         this.barChart.setOption({
                    //             xAxis: {
                    //                 data: this.realAxisData,
                    //             },
                    //             series: [
                    //                 {
                    //                     data: this.realSeriesData,
                    //                 },
                    //                 {
                    //                     data: this.realSeriesData,
                    //                 },
                    //                 {
                    //                     data: this.realSeriesData,
                    //                 },
                    //                 {
                    //                     data: this.jianData,
                    //                 },
                    //                 {
                    //                     data: this.fengData,
                    //                 },
                    //                 {
                    //                     data: this.pingData,
                    //                 },
                    //                 {
                    //                     data: this.guData,
                    //                 },
                    //             ],
                    //         });
                    //     }
                    // });
                })
                .catch((error) => {
                    console.error('API Error:', error);
                    // 4. 错误时重置数据
                    this.realAxisData = [];
                    this.realSeriesData = [];
                });
        },
        energyData(data, timeType) {
            let completeData = [];

            if (timeType === 'hour') {
                // 确保有24小时的数据
                for (let i = 0; i < 24; i++) {
                    const hourData = data.find((item) => {
                        const date = new Date(item.time);
                        return date.getHours() === i;
                    });

                    if (hourData === undefined) {
                        completeData.push(0);
                    } else {
                        console.log(hourData, 'hourData');
                        // 处理不同的数据结构
                        const amount = hourData.totalAmount;
                        console.log(amount, 'amount');
                        if (typeof amount === 'object' && amount !== null && 'parsedValue' in amount) {
                            completeData.push(amount.parsedValue || 0);
                        } else {
                            completeData.push(amount || 0);
                        }
                    }
                }
            } else if (timeType === 'day') {
                // 确保有31天的数据
                for (let i = 1; i <= 31; i++) {
                    const dayData = data.find((item) => {
                        const date = new Date(item.time);
                        return date.getDate() === i;
                    });

                    if (dayData === undefined) {
                        completeData.push(0);
                    } else {
                        // 处理不同的数据结构
                        const amount = dayData.totalAmount;
                        if (typeof amount === 'object' && amount !== null && 'parsedValue' in amount) {
                            completeData.push(amount.parsedValue || 0);
                        } else {
                            completeData.push(amount || 0);
                        }
                    }
                }
            } else if (timeType === 'month') {
                // 创建一个月份到数据的映射
                const monthMap = {};
                data.forEach((item) => {
                    const month = new Date(item.time).getMonth();
                    const amount = item.totalAmount;

                    if (typeof amount === 'object' && amount !== null && 'parsedValue' in amount) {
                        monthMap[month] = amount.parsedValue || 0;
                    } else {
                        monthMap[month] = amount || 0;
                    }
                });

                // 确保有12个月的数据
                for (let i = 0; i < 12; i++) {
                    completeData.push(monthMap[i] || 0);
                }
            }

            return completeData;
        },
        getDeviceData() {
            getDeviceData().then((response) => {
                this.deviceData = response.data;
            });
        },
        getDeviceRate() {
            getDeviceRate().then((response) => {
                this.deviceRate = response.data;
                if (response.data.online == null) {
                    this.deviceRate.online = 0;
                }
                if (response.data.underline == null) {
                    this.deviceRate.underline = 0;
                }
            });
        },
        getAreaData() {
            getAreaData().then((response) => {
                for (let i = 0; i < response.data.length; i++) {
                    const item = response.data[i];
                    item.areaIcon = require('@/assets/images/largeScreen/light/area-img02.png');
                }
                this.areaData = response.data;
            });
        },
        getOnlineRate() {
            getOnlineRate().then((response) => {
                this.pieChart01Value = response.data.pieChart01Value;
                this.pieChart02Value = response.data.pieChart02Value;
                this.pieChart03Value = response.data.pieChart03Value;
                this.pieChart04Value = response.data.pieChart04Value;

                this.updateTitles();
            });
        },
        updateTitles() {
            const charts = {
                pieChart01: { title: this.pieChart01Value },
                pieChart02: { title: this.pieChart02Value },
                pieChart03: { title: this.pieChart03Value },
                pieChart04: { title: this.pieChart04Value },
            };
            for (const chart in charts) {
                if (this[chart]) {
                    console.log('this[chart]', this[chart]);
                    this[chart].setOption({
                        title: [
                            {
                                text: charts[chart].title,
                                x: 'center',
                                y: 'center',
                                textStyle: {
                                    fontSize: 18.5,
                                    color: '#50E0FF',
                                    fontWeight: 'bold',
                                },
                            },
                        ],
                    });
                }
            }
        },
        getAlertLog() {
            getAlertLog().then((response) => {
                this.warningData = response.data;
            });
        },
        valueBg(index) {
            let color = this.colorList[index];
            return `background: linear-gradient(to right, ${color.none} 0%, ${color.none} 50%, ${color.point} 100%);`;
        },
        ballBg(index) {
            let color = this.colorList[index];
            return `background: ${color.point};`;
        },
        barBg(index) {
            let color = this.colorList[index];
            return `background: linear-gradient(to right, ${color.none} 0%, ${color.none} 50%, ${color.point} 100%);`;
        },
        pointBg(index) {
            let color = this.colorList[index];
            return `background: ${color.dark};`;
        },
        initPieChart01() {
            this.pieChart01 = this.$echarts.init(this.$refs['pie-chart01']);
            let option = {
                tooltip: {
                    show: false,
                },
                title: [
                    {
                        text: this.pieChart01Value,
                        x: 'center',
                        y: 'center',
                        textStyle: {
                            fontSize: 18.5,
                            color: '#50E0FF',
                            fontWeight: 'bold',
                        },
                    },
                ],
                legend: {
                    show: false,
                },
                polar: {
                    center: ['50%', '50%'],
                    radius: ['80%', '90%'],
                },
                angleAxis: {
                    max: 100,
                    show: false,
                },
                radiusAxis: {
                    type: 'category',
                    show: true,

                    axisLabel: {
                        show: false,
                    },
                    axisLine: {
                        show: false,
                    },
                    axisTick: {
                        show: false,
                    },
                },
                series: [
                    // {
                    //     // type: 'pie',
                    //     // clockwise: false,
                    //     // radius: ['65%', '80%'],
                    //     // name: '智能防爆',
                    //     // startAngle: 90,
                    //     // endAngle: -270,
                    //     // avoidLabelOverlap: false,
                    //     // center: ['50%', '50%'],
                    //     type: 'bar',
                    //     silent: true,
                    //     stack: 'online',
                    //     barWidth: 15, //大的占比环
                    //     coordinateSystem: 'polar',
                    //     clockWise: true, //顺时加载
                    //     max: 100,
                    //     itemStyle: {
                    //         color: '#507190',
                    //     },
                    //     data: [
                    //         {
                    //             name: '总设备',
                    //             value: 100,
                    //         },
                    //     ],
                    // },
                    {
                        // type: 'pie',
                        // clockwise: false,
                        // radius: ['65%', '80%'],
                        // name: '智能防爆',
                        // startAngle: 90,
                        // endAngle: -270,
                        // avoidLabelOverlap: false,
                        // center: ['50%', '50%'],
                        type: 'bar',
                        stack: 'online',
                        silent: true,
                        barWidth: 15, //大的占比环
                        showBackground: true,
                        backgroundStyle: {
                            color: '#507190',
                        },
                        coordinateSystem: 'polar',
                        clockWise: true, //顺时加载
                        max: 100,
                        itemStyle: {
                            color: new echarts.graphic.LinearGradient(0, 1, 0, 0, [
                                {
                                    offset: 0,
                                    color: '#43CBFF',
                                },
                                {
                                    offset: 0.8,
                                    color: '#DBB021',
                                },
                                {
                                    offset: 1,
                                    color: '#43CBFF',
                                },
                            ]),
                        },
                        data: [
                            {
                                name: '在线设备',
                                value: this.pieChart01Value,
                            },
                        ],
                    },
                ],
            };
            this.pieChart01.setOption(option);
        },
        initPieChart02() {
            this.pieChart02 = this.$echarts.init(this.$refs['pie-chart02']);
            let option = {
                tooltip: {
                    show: false,
                },
                title: [
                    {
                        text: this.pieChart02Value,
                        x: 'center',
                        y: 'center',
                        textStyle: {
                            fontSize: 18.5,
                            color: '#50E0FF',
                            fontWeight: 'bold',
                        },
                    },
                ],
                legend: {
                    show: false,
                },
                polar: {
                    center: ['50%', '50%'],
                    radius: ['80%', '90%'],
                },
                angleAxis: {
                    max: 100,
                    show: false,
                },
                radiusAxis: {
                    type: 'category',
                    show: true,

                    axisLabel: {
                        show: false,
                    },
                    axisLine: {
                        show: false,
                    },
                    axisTick: {
                        show: false,
                    },
                },
                series: [
                    // {
                    //     // type: 'pie',
                    //     // clockwise: false,
                    //     // radius: ['65%', '80%'],
                    //     // name: '智能防爆',
                    //     // startAngle: 90,
                    //     // endAngle: -270,
                    //     // avoidLabelOverlap: false,
                    //     // center: ['50%', '50%'],
                    //     type: 'bar',
                    //     silent: true,
                    //     stack: 'online',
                    //     barWidth: 15, //大的占比环
                    //     coordinateSystem: 'polar',
                    //     clockWise: true, //顺时加载
                    //     max: 100,
                    //     itemStyle: {
                    //         color: '#507190',
                    //     },
                    //     data: [
                    //         {
                    //             name: '总设备',
                    //             value: 100,
                    //         },
                    //     ],
                    // },
                    {
                        // type: 'pie',
                        // clockwise: false,
                        // radius: ['65%', '80%'],
                        // name: '智能防爆',
                        // startAngle: 90,
                        // endAngle: -270,
                        // avoidLabelOverlap: false,
                        // center: ['50%', '50%'],
                        type: 'bar',
                        stack: 'online',
                        silent: true,
                        barWidth: 15, //大的占比环
                        showBackground: true,
                        backgroundStyle: {
                            color: '#507190',
                        },
                        coordinateSystem: 'polar',
                        clockWise: true, //顺时加载
                        max: 100,
                        itemStyle: {
                            color: new echarts.graphic.LinearGradient(0, 1, 0, 0, [
                                {
                                    offset: 0,
                                    color: '#43CBFF',
                                },
                                {
                                    offset: 0.8,
                                    color: '#DBB021',
                                },
                                {
                                    offset: 1,
                                    color: '#43CBFF',
                                },
                            ]),
                        },
                        data: [
                            {
                                name: '在线设备',
                                value: this.pieChart02Value,
                            },
                        ],
                    },
                ],
            };
            this.pieChart02.setOption(option);
        },
        initPieChart03() {
            this.pieChart03 = this.$echarts.init(this.$refs['pie-chart03']);
            let option = {
                tooltip: {
                    show: false,
                },
                title: [
                    {
                        text: this.pieChart03Value,
                        x: 'center',
                        y: 'center',
                        textStyle: {
                            fontSize: 18.5,
                            color: '#50E0FF',
                            fontWeight: 'bold',
                        },
                    },
                ],
                legend: {
                    show: false,
                },
                polar: {
                    center: ['50%', '50%'],
                    radius: ['80%', '90%'],
                },
                angleAxis: {
                    max: 100,
                    show: false,
                },
                radiusAxis: {
                    type: 'category',
                    show: true,

                    axisLabel: {
                        show: false,
                    },
                    axisLine: {
                        show: false,
                    },
                    axisTick: {
                        show: false,
                    },
                },
                series: [
                    {
                        type: 'bar',
                        stack: 'online',
                        silent: true,
                        barWidth: 15, //大的占比环
                        showBackground: true,
                        backgroundStyle: {
                            color: '#507190',
                        },
                        coordinateSystem: 'polar',
                        clockWise: true, //顺时加载
                        max: 100,
                        itemStyle: {
                            color: new echarts.graphic.LinearGradient(0, 1, 0, 0, [
                                {
                                    offset: 0,
                                    color: '#43CBFF',
                                },
                                {
                                    offset: 0.8,
                                    color: '#DBB021',
                                },
                                {
                                    offset: 1,
                                    color: '#43CBFF',
                                },
                            ]),
                        },
                        data: [
                            {
                                name: '在线设备',
                                value: this.pieChart03Value,
                            },
                        ],
                    },
                ],
            };
            this.pieChart03.setOption(option);
        },
        initPieChart04() {
            this.pieChart04 = this.$echarts.init(this.$refs['pie-chart04']);
            let option = {
                tooltip: {
                    show: false,
                },
                title: [
                    {
                        text: this.pieChart04Value,
                        x: 'center',
                        y: 'center',
                        textStyle: {
                            fontSize: 18.5,
                            color: '#50E0FF',
                            fontWeight: 'bold',
                        },
                    },
                ],
                legend: {
                    show: false,
                },
                polar: {
                    center: ['50%', '50%'],
                    radius: ['80%', '90%'],
                },
                angleAxis: {
                    max: 100,
                    show: false,
                },
                radiusAxis: {
                    type: 'category',
                    show: true,

                    axisLabel: {
                        show: false,
                    },
                    axisLine: {
                        show: false,
                    },
                    axisTick: {
                        show: false,
                    },
                },
                series: [
                    // {
                    //     // type: 'pie',
                    //     // clockwise: false,
                    //     // radius: ['65%', '80%'],
                    //     // name: '智能防爆',
                    //     // startAngle: 90,
                    //     // endAngle: -270,
                    //     // avoidLabelOverlap: false,
                    //     // center: ['50%', '50%'],
                    //     type: 'bar',
                    //     silent: true,
                    //     stack: 'online',
                    //     barWidth: 15, //大的占比环
                    //     coordinateSystem: 'polar',
                    //     clockWise: true, //顺时加载
                    //     max: 100,
                    //     itemStyle: {
                    //         color: '#507190',
                    //     },
                    //     data: [
                    //         {
                    //             name: '总设备',
                    //             value: 100,
                    //         },
                    //     ],
                    // },
                    {
                        // type: 'pie',
                        // clockwise: false,
                        // radius: ['65%', '80%'],
                        // name: '智能防爆',
                        // startAngle: 90,
                        // endAngle: -270,
                        // avoidLabelOverlap: false,
                        // center: ['50%', '50%'],
                        type: 'bar',
                        stack: 'online',
                        silent: true,
                        barWidth: 15, //大的占比环
                        showBackground: true,
                        backgroundStyle: {
                            color: '#507190',
                        },
                        coordinateSystem: 'polar',
                        clockWise: true, //顺时加载
                        max: 100,
                        itemStyle: {
                            color: new echarts.graphic.LinearGradient(0, 1, 0, 0, [
                                {
                                    offset: 0,
                                    color: '#43CBFF',
                                },
                                {
                                    offset: 0.8,
                                    color: '#DBB021',
                                },
                                {
                                    offset: 1,
                                    color: '#43CBFF',
                                },
                            ]),
                        },
                        data: [
                            {
                                name: '在线设备',
                                value: this.pieChart04Value,
                            },
                        ],
                    },
                ],
            };
            this.pieChart04.setOption(option);
        },
        areaChange(index, index2) {
            let activeIndex = this.areaData[index].activeIndex;
            if (index2 > activeIndex) {
                this.areaDown(index, index2);
            } else {
                this.areaUp(index, index2);
            }
        },
        areaUp(index, index2) {
            let activeIndex = this.areaData[index].activeIndex;
            if (activeIndex == 1) {
                return;
            }
            this.areaData[index].activeIndex = activeIndex - 1;
        },
        areaDown(index, index2) {
            let activeIndex = this.areaData[index].activeIndex;
            if (activeIndex == this.areaData[index].list.length - 2) {
                return;
            }
            this.areaData[index].activeIndex = activeIndex + 1;
        },
        initLineChart() {
            this.lineChart = this.$echarts.init(this.$refs['line-chart']);
            this.updateChart();
        },
        updateChart() {
            this.lineChart.setOption({
                color: ['#45CDFA'],
                tooltip: {
                    show: true, // 是否显示提示框
                    trigger: 'axis',
                },
                gird: {
                    // left: '10%',
                    right: '10%',
                    bottom:'10%',
                    top: '10%',
                    containLabel: true,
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
                    name: '用电量/kWH',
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
                        markLine: {
                            data: [
                                {
                                    type: 'average',
                                    name: '平均值',
                                    symbol: 'none',
                                    symbolSize: 0,
                                    lineStyle: {
                                        color: '#FFAB08',
                                    },
                                    label: {
                                        color: '#FFAB08',
                                        position: 'end',
                                        formatter: '平均值',
                                    },
                                },
                            ],
                        },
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
            });
        },
        initBarChart() {
            this.barChart = this.$echarts.init(this.$refs['bar-chart']);
            this.updateBarChart();
        },
        updateBarChart() {
            this.barChart.setOption({
                color: ['rgba(32, 100, 175,0.5)', '#F19F09', '#F4DF58'],
                tooltip: {
                    show: true, // 是否显示提示框
                    trigger: 'axis',
                },
                grid: {
                    left: '40',
                    right: '40',
                    bottom: '30',
                    top: '30',
                },
                legend: {
                    show: false,
                },
                tooltip: {
                    confine: true,
                    trigger: 'axis',
                    axisPointer: {
                        type: 'shadow',
                    },
                    textStyle: {
                        color: '#fff',
                        fontSize: 12,
                        lineHeight: 24,
                    },
                    padding: [5, 10],
                    backgroundColor: 'rgba(0, 0, 0, 0.50)',
                    formatter(params) {
                        // 根据条件修改
                        let unit = 'KWH';
                        let relVal = params[0].name + '月';
                        for (let i = 0; i < params.length; i++) {
                            if (i > 1) {
                                unit = '元';
                            }
                            if (params[i].seriesName) {
                                if (typeof params[i].color === 'string') {
                                    relVal += `<div style="display:flex;align-items:center"><div style="width: 13px;height: 5px; margin-right: 5px; background: ${params[i].color}"></div><div style="padding-right: 20px">${params[i].seriesName}</div>${params[i].value} ${unit}</div>`;
                                } else {
                                    relVal += `<div style="display:flex;align-items:center"><div style="width: 13px;height: 5px; margin-right: 5px; background: ${params[i].color.colorStops[0].color}"></div><div style="padding-right: 20px">${params[i].seriesName}</div>${params[i].value} ${unit}</div>`;
                                }
                            }
                        }
                        return relVal;
                    },
                },
                xAxis: {
                    type: 'category',
                    data: this.realAxisData,
                    axisLine: {
                        show: false,
                        lineStyle: {
                            color: 'rgba(255,255,255,0.45)',
                        },
                    },
                    axisLabel: {
                        color: '#fff',
                        fontSize: 12,
                    },
                    axisTick: {
                        show: false,
                    },
                },
                yAxis: [
                    {
                        type: 'value',
                        min: 0,

                        splitArea: {
                            show: false,
                        },
                        axisLine: {
                            show: true,
                            lineStyle: {
                                color: '#2666c9',
                                // type: 'dashed', // dotted 虚线
                            },
                        },
                        axisTick: {
                            show: false,
                        },
                        splitLine: {
                            lineStyle: {
                                color: '#3390EE',
                                // type: 'dashed', // dotted 虚线
                            },
                        },
                        axisLabel: {
                            color: '#fff',
                            fontSize: 12,
                        },
                    },
                    {
                        type: 'value',
                        axisLine: {
                            show: false,
                        },
                        axisTick: {
                            show: false,
                        },
                        splitLine: {
                            show: false,
                        },
                        axisLabel: {
                            formatter: '{value}', // 右侧Y轴文字显示
                            color: '#fff',
                            fontSize: 12,
                        },
                        splitArea: {
                            show: false,
                        },
                    },
                ],
                series: [
                    {
                        // 柱底圆片
                        name: '',
                        type: 'pictorialBar',
                        symbolSize: [16.1, 9], // 调整截面形状
                        z: 1,
                        symbolOffset: [0, 3],
                        itemStyle: {
                            color: 'rgba(32, 100, 175,0.5)',
                        },
                        data: this.realSeriesData,
                    },
                    {
                        name: '月度用电',
                        type: 'bar',
                        z: 2,
                        barWidth: 16,
                        barMinHeight: 10,
                        itemStyle: {
                            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                                { offset: 0, color: 'rgba(32, 100, 175, 0.3)' },
                                { offset: 1, color: 'rgba(32, 100, 175,0.5)' },
                            ]),
                        },
                        data: this.realSeriesData,
                    },
                    {
                        // 柱顶圆片
                        name: '',
                        type: 'pictorialBar',
                        symbolSize: [16, 9], // 调整截面形状
                        symbolOffset: [0, -4],
                        z: 3,
                        symbolPosition: 'end',
                        itemStyle: {
                            color: 'rgba(32, 100, 175,0.5)',
                        },
                        data: this.realSeriesData,
                    },
                    {
                        name: '尖值金额',
                        type: 'line',
                        yAxisIndex: 1, // 使用的 y 轴的 index，在单个图表实例中存在多个 y轴的时候有用quanmei
                        z: 4,
                        smooth: false, // 平滑曲线显示
                        symbol: 'circle', // 标记的图形为实心圆
                        symbolSize: 8, // 标记的大小
                        data: this.jianData,
                        itemStyle: { color: '#FF7F50FF' },
                        label: {
                            show: true,
                            position: 'top',
                            fontSize: 14,
                            color: '#fff',
                            textShadowColor: '#fff',
                            textShadowBlur: 1,
                            textShadowOffsetX: 0,
                            textShadowOffsetY: 0,
                        },
                    },
                    {
                        name: '峰值金额',
                        type: 'line',
                        yAxisIndex: 1, // 使用的 y 轴的 index，在单个图表实例中存在多个 y轴的时候有用quanmei
                        z: 4,
                        smooth: false, // 平滑曲线显示
                        symbol: 'circle', // 标记的图形为实心圆
                        symbolSize: 8, // 标记的大小
                        data: this.fengData,
                        itemStyle: { color: '#87CEFAFF' },
                        label: {
                            show: true,
                            position: 'top',
                            fontSize: 14,
                            color: '#fff',
                            textShadowColor: '#fff',
                            textShadowBlur: 1,
                            textShadowOffsetX: 0,
                            textShadowOffsetY: 0,
                        },
                    },
                    {
                        name: '平值金额',
                        type: 'line',
                        yAxisIndex: 1, // 使用的 y 轴的 index，在单个图表实例中存在多个 y轴的时候有用quanmei
                        z: 4,
                        smooth: false, // 平滑曲线显示
                        symbol: 'circle', // 标记的图形为实心圆
                        symbolSize: 8, // 标记的大小
                        data: this.pingData,
                        itemStyle: { color: '#87CEFAFF' },
                        label: {
                            show: true,
                            position: 'top',
                            fontSize: 14,
                            color: '#fff',
                            textShadowColor: '#fff',
                            textShadowBlur: 1,
                            textShadowOffsetX: 0,
                            textShadowOffsetY: 0,
                        },
                    },
                    {
                        name: '谷值金额',
                        type: 'line',
                        yAxisIndex: 1, // 使用的 y 轴的 index，在单个图表实例中存在多个 y轴的时候有用quanmei
                        z: 4,
                        smooth: false, // 平滑曲线显示
                        symbol: 'circle', // 标记的图形为实心圆
                        symbolSize: 8, // 标记的大小
                        data: this.guData,
                        itemStyle: { color: '#87CEFAFF' },
                        label: {
                            show: true,
                            position: 'top',
                            fontSize: 14,
                            color: '#fff',
                            textShadowColor: '#fff',
                            textShadowBlur: 1,
                            textShadowOffsetX: 0,
                            textShadowOffsetY: 0,
                        },
                    },
                ],
            });
        },
        resize() {
            this.pieChart01 = this.$echarts.init(this.$refs['pie-chart01']);
            this.pieChart02 = this.$echarts.init(this.$refs['pie-chart02']);
            this.pieChart03 = this.$echarts.init(this.$refs['pie-chart03']);
            this.pieChart04 = this.$echarts.init(this.$refs['pie-chart04']);
            this.lineChart = this.$echarts.init(this.$refs['line-chart']);
            this.barChart = this.$echarts.init(this.$refs['bar-chart']);
            this.pieChart01.resize();
            this.pieChart02.resize();
            this.pieChart03.resize();
            this.pieChart04.resize();
            this.lineChart.resize();
            this.barChart.resize();
        },
    },
    mounted() {
        this.initPieChart01();
        this.initPieChart02();
        this.initPieChart03();
        this.initPieChart04();
        this.initLineChart();
        this.initBarChart();
    },
};
</script>

<style lang="scss">
#app .large-screen.layout {
    .light {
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
        }
        .light-box {
            &.light-center {
                width: 875px;
                height: 330px;
                align-self: flex-end;
            }
            width: 483px;
            height: 100%;
            background-color: rgba(5, 25, 53, 0.6);
            border-radius: 6px;
            box-sizing: border-box;
            padding: 0 33px 0 20px;
            backdrop-filter: blur(4px);
            -webkit-backdrop-filter: blur(4px);
            //border: 1px solid rgba(255, 255, 255, 0.1);
            //box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);

            .light-device {
                width: 100%;
                height: 260px;
                flex-wrap: wrap;
                .device-card {
                    width: 50%;
                    height: 50%;
                    .device-icon {
                        width: 105px;
                        height: 85px;
                        margin-right: 17px;
                    }
                    .device-info {
                        text-align: center;
                        .device-title {
                            width: 100%;
                            font-size: 10px;
                            text-align: center;
                            font-weight: 400;
                            color: #ffffff;
                            line-height: 12px;
                            margin-bottom: 8px;
                        }
                        .device-value {
                            width: 100%;
                            font-size: 18.81px;
                            text-align: center;
                            font-weight: 400;
                            color: #00fcff;
                            line-height: 21px;
                            .value-unit {
                                display: inline-block;
                                margin-left: 5px;
                                color: #10e4e5;
                                font-size: 10.58px;
                            }
                        }
                    }
                }
            }
            .light-online {
                width: 100%;
                height: 260px;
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
            .light-rate {
                height: 240px;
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
                            //margin-bottom: 10px;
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
                            margin-bottom: -10px;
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
            .light-current {
                height: 240px;
            }
            .light-power {
                height: 265px;
            }
            .light-warning {
                height: 274px;
                .warning-table {
                    height: 100%;
                    overflow: hidden;
                    .warning-head {
                        height: 36px;
                        width: 100%;
                        .warning-td {
                            font-size: 10.73px;
                            font-weight: 400;
                            color: #00fcff;
                            text-align: center;
                            &:nth-child(1) {
                                width: 80px;
                            }
                            &:nth-child(2) {
                                width: calc(100% - 200px);
                                text-align: left;
                            }
                            &:nth-child(3) {
                                width: 100px;
                            }
                        }
                    }
                    .warning-body {
                        width: 100%;
                        height: calc(100% - 36px);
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
                    }
                    .warning-row {
                        height: 36px;
                        width: 100%;
                        background-color: rgba(27, 130, 183, 0.12);
                        &:nth-child(2n + 1) {
                            background-color: rgba(27, 130, 183, 0.22);
                        }
                        .warning-td {
                            font-size: 10.73px;
                            font-weight: 400;
                            color: #b9ccdf;
                            text-align: center;

                            .warning-tag {
                                width: 46px;
                                height: 20px;
                                line-height: 18px;
                                text-align: center;
                                background: #05547e;
                                border-radius: 3px;
                                font-size: 10.5px;
                                font-weight: 400;
                                color: #b9ccdf;
                                border: 1px solid #00b4ff;
                                box-sizing: border-box;
                            }

                            &:nth-child(1) {
                                width: 80px;
                            }
                            &:nth-child(2) {
                                width: calc(100% - 200px);
                                text-align: left;
                            }
                            &:nth-child(3) {
                                width: 100px;
                            }
                        }
                    }
                }
            }
            .light-area {
                width: 100%;
                height: 274px;
                justify-content: flex-start;
                overflow-x: auto;
                overflow-y: hidden;
                &::-webkit-scrollbar {
                    position: absolute;
                    top: 0;
                    left: 0;
                    height: 5px;
                    border-radius: 2.2px;
                    border: 0.5px solid #00e4ff;
                }
                &::-webkit-scrollbar-thumb {
                    height: 2px;
                    border-radius: 2.2px;
                    background: #64e7ff;
                }
                .area-box {
                    width: calc(100% / 3);
                    height: 100%;
                    flex-shrink: 0;
                    .area-top {
                        height: 39px;
                        .area-name {
                            width: 170px;
                            height: 24px;
                            background: linear-gradient(to right, rgba(54, 123, 201, 0) 0%, rgba(54, 123, 201, 0) 40%, rgba(54, 123, 201, 0.5) 50%, rgba(54, 123, 201, 0) 60%, rgba(54, 123, 201, 0) 100%);
                            text-align: center;
                            line-height: 24px;
                            color: #ffffff;
                            font-size: 13.5px;
                            font-weight: 400;
                        }
                    }
                    .area-main {
                        width: 100%;
                        height: 233px;
                        position: relative;
                        .area-bg {
                            position: absolute;
                            top: 45%;
                            left: 90px;
                            height: 200px;
                            transform: translate(0, -50%);
                        }
                        .area-img {
                            width: 74px;
                            height: 70px;
                            margin: 0 0 15px 15px;
                        }
                        .area-data {
                            width: 230px;
                            height: 140px;
                            position: relative;
                            overflow: hidden;
                            .data-list {
                                position: absolute;
                                right: 0;
                                top: 0;
                                transition: all 0.3s linear;
                                .data-option {
                                    justify-content: flex-end;
                                    margin-bottom: 23px;
                                    .option-value {
                                        width: 72px;
                                        height: 25px;
                                        background: linear-gradient(to right, rgba(0, 109, 237, 0) 0%, rgba(0, 109, 237, 0) 50%, rgba(0, 109, 237, 1) 100%);
                                        text-align: center;
                                        color: #ffffff;
                                        line-height: 25px;
                                        font-size: 14.45px;
                                        .value-unit {
                                            display: inline-block;
                                            margin-left: 2px;
                                            font-size: 10px;
                                            font-weight: 400;
                                            color: #d1d6df;
                                        }
                                    }
                                    /* #0679ff */
                                    .option-bar {
                                        width: 64px;
                                        height: 4px;
                                        background: linear-gradient(to right, rgba(6, 121, 255, 0) 0%, rgba(6, 121, 255, 0) 20%, rgba(6, 121, 255, 1) 100%);
                                        .bar-point {
                                            width: 6px;
                                            height: 6px;
                                            border-radius: 50%;
                                            background: #0679ff;
                                            transform: translate(50%, 0);
                                        }
                                        .option-point {
                                            width: 15px;
                                            height: 15px;
                                            border-radius: 50%;
                                            background: rgba(6, 121, 255, 0.2);
                                            display: flex;
                                            align-items: center;
                                            justify-content: center;
                                            .point-inner {
                                                width: 8px;
                                                height: 8px;
                                                border-radius: 50%;
                                                background: #0679ff;
                                            }
                                        }
                                    }
                                    .option-label {
                                        color: #ffffff;
                                        font-size: 12px;
                                        font-weight: 400;
                                        //margin-right: 5px;
                                        white-space: nowrap;
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
    }
}
</style>
