<template>
    <div class="common_page">
        <el-card class="main-card">
            <div class="card_top">
                <div class="card_title">能耗报表</div>
            </div>
            <el-form ref="queryForm" :inline="true" :model="searchData" label-width="68px" style="margin-bottom: -20px">
                <el-row>
                    <el-col :span="5.5">
                        <el-form-item label="设备名称" prop="classifyId">
                            <el-select v-model="searchData.classifyId" clearable filterable placeholder="请选择"
                                       style="width: 200px"
                                       @change="classifyIdChange"
                            >
                                <el-option v-for="item in classifyList" :key="item.deviceId" :label="item.deviceName"
                                           :value="item.deviceId"
                                />
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <div class="card_btn">
                        <el-button v-hasPermi="['energy:buildingMonitoring:query']" style="margin-left: 10px"
                                   :loading="buttonLoading" icon="el-icon-search" size="mini" type="primary"
                                   @click="search"
                        >搜索
                        </el-button>
                        <el-button :loading="buttonLoading" icon="el-icon-refresh" size="mini" @click="resetFields">
                            重置
                        </el-button>
                    </div>
                </el-row>
            </el-form>
        </el-card>
        <el-card class="main-card">
            <el-tabs v-model="searchData.compareType" @tab-click="handleClick">
                <el-tab-pane label="同比" name="0"></el-tab-pane>
                <el-tab-pane label="环比" name="1"></el-tab-pane>
            </el-tabs>
            <sysTable :columns="setTableColumns" :data="setTableData" :span-method="arraySpanMethod"
                      :total-page="pageTotal"
            ></sysTable>
        </el-card>
    </div>
</template>

<script>
import { listAllDeviceShort } from '@/api/iot/device';
import sysTable from '../components/SysTable';
import { energyComparisonOfTheSameCycle } from '@/views/energy/api/energy/energyStatistics';

export default {
    name: 'equipmentEnergy',
    components: {
        sysTable,
    },
    data() {
        return {
            searchData: {
                compareType: '0',
                deviceName: '',
                classifyId: '',
            },
            setTableData: [],
            pageTotal: 0,
            buildList: [],
            workShopList: [],
            dimensionList: [
                {
                    id: 1,
                    name: '日',
                },
                {
                    id: 2,
                    name: '月',
                },
                {
                    id: 3,
                    name: '年',
                },
            ],
            deviceList: [],
            classifyList: [],
            setTableColumns: [
                {
                    label: '能耗类型单位',
                    prop: 'deviceName',
                    minWidth: '180',
                    align: 'center',
                    fixed: 'left',
                    showOverflowTooltip: true,
                },
                {
                    label: '时间',
                    prop: 'equipmentConPrice',
                    width: '180',
                    align: 'center',
                    fixed: 'left',
                    showOverflowTooltip: true,
                },
            ],
            cackupCopyColums: [
                {
                    label: '能耗类型单位',
                    prop: 'deviceName',
                    minWidth: '180',
                    align: 'center',
                    fixed: 'left',
                    showOverflowTooltip: true,
                },
                {
                    label: '时间',
                    prop: 'equipmentConPrice',
                    width: '180',
                    align: 'center',
                    fixed: 'left',
                    showOverflowTooltip: true,
                },
            ],
            chartsLoading: false,
            choiceDate0: '',
            buttonLoading: false,
        };
    },
    mounted() {
        this.getAllDevice();
        // this.getPageList()
    },
    methods: {
        search() {
            if (!this.searchData.classifyId) {
                this.$message.error('请选择设备名称');
                return;
            }
            this.buttonLoading = true;
            this.getPageList();
        },
        handleClick() {
            this.buttonLoading = true;
            this.getPageList();
        },
        resetFields() {
            this.searchData.classifyId = null;
            this.searchData.deviceName = null;
        },
        classifyIdChange(val) {
            const obj = this.classifyList.find((item) => item.deviceId === val);
            this.searchData.deviceName = obj.deviceName;
        },
        getPageList() {
            const { deviceName, classifyId, compareType } = this.searchData;
            const objs = {
                deviceId: classifyId,
                deviceName,
                compareType,
            };
            energyComparisonOfTheSameCycle(objs)
                .then((res) => {
                    this.setTableColumns = JSON.parse(JSON.stringify(this.cackupCopyColums));
                    this.setTableData = [];
                    this.pageTotal = 0;
                    if (res.data && res.data.length > 0) {
                        const tableData = [];
                        res.data.map((item) => {
                            console.log("a")
                            // 截取年份和月份
                            const { year, month } = this.extractYearAndMonth(item.energyDateList[0].time);
                            const obj = {
                                deviceName: item.deviceName,
                                equipmentConPrice: compareType === '0' ? `${year}` : `${month}`,
                            };
                            // 使用最长数组的长度来确保所有数据列都创建
                            for (let i = 0; i < item.energyDateList.length; i++) {
                                const energyItem = item.energyDateList && item.energyDateList[i] ? item.energyDateList[i] : { totalValue: '-' };
                                obj['item' + i] = energyItem.totalValue;
                            }
                            tableData.push(obj);
                        });
                        const longestArray = res.data[0].energyDateList
                        // 使用最长数组来创建表头
                        if (compareType === '0') {
                            longestArray.map((ite, inx) => {
                                const objsData = {
                                    label: inx + 1 + '月',
                                    prop: 'item' + inx,
                                    width: '100',
                                    align: 'center',
                                    showOverflowTooltip: true,
                                };
                                this.setTableColumns.push(objsData);
                            });
                        } else {
                            longestArray.map((ite, inx) => {
                                const objsData = {
                                    label: inx + 1 + '日',
                                    prop: 'item' + inx,
                                    width: '100',
                                    align: 'center',
                                    showOverflowTooltip: true,
                                };
                                this.setTableColumns.push(objsData);
                            });
                        }
                        this.setTableData = tableData || [];
                        this.pageTotal = tableData.length || 0;
                        this.buttonLoading = false;
                        console.log('处理后的数据', tableData, this.setTableColumns);
                    } else {
                        this.buttonLoading = false;
                        this.$message({
                            type: 'info',
                            message: '暂无数据',
                        });
                    }
                })
                .catch((error) => {
                    this.buttonLoading = false;
                });
        },
        // 截取年份和月份的辅助方法
        extractYearAndMonth(timeString) {
            if (!timeString) return { year: '', month: '' };

            // 处理格式为 "2025-02-01 00:00:00.0" 的日期时间字符串
            const datePart = timeString.split(' ')[0]; // 提取日期部分 "2025-02-01"
            const parts = datePart.split('-'); // 分割年月日

            if (parts.length >= 2) {
                return {
                    year: parts[0],
                    month: parts[1].padStart(2, '0'), // 确保月份是两位数
                };
            } else if (parts.length === 1) {
                return {
                    year: parts[0],
                    month: '',
                };
            }

            return { year: '', month: '' };
        },
        /**查询所有设备 */
        getAllDevice() {
            listAllDeviceShort().then((response) => {
                this.classifyList = response.rows || [];
            });
        },

        getbuildingList() {
            getbuildingList().then((res) => {
                this.buildList = res.data || [];
            });
        },
        buildChange(val) {
            this.workShopList = [];
            this.deviceList = [];
            if (val) {
                this.getWorkShopList(val);
            }
        },
        dateTypeChange() {
            this.searchData.date = '';
        },
        arraySpanMethod({ row, column, rowIndex, columnIndex }) {
            if (columnIndex === 0) {
                if (rowIndex % 2 === 0) {
                    return {
                        rowspan: 2,
                        colspan: 1,
                    };
                } else {
                    return {
                        rowspan: 0,
                        colspan: 0,
                    };
                }
            }
        },
    },
};
</script>

<style lang="scss" scoped>
// @import '~@/assets/styles/element-variables.scss';
$--color-primary: #1890ff;
.common_page {
    height: 100%;
    width: 100%;
}

.main_content {
    padding: 6px;
}

.page_content {
    padding: 0 20px;

    .page_content_head {
        display: flex;
        padding: 16px;

        .right_echat {
            height: 246px;
            width: 460px;
            padding-left: 20px;
            border-left: 1px solid rgba(0, 0, 0, 0.08);
        }

        .left_echat {
            flex: 1;
        }
    }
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

::v-deep.el-radio-group {
    .el-radio-button {
        .el-radio-button__inner {
            padding: 10px 12px;
            color: #666666;
            font-size: 14px;
        }
    }

    .is-active {
        .el-radio-button__inner {
            background: #fff;
            color: $--color-primary;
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
