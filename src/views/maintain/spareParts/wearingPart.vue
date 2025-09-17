<template>
  <div class="common_page">
    <el-form ref="queryForm" :inline="true" :model="searchData" label-width="80px" style="margin-bottom:-20px;">
      <el-form-item label="易损件" prop="partName">
        <el-input v-model="searchData.partName" placeholder="请输入内容">
        </el-input>
      </el-form-item>
      <el-form-item label="选择时间" prop="batchNumber">
        <el-date-picker v-model="searchData.date" end-placeholder="结束日期" format="yyyy-MM-dd HH:mm:ss"
          range-separator="至" start-placeholder="开始日期" type="datetimerange" value-format="yyyy-MM-dd HH:mm:ss"
          @change="dateChange">
        </el-date-picker>
      </el-form-item>
      <el-form-item>
        <el-button v-hasPermi="['spareParts:wearingPart:query']" :loading="buttonLoading" icon="el-icon-search"
          size="mini" type="primary" @click="search">搜索
        </el-button>
        <el-button v-hasPermi="['spareParts:wearingPart:query']" :loading="buttonLoading" icon="el-icon-refresh"
          size="mini" @click="resetFields">重置
        </el-button>
      </el-form-item>
      <el-form-item style="float:right;">
        <el-button v-hasPermi="['spareParts:wearingPart:add']" :loading="buttonLoading" icon="el-icon-plus" plain
          size="mini" type="primary" @click="wearingPartsAdd">新增
        </el-button>
        <!-- <el-button v-hasPermi="['productManage:stationRecord:add']" type="primary" @click="wearingPartsAdd" icon="el-icon-search" size="mini" :loading="buttonLoading">{{ $t('add') }}</el-button> -->
      </el-form-item>
    </el-form>

    <div class="page_content_bottom">
      <sysTable :columns="setTableColumns2" :curr-page="searchData.pageNum" :data="setTableData"
        :page-size="searchData.pageSize" :total-page="pageTotal" @currentChange="currentChange"
        @sizeChange="sizeChange">
        <template #operation="scope">
          <el-button v-hasPermi="['spareParts:wearingPart:out']" class="ope_btn" type="text"
            @click="wearingPartsOut(scope.scope.row)">出库
          </el-button>
          <el-button v-hasPermi="['spareParts:wearingPart:in']" class="ope_btn" type="text"
            @click="wearingPartsIn(scope.scope.row)">入库
          </el-button>
          <el-button v-hasPermi="['spareParts:wearingPart:edit']" class="ope_btn" type="text"
            @click="wearingPartsEdit(scope.scope.row)">编辑
          </el-button>
          <el-button v-hasPermi="['spareParts:wearingPart:detail']" class="ope_btn" type="text"
            @click="wearingPartsDetail(scope.scope.row)">详情
          </el-button>
        </template>
      </sysTable>
    </div>
    <el-dialog :title="wearingPartsTitle" :visible.sync="wearingPartsAddDialog" append-to-body width="748px"
      @close="wearingPartsAddCancel">
      <el-form ref="form" :model="formData" label-width="90px">
        <el-row>
          <el-col :span="12">
            <el-form-item label="易损件编号" prop="partNumber">
              <el-input v-model="formData.partNumber" placeholder="请输入" style="width:265px;" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="易损件名称" prop="partName">
              <el-input v-model="formData.partName" placeholder="请输入" style="width:265px;" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="易损件品牌" prop="brand">
              <el-input v-model="formData.brand" placeholder="请输入" style="width:265px;" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="易损件型号" prop="model">
              <el-input v-model="formData.model" placeholder="请输入" style="width:265px;" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="易损件规格" prop="specification">
              <el-input v-model="formData.specification" placeholder="请输入" style="width:265px;" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="所属设备" prop="equipmentId">
              <el-select v-model="formData.equipmentId" clearable placeholder="请选择" style="width:265px;">
                <el-option v-for="item in equipmentList" :key="item.id" :label="item.name" :value="item.id" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="所属工艺" prop="processId">
              <el-select v-model="formData.processId" clearable placeholder="请选择" style="width:265px;">
                <el-option v-for="item in technologyList" :key="item.id" :label="item.number" :value="item.id" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="所属系统" prop="systemId">
              <el-select v-model="formData.systemId" clearable placeholder="请选择" style="width:265px;">
                <el-option v-for="item in systemList" :key="item.id" :label="item.name" :value="item.id" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="库存数量" prop="stockQuantity">
              <el-input v-model="formData.stockQuantity" placeholder="请输入" style="width:265px;" />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>

      <div slot="footer" class="dialog-footer">
        <el-button @click="wearingPartsAddCancel">取 消</el-button>
        <el-button type="primary" @click="wearingPartsAddSubmit">提 交</el-button>
      </div>
    </el-dialog>
    <el-dialog :title="outOrInTitle" :visible.sync="outLibraryDialog" append-to-body class="outLibrary_dialog"
      width="400px" @close="outCancel">
      <el-form ref="form" :model="outLibraryData" label-width="90px">
        <div class="dialog_content">
          <div class="dialog_content_title">{{ outLibraryData.inventoryNumber || '-' }}</div>
          <el-row>
            <el-col :span="24">
              <el-form-item label="备件名称:">
                <div>{{ outLibraryData.partName || '-' }}</div>
              </el-form-item>
            </el-col>
            <el-col :span="24">
              <el-form-item label="型号:">
                <div>{{ outLibraryData.model || '-' }}</div>
              </el-form-item>
            </el-col>
            <el-col :span="24">
              <el-form-item label="品牌:">
                <div>{{ outLibraryData.brand || '-' }}</div>
              </el-form-item>
            </el-col>
          </el-row>
        </div>
        <el-row>
          <el-col :span="24">
            <el-form-item :label="outOrInTitles" prop="quantity">
              <el-input v-model="outLibraryData.quantity" placeholder="请输入" style="width:265px;" type="number" />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>

      <div slot="footer" class="dialog-footer">
        <el-button @click="outCancel">取 消</el-button>
        <el-button type="primary" @click="outSubmitForm">提 交</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import {
  getStationList,
  addStation,
  updateStation,
  getAllOrder,
  getBatchByOrderId,
  getSegmentByBatchId
} from '../api/maintain/product'
import {
  getWearingPartsList,
  getTechnologyList,
  getSystemList,
  addWearingParts,
  editWearingParts,
  detailWearingParts,
  outOrInLibrary,
  generateNum
} from '../api/maintain/spareParts'
import { getComboBoxLinkage, getMaintenanceOrder } from '../api/maintain/index'

import sysTable from '../components/SysTable'
import Title from '../components/Title';

export default {
  name: 'equipmentEnergy',
  components: {
    sysTable,
    Title
  },
  data() {
    return {
      searchData: {
        pageSize: 10,
        pageNum: 1,
        partName: '',
        lastInTime: '',
        lastOutTime: '',
        date: [],
      },
      setTableData: [],
      pageTotal: 0,
      buildList: [],
      setTableColumns2: [
        {
          label: '易碎件编号',
          prop: 'partNumber',
          minWidth: '180',
          align: 'center',
          fixed: 'left',
          showOverflowTooltip: true
        },
        {
          label: '易损件名称',
          prop: 'partName',
          width: '180',
          align: 'center',
          showOverflowTooltip: true
        },
        {
          label: '规格',
          prop: 'specification',
          width: '180',
          align: 'center',
          showOverflowTooltip: true
        },
        // {
        //   label: '所属工艺',
        //   prop: 'processName',
        //   width: '180',
        //   align: 'center',
        //   showOverflowTooltip: true
        // },
        {
          label: '距离维保时间',
          prop: 'maintainDistance',
          width: '180',
          align: 'center',
          showOverflowTooltip: true
        },
        {
          label: '上次保养时间',
          prop: 'lastMaintainTime',
          width: '180',
          align: 'center',
          showOverflowTooltip: true
        },
        {
          label: '上次保养人',
          prop: 'lastMaintainPersonName',
          width: '180',
          align: 'center',
          showOverflowTooltip: true
        },
        {
          label: '维保周期',
          prop: 'maintainPeriod',
          width: '180',
          align: 'center',
          showOverflowTooltip: true
        },
        {
          label: '上一次入库',
          prop: 'lastInTime',
          width: '180',
          align: 'center',
          showOverflowTooltip: true
        },
        {
          label: '上一次出库',
          prop: 'lastOutTime',
          width: '180',
          align: 'center',
          showOverflowTooltip: true
        },
        {
          label: '零备件数量',
          prop: 'stockQuantity',
          width: '180',
          align: 'center',
          showOverflowTooltip: true
        },
        {
          label: '操作',
          prop: 'operation',
          minWidth: '240',
          fixed: 'right',
          align: 'center'
        },
      ],
      buttonLoading: false,
      formData: {
        partNumber: '',
        partName: '',
        brand: '',
        model: '',
        specification: '',
        equipmentId: '',
        processId: '',
        systemId: '',
        stockQuantity: ''
      },
      equipmentList: [],
      systemList: [],
      technologyList: [],
      // 易损件
      wearingPartsTitle: '新增',
      wearingPartsAddDialog: false,
      outOrInTitle: '入库',
      outOrInTitles: '入库数量',
      outLibraryDialog: false,
      outLibraryData: {
        inventoryNumber: '',
        itemType: 2,
        itemId: '',
        type: '',
        quantity: '',
        partName: '',
        model: '',
        brand: ''
      },
    }
  },
  mounted() {
    this.getPageList()
    this.getEquipmentList()
    this.getTechnologyList()
    this.getSystemList()
  },
  methods: {
    search() {
      this.buttonLoading = true
      this.searchData.pageNum = 1
      this.getPageList()
    },
    resetFields() {
      this.searchData = {
        pageSize: 10,
        pageNum: 1,
        partName: '',
        lastInTime: '',
        lastOutTime: '',
        date: [],
      }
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
      getWearingPartsList(this.searchData).then(res => {
        console.log(res, '列表')
        this.setTableData = res.data.list
        this.pageTotal = res.data.total || 0
        this.buttonLoading = false
      }).finally(() => {
        this.buttonLoading = false
      })
    },
    dateChange(val) {
      if (val && val.length > 0) {
        this.searchData.lastInTime = val[0]
        this.searchData.lastOutTime = val[1]
      }
    },
    // 易损件
    wearingPartsAddCancel() {
      this.wearingPartsAddDialog = false
      this.formData = {
        partNumber: '',
        partName: '',
        brand: '',
        model: '',
        specification: '',
        equipmentId: '',
        processId: '',
        systemId: '',
        stockQuantity: ''
      }
    },
    wearingPartsAddSubmit() {
      if (this.wearingPartsTitle == '新增') {
        addWearingParts(this.formData).then(res => {
          if (res.code == 200) {
            this.$message.success('新增成功');
            this.wearingPartsAddCancel()
            this.searchData.pageNum = 1
            this.getPageList()
          }
        })
      } else {
        editWearingParts(this.formData).then(res => {
          if (res.code == 200) {
            this.$message.success('编辑成功');
            this.wearingPartsAddCancel()
            this.searchData.pageNum = 1
            this.getPageList()
          }
        })
      }
    },
    wearingPartsAdd() {
      this.wearingPartsTitle = '新增'
      this.wearingPartsAddDialog = true
    },
    wearingPartsOut(val) {
      const obj = {
        inOrOutType: '2'
      }
      generateNum(obj).then(res => {
        this.outLibraryData.inventoryNumber = val.partNumber
        this.outLibraryData.itemId = val.id
        this.outLibraryData.type = '2'
        this.outLibraryData.partName = val.partName
        this.outLibraryData.model = val.model
        this.outLibraryData.brand = val.brand
        this.outOrInTitle = '出库'
        this.outOrInTitles = '出库数量'
        this.outLibraryDialog = true
      })
    },
    wearingPartsIn(val) {
      const obj = {
        inOrOutType: '1'
      }
      generateNum(obj).then(res => {
        this.outLibraryData.inventoryNumber = val.partNumber
        this.outLibraryData.itemId = val.id
        this.outLibraryData.type = '1'
        this.outLibraryData.partName = val.partName
        this.outLibraryData.model = val.model
        this.outLibraryData.brand = val.brand
        this.outOrInTitle = '入库'
        this.outOrInTitles = '入库数量'
        this.outLibraryDialog = true
      })
    },
    outCancel() {
      this.outLibraryDialog = false
      this.outLibraryData = {
        inventoryNumber: '',
        itemType: 2,
        itemId: '',
        type: '',
        quantity: '',
        relatedOrderType: '',
        relatedOrderNo: '',
        partName: '',
        model: '',
        brand: ''
      }
    },
    outSubmitForm() {
      outOrInLibrary(this.outLibraryData).then(res => {
        if (res.code == 200) {
          this.$message({
            message: '操作成功',
            type: 'success'
          });
          this.outCancel()
          this.search()
        }
      })
    },
    wearingPartsEdit(val) {
      detailWearingParts(val.id).then(res => {
        this.formData = res.data
        this.wearingPartsTitle = '编辑'
        this.wearingPartsAddDialog = true
      })

    },
    wearingPartsDetail(val) {
      this.$router.push(`/yuanchengyunwei/wearingPartDetail?id=${val.id}`)
    },
    getSystemList() {
      getSystemList().then(res => {
        this.systemList = res.data || []
      })
    },
    getTechnologyList() {
      getTechnologyList().then(res => {
        this.technologyList = res.data.list || []
      })
    },
    getEquipmentList() {
      const obj = {
        type: 3
      }
      getComboBoxLinkage(obj).then(res => {
        this.equipmentList = res.data || []
      })
    },
  }
}
</script>

<style lang="scss" scoped>
.common_page {
  height: 100%;
  width: 100%;
  background: #f3f4f5;
  overflow: unset !important;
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
  min-width: 44px;
  // padding: 0 6px;
  height: 28px;
  line-height: 28px;
  color: #3399FF;
  font-size: 14px;
  background: #FFFFFF;
  border-radius: 4px 4px 4px 4px;
  border: 1px solid rgba(0, 85, 255, 0.5);
  padding: 0px 6px;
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

.processs {
  width: 58px;
  height: 28px;
  line-height: 28px;
  text-align: center;
  background: rgba(255, 119, 51, 0.1);
  border-radius: 4px 4px 4px 4px;
  color: #FF7733;
  font-size: 14px;
  margin: 0 auto;
}

.waits {
  width: 58px;
  height: 28px;
  line-height: 28px;
  text-align: center;
  background: rgba(51, 153, 255, 0.1);
  border-radius: 4px 4px 4px 4px;
  color: #3399FF;
  font-size: 14px;
  margin: 0 auto;
}

.completes {
  width: 58px;
  height: 28px;
  line-height: 28px;
  text-align: center;
  background: rgba(0, 178, 74, 0.1);
  border-radius: 4px 4px 4px 4px;
  color: #00B24A;
  font-size: 14px;
  margin: 0 auto;
}

::v-deep .el-form {
  .el-form-item {
    .el-form-item__content {
      line-height: 32px;
    }
  }
}

::v-deep.el-tabs {
  .el-tabs__nav-scroll {
    .el-tabs__item {
      color: #666666;
    }

    .is-active {
      color: #000000;
    }

    .el-tabs__item:hover {
      color: #000000;
    }
  }
}


.outLibrary_dialog {
  ::v-deep.el-form {
    .el-form-item {
      margin-bottom: 10px;
    }

    .el-form-item:last-of-type {
      // margin-bottom: 0px;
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
</style>
