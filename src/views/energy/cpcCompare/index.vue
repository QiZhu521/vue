<template>
    <div class="common_page">
        <el-card class="main-card">
            <Title :titles="$t('index.energy.20250324-86')" />
            <el-form ref="queryForm" :inline="true" :model="bottomSearch">
                <el-form-item :label="$t('index.energy.20250324-10')" prop="date">
                    <el-date-picker v-model="bottomSearch.date" :picker-options="pickerOptions"
                        :end-placeholder="$t('index.time.20250324-03')" format="yyyy-MM-dd"
                        :range-separator="$t('index.time.20250324-04')"
                        :start-placeholder="$t('index.time.20250324-02')" type="daterange"
                        value-format="yyyy-MM-dd"></el-date-picker>
                </el-form-item>
                <el-form-item style="float: right">
                    <el-button icon="el-icon-search" size="mini" type="primary" @click="bottomSearchData">{{
                        $t('search') }}</el-button>
                    <el-button icon="el-icon-refresh" size="mini" @click="bottomResetFields">{{ $t('reset')
                        }}</el-button>
                </el-form-item>
            </el-form>
        </el-card>
        <el-card v-show="showEcharts">
            <div class="pr">
                <div class="center_chart">
                    <div ref="cpc_energy" style="width: 1200px; height: 426px" />
                </div>
            </div>
        </el-card>
    </div>
</template>

<script>
import { mapGetters } from 'vuex';
import * as echarts from 'echarts';
import Title from '../components/Title';
import { getCPC } from '../api/energy/workShopEnergy';

export default {
    name: 'workShopEnergy',
    components: {
        Title,
    },
    data() {
        return {
            bottomSearch: {
                date: null,
            },
            buildList: [],
            floorList: [],
            options: [],
            classifyList: [],
            typeList: [],
            deviceList: [],
            bottomOptions: [],
            showEcharts: true,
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
    mounted() { },
    methods: {
        bottomResetFields() {
            this.bottomSearch = {
                date: null,
            };
            this.showEcharts = false;
        },

        bottomSearchData() {
            if (this.bottomSearch.date) {
                this.getEnergyConsumptionContrast();
            } else {
                this.$message.warning('请选择时间');
            }
        },
        initEnergyConsumptionContrast() {
            this.showEcharts = true;
            this.$refs.cpc_energy.style.width = '100%';
            const myEcharts = echarts.init(this.$refs.cpc_energy);
            myEcharts.setOption(
                {
                    color: ['#3399FF'],
                    backgroundColor: '#fff',
                    tooltip: {
                        trigger: 'item',
                        formatter: ' {b} : {a} : {c}',
                    },
                    grid: {
                        left: '4%',
                        right: '4%',
                        bottom: '4%',
                        top: '4%',
                        containLabel: true,
                    },
                    xAxis: [
                        {
                            type: 'category',
                            data: this.workshopContrastX,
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
                                formatter: '{value}',
                            },
                        },
                    ],
                    series: this.workshopContrastY,
                },
                true
            );
        },
        getEnergyConsumptionContrast() {
            const obj = {
                beginDate: this.bottomSearch.date[0] || '',
                endDate: this.bottomSearch.date[1] || '',
            };
            // this.showEcharts = true
            getCPC(obj).then((response) => {
                console.log(response, '图表数据');
                this.workshopContrastX = [];
                this.workshopContrastY = [
                    {
                        name: 'coc',
                        type: 'line',
                        showSymbol: false,
                        smooth: true,
                        data: [],
                        areaStyle: {
                            opacity: 0.2,
                            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                                {
                                    offset: 1,
                                    color: 'rgba(51, 153, 255, 0.20)',
                                },
                                {
                                    offset: 0,
                                    color: 'rgba(51, 153, 255, 1)',
                                },
                            ]),
                        },
                    },
                ];
                response.data.map((item) => {
                    this.workshopContrastX.push(item.showDate);
                    this.workshopContrastY[0].data.push(item.cop);
                });
                console.log(this.workshopContrastX, this.workshopContrastY);
                this.initEnergyConsumptionContrast();
            });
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
    width: 100%;
    height: 431px;
    overflow: hidden;
    display: flex;

    .center_chart {
        flex: 1;
    }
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
