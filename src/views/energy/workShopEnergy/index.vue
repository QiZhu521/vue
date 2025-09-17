<template>
  <div class="common_page">
    <el-card style="margin-bottom: 5px;">
      <el-form ref="queryForm" :model="searchData" label-width="auto" style="margin-bottom: -20px">
        <el-row :gutter="20">
          <el-col :span="4">
            <el-form-item label="区域" prop="buildingId">
              <treeselect v-model="searchData.buildingId" z-index="99" :append-to-body="true"
                :options="buildingOptions" :normalizer="normalizer" :show-count="true" placeholder="选择区域"
                          @input="buildingChange">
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
<!--          <el-col :span="4">-->
<!--            <el-form-item label="分析单位" prop="unit">-->
<!--              <el-radio-group v-model="searchData.unit" class="radio_group">-->
<!--                <el-radio :label="1">万元</el-radio>-->
<!--                <el-radio :label="0">默认单位</el-radio>-->
<!--              </el-radio-group>-->
<!--            </el-form-item>-->
<!--          </el-col>-->
          <el-col :span="4">
            <el-form-item label="日期维度" prop="dateType">
              <el-select v-model="searchData.dateType" placeholder="请选择" style="width: 200px" @change="dateTypeChange">
                <el-option v-for="item in dimensionList" :key="item.id" :label="item.name" :value="item.id" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="4">
            <el-form-item v-if="searchData.dateType == 'day'" label="选择时间" prop="date">
              <el-date-picker v-model="searchData.date" type="month" :clearable="false" placeholder="选择月"
                value-format="yyyy-MM" @change="monthChange($event)">
              </el-date-picker>
            </el-form-item>
          </el-col>
          <el-col :span="4">
            <el-form-item v-if="searchData.dateType == 'month'" label="选择时间" prop="date">
              <el-date-picker v-model="searchData.date" type="year" :clearable="false" placeholder="选择年"
                value-format="yyyy" @change="yearChange($event)">
              </el-date-picker>
            </el-form-item>
          </el-col>
          <el-col :span="4">
            <el-form-item style="float: right">
              <el-button v-hasPermi="['energy:workShopEnergy:query']" icon="el-icon-search" size="mini" type="primary"
                @click="getList">搜索
              </el-button>
              <el-button v-hasPermi="['energy:workShopEnergy:query']" icon="el-icon-refresh" size="mini"
                @click="resetFields">重置
              </el-button>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>

      <!--        <el-form-item label="楼层" prop="floor">-->
      <!--          <el-select v-model="searchData.floor" clearable placeholder="请选择" @change="floorChange">-->
      <!--            <el-option v-for="item in floorList" :key="item.floorId" :label="item.floorName" :value="item.floorId" />-->
      <!--          </el-select>-->
      <!--        </el-form-item>-->
      <!--        <el-form-item label="区域" prop="workShop">-->
      <!--          <el-select v-model="searchData.workshopId" clearable placeholder="请选择">-->
      <!--            <el-option v-for="item in workShopList" :key="item.areaId" :label="item.areaName" :value="item.areaId" />-->
      <!--          </el-select>-->
      <!--        </el-form-item>-->

    </el-card>
    <el-card class="main-card">
      <div class="main_content_top">
        <div v-for="(item, index) in topData" :key="index" class="main_content_top_box">
          <div class="top_box_head">{{ item.name }}</div>
          <div class="top_box_content">
            <div class="top_box_content_num">{{ item.num }}</div>
            <div class="top_box_content_unit">{{ item.unit }}</div>
          </div>
        </div>
      </div>
    </el-card>
    <div style="margin: 20px">
      <el-row :gutter="20">
        <el-col :span="15">
          <el-card class="main-card" :style="{ height: '430px' }">
            <div v-loading="charts1" class="pr_left">
              <div ref="total_energy_consump_cost" style="width: 100%; height: 380px" />
            </div>
          </el-card>
        </el-col>
        <el-col :span="9">
          <el-card class="main-card" :style="{ height: '430px' }">
            <div v-loading="charts2" class="pr_right">
              <div ref="total_energy_consump_cost_pie" style="width: 100%; height: 380px" />
            </div>
          </el-card>
        </el-col>
      </el-row>
    </div>
    <div style="margin: 20px">
      <el-row :gutter="20">
        <el-col :span="15">
          <el-card class="main-card" :style="{ height: '430px' }">
            <div v-loading="charts3" class="pr_left">
              <div ref="total_workshop_cost" style="width: 100%; height: 380px" />
            </div>
          </el-card>
        </el-col>
        <el-col :span="9">
          <el-card class="main-card" :style="{ height: '430px' }">
            <div v-loading="charts4" class="pr_right">
              <div ref="total_workshop_cost_pie" style="width: 100%; height: 380px" />
            </div>
          </el-card>
        </el-col>
      </el-row>
    </div>
    <div style="margin: 20px">
      <el-row :gutter="20">
        <el-col :span="15">
          <el-card class="main-card" :style="{ height: '430px' }">
            <div v-loading="charts5" class="pr_left">
              <div ref="total_electricity_cost" style="width: 100%; height: 380px" />
            </div>
          </el-card>
        </el-col>
        <el-col :span="9">
          <el-card class="main-card" :style="{ height: '430px' }">
            <div v-loading="charts6" class="pr_right">
              <div ref="total_electricity_cost_pie" style="width: 100%; height: 380px" />
            </div>
          </el-card>
        </el-col>
      </el-row>
    </div>
    <div style="margin: 20px">
      <el-row :gutter="20">
        <el-col :span="15">
          <el-card class="main-card" :style="{ height: '430px' }">
            <div v-loading="charts7" class="pr_left">
              <div ref="total_gas_cost" style="width: 100%; height: 380px" />
            </div>
          </el-card>
        </el-col>
        <el-col :span="9">
          <el-card class="main-card" :style="{ height: '430px' }">
            <div v-loading="charts8" class="pr_right">
              <div ref="total_gas_cost_pie" style="width: 100%; height: 380px" />
            </div>
          </el-card>
        </el-col>
      </el-row>
    </div>
  </div>
</template>

<script>
import {findBindDeviceByBuildingId} from  '@/views/energy/api/energy/deviceAreaBinding'
import * as echarts from 'echarts';
import Treeselect from '@riophae/vue-treeselect';
import { buildingAll } from '@/views/community/api/communityBuilding';
import '@riophae/vue-treeselect/dist/vue-treeselect.css';
import {
  energyCost,
  energyCostStatisticsTimeWindows,
  energyCostStatisticsTimeWindowsByType,
} from '@/views/energy/api/energy/energyStatistics';

export default {
  name: 'WorkShopEnergy',
  components: { Treeselect },
  data() {
    return {
      searchData: {
        buildingId: null,
        deviceId: null,
        deviceName: null,
        date: null,
        begin: null,
        end: null,
        dateType: 'day',
        unit: 0,
        energyType: null,
        typeList: null,
        energyTypeList: null,
      },
      // 楼栋树选项
      buildingOptions: [],
      buildList: [],
      floorList: [],
      options: [],
      workShopList: [],
      typeList: [],
      deviceList: [],
      dimensionList: [
        {
          id: 'day',
          name: '日',
        },
        // {
        //   id: 'week',
        //   name: '周',
        // },
        {
          id: 'month',
          name: '月',
        },
      ],
      topData: [
        {
          name: '总',
          id: 5,
          unit: '元',
          num: '0',
          img: '',
        },
        {
          name: '水费',
          id: 1,
          unit: '元',
          num: '0',
          img: '',
        },
        {
          name: '电费',
          id: 2,
          unit: '元',
          num: '0',
          img: '',
        },
        {
          name: '气费',
          id: 3,
          unit: '元',
          num: '0',
          img: '',
        },
        // {
        //   name: '采购',
        //   id: 4,
        //   unit: '元',
        //   num: '0',
        //   img: '',
        // },
      ],
      bottomOptions: [],
      monthData: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
      weekData: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'],
      waterStatistics: 3,
      waterStatisticsX: [],
      waterStatisticsY: [],
      waterStatisticsN: [],
      waterStatisticsL: [],
      gasStatisticsX: [],
      gasStatisticsY: [],
      gasStatisticsL: [],
      gasStatisticsN: [],
      timeElectricityX: [],
      timeElectricityY: [],
      timeElectricityN: [],
      timeElectricityL: [],
      // 漏斗图数据
      // 采购数据
      purchaseEchatsName: [],
      purchaseEchatsX: [],
      purchaseEchatsY: [],
      funnelEnergyData: [],
      funnelEnergyDataN: [],
      showworkshop: true,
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
      charts1: false,
      charts2: false,
      charts3: false,
      charts4: false,
      charts5: false,
      charts6: false,
      charts7: false,
      charts8: false,
    };
  },
  mounted() {
    this.init();
  },
  methods: {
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
    init() {
      this.getBuildingData();
      const yearMonth = new Date().toISOString().slice(0, 7);
      console.log(yearMonth)
      this.searchData.date = yearMonth;
      this.monthChange(yearMonth);
      this.getList();
    },
    getList() {
        if (!this.searchData.begin || !this.searchData.end) {
            this.$message.error('请选择时间');
            return;
        }
      this.resetTopData();
      this.resetWaterData();
      this.resetElectricData();
      this.resetGasData();

      this.getTopData();
      this.getWaterData();
      this.getElectricData();
      this.getGasData();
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

      // this.searchData.date = [val + '-01', formattedLastDay];
      this.searchData.begin = val + '-01';
      this.searchData.end = formattedLastDay;

    },
    yearChange(val) {
      console.log(val);
      this.searchData.begin = val + '-01-01';
      this.searchData.end = val + '-12-31';
    },
    async getTopData() {
      this.resetTopData();
      const param1 = {
        ...this.searchData,
        energyType: null,
        energyTypeList: null,
        typeList: null,
      };
      const param2 = {
        ...this.searchData,
        energyType: null,
        energyTypeList: [1, 2, 3],
        typeList: null,
      };
      const param3 = {
        ...this.searchData,
        energyType: 7,
        energyTypeList: null,
        typeList: null,
      };
      const param4 = {
        ...this.searchData,
        energyType: null,
        energyTypeList: [4, 5, 6],
        typeList: null,
      };
      const [res1, res2, res3, res4] = await Promise.all([
        this.getEnergyCost(param1),
        this.getEnergyCost(param2),
        this.getEnergyCost(param3),
        this.getEnergyCost(param4),
      ]);
      console.log(res1, res2, res3, res4);
      this.topData[0].num = res1.data;
      this.topData[1].num = res2.data;
      this.topData[2].num = res3.data;
      this.topData[3].num = res4.data;

      this.topData.map((item, index) => {
        if (index === 0) return;
        this.funnelEnergyData.push({
          name: item.name,
          value: item.num,
        });
      });
      console.log(this.funnelEnergyData);
      this.initEnergyConsumpStatistics();
      this.initEnergyConsumpStatisticsPie();
    },
    async getWaterData() {
      this.resetWaterData();
      const param = {
        ...this.searchData,
        energyType: null,
        energyTypeList: [1, 2, 3],
        typeList: null,
      };
      const res = await this.getEnergyCostStatistics(param);
      const map = res.data;
      const keys = Object.keys(map);
      let longestArray = [];
      let maxLength = 0;
      keys.forEach((key, index) => {
        const data = map[key];
        const obj = {
          name: key,
          type: 'line',
          data: data.map(item => item.totalAmount),
        };
        this.waterStatisticsN.push(key);
        this.waterStatisticsY.push(obj);
        if (data.length > maxLength) {
          maxLength = data.length;
          longestArray = data;
        }

        this.waterStatisticsL.push({
          name: key,
          value: data.reduce((sum, item) => sum + Number(item.totalAmount), 0),
        });
      });

      this.waterStatisticsX = longestArray.map(item => this.getFormatData(item.time));
      this.initWaterStatistics();
      console.log('this.waterStatisticsL', this.waterStatisticsL);
      this.initWaterStatisticsPie();
    },
    async getElectricData() {
      this.resetElectricData();
      const param = {
        ...this.searchData,
        energyType: 7,
        energyTypeList: null,
        typeList: [1, 2, 3, 4],
      };
      const res = await this.getEnergyCostStatisticsTimeWindowsByType(param);
      const map = res.data;
      const keys = Object.keys(map);
      keys.forEach((key, index) => {
        const data = map[key];
        const obj = {
          name: key,
          type: 'line',
          data: data.map(item => item.totalAmount),
        };
        this.timeElectricityN.push(key);
        this.timeElectricityY.push(obj);
        if (index === 0) {
          this.timeElectricityX = data.map(item => this.getFormatData(item.time));
        }
        this.timeElectricityL.push({
          name: key,
          value: data.reduce((sum, item) => sum + Number(item.totalAmount), 0),
        });
      });
      this.initElectricityStatistics();
      console.log('this.waterStatisticsL', this.timeElectricityL);
      this.initElectricityStatisticsPie();
    },
    async getGasData() {
      this.resetGasData();
      const param = {
        ...this.searchData,
        energyType: null,
        energyTypeList: [4, 5, 6],
        typeList: null,
      };
      const res = await this.getEnergyCostStatistics(param);
      const map = res.data;
      const keys = Object.keys(map);
      let longestArray = [];
      let maxLength = 0;
      keys.forEach((key, index) => {
        const data = map[key];
        const obj = {
          name: key,
          type: 'line',
          data: data.map(item => item.totalAmount),
        };
        this.gasStatisticsN.push(key);
        this.gasStatisticsY.push(obj);
        if (data.length > maxLength) {
          maxLength = data.length;
          longestArray = data;
        }

        this.gasStatisticsL.push({
          name: key,
          value: data.reduce((sum, item) => sum + Number(item.totalAmount), 0),
        });
      });
      this.gasStatisticsX = longestArray.map(item => this.getFormatData(item.time));
      this.initGasStatistics();
      console.log('this.gasStatisticsL', this.gasStatisticsL);
      this.initGasStatisticsPie();
    },
    getFormatData(time) {
      if (this.searchData.dateType === 'day') {
        // 假设 time 是完整日期，提取日部分
        const date = new Date(time);
        return `${date.getDate()}日`;
      } else if (this.searchData.dateType === 'month') {
        // 月视图：显示月份
        const date = new Date(time);
        return `${date.getMonth() + 1}月`;
      }
    },
    resetWaterData() {
      this.waterStatisticsN = [];
      this.waterStatisticsX = [];
      this.waterStatisticsY = [];
      this.waterStatisticsL = [];
    },
    resetElectricData() {
      this.timeElectricityN = [];
      this.timeElectricityX = [];
      this.timeElectricityY = [];
      this.timeElectricityL = [];
    },
    resetGasData() {
      this.gasStatisticsN = [];
      this.gasStatisticsX = [];
      this.gasStatisticsY = [];
      this.gasStatisticsL = [];
    },
    resetTopData() {
      this.funnelEnergyData = [];
      // 重置
      this.topData = [
        { name: '总', id: 5, unit: '元', num: '0', img: null },
        { name: '水费', id: 1, unit: '元', num: '0', img: null },
        { name: '电费', id: 2, unit: '元', num: '0', img: null },
        { name: '气费', id: 3, unit: '元', num: '0', img: null },
        // { name: '采购', id: 4, unit: '元', num: '0', img: null },
      ];
    },
    getEnergyCost(param) {
      return energyCost(param).then(res => {
        return res;
      });
    },
    getEnergyCostStatistics(param) {
      return energyCostStatisticsTimeWindows(param).then(res => {
        return res;
      });
    },
    getEnergyCostStatisticsTimeWindowsByType(param) {
      return energyCostStatisticsTimeWindowsByType(param).then(res => {
        return res;
      });
    },
    getBuildingData() {
      buildingAll().then(res => {
        this.buildingOptions = this.handleTree(res.data, 'buildingId');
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
    resetFields() {
      this.searchData = {
        buildingId: null,
        workshopId: null,
        floor: null,
        deviceId: null,
        deviceName: null,
        date: null,
        begin: null,
        end: null,
        dateType: 'day',
        unit: 0,
      };
        const yearMonth = new Date().toISOString().slice(0, 7);
        console.log(yearMonth);
        this.searchData.date = yearMonth;
        this.monthChange(yearMonth);
      this.getList();
    },

    dateTypeChange(val) {
      if (val === 'day') {
        const yearMonth = new Date().toISOString().slice(0, 7);
        this.monthChange(yearMonth);
      } else if (val === 'month') {
        const yearMonth = new Date().toISOString().slice(0, 4);
        this.yearChange(yearMonth);
      }
    },

    // 耗水统计
    initWaterStatistics() {
      this.charts3 = true;
      const myEcharts = echarts.init(this.$refs.total_workshop_cost);
      myEcharts.setOption({
        color: ['#5e90f6', '#5ed8a7', '#5e7091', '#f5bc2e'],
        backgroundColor: '#fff',
        title: {
          text: `耗水统计(${this.searchData.unit === 1 ? '元' : 'MJ,立方米'})`,
          left: '10',
          top: '22',
          textStyle: {
            color: '#303133',
            fontSize: '18px',
          },
        },
        tooltip: {
          trigger: 'item',
          formatter: ' {b} : {a} : {c}',
        },
        legend: {
          data: this.waterStatisticsN,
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
          bottom: '10%',
          containLabel: true,
        },
        xAxis: [
          {
            type: 'category',
            data: this.waterStatisticsX,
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
        series: this.waterStatisticsY,
      });
      this.charts3 = false;
    },
    initWaterStatisticsPie() {
      this.charts4 = true;
      const myEcharts = echarts.init(this.$refs.total_workshop_cost_pie);
      myEcharts.setOption({
        color: ['#5e90f6', '#5ed8a7', '#5e7091', '#f5bc2e'],
        title: {
          text: '耗水占比',
          left: '10',
          top: '22',
          textStyle: {
            color: '#303133',
            fontSize: '18px',
          },
        },
        tooltip: {
          trigger: 'item',
          formatter: '{b} : {c} ({d}%)',
        },
        legend: {
          data: this.waterStatisticsN,
          y: 'bottom',
          padding: [0, 0, 0, 0],
          itemWidth: 10,
          icon: 'circle',
          itemHeight: 10,
          textStyle: {
            color: '#606266',
            fontSize: '12px',
          },
        },
        grid: {
          left: '3%',
          right: '4%',
          bottom: '2%',
          containLabel: true,
        },
        series: [
          {
            type: 'pie',
            radius: '65%',
            center: ['50%', '50%'],
            selectedMode: 'single',
            data: this.waterStatisticsL,
            label: {
              color: '#606266',
              fontSize: '12px',
            },
            emphasis: {
              itemStyle: {
                shadowBlur: 10,
                shadowOffsetX: 0,
                shadowColor: 'rgba(0, 0, 0, 0.5)',
              },
            },
          },
        ],
      });
      this.charts4 = false;
    },
    // 耗电统计
    initElectricityStatistics() {
      this.charts5 = true;
      const myEcharts = echarts.init(this.$refs.total_electricity_cost);
      myEcharts.setOption({
        color: ['#5e90f6', '#5ed8a7', '#5e7091', '#f5bc2e'],
        backgroundColor: '#fff',
        title: {
          text: `耗电统计(${this.searchData.unit === 1 ? '元' : 'kwh'})`,
          left: '10',
          top: '22',
          textStyle: {
            color: '#303133',
            fontSize: '18px',
          },
        },
        tooltip: {
          trigger: 'item',
          formatter: ' {b} : {a} : {c}',
        },
        legend: {
          data: this.timeElectricityN,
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
          bottom: '10%',
          containLabel: true,
        },
        xAxis: [
          {
            type: 'category',
            data: this.timeElectricityX,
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
        series: this.timeElectricityY,
      });
      this.charts5 = false;
    },
    initElectricityStatisticsPie() {
      this.charts6 = true;
      const myEcharts = echarts.init(this.$refs.total_electricity_cost_pie);
      myEcharts.setOption({
        color: ['#5e90f6', '#5ed8a7', '#5e7091', '#f5bc2e'],
        // backgroundColor: 'rgba(255, 255, 255, 0.18)',
        title: {
          text: '耗电占比',
          left: '10',
          top: '22',
          textStyle: {
            color: '#303133',
            fontSize: '18px',
          },
        },
        tooltip: {
          trigger: 'item',
          formatter: '{b} : {c} ({d}%)',
        },
        legend: {
          data: this.timeElectricityN,
          y: 'bottom',
          padding: [0, 0, 0, 0],
          itemWidth: 10,
          icon: 'circle',
          itemHeight: 10,
          textStyle: {
            color: '#606266',
            fontSize: '12px',
          },
        },
        grid: {
          left: '3%',
          right: '4%',
          bottom: '2%',
          containLabel: true,
        },
        series: [
          {
            type: 'pie',
            radius: '65%',
            center: ['50%', '50%'],
            selectedMode: 'single',
            data: this.timeElectricityL,
            label: {
              color: '#606266',
              fontSize: '12px',
            },
            emphasis: {
              itemStyle: {
                shadowBlur: 10,
                shadowOffsetX: 0,
                shadowColor: 'rgba(0, 0, 0, 0.5)',
              },
            },
          },
        ],
      });
      this.charts6 = false;
    },
    // 耗气统计
    initGasStatistics() {
      this.charts7 = true;
      const myEcharts = echarts.init(this.$refs.total_gas_cost);
      myEcharts.setOption({
        color: ['#5e90f6', '#5ed8a7', '#5e7091', '#f5bc2e'],
        backgroundColor: '#fff',
        title: {
          text: `耗气统计(${this.searchData.unit === 1 ? '元' : 'm³'})`,
          left: '10',
          top: '22',
          textStyle: {
            color: '#303133',
            fontSize: '18px',
          },
        },
        tooltip: {
          trigger: 'item',
          formatter: ' {b} : {a} : {c}',
        },
        legend: {
          data: this.gasStatisticsN,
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
          bottom: '10%',
          containLabel: true,
        },
        xAxis: [
          {
            type: 'category',
            data: this.gasStatisticsX,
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
        series: this.gasStatisticsY,
      });
      this.charts7 = false;
    },
    initGasStatisticsPie() {
      this.charts8 = true;
      const myEcharts = echarts.init(this.$refs.total_gas_cost_pie);
      myEcharts.setOption({
        color: ['#5e90f6', '#5ed8a7', '#5e7091', '#f5bc2e'],
        // backgroundColor: 'rgba(255, 255, 255, 0.18)',
        title: {
          text: '耗气占比',
          left: '10',
          top: '22',
          textStyle: {
            color: '#303133',
            fontSize: '18px',
          },
        },
        tooltip: {
          trigger: 'item',
          formatter: '{b} : {c} ({d}%)',
        },
        legend: {
          data: this.gasStatisticsN,
          y: 'bottom',
          padding: [0, 0, 0, 0],
          itemWidth: 10,
          icon: 'circle',
          itemHeight: 10,
          textStyle: {
            color: '#606266',
            fontSize: '12px',
          },
        },
        grid: {
          left: '3%',
          right: '4%',
          bottom: '2%',
          containLabel: true,
        },
        series: [
          {
            type: 'pie',
            radius: '65%',
            center: ['50%', '50%'],
            selectedMode: 'single',
            data: this.gasStatisticsL,
            label: {
              color: '#606266',
              fontSize: '12px',
            },
            emphasis: {
              itemStyle: {
                shadowBlur: 10,
                shadowOffsetX: 0,
                shadowColor: 'rgba(0, 0, 0, 0.5)',
              },
            },
          },
        ],
      });
      this.charts8 = false;
    },
    // 能耗统计
    initEnergyConsumpStatistics() {
      this.charts1 = true;
      const myEcharts = echarts.init(this.$refs.total_energy_consump_cost);
      myEcharts.setOption({
        color: ['#5e90f6', '#5ed8a7', '#5e7091', '#f5bc2e'],
        tooltip: {
          trigger: 'item',
          formatter: '{b} : {c}',
        },
        legend: {
          data: this.funnelEnergyData.map(item => item.name),
          y: 'bottom',
        },
        grid: {
          left: '30%',
          right: '30%',
          top: '20%',
          bottom: '20%',
          containLabel: true,
        },
        series: [
          {
            name: 'Funnel',
            type: 'funnel',
            left: '0%',
            top: 15,
            bottom: 25,
            // right: 50,
            width: '100%',
            height: '70%',
            min: 10,
            max: 100,
            minSize: '10%',
            maxSize: '100%',
            sort: 'descending',
            gap: 2,
            label: {
              show: true,
              position: 'inside',
              formatter: '{c}',
              color: '#fff',
            },
            labelLine: {
              length: 10,
              lineStyle: {
                width: 1,
                type: 'solid',
              },
            },
            itemStyle: {
              borderColor: '#fff',
              borderWidth: 1,
            },
            emphasis: {
              label: {
                fontSize: 20,
              },
            },
            data: this.funnelEnergyData,
          },
        ],
      });
      this.charts1 = false;
    },
    initEnergyConsumpStatisticsPie() {
      this.charts2 = true;
      const myEcharts = echarts.init(this.$refs.total_energy_consump_cost_pie);
      myEcharts.setOption({
        color: ['#5e90f6', '#5ed8a7', '#5e7091', '#f5bc2e'],
        title: {
          text: '能耗占比',
          left: '10',
          top: '22',
          textStyle: {
            color: '#303133',
            fontSize: '18px',
          },
        },
        tooltip: {
          trigger: 'item',
          formatter: '{b} : {c} ({d}%)',
        },
        legend: {
          data: this.funnelEnergyData.map(item => item.name),
          y: 'bottom',
          padding: [0, 0, 0, 0],
          itemWidth: 10,
          icon: 'circle',
          itemHeight: 10,
          textStyle: {
            color: '#606266',
            fontSize: '12px',
          },
        },
        grid: {
          left: '3%',
          right: '4%',
          bottom: '2%',
          containLabel: true,
        },
        series: [
          {
            type: 'pie',
            radius: '65%',
            center: ['50%', '50%'],
            selectedMode: 'single',
            data: this.funnelEnergyData,
            label: {
              color: '#606266',
              fontSize: '12px',
            },
            emphasis: {
              itemStyle: {
                shadowBlur: 10,
                shadowOffsetX: 0,
                shadowColor: 'rgba(0, 0, 0, 0.5)',
              },
            },
          },
        ],
      });
      this.charts2 = false;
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
  display: flex;
  align-items: center;
  justify-content: space-between;

  .pr_left {
    width: 60%;
    height: 385px;

    &:hover {
      box-shadow: 2px 2px 2px 2px rgba(0, 0, 0, 0.1);
    }
  }

  .pr_right {
    width: 40%;
    height: 385px;

    &:hover {
      box-shadow: 2px 2px 2px 2px rgba(0, 0, 0, 0.1);
    }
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

.main_content_top {
  display: flex;
  justify-content: space-between;
  align-items: center;

  // margin-bottom: 10px;
  .main_content_top_box {
    width: 18%;
    height: 104px;
    background: #fff;
    box-shadow: 0px 2px 6px 0px rgba(0, 0, 0, 0.02), 0px 10px 20px 0px rgba(0, 0, 0, 0.05);
    border-radius: 8px 8px 8px 8px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;

    .top_box_head {
      color: #666;
      font-size: 14px;
      line-height: 20px;
      margin-bottom: 4px;
    }

    .top_box_content {
      color: #333;
      font-size: 14px;
      // line-height: 30px;
      display: flex;
      align-items: flex-end;
      justify-content: center;

      .top_box_content_num {
        font-size: 26px;
        font-weight: bold;
        line-height: 30px;
      }

      .top_box_content_unit {
        line-height: 22px;
      }
    }

    .top_box_red {
      color: #ff4c4d;
    }

    .top_box_green {
      color: #00b24a;
    }
  }

  .main_content_top_box:last-of-type {
    margin-right: 0px;
  }
}
</style>
<style>
.common_page {
  background-color: #f8f8f8;
  height: 100%;
  width: 100%;
}
</style>
