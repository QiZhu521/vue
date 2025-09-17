<template>
  <div class="common_page" @resize="$resize">
    <el-card style="margin-bottom: 5px">
      <div class="card_top">
        <div class="card_title">设备能源搜索</div>
        <div class="card_btn"></div>
      </div>
      <el-form ref="queryForm" :model="searchData" label-width="auto" style="margin-bottom: -20px">
        <el-row :gutter="20">
          <el-col :span="5">
            <el-form-item label="区域" prop="buildingId">
              <treeselect v-model="searchData.buildingId" :clearable="false" z-index="99" :append-to-body="true"
                :options="buildingOptions" :normalizer="normalizer" :show-count="true" :limit="4"
                          @input="buildingChange" placeholder="选择区域" >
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
          <el-col :span="5">
            <el-form-item label="设备名称" prop="deviceId">
                <el-select v-model="searchData.deviceId" placeholder="请选择">
                    <el-option
                        v-for="item in deviceList"
                        :key="item.deviceId"
                        :label="item.deviceName"
                        :value="item.deviceId">
                    </el-option>
                </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="5">
            <el-form-item label="日期维度" prop="dateType">
              <el-select v-model="searchData.dateType" clearable placeholder="请选择" style="width: 200px"
                @change="dateTypeChange">
                <el-option v-for="item in dimensionList" :key="item.id" :label="item.name" :value="item.id" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="5">
            <el-form-item label="时间" prop="date">
              <!-- :picker-options="pickerOptions" -->
              <div>
                <el-date-picker v-model="searchData.date" end-placeholder="结束日期" format="yyyy-MM-dd" range-separator="至"
                  start-placeholder="开始日期" style="width: 225px" type="daterange" value-format="yyyy-MM-dd"
                  @change="dateChange">
                    :clearable="false"
                </el-date-picker>
              </div>
            </el-form-item>
          </el-col>
          <el-col :span="4">
            <el-button v-hasPermi="['energy:equimentEnergy:query']" :loading="buttonLoading" icon="el-icon-search"
              size="mini" type="primary" @click="getList">搜索
            </el-button>
            <el-button v-hasPermi="['energy:equimentEnergy:query']" :loading="buttonLoading" icon="el-icon-refresh"
              size="mini" @click="resetFields">重置
            </el-button>
            <!--            <el-tooltip class="item" effect="dark" :content="isExpansion ? '隐藏' : '展开'" placement="top">-->
            <!--              <el-button-->
            <!--                size="mini"-->
            <!--                circle-->
            <!--                :icon="isExpansion ? 'el-icon-arrow-up' : 'el-icon-arrow-down'"-->
            <!--                @click="changeExpansion"-->
            <!--              />-->
            <!--            </el-tooltip>-->
          </el-col>
          <!--          <template v-if="isExpansion">-->
          <!--&lt;!&ndash;            <el-col :span="5">&ndash;&gt;-->
          <!--&lt;!&ndash;              <el-form-item label="能耗分类" prop="dataType">&ndash;&gt;-->
          <!--&lt;!&ndash;                <el-select v-model="searchData.dataType" clearable placeholder="请选择" style="width: 200px">&ndash;&gt;-->
          <!--&lt;!&ndash;                  <el-option&ndash;&gt;-->
          <!--&lt;!&ndash;                    v-for="item in dict.type.energy_type"&ndash;&gt;-->
          <!--&lt;!&ndash;                    :key="item.value"&ndash;&gt;-->
          <!--&lt;!&ndash;                    :label="item.label"&ndash;&gt;-->
          <!--&lt;!&ndash;                    :value="item.value"&ndash;&gt;-->
          <!--&lt;!&ndash;                  />&ndash;&gt;-->
          <!--&lt;!&ndash;                </el-select>&ndash;&gt;-->
          <!--&lt;!&ndash;              </el-form-item>&ndash;&gt;-->
          <!--&lt;!&ndash;            </el-col>&ndash;&gt;-->

          <!--           -->
          <!--          </template>-->
        </el-row>

      </el-form>
    </el-card>
    <div style="margin: 20px">
      <el-row :gutter="20">
        <el-col :span="14">
          <el-card class="main-card" :style="{ height: '300px' }">
            <div class="card-title">能源介质总费用(元)</div>
            <div v-loading="chartsLoading" class="page_content_head">
              <div ref="bar_chart_equipment" style="width: 100%; height: 250px" />
            </div>
          </el-card>
        </el-col>
        <el-col :span="10">
          <el-card class="main-card" :style="{ height: '300px' }">
            <div v-loading="chartsLoading" class="page_content_head">
              <div ref="pie_chart_equipment" style="width: 100%; height: 246px" />
            </div>
          </el-card>
        </el-col>
      </el-row>
    </div>
    <el-card class="main-card">
      <div class="mb20 flex-between">
        <div></div>
        <el-tooltip :loading="buttonLoading" class="item" effect="dark" content="导出" placement="top"
          style="margin-right: 10px">
          <el-button v-hasPermi="['energy:equimentEnergy:export']" size="mini" circle icon="el-icon-download"
            @click="handleExport" />
        </el-tooltip>
      </div>
      <div class="page_content_bottom">
        <sysTable :columns="setTableColumns" :curr-page="searchData.pageNum" :data="setTableData"
          :page-size="searchData.pageSize" :total-page="pageTotal" @currentChange="currentChange"
          @sizeChange="sizeChange">
          <template #time="scope">
            <span v-if="searchData.dateType === 'hour'">{{ parseTime(scope.scope.row.time, '{y}-{m}-{d} {h}') }}</span>
            <span v-if="searchData.dateType === 'day'">{{ parseTime(scope.scope.row.time, '{y}-{m}-{d}') }}</span>
            <span v-if="searchData.dateType === 'month'">{{ parseTime(scope.scope.row.time, '{y}-{m}') }}</span>
          </template>
        </sysTable>
      </div>
    </el-card>
  </div>
</template>

<script>
import { mapGetters } from 'vuex';
import * as echarts from 'echarts';
import sysTable from '../components/SysTable';
import Treeselect from '@riophae/vue-treeselect';
import { buildingAll } from '@/views/community/api/communityBuilding';
import '@riophae/vue-treeselect/dist/vue-treeselect.css';
import {
  energyCostStatisticsTimeWindows,
  energyCountAllStatisticsTimeWindow,
  exportEnergyDeviceHistory
} from '@/views/energy/api/energy/energyStatistics';
import {findBindDeviceByBuildingId} from  '@/views/energy/api/energy/deviceAreaBinding'
import { blobValidate, parseTime } from "@/utils/yanfan";
import { Loading, Message } from "element-ui";

export default {
  dicts: ['energy_region_type', 'energy_type'],
  name: 'EquipmentEnergy',
  components: {
    Treeselect,
    sysTable,
  },
  data() {
    return {
      searchData: {
        buildingId: null,
        workshopIds: null,
        floor: null,
        deviceIds: null,
        dataType: null,
        deviceId: null,
        unit: 1,
        date: [],
        dateType: 'month',
        pageSize: 10,
        pageNum: 1,
        dates: null,
      },
      // 楼栋树选项
      buildingOptions: [],
      setTableData: [],
      pageTotal: 0,
      buildList: [],
      floorList: [],
      workShopList: [],
      mediumCostN: [],
      mediumCostX: [],
      mediumCostY: [],
      mediumCostL: [],
      dimensionList: [
        {
          id: 'hour',
          name: '时',
        },
        {
          id: 'day',
          name: '日',
        },
        {
          id: 'month',
          name: '月',
        },
      ],
      deviceList: [],
      classifyList: [],
      setTableColumns: [
        {
          label: '设备名称',
          prop: 'deviceName',
          align: 'center',
          fixed: 'left',
          showOverflowTooltip: true,
        },
        {
          label: '设备编号',
          prop: 'serialNumber',
          align: 'center',
          fixed: 'left',
          showOverflowTooltip: true,
        },
        {
          label: '能源类型',
          prop: 'energyTypeStr',
          align: 'center',
          fixed: 'left',
          showOverflowTooltip: true,
        },
        {
          label: '点位标识',
          prop: 'identity',
          align: 'center',
        },
        {
          label: '总费用',
          prop: 'totalAmount',
          align: 'center',
          showOverflowTooltip: true,
        },
        {
          label: '总用量',
          prop: 'totalValue',
          align: 'center',
          showOverflowTooltip: true,
        },
        {
          label: '时间',
          prop: 'time',
          align: 'center',
          fixed: 'right',
          showOverflowTooltip: true,
        },
      ],
      pieEquipentL: [],
      pieEquipentY: [],
      barEquipentX: [],
      barEquipentY: [],
      chartsLoading: false,
      choiceDate0: '',
      dateComponentType: 'daterange', // daterange年月日， monthrange月
      pickerOptions: {
        // 设置不能选择的日期
        onPick: ({ maxDate, minDate }) => {
          this.choiceDate0 = minDate.getTime();
          if (maxDate) {
            this.choiceDate0 = '';
          }
        },
        disabledDate: (time) => {
          const choiceDateTime = new Date(this.choiceDate0).getTime();
          const minTime = new Date(choiceDateTime).setMonth(new Date(choiceDateTime).getMonth() - 1) + 24 * 60 * 60 * 1000;
          const maxTime = new Date(choiceDateTime).setMonth(new Date(choiceDateTime).getMonth() + 1) - 24 * 60 * 60 * 1000;
          const min = minTime;
          const newDate = new Date(new Date().toLocaleDateString()).getTime() + 24 * 60 * 60 * 1000 - 1;
          const max = newDate <= maxTime ? newDate : maxTime;
          // 如果已经选中一个日期 则 返回 该日期前后一个月时间可选
          if (this.choiceDate0) {
            return time.getTime() < min || time.getTime() > max;
          }
          // 若一个日期也没选中 则 返回 当前日期以前日期可选
          return time.getTime() > newDate;
        },
      },
      buttonLoading: false,
      isExpansion: false,
      barChart: null,
      pieChart: null,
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
    parseTime,
    async init() {
      await this.getBuildingData();
      // if (this.buildingOptions.length > 0) {
      //   this.searchData.buildingId = this.buildingOptions[0].buildingId;
      const yearMonth = new Date().toISOString().slice(0, 7);
      this.monthChange(yearMonth);
      //   this.getPageList();
      this.getList();
      // }
    },
      buildingChange(val){
        this.deviceList = [];
        this.searchData.deviceId = null;
        console.log("buildingChange", val);
        if( val){
            findBindDeviceByBuildingId(val).then(res =>{
                this.deviceList = res.data;
            })
        }

      },
    getList() {
      console.log("this.searchData.date", this.searchData.date)
      if (this.searchData.date.length === 0) {
        this.$message.error('请选择时间');
        return;
      }
      this.getPageList();
      this.getPageCharts();
    },
    getPageList() {
      energyCountAllStatisticsTimeWindow(this.searchData).then((res) => {
        this.setTableData = res.rows;
        this.pageTotal = res.total || 0;
      });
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
    monthChange(val) {
      console.log(val);
      // 获取指定月份的第一天
      const year = parseInt(val.split('-')[0]);
      const month = parseInt(val.split('-')[1]);

      // 创建下一个月的第一天，然后减去一天得到当前月的最后一天
      const lastDay = new Date(year, month, 0); // 0 表示上一个月的最后一天

      // 格式化为 YYYY-MM-DD 格式
      const formattedLastDay = `${lastDay.getFullYear()}-${(lastDay.getMonth() + 1).toString().padStart(2, '0')}-${lastDay.getDate().toString().padStart(2, '0')}`;

      this.searchData.date = [val + '-01', formattedLastDay];
      this.searchData.begin = val + '-01';
      this.searchData.end = formattedLastDay;

      return {
        begin: val + '-01',
        end: formattedLastDay,
      };
    },

    async getMediumPieData() {
      this.resetMediumData();
      const param = {
        ...this.searchData,
        energy: null,
        energyTypeList: [1, 2, 3, 4, 5, 6, 7],
      };
      const res = await energyCostStatisticsTimeWindows(param);
      const map = res.data;
      const keys = Object.keys(map);
      let longestArray = [];
      let maxLength = 0;
      keys.forEach((key, index) => {
        const data = map[key];
        const obj = {
          name: key,
          type: 'line',
          // data: data.map(item => item.totalAmount),
          data: this.energyData(data, this.searchData.dateType),
        };
        this.mediumCostN.push(key);
        this.mediumCostY.push(obj);
        if (data.length > maxLength) {
          maxLength = data.length;
          longestArray = data;
        }

        this.mediumCostL.push({
          name: key,
          value: data.reduce((sum, item) => sum + Number(item.totalAmount), 0),
        });
      });
      this.mediumCostX = this.getFormatData(this.searchData.dateType);
      // this.initMediumCost();
      // this.initMediumCostCost();
      this.initPieEquipment();
      this.initBarEquipment();
      console.log('this.costStatisticsL', this.costStatisticsL);
    },
    //数据整理
    energyData(data, timeType) {
      let completeData = [];

      if (timeType === 'hour') {
        // 确保有24小时的数据
        for (let i = 0; i < 24; i++) {
          const hourData = data.find(item => {
            const date = new Date(item.time);
            return date.getHours() === i;
          });

          if (hourData === undefined) {
            completeData.push(0);
          } else {
            // 处理不同的数据结构
            const amount = hourData.totalAmount;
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
          const dayData = data.find(item => {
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
        data.forEach(item => {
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
    getFormatData(Sjldradio) {
      if (Sjldradio == 'hour') {
        return Array.from({ length: 24 }, (_, i) => `${i.toString().padStart(2, '0')}时`);
      } else if (Sjldradio == 'day') {
        return Array.from({ length: 31 }, (_, i) => `${(i + 1).toString().padStart(2, '0')}日`);
      } else if (Sjldradio == 'month') {
        return ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'];
      }
    },
    resetMediumData() {
      this.mediumCostN = [];
      this.mediumCostX = [];
      this.mediumCostY = [];
      this.mediumCostL = [];
    },

    resetFields() {
      this.searchData = {
        unit: 1,
        buildingId: null,
        workshopIds: null,
        deviceIds: null,
        dataType: null,
        deviceId: null,
        date: [],
        dateType: 'month',
        pageSize: 10,
        pageNum: 1,
      };
        const yearMonth = new Date().toISOString().slice(0, 7);
        this.monthChange(yearMonth);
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
    /** 收起展开操作按钮操作 */
    changeExpansion() {
      this.isExpansion = !this.isExpansion;
    },
    async getPageCharts() {
      this.chartsLoading = true;
      await this.getMediumPieData();
      this.chartsLoading = false;
    },

    initBarEquipment() {
      const myEcharts = echarts.init(this.$refs.bar_chart_equipment);
      myEcharts.setOption({
        color: ['#5e90f6', '#5ed8a7', '#5e7091', '#f5bc2e'],
        backgroundColor: '#fff',
        tooltip: {
          trigger: 'item',
          formatter: ' {b} : {a} : {c}',
        },
        legend: {
          data: this.mediumCostN,
          orient: 'vertical', // 设置为垂直排列
          right: '3%', // 将图例放置在右侧
          top: '10%', // 垂直居中对齐
          padding: [0, 0, 15, 0],
          itemWidth: 10,
          itemHeight: 10,
          icon: 'circle',
          textStyle: {
            color: '#606266',
            fontSize: '12px',
          },
        },
        grid: {
          left: '3%',
          right: '10%',
          bottom: '20%',
          containLabel: true,
        },
        xAxis: [
          {
            type: 'category',
            data: this.mediumCostX,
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
            splitLine: {
              //网格线
              lineStyle: {
                type: 'dashed', //设置网格线类型 dotted：虚线   solid:实线
              },
              show: false, //隐藏或显示
            },
          },
        ],
        series: this.mediumCostY,
      });
      this.charts2 = false;
    },
    initPieEquipment() {
      this.pieChart = echarts.init(this.$refs.pie_chart_equipment);
      this.pieChart.setOption(
        {
          color: ['#1890FF', '#91CB74', '#FAC858', '#EE6666', '#73C0DE', '#3CA272', '#FC8452', '#9A60B4', '#ea7ccc'],
          backgroundColor: '#fff',
          tooltip: {
            trigger: 'item',
            formatter: '{b} : {c} ({d}%)',
          },
          legend: {
            data: this.mediumCostN,
            orient: 'vertical', // 设置为垂直排列
            right: '3%', // 将图例放置在右侧
            top: '10%', // 垂直居中对齐
            padding: [0, 0, 15, 0],
            // bottom: 20,
            // padding: [0, 40, 5, 0],
            itemWidth: 10,
            icon: 'circle',
            type: 'scroll',
            itemHeight: 10,
            textStyle: {
              color: '#606266',
              fontSize: '12px',
            },
          },
          grid: {
            left: '33%',
            right: '4%',
            bottom: '15%',
            top: '2%',
            containLabel: true,
          },
          series: [
            {
              type: 'pie',
              radius: '65%',
              selectedMode: 'single',
              data: this.mediumCostL,
              label: {
                color: '#606266',
                fontSize: '12px',
              },
              labelLine: {
                show: false,
              },
              label: {
                show: false,
              },
              // emphasis: {
              //   itemStyle: {
              //     shadowBlur: 10,
              //     shadowOffsetX: 0,
              //     shadowColor: 'rgba(0, 0, 0, 0.5)'
              //   }
              // }
            },
          ],
        },
        true,
      );
      window.onresize = () => {
        this.pieChart.resize();
      };
    },

    handleExport() {
      this.buttonLoading = true;
      const downloadLoadingInstance = Loading.service({
        text: '正在下载数据，请稍候',
        spinner: 'el-icon-loading',
        background: 'rgba(0, 0, 0, 0.7)',
      });
      exportEnergyDeviceHistory(this.searchData).then(async (data) => {
        const isLogin = await blobValidate(data);
        if (isLogin) {
          const blob = new Blob([data]);
          saveAs(blob, `设备历史能源数据_${new Date().getTime()}.csv`);
        } else {
          const resText = await data.text();
          const rspObj = JSON.parse(resText);
          const errMsg = errorCode[rspObj.code] || rspObj.msg || errorCode['default'];
          Message.error(errMsg);
        }
        downloadLoadingInstance.close();
      }).catch((r) => {
        console.error(r);
        Message.error('下载文件出现错误，请联系管理员！');
        downloadLoadingInstance.close();
      });
      this.buttonLoading = false;
    },
    dateChange(val) {
      this.searchData.begin = val[0];
      this.searchData.end = val[1];
    },
    dateTypeChange() {
      this.searchData.date = [];
    },

  },
};
</script>

<style lang="scss" scoped>
@import '~@/assets/styles/element-variables.scss';

.common_page {
  background-color: #f8f8f8;
  height: 100%;
  width: 100%;
}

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
