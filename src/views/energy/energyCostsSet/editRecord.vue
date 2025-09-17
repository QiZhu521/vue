<template>
  <div class="common_page">
    <div class="common_page_head">
      <el-button size="small" style="margin-right:10px" @click="goBack">返回</el-button>
      <div class="common_page_title">{{ pageTitles }}</div>
    </div>
    <div class="page_main">
      <el-form ref="searchData" :inline="true" :model="searchData" label-width="68px" style="margin-bottom: 16px;">
        <el-form-item label="类型" prop="type">
          <el-select v-model="searchData.type" clearable placeholder="请选择">
            <el-option v-for="item in typeList" :key="item.dictValue" :label="item.dictLabel" :value="item.dictValue" />
          </el-select>
        </el-form-item>
        <el-form-item label="选择时间" prop="date">
          <el-date-picker v-model="searchData.date" end-placeholder="结束日期" format="yyyy-MM-dd" range-separator="至"
            start-placeholder="开始日期" type="daterange" value-format="yyyy-MM-dd">
          </el-date-picker>
        </el-form-item>
        <el-form-item>
          <el-button icon="el-icon-search" size="mini" style="margin-right:10px" type="primary" @click="searchList">
            搜索
          </el-button>
          <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">{{ $t('reset') }}</el-button>
        </el-form-item>
      </el-form>
      <sysTable :columns="tableColumns" :curr-page="searchData.pageNum" :data="tableData"
        :page-size="searchData.pageSize" :total-page="dataTotal" @currentChange="currentChange"
        @sizeChange="sizeChange">
      </sysTable>
    </div>
  </div>
</template>

<script>
import { getRecordsList, getSecondLevel } from '../api/energy/energyCostSet';
import sysTable from '../components/SysTable'

export default {
  name: 'energyCostsSet',
  components: {
    sysTable
  },
  data() {
    return {
      searchData: {
        date: [],
        type: '',
        supperCode: '',
        pageNum: 1,
        pageSize: 10,
      },
      dataTotal: 0,
      tableData: [],
      tableColumns: [
        {
          label: '设置前单价（元）',
          prop: 'unitPriceBefore',
          minWidth: '240',
          align: 'center',
          showOverflowTooltip: true
        },
        {
          label: '设置后单价（元）',
          prop: 'unitPriceAfter',
          width: '240',
          align: 'center',
          showOverflowTooltip: true
        },
        {
          label: '设置对象',
          prop: 'name',
          width: '240',
          align: 'center',
          showOverflowTooltip: true
        },
        {
          label: '修改人',
          prop: 'createdBy',
          width: '240',
          align: 'center',
          showOverflowTooltip: true
        },
        {
          label: '修改时间',
          prop: 'endTime',
          width: '240',
          align: 'center',
          showOverflowTooltip: true
        }
      ],
      typeList: [],
      queryName: '',
      pageTitles: ''
    }
  },
  mounted() {
    this.queryName = this.$route.query.type
    this.searchData.supperCode = this.$route.query.id
    if (this.queryName == 'special') {
      this.pageTitles = '特定能源单价修改记录'
    } else if (this.queryName == 'gas') {
      this.pageTitles = '气单价修改记录'
    } else if (this.queryName == 'water') {
      this.pageTitles = '水单价修改记录'
    } else {
      this.pageTitles = '电单价修改记录'
    }
    this.getPageList()
    this.getSecondLevel()
  },
  methods: {
    goBack() {
      this.$router.go(-1)
    },
    searchList() {
      this.searchData.pageNum = 1
      this.getPageList()
    },
    resetQuery() {
      this.searchData = {
        date: [],
        type: [],
        pageNum: 1,
        pageSize: 10,
      }
      this.getPageList()
    },
    getPageList() {
      const obj = {
        pageNum: this.searchData.pageNum,
        pageSize: this.searchData.pageSize,
        type: this.searchData.type,
        supperCode: this.searchData.supperCode,
        begin: this.searchData.date.length > 0 ? this.searchData.date[0] : '',
        end: this.searchData.date.length > 0 ? this.searchData.date[1] : '',
      }
      getRecordsList(obj).then(res => {
        console.log('记录', res)
        this.tableData = res.data.list || []
        this.dataTotal = res.data.total || []
      })
    },
    sizeChange(val) {
      this.searchData.pageSize = val
      this.getPageList()
    },
    currentChange(val) {
      this.searchData.pageNum = val
      this.getPageList()
    },
    getSecondLevel() {
      const obj = {
        supperCode: this.searchData.supperCode
      }
      getSecondLevel(obj).then(res => {
        this.typeList = res.data || []
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.common_page {
  height: 100%;
  // width: 100%;
  background: #f7f8f9;
  padding: 16px;
  overflow: auto;
}

.common_page_title {
  font-size: 26px;
  font-weight: bold;
  color: #333;
  line-height: 40px;
}

.common_page_head {
  display: flex;
  align-items: center;
  margin-bottom: 16px;
}

.page_main {
  width: 100%;
  padding: 20px;
  background: #fff;
}

.el-button+.el-button {
  margin-left: 0px !important;
}
</style>
