<template>
  <div class="common_page">
    <div ref="mainContent" class="main_content">
      <el-card style="margin-bottom:10px;">
        <div class="card_top">
          <div class="card_title">群控搜索</div>
          <div class="card_btn">
            <el-button v-hasPermi="['equipment:groupControlTemplate:query']" :loading="buttonLoading" icon="el-icon-search"
                       size="mini" type="primary" @click="search">搜索
            </el-button>
            <el-button v-hasPermi="['equipment:groupControlTemplate:query']" :loading="buttonLoading" icon="el-icon-refresh"
                       size="mini" @click="resetFields">重置
            </el-button>
            <el-button v-hasPermi="['equipment:groupControlTemplate:add']" icon="el-icon-plus" plain size="mini"
                       type="primary" @click="addNewData">新增群控模板
            </el-button>
          </div>
        </div>
        <el-form ref="queryForm" :inline="true" :model="searchData" label-width="68px" style="margin-bottom:-20px;">
          <el-row>
            <el-col :span="6">
              <el-form-item label="模板名称" prop="name">
                <el-input
                    v-model="searchData.name"
                    placeholder="请输入内容"
                    style="width: 200px">
                </el-input>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="设备数量" prop="deviceNumber">
                <el-input
                    v-model="searchData.deviceNumber"
                    placeholder="请输入内容"
                    style="width: 200px">
                </el-input>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="状态" prop="status">
                <el-select v-model="searchData.status" clearable placeholder="请选择" style="width: 200px">
                  <el-option
                      v-for="item in buildList"
                      :key="item.value"
                      :label="item.name"
                      :value="item.value"
                  />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="选择时间" prop="batchNumber">
                <el-date-picker
                    v-model="searchData.dates"
                    end-placeholder="结束日期"
                    format="yyyy-MM-dd"
                    range-separator="至"
                    start-placeholder="开始日期"
                    style="width:250px"
                    type="daterange"
                    value-format="yyyy-MM-dd"
                    @change="dateChange"
                >
                </el-date-picker>
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
      </el-card>
      <div class="page_content" style="width: 100%">
        <div class="page_content_bottom">
          <sysTable
              :columns="setTableColumns"
              :curr-page="searchData.pageNum"
              :data="setTableData"
              :page-size="searchData.pageSize"
              :total-page="pageTotal"
              @currentChange="currentChange"
              @sizeChange="sizeChange"
          >

            <template #status="scope">
              <div :class="jumpClass(scope.scope.row.status)">{{ jumpState(scope.scope.row.status) }}</div>
            </template>
            <template #operation="scope">
              <el-button v-hasPermi="['equipment:groupControlTemplate:edit']" class="ope_btn" type="text"
                         @click="editData(scope.scope.row)">编辑
              </el-button>
              <el-button v-hasPermi="['equipment:groupControlTemplate:configuration']" class="ope_btn" type="text"
                         @click="toConfiguration(scope.scope.row)">配置
              </el-button>
              <el-button v-hasPermi="['equipment:groupControlTemplate:delete']" class="ope_btn" type="text"
                         @click="delThis(scope.scope.row)">删除
              </el-button>

            </template>
          </sysTable>
        </div>
      </div>
      <el-dialog :title="addOrEditTitle" :visible.sync="addOrEditDialog" append-to-body class="warehousing_dialog"
                 width="648px">
        <el-form ref="form" :model="formData" label-width="100px">
          <!-- <div style="opacity: 0;">1</div> -->

          <el-row>
            <el-col :span="24">
              <el-form-item label="模板名称" prop="name">
                <el-input v-model="formData.name" placeholder="请输入" style="width:265px;"/>
              </el-form-item>
            </el-col>
            <el-col :span="24">
              <el-form-item label="状态" prop="status">
                <el-radio-group v-model="formData.status">
                  <el-radio :label="1">启用</el-radio>
                  <el-radio :label="0">停用</el-radio>
                </el-radio-group>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="24">
              <el-form-item label="备注" prop="introduction">
                <el-input v-model="formData.introduction" placeholder="请输入备注" rows="2" type="textarea"/>
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>

        <div slot="footer" class="dialog-footer">
          <el-button @click="addCancel">取 消</el-button>
          <el-button type="primary" @click="addSubmitForm">提 交</el-button>
        </div>
      </el-dialog>
    </div>
  </div>
</template>

<script>
import {
  getGroupControlStatus,
  addGroupControl,
  getGroupControlList,
  editGroupControl,
  delGroupControl
} from '../api/maintain/index'
import sysTable from '../components/SysTable'

export default {
  name: 'equipmentEnergy',
  components: {
    sysTable
  },
  data() {
    return {
      searchData: {
        name: '',
        status: '',
        deviceNumber: '',
        endCreateTime: '',
        beginCreateTime: '',
        datas: [],
        pageSize: 10,
        pageNum: 1
      },
      setTableData: [],
      pageTotal: 0,
      setTableColumns: [
        {
          label: '模板名称',
          prop: 'name',
          minWidth: '200',
          align: 'center',
          fixed: 'left',
          showOverflowTooltip: true
        },
        {
          label: '简介',
          prop: 'introduction',
          width: '200',
          align: 'center',
          showOverflowTooltip: true
        },
        {
          label: '设备数量',
          prop: 'deviceNumber',
          width: '200',
          align: 'center',
          showOverflowTooltip: true
        },
        {
          label: '状态',
          prop: 'status',
          width: '200',
          align: 'center',
          showOverflowTooltip: true
        },
        {
          label: '创建人',
          prop: 'createName',
          width: '200',
          align: 'center',
          showOverflowTooltip: true
        },
        {
          label: '创建时间',
          prop: 'createTime',
          width: '200',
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
        name: '',
        introduction: '',
        status: 0,
      },
      addOrEditTitle: '新增群控模板',
      addOrEditDialog: false,
      buildList: []
    }
  },
  mounted() {
    this.getStatusList()
    this.getPageList()
  },
  methods: {
    search() {
      this.buttonLoading = true
      this.searchData.pageNum = 1
      this.getPageList()
    },
    resetFields() {
      this.searchData = {
        name: '',
        status: '',
        deviceNumber: '',
        endCreateTime: '',
        beginCreateTime: '',
        datas: [],
        pageSize: 10,
        pageNum: 1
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
    dateChange(val) {
      if (val && val.length > 1) {
        this.searchData.beginCreateTime = val[0]
        this.searchData.endCreateTime = val[1]
      }
    },
    getPageList() {
      getGroupControlList(this.searchData).then(res => {
        console.log(res, '123123')
        this.setTableData = res.rows || []
        this.pageTotal = res.total || 0
      }).finally(() => {
        this.buttonLoading = false
      })
    },
    getStatusList() {
      getGroupControlStatus().then(res => {
        this.buildList = res.data || []
      })
    },
    addNewData() {
      this.addOrEditTitle = '新增群控模板'
      this.addOrEditDialog = true
    },
    editData(val) {
      this.addOrEditTitle = '编辑群控模板'
      this.addOrEditDialog = true
      this.formData = JSON.parse(JSON.stringify(val))
      this.formData.classifyNumber = this.formData.classifyNumber - 0
    },
    delThis(val) {
      this.$confirm('此操作将永久删除该条数据, 是否继续?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        const obj = {
          id: val.id
        }
        delGroupControl(obj).then(res => {
          if (res.code == 200) {
            this.$message.success('删除成功');
            this.searchData.pageNum = 1
            this.getPageList()
          } else {
            this.$message.error('删除失败');
          }
        })
      }).catch(() => {
        this.$message({
          type: 'info',
          message: '已取消删除'
        });
      });
    },
    toConfiguration(val) {
      this.$router.push(`/shebeijiankong/groupControl?id=${val.id}`)
    },
    addSubmitForm() {
      if (this.addOrEditTitle == '新增群控模板') {
        addGroupControl(this.formData).then(res => {
          if (res.code == 200) {
            this.$message.success("新增成功");
            this.addOrEditDialog = false
            this.searchData.pageNum = 1
            this.getPageList()
          } else {
            this.$message.error("新增失败，请联系管理员");
          }
        })
      } else {
        editGroupControl(this.formData).then(res => {
          if (res.code == 200) {
            this.$message.success("编辑成功");
            this.addOrEditDialog = false
            this.searchData.pageNum = 1
            this.getPageList()
          } else {
            this.$message.error("编辑失败，请联系管理员");
          }
        })
      }
    },
    addCancel() {
      this.addOrEditDialog = false
      this.formData = {
        name: '',
        introduction: '',
        status: 0,
      }
    },
    jumpState(val) {
      switch (val) {
        case 0:
          return '停用'
        case 1:
          return '启用'
        default:
          return '-'
      }
    },
    jumpClass(val) {
      switch (val) {
        case 0:
          return 'waits'
        case 1:
          return 'processs'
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
      // text-align: left;
      color: #666;
      font-size: 14px;
      font-weight: 400;
    }
  }
}

.warehousing_dialog {
  ::v-deep.el-form {
    .el-form-item {
      margin-bottom: 10px;

      .el-form-item__label {
        text-align: left;
      }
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

.common_form_item {
  display: flex;
  align-items: center;
}

.special_info {
  height: 20px;
  line-height: 20px;
  margin: 0px 0px;
}

.processs {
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

.waits {
  width: 58px;
  height: 28px;
  line-height: 28px;
  text-align: center;
  background: rgba(255, 76, 77, 0.1);
  border-radius: 4px 4px 4px 4px;
  color: #FF4C4D;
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
</style>
