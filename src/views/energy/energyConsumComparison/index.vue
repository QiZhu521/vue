<template>
    <div class="common_page">
        <el-card style="margin-bottom: 20px">
            <Title titles="能耗对比"/>
            <el-form ref="queryForm" :model="bottomSearch" label-width="auto">
                <el-row :gutter="20">
                    <el-col :span="4">
                        <el-form-item label="区域" prop="buildingId">
                            <treeselect
                                v-model="bottomSearch.buildingId"
                                :clearable="false"
                                z-index="99"
                                :append-to-body="true"
                                :options="buildingOptions"
                                :normalizer="normalizer"
                                :show-count="true"
                                placeholder="选择区域"
                                @input="buildingChange"
                            >
                                <!-- 自定义选项标签 -->
                                <template #option-label="{ node, labelClassName }">
                                    <el-tooltip
                                        style="z-index: 99999"
                                        :content="node.label"
                                        placement="top-start"
                                        effect="dark"
                                    >
                                        <span :class="labelClassName">{{ node.label }}</span>
                                    </el-tooltip>
                                </template>
                            </treeselect>
                        </el-form-item>
                    </el-col>
                    <el-col :span="4">
                        <el-form-item label="设备" prop="deviceId">
                            <el-select v-model="bottomSearch.deviceId" placeholder="请选择">
                                <el-option
                                    v-for="item in deviceList"
                                    :key="item.deviceId"
                                    :label="item.deviceName"
                                    :value="item.deviceId">
                                </el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="4">
                        <el-form-item label="能耗分类" prop="classify">
                            <!-- @change="classifyChange" 暂时去掉 -->
                            <el-select v-model="bottomList.classify" clearable placeholder="请选择">
                                <el-option
                                    v-for="item in dict.type.energy_type"
                                    :key="item.value"
                                    :label="item.label"
                                    :value="item.value"
                                />
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="6">
                        <el-form-item label="选择时间" prop="date">
                            <el-date-picker
                                v-model="bottomSearch.date"
                                :disabled="dataList.length > 0 && bottomSearch.date.length > 0"
                                :picker-options="pickerOptions"
                                end-placeholder="结束日期"
                                format="yyyy-MM-dd"
                                range-separator="至"
                                start-placeholder="开始日期"
                                type="daterange"
                                value-format="yyyy-MM-dd"
                            ></el-date-picker>
                        </el-form-item>
                    </el-col>

<!--                    <el-col :span="4">-->
<!--                        <el-form-item label="分析单位" prop="radio">-->
<!--                            <el-radio-group v-model="bottomSearch.unit" class="radio_group" @change="bottomResetFields">-->
<!--                                <el-radio :label="1">万元</el-radio>-->
<!--                                <el-radio :label="0">默认单位</el-radio>-->
<!--                            </el-radio-group>-->
<!--                        </el-form-item>-->
<!--                    </el-col>-->
                </el-row>
                <el-form-item style="float: right">
                    <el-button icon="el-icon-refresh" size="mini" @click="bottomResetFields">重置</el-button>
                    <el-button icon="el-icon-plus" plain size="mini" type="primary" @click="addList">新增</el-button>
                </el-form-item>
            </el-form>
        </el-card>
        <el-card>
            <div class="searchType mb20">
                <div v-for="(item, index) in dataList" :key="index" class="searchType_child">
                    <span class="searchType_child_name">{{ item.name }}</span>
                    <i class="el-icon-close" @click="delThis(index)"></i>
                </div>
            </div>
            <div class="pr" style="width: 100%; height: 431px">
                <div ref="energy_consumption_contrast" style="width: 100%; height: 426px"/>
            </div>
        </el-card>
    </div>
</template>

<script>
import { mapGetters } from 'vuex';
import * as echarts from 'echarts';
import Title from '../components/Title';
import '@riophae/vue-treeselect/dist/vue-treeselect.css';
import { workshopContrast } from '../api/energy/workShopEnergy';
import {findBindDeviceByBuildingId} from  '@/views/energy/api/energy/deviceAreaBinding'
import Treeselect from '@riophae/vue-treeselect';
import { buildingAll } from '@/views/community/api/communityBuilding';
import { energyCostStatisticsTimeWindows } from '@/views/energy/api/energy/energyStatistics';
import { listAllDeviceShort } from '@/api/iot/device';

export default {
    name: 'WorkShopEnergy',
    dicts: ['energy_type'],
    components: {
        Treeselect,
        Title,
    },
    data() {
        return {
            dataList: [],
            chartX: [],
            bottomList: {
                buildingId: '',
                workshopId: '',
                classify: '',
                floorId: '',
                type: '',
                name: '',
                deviceId: '',
            },
            // 楼栋树选项
            buildingOptions: [],
            bottomSearch: {
                list: [],
                date: null,
                unit: 0,
                deviceId: null,
            },
            buildList: [],
            floorList: [],
            options: [],
            classifyList: [],
            typeList: [],
            deviceList: [],
            bottomOptions: [],
            monthData: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
            weekData: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'],
            pickerOptions: {
                onPick: (time) => {
                    if (time.minDate && !time.maxDate) {
                        this.timeOptionRange = time.minDate;
                    }
                    if (time.maxDate) {
                        this.timeOptionRange = null;
                    }
                },
                disabledDate: (time) => {
                    const timeOptionRange = this.timeOptionRange;
                    if (timeOptionRange) {
                        return time.getTime() <= timeOptionRange.getTime();
                    }
                    return false;
                },
            },
        };
    },
    computed: {
        ...mapGetters(['theme']),
        cssVars() {
            return {
                '--color': this.theme,
            };
        },
    },
    mounted() {
        this.init();
    },
    methods: {
        buildingChange(val){
            this.bottomSearch.deviceId = null;
            this.deviceList = [];
            console.log("buildingChange", val);
            if( val){
                findBindDeviceByBuildingId(val).then(res =>{
                    this.deviceList = res.data;
                })
            }
        },
        deviceChange(val) {
            console.log('change', val);
            if (val || val === '') {
                this.bottomSearch.deviceName = '';
            } else {
                const obj = this.deviceList.find((item) => item.deviceId === val);
                this.bottomSearch.deviceName = obj.deviceName;
            }
        },
        getDeviceName(deviceId){
            const obj = this.deviceList.find((item) => item.deviceId === deviceId);
            return obj.deviceName;
        },
        async init() {
            await this.getBuildingData();
        },
        async getMediumData() {
            if (this.bottomSearch.date && this.bottomSearch.list.length > 0) {
            } else if (!this.bottomSearch.date) {
                this.$message.warning('请选择时间');
                return;
            }
            if (this.bottomList.classify === '' || !this.bottomList.classify) {
                this.$message.warning('请选择对比项');
                return;
            }
            // this.resetMediumData();
            const param = {
                ...this.bottomSearch,
                dateType: 'day',
                energyTypeList: [this.bottomList.classify],
                begin: this.bottomSearch.date[0],
                end: this.bottomSearch.date[1],
            };
            console.log('param', param);
            const res = await energyCostStatisticsTimeWindows(param);
            const map = res.data;
            const keys = Object.keys(map);
            let longestArray = [];
            let maxLength = 0;
            keys.forEach((key, index) => {
                const data = map[key];
                const obj = {
                    name: this.bottomSearch.deviceId ? this.getDeviceName(this.bottomSearch.deviceId) + '-' + key : key,
                    type: 'line',
                    data: data.map(item => item.totalAmount),
                };
                // this.mediumCostN.push(key);
                this.dataList.push({
                    name: this.bottomSearch.deviceId ? this.getDeviceName(this.bottomSearch.deviceId) + '-' + key : key,
                    series: obj,
                });
                // this.seriesList.push(obj);
                // this.mediumCostY.push(obj);
                if (data.length > maxLength) {
                    maxLength = data.length;
                    longestArray = data;
                }

                // this.mediumCostL.push({
                //   name: key,
                //   value: data.reduce((sum, item) => sum + Number(item.totalValue), 0),
                // });
            });
            this.chartX = longestArray.map(item => this.getFormatData(item.time));
            // this.initMediumCost();
            this.$nextTick(() => {
                this.initEnergyConsumptionContrast();
            });
            console.log('this.costStatisticsL', this.costStatisticsL);
        },
        getFormatData(time) {
            // 假设 time 是完整日期，提取日部分
            const date = new Date(time);
            return `${date.getDate()}日`;
        },
        async getBuildingData() {
            return buildingAll().then(res => {
                this.buildingOptions = this.handleTree(res.data, 'buildingId');
                console.log('buildingOptions', this.buildingOptions);
            });
        },
        /** 转换楼栋数据结构 */
        normalizer(node) {
            if (node.children && !node.children.length) {
                delete node.children;
            }
            return {
                id: node.buildingId,
                label: node.buildingName,
                children: node.children,
            };
        },
        bottomResetFields() {
            this.chartX = [];
            this.dataList = [];
            this.bottomSearch = {
                buildingId: null,
                deviceId: null,
                classify: null,
                date: null,
                unit: 0,
            };
        },

        initEnergyConsumptionContrast() {
            const myEcharts = echarts.init(this.$refs.energy_consumption_contrast);
            myEcharts.setOption(
                {
                    color: ['#6696f7', '#66daac', '#5e7091'],
                    backgroundColor: 'rgba(255, 255, 255, 0.18)',
                    title: {
                        text: `单位:${this.bottomSearch.unit == 1 ? '万元' : '默认'}`,
                        left: '50',
                        top: '10',
                        textStyle: {
                            color: '#303133',
                            fontSize: '18px',
                        },
                    },
                    tooltip: {
                        trigger: 'axis',
                        axisPointer: {
                            type: 'shadow',
                        },
                    },
                    legend: {
                        data: this.dataList.map(item => item.name),
                        y: 'bottom',
                        padding: [0, 0, 5, 0],
                        itemWidth: 10,
                        itemHeight: 10,
                        textStyle: {
                            color: '#606266',
                            fontSize: '12px',
                        },
                    },
                    grid: {
                        left: '3%',
                        right: '4%',
                        bottom: '10%',
                        containLabel: true,
                    },
                    xAxis: [
                        {
                            type: 'category',
                            data: this.chartX,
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
                            axisLabel: {
                                textStyle: {
                                    color: '#606266',
                                    fontSize: '12px',
                                },
                            },
                        },
                    ],
                    series: this.dataList.map(item => item.series),
                },
                true,
            );
        },
        getEnergyConsumptionContrast() {
            const obj = {
                workshopStatistics: this.bottomSearch.list,
                buildingId: this.bottomSearch.buildingId,
                begin: this.bottomSearch.date[0] || '',
                end: this.bottomSearch.date[1] || '',
                unit: this.bottomSearch.unit,
            };
            workshopContrast(obj).then((response) => {
                const res = response.data.map;
                this.workshopContrastL = Object.keys(res);
                this.workshopContrastX = [];
                this.workshopContrastY = [];
                for (const i in res) {
                    console.log(i, 'i');
                    const objs = {
                        name: i,
                        type: 'line',
                        barWidth: '25%',
                        data: [],
                    };
                    res[i].map((item) => {
                        this.workshopContrastX.push(item.date.slice(5));
                        objs.data.push(item.number);
                    });
                    this.workshopContrastY.push(objs);
                }
                this.workshopContrastX = [...new Set(this.workshopContrastX)];
                this.initEnergyConsumptionContrast();
            });
        },
        addList() {
            if (this.bottomSearch.list.length < 3) {
                // this.bottomList.name = floorName + (floorName? '-' : '') + workshopName + (workshopName? '-' : '') + classifyName + (classifyName? '-' : '') + deviceName
                // this.bottomList.name = (floorName ? floorName : '' ) + (workshopName + '-' ? workshopName + '-' : '') + (classifyName + '-'?classifyName + '-':'') + deviceName
                this.getMediumData();
            } else if (this.bottomSearch.list.length == 3) {
                this.$message.error('最多存在三条');
            }
        },
        delThis(index) {
            this.bottomSearch.list.splice(index, 1);
            if (this.bottomSearch.list.length > 0) {
                this.bottomSearchData();
            }
        },
    },
};
</script>

<style lang="scss" scoped>
.main_content {
    width: 100%;
    height: 100%;
    overflow: auto;
    padding: 6px;
}

.top_search {
    height: 50px;
    background: #fff;
    width: 100%;
    padding-top: 7px;
    // display: flex;
}

.search-filter-box {
    padding-right: 20px;
}

.btn_operation_wrapper {
    ::v-deep.search_btn:hover {
        background: rgba(40, 169, 236, 0.6) !important;
        color: #fff;
        border-color: #fff;
    }
}

.top_content {
    width: 100%;
    display: flex;
    flex-wrap: wrap;
    margin-bottom: 20px;
}

.pr {
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 2px 2px 2px 2px rgba(0, 0, 0, 0.1);
}

.change_date {
    right: 3px;
    top: 0px;
    border-color: var(--color) !important;

    .el-button {
        width: 46px;
        height: 22px;
        line-height: 22px;
        border-color: var(--color) !important;
    }

    .date_active {
        background: var(--color) !important;
        color: #fff;
    }
}

.searchType {
    display: flex;
    align-items: center;
    margin-top: 10px;

    .searchType_child {
        display: flex;
        align-items: center;
        margin-right: 20px;
        padding: 3px 5px;
        border-radius: 10px;
        background: rgba(0, 0, 0, 0.1);

        .searchType_child_name {
            font-size: 12px;
            line-height: 20px;
            color: #606266;
            margin-right: 8px;
        }

        .iconfont {
            cursor: pointer;
            color: #606266;
            font-size: 16px;
        }
    }
}

::v-deep.el-form {
    .el-form-item {
        .el-form-item__content {
            line-height: 32px;
        }
    }
}
</style>
