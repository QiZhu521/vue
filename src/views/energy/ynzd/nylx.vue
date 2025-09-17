<template>
  <div>
    <el-card style="margin-bottom:5px;">
      <el-form ref="queryForm" :model="searchData" label-width="auto" style="margin-bottom:-20px;">
        <el-row :gutter="20">
          <el-col :span="4">
            <el-form-item label="区域" prop="buildingId">
              <treeselect v-model="searchData.buildingId" :clearable="false" z-index="99" :append-to-body="true"
                :options="buildingOptions" :normalizer="normalizer" :show-count="true" placeholder="选择区域" >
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
            <el-form-item label="能源类型" prop="energyType">
              <el-select v-model="searchData.energyType" placeholder="请选择">
                <el-option v-for="item in dict.type.energy_type" :key="item.value" :label="item.label"
                  :value="item.value" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="4">
            <el-form-item label="时间范围">
              <el-date-picker v-model="dateRange" style="width: 240px" value-format="yyyy-MM-dd" type="daterange"
                range-separator="-" start-placeholder="开始日期" end-placeholder="结束日期"></el-date-picker>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item>
              <el-button v-hasPermi="['energy:workShopEnergy:query']" type="primary" icon="el-icon-search" size="mini"
                @click="getList">搜索
              </el-button>
              <el-button v-hasPermi="['energy:workShopEnergy:query']" icon="el-icon-refresh" size="mini"
                @click="resetFields">重置
              </el-button>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </el-card>

    <el-row style="margin:20px">
      <el-col :span="24" :xs="24">
        <el-card style="height:750px">
          <h3 style="margin-left: 12px;font-weight: bold">流向分析</h3>
          <div>
            <div ref="links_chart_equipment" style="width: 100%;height:660px" />
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script>

import * as echarts from 'echarts';
import Treeselect from '@riophae/vue-treeselect';
import { buildingAll } from '@/views/community/api/communityBuilding';
import '@riophae/vue-treeselect/dist/vue-treeselect.css';
import { buildingEnergyFlowStatistics } from '@/views/energy/api/energy/energyStatistics';

export default {
  name: 'Nylx',
  components: { Treeselect },
  dicts: ['energy_type'],
  data() {
    return {
      // 遮罩层
      loading: false,
      dataList: [],
      linksList: [],
      // 楼栋树选项
      buildingOptions: [],
      searchData: {
        buildingId: "1",
        energyType: "7",
      },
      // 时间范围
      dateRange: this.getCurrentMonthRange(),
    };
  },
  created() {
  },
  mounted() {
    this.getBuildingData();
    this.getList();
  },
  methods: {
    getCurrentMonthRange() {
      const now = new Date();
      const firstDay = new Date(now.getFullYear(), now.getMonth(), 1);
      const lastDay = new Date(now.getFullYear(), now.getMonth() + 1, 0);

      const format = date => {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
      };

      return [format(firstDay), format(lastDay)];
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
    getList() {
      this.getBuildingEnergyFlowStatistics();
    },
    getBuildingEnergyFlowStatistics() {
      if (!this.searchData.buildingId) {
        this.$message.error("区域不能为空");
        return;
      }
      const data = {
        buildingId: this.searchData.buildingId,
        energyType: this.searchData.energyType,
        begin: this.dateRange ? this.dateRange[0] : null,
        end: this.dateRange ? this.dateRange[1] : null,
      }
      buildingEnergyFlowStatistics(data).then(res => {
        const data = res.data;
        // 转换树结构为桑基图数据
        const sankeyData = this.convertTreeToSankeyLinks(data);

        this.dataList = sankeyData.nodes;
        this.linksList = sankeyData.links;
        console.log('桑基图节点:', this.dataList);
        console.log('桑基图链接:', this.linksList);
        this.initLineAndBarEquipment();
      });
    },
    // 将树结构数据转换为桑基图links
    convertTreeToSankeyLinks(treeData) {
      const links = [];
      const nodes = [];

      // 收集所有节点
      const collectNodes = (nodesData) => {
        if (!nodesData || !Array.isArray(nodesData)) return;

        nodesData.forEach(node => {
          // 添加当前节点
          if (node.label) {
            nodes.push({
              name: node.label,
            });
          }

          // 递归处理子节点
          if (node.children && node.children.length > 0) {
            collectNodes(node.children);
          }
        });
      };

      // 构建链接关系
      const buildLinks = (nodesData, parent = null) => {
        if (!nodesData || !Array.isArray(nodesData)) return;

        nodesData.forEach(node => {
          // 如果有父节点，则创建链接
          if (parent && node.label) {
            links.push({
              source: parent.label,
              target: node.label,
              value: node.value || 1, // 使用节点的值，如果没有则默认为1
            });
          }

          // 递归处理子节点
          if (node.children && node.children.length > 0) {
            buildLinks(node.children, node);
          }
        });
      };

      collectNodes(treeData);
      buildLinks(treeData);

      return {
        nodes: nodes,
        links: links,
      };
    },

    // 重置
    resetFields() {
      this.searchData = {
        buildingId: null,
        energyType: null,
      };
    },

    // 折线图和柱状图结合
    initLineAndBarEquipment() {
      console.log('XXXXXXXXXXXXX1', this.dataList);
      console.log('linksList', this.linksList);
      const myEcharts = echarts.init(this.$refs.links_chart_equipment);
      const option = {
        tooltip: {
          trigger: 'item',
          triggerOn: 'mousemove',
        },
        series: [
          {
            type: 'sankey',
            layout: 'none',
            emphasis: {
              focus: 'adjacency',
            },
            data: this.dataList,
            links: this.linksList,
            emphasis: {
              focus: 'adjacency'
            },
            levels: [
              {
                depth: 0,
                itemStyle: {
                  color: '#fbb4ae'
                },
                lineStyle: {
                  color: 'source',
                  opacity: 0.6
                }
              },
              {
                depth: 1,
                itemStyle: {
                  color: '#b3cde3'
                },
                lineStyle: {
                  color: 'source',
                  opacity: 0.6
                }
              },
              {
                depth: 2,
                itemStyle: {
                  color: '#ccebc5'
                },
                lineStyle: {
                  color: 'source',
                  opacity: 0.6
                }
              },
              {
                depth: 3,
                itemStyle: {
                  color: '#decbe4'
                },
                lineStyle: {
                  color: 'source',
                  opacity: 0.6
                }
              }
            ],
            lineStyle: {
              curveness: 0.5
            }
          },
        ],
      };
      console.log(option);
      myEcharts.setOption(option, true);
    },

  },
};
</script>
<style></style>
