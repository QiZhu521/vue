<template>
  <div class="common_page">
    <div ref="mainContent" class="main_content">
      <el-card style="margin-bottom:10px;">
        <div class="common_titless alone_title">{{ formData.partNumber || '-' }}</div>
        <div class="common_line"></div>
        <el-form ref="queryForm" :inline="true" :model="formData" label-position="left" label-width="100px">
          <el-row>
            <el-col :span="8">
              <el-form-item label="易损件编号:" prop="partNumber">
                <div class="detail_info">{{ formData.partNumber || '-' }}</div>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="易损件名称:" prop="partName">
                <div class="detail_info">{{ formData.partName || '-' }}</div>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="易损件品牌:" prop="brand">
                <div class="detail_info">{{ formData.brand || '-' }}</div>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="易损件型号:" prop="model">
                <div class="detail_info">{{ formData.model || '-' }}</div>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="易损件规格:" prop="specification">
                <div class="detail_info">{{ formData.specification || '-' }}</div>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="所属工艺:" prop="processName">
                <div class="detail_info">{{ formData.processName || '-' }}</div>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="所属系统:" prop="systemName">
                <div class="detail_info">{{ formData.systemName || '-' }}</div>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="所属设备:" prop="equipmentName">
                <div class="detail_info">{{ formData.equipmentName || '-' }}</div>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="库存数量:" prop="stockQuantity">
                <div class="detail_info">{{ formData.stockQuantity || '-' }}</div>
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
        <div class="common_titless alone_title">出入库记录</div>
        <el-form ref="queryForm" :inline="true" :model="searchData" class="seach_form" label-width="98px">
          <el-form-item label="出入库" prop="type">
            <el-select v-model="searchData.type" clearable placeholder="请选择">
              <el-option v-for="item in buildList" :key="item.buildId" :label="item.buildName" :value="item.buildId" />
            </el-select>
          </el-form-item>
          <el-form-item label="操作人" prop="operatorName">
            <el-input v-model="searchData.operatorName" placeholder="请输入">
            </el-input>
          </el-form-item>
          <el-form-item label="关联订单号" prop="relatedOrderNo">
            <el-input v-model="searchData.relatedOrderNo" placeholder="请输入">
            </el-input>
          </el-form-item>

          <el-form-item label="操作时间" prop="date">
            <el-date-picker v-model="searchData.date" end-placeholder="结束日期" format="yyyy-MM-dd" range-separator="至"
              start-placeholder="开始日期" type="daterange" value-format="yyyy-MM-dd" @change="dateChange">
            </el-date-picker>
          </el-form-item>

          <!-- <el-form-item>
              <el-button type="primary" icon="el-icon-search" size="mini" :loading="buttonLoading" @click="search">{{ $t('search') }}</el-button>
              <el-button icon="el-icon-refresh" size="mini" :loading="buttonLoading" @click="resetFields">{{ $t('reset') }}</el-button>
          </el-form-item> -->
          <el-form-item style="float:right;">
            <el-button v-hasPermi="['spareParts:wearingPart:query']" :loading="buttonLoading" icon="el-icon-search"
              size="mini" type="primary" @click="search">查询
            </el-button>
            <el-button v-hasPermi="['spareParts:wearingPart:query']" :loading="buttonLoading" icon="el-icon-refresh"
              size="mini" @click="resetFields">重置
            </el-button>
          </el-form-item>
        </el-form>
      </el-card>
      <div class="page_content" style="width: 100%">
        <div class="page_content_bottom">
          <sysTable :columns="setTableColumns" :curr-page="searchData.pageNum" :data="setTableData"
            :page-size="searchData.pageSize" :total-page="pageTotal" @currentChange="currentChange"
            @sizeChange="sizeChange">
            <template #typeName="scope">
              <div>{{ scope.scope.row.typeName }}</div>
            </template>
            <template #quantity="scope">
              <div>{{ scope.scope.row.quantityName }}</div>
            </template>
            <template #relatedOrderNo="scope">
              <div v-if="scope.scope.row.orderTypeName">({{
                scope.scope.row.orderTypeName || '-'
              }}){{ scope.scope.row.relatedOrderNo || '-' }}
              </div>
              <div v-else>-</div>
            </template>
          </sysTable>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { getMaterialManageDetail } from '../api/maintain/product'
import { detailWearingParts, outOrInLibraryLog } from '../api/maintain/spareParts'
import Title from '../components/Title';
import sysTable from '../components/SysTable'

export default {
  name: 'equipmentEnergy',
  components: {
    sysTable,
    Title
  },
  data() {
    return {
      searchData: {
        itemType: 2,
        itemId: '',
        operatorName: '',
        relatedOrderNo: '',
        type: '',
        date: [],
        dateBegin: '',
        dateEnd: '',
        pageSize: 10,
        pageNum: 1
      },
      buildList: [
        {
          buildName: '入库',
          buildId: 1
        },
        {
          buildName: '出库',
          buildId: 2
        },
      ],
      setTableData: [],
      pageTotal: 0,
      setTableColumns: [
        {
          label: '出入库',
          prop: 'typeName',
          minWidth: '180',
          align: 'center',
          fixed: 'left',
          showOverflowTooltip: true
        },
        {
          label: '时间',
          prop: 'createTime',
          minWidth: '180',
          align: 'center',
          showOverflowTooltip: true
        },
        {
          label: '操作人',
          prop: 'operatorName',
          minWidth: '180',
          align: 'center',
          showOverflowTooltip: true
        },
        {
          label: '数量',
          prop: 'quantity',
          minWidth: '180',
          align: 'center',
          showOverflowTooltip: true
        },
        {
          label: '库存',
          prop: 'remainingStock',
          minWidth: '180',
          // fixed: 'right',
          align: 'center'
        },
        {
          label: '关联订单',
          prop: 'relatedOrderNo',
          minWidth: '180',
          align: 'center',
          showOverflowTooltip: true
        }
      ],
      buttonLoading: false,
      formData: {},
      addOrEditTitle: '新增',
      addOrEditDialog: false,
      warehousingDialog: false,
      outLibraryDialog: false,
      materialNumber: ''
    }
  },
  mounted() {
    console.log(this.$route, this.$router)
    if (this.$route.query.id) {
      this.searchData.itemId = this.$route.query.id
      this.getPageList()
      this.getPageDetail(this.$route.query.id)
    }
    // this.getPageList()
  },
  methods: {
    search() {
      this.searchData.pageNum = 1
      this.buttonLoading = true
      this.getPageList()
    },
    resetFields() {
      this.searchData = {
        itemType: 2,
        itemId: '',
        operatorName: '',
        relatedOrderNo: '',
        type: '',
        date: [],
        dateBegin: '',
        dateEnd: '',
        pageSize: 10,
        pageNum: 1
      }
      this.searchData.itemId = this.$route.query.id
      this.search()
    },
    sizeChange(val) {
      this.searchData.pageSize = val
      this.getPageList()
    },
    currentChange(val) {
      this.searchData.pageNum = val
      this.getPageList()
    },
    getPageList() {
      outOrInLibraryLog(this.searchData).then(res => {
        if (res.code == 200) {
          this.setTableData = res.data.list || []
          this.pageTotal = res.data.total || 0
          this.buttonLoading = false
        } else {
          this.setTableData = []
          this.pageTotal = 0
          this.$message.error(res.msg);
        }
        this.buttonLoading = false
      })
    },
    getPageDetail(val) {
      console.log(val)
      detailWearingParts(val).then(res => {
        console.log(res, '3123')
        this.formData = res.data || {}
      })
    },
    dateChange(val) {
      if (val && val.length > 0) {
        this.searchData.dateBegin = val[0]
        this.searchData.dateEnd = val[1]
      }
    },

    jumpState(val) {
      switch (val) {
        case 1:
          return '入库'
        case 2:
          return '出库'
        default:
          return '-'
      }
    },
  }
}
</script>

<style lang="scss" scoped>
.common_page {
  height: 100%;
  width: 100%;
  background: #f3f4f5;
  overflow: auto;
}

.main_content {
  padding: 16px 20px;
}

::v-deep.el-card {
  border-radius: 8px;
}

.page_content {
  background: #fff;
  padding-bottom: 30px;
  box-sizing: border-box;
  padding: 20px 20px 30px 20px;
  border-radius: 8px;

  .page_content_head {
    display: flex;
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

.ope_btn {
  width: 44px;
  height: 28px;
  line-height: 28px;
  color: #3399FF;
  font-size: 14px;
  background: #FFFFFF;
  border-radius: 4px 4px 4px 4px;
  border: 1px solid rgba(0, 85, 255, 0.5);
  padding: 0px;
}

.del_btn {
  width: 44px;
  height: 28px;
  background: #FFFFFF;
  line-height: 28px;
  color: #FF4C4D;
  font-size: 14px;
  border-radius: 4px 4px 4px 4px;
  opacity: 1;
  border: 1px solid rgba(255, 76, 77, 0.5);
  padding: 0px;
}

::v-deep.el-form {
  .el-form-item {
    .el-form-item__label {
      text-align: left;
      color: #666;
      font-size: 14px;
      font-weight: 400;
    }
  }
}

::v-deep.seach_form {
  .el-form-item {
    margin-bottom: 0px;
  }
}

.warehousing_dialog {
  ::v-deep.el-form {
    .el-form-item {
      margin-bottom: 10px;
    }

    .el-form-item:last-of-type {
      margin-bottom: 0px;
    }
  }
}

.outLibrary_dialog {
  ::v-deep.el-form {
    .el-form-item {
      margin-bottom: 10px;
    }

    .el-form-item:last-of-type {
      margin-bottom: 0px;
    }
  }
}

.dialog_content {
  background: #F3F4F5;
  width: 100%;
  padding: 10px;
  margin-bottom: 20px;

  .dialog_content_title {
    color: #333;
    font-size: 20px;
    font-weight: bold;
    line-height: 30px;
    margin-bottom: 10px;
  }
}

.alone_title {
  margin-bottom: 20px;
}

.common_line {
  margin: 20px 0;
  height: 1px;
  background: rgba(0, 0, 0, 0.08);
}
</style>
