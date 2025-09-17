<template>
  <div class="common_page special_class">
    <div class="card_block">
      <div class="card_top">
        <div class="card_title">保养记录</div>
        <div class="card_btn">
          <el-button v-hasPermi="['maintain:devOps:list']" :loading="buttonLoading" icon="el-icon-search" size="mini" type="primary"
                     @click="search">查询
          </el-button>
          <el-button v-hasPermi="['maintain:devOps:list']" :loading="buttonLoading" icon="el-icon-refresh" size="mini"
                     @click="resetFields">重置
          </el-button>
          <el-button v-hasPermi="['maintain:devOps:add']" :loading="buttonLoading" icon="el-icon-plus" plain size="mini" type="primary"
                     @click="addTask">发布任务
          </el-button>
        </div>
      </div>
      <el-form ref="queryForm" :inline="true" :model="searchData" label-width="80px" style="margin-bottom:10px;">
        <el-row>
          <el-col :span="6">
            <el-form-item label="任务名称" prop="taskName">
              <el-input
                  v-model="searchData.taskName"
                  placeholder="请输入内容">
              </el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="负责人" prop="principal">
              <el-select v-model="searchData.principal" clearable filterable placeholder="请选择">
                <el-option
                    v-for="item in principalList"
                    :key="item.userId"
                    :label="item.nickName"
                    :value="item.userId"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="任务时间" prop="batchNumber">
              <el-date-picker
                  v-model="searchData.dates"
                  end-placeholder="结束日期"
                  format="yyyy-MM-dd HH:mm:ss"
                  range-separator="至"
                  start-placeholder="开始日期"
                  style="width:250px"
                  type="datetimerange"
                  value-format="yyyy-MM-dd HH:mm:ss"
                  @change="dateChange"
              >
              </el-date-picker>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </div>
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
        <template #state="scope">
          <div :class="jumpClass(scope.scope.row.state)">{{ jumpState(scope.scope.row.state) }}</div>
        </template>
        <template #operation="scope">
          <el-button v-hasPermi="['maintain:devOps:list']" class="ope_btn" type="text"
                     @click="showDetail(scope.scope.row)">查看详情
          </el-button>
        </template>
      </sysTable>
    </div>
    <!-- 发布任务弹窗 -->
    <el-dialog :visible.sync="showAddTask" append-to-body title="发布任务" width="648px">
      <el-form ref="form" :model="formData" :rules="rules" label-width="100px">
        <el-row>
          <el-col :span="24">
            <el-form-item label="保养名称" prop="taskName">
              <el-input v-model="formData.taskName" placeholder="请输入"/>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="任务类型" prop="taskType">
              <el-select v-model="formData.taskType" allow-create clearable default-first-option disabled
                         filterable placeholder="请选择" style="width:100%">
                <el-option v-for="dict in dict.type.devops_task_type" :key="dict.value" :label="dict.label"
                           :value="dict.value"/>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="负责人" prop="principal">
              <el-select v-model="formData.principal" clearable filterable placeholder="请选择" style="width:100%">
                <el-option
                    v-for="item in principalList"
                    :key="item.userId"
                    :label="item.nickName"
                    :value="item.userId"
                />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col v-for="(item, index) in formData.devices" :key="index" :span="24">
            <el-form-item label="关联设备" prop="mode">
              <el-select v-model="item.productId" clearable filterable placeholder="请选择"
                         style="width:42%" @change="correlationList2(item, index)">
                <el-option
                    v-for="ite in item.correlation1"
                    :key="ite.updateTime"
                    :label="ite.productName"
                    :value="ite.productId"
                />
              </el-select>
              <el-select v-model="item.deviceId" clearable filterable placeholder="请选择"
                         style="width:42%;margin: 0 6px;">
                <el-option
                    v-for="ite in item.correlation2"
                    :key="ite.deviceId"
                    :label="ite.deviceName"
                    :value="ite.deviceId"
                />
              </el-select>
              <div class="operation_btn">
                <div class="operation_btn_content">
                  <el-image :src="commonAdd" style="width:25px;height: 25px;cursor: pointer;"
                            @click="addOneCorrelation"></el-image>
                  <el-image v-if="formData.devices.length>1"
                            :src="commonDel" style="width:25px;height: 25px;margin-left: 5px;cursor: pointer;"
                            @click="delOneCorrelation(index)"></el-image>
                </div>
              </div>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="24">
            <el-form-item label="任务时间" prop="dates">
              <el-date-picker
                  v-model="formData.dates"
                  end-placeholder="结束日期"
                  format="yyyy-MM-dd HH:mm:ss"
                  range-separator="至"
                  start-placeholder="开始日期"
                  style="width:100%"
                  type="datetimerange"
                  value-format="yyyy-MM-dd HH:mm:ss"
                  @change="addDateChange"
              >
              </el-date-picker>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="24">
            <el-form-item label="任务内容" prop="content">
              <el-input v-model="formData.content" placeholder="请输入" rows="4" type="textarea"/>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="addTaskCancel">取 消</el-button>
        <el-button type="primary" @click="addTaskSubmit">提 交</el-button>
      </div>
    </el-dialog>
    <!-- 任务详情弹窗 -->
    <el-dialog :visible.sync="showDetailTask" append-to-body title="任务详情" width="648px">
      <el-form ref="form" :model="detailData" label-width="100px">
        <el-row>
          <el-col :span="24">
            <el-form-item label="保养名称：" prop="taskName">
              <div class="detail_info">{{ detailData.taskName || '-' }}</div>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="任务类型：" prop="taskTypeName">
              <div class="detail_info">{{ detailData.taskTypeName || '-' }}</div>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="负责人：" prop="principalName">
              <div class="detail_info">{{ detailData.principalName || '-' }}</div>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <!-- <el-col :span="24">
            <el-form-item label="关联设备：" prop="mode">
              <div class="detail_info">{{ detailData.equipmentName || '-' }}</div>
            </el-form-item>
          </el-col> -->
          <el-col :span="24">
            <el-form-item label="任务时间：" prop="brand">
              <div class="detail_info">{{ detailData.taskBegin || '-' }} - {{ detailData.taskEnd || '-' }}</div>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="24">
            <el-form-item label="任务内容：" prop="remarks">
              <div class="detail_info">{{ detailData.content || '-' }}</div>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div class="detail_bottom">
        <div class="detail_bottom_title">任务进度</div>
        <div class="detail_bottom_content pa_scrollbar_primary">
          <div v-for="(item, index) in detailData.taskProgresses" :key="index" class="single_progress">
            <div class="single_progress_left">
              <div class="single_progress_serial">{{ index + 1 }}</div>
              <div class="single_progress_text">{{ item.operatorName }}</div>
              <div class="single_progress_text">-</div>
              <div class="single_progress_text">{{ item.progressContent }}</div>
            </div>
            <div class="single_progress_time">{{ item.operationTime }}</div>
            <div class="single_progress_line"></div>
          </div>
        </div>
      </div>
      <div v-if="detailData.imgLists&&detailData.imgLists.length>0" class="detail_bottom special_bottom">
        <div class="detail_bottom_title">图片</div>
        <imageUpload ref="image-upload" :disabled="true" :fileSize="2" :limit="detailData.imgLists.length"
                     :value="detailData.imgLists"></imageUpload>
      </div>
      <div slot="footer" class="dialog-footer">
        <el-button @click="detailTaskCancel">取 消</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>

import {
  getInspectionRouteList,
  addInspectionRoute,
  editInspectionRoute,
  delInspectionRoute,
  getInspectionRoutePunch
} from '../api/maintain/index'
import {getMaintenanceList, getDetails, addTask, correlationList1, correlationList2,} from '../api/maintain/devops'
import {listUser} from '@/api/system/user'
import sysTable from '../components/SysTable'
import Title from '../components/Title';
import ImageUpload from "@/components/ImageUpload" 

export default {
  name: 'equipmentEnergy',
  dicts: ['devops_task_type', 'devops_task_status'],
  components: {
    ImageUpload,
    sysTable,
    Title
  },
  data() {
    return {
      searchData: {
        pageSize: 10,
        pageNum: 1,
        taskType: 3,
        taskName: '',
        principal: '',
        taskBegin: '',
        taskEnd: '',
        dates: []
      },
      setTableData: [],
      pageTotal: 0,
      buildList: [],
      setTableColumns: [
        {
          label: '任务单号',
          prop: 'taskNumber',
          width: '220',
          align: 'center',
          fixed: 'left',
          showOverflowTooltip: true
        },
        {
          label: '任务名称',
          prop: 'taskName',
          width: '220',
          align: 'center',
          showOverflowTooltip: true
        },
        {
          label: '负责人',
          prop: 'principalName',
          width: '220',
          align: 'center',
          showOverflowTooltip: true
        },
        {
          label: '关联设备',
          prop: 'deviceName',
          minWidth: '220',
          align: 'center',
          showOverflowTooltip: true
        },
        {
          label: '处理意见',
          prop: 'handlingOpinion',
          minWidth: '220',
          align: 'center',
          showOverflowTooltip: true
        },
        {
          label: '完成时间',
          prop: 'taskFinishDate',
          width: '220',
          align: 'center',
          showOverflowTooltip: true
        },
        {
          label: '操作',
          prop: 'operation',
          width: '220',
          fixed: 'right',
          align: 'center'
        },
      ],
      buttonLoading: false,
      // 类型下拉
      typeList: [],
      // 负责人下拉
      principalList: [],
      formData: {
        devices: [{
          deviceId: '',
          productName: '',
          correlation1: this.correlation1,
          correlation2: []
        }],
        taskType: '3'
      },
      // 处理意见数据
      dealData: {},
      // 详情数据
      detailData: {},
      rules: {},
      commonAdd: require('../images/common_add.png'),
      commonDel: require('../images/common_del.png'),
      // 发布任务
      showAddTask: false,
      // 关联设备1
      correlation1: [],
      // 任务详情弹窗
      showDetailTask: false,
    }
  },
  mounted() {
    this.getPageList()
    this.userList()
    this.correlationList1()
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
        taskType: 3,
        taskName: '',
        principal: '',
        taskBegin: '',
        taskEnd: '',
        dates: []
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
      getMaintenanceList(this.searchData).then(res => {
        this.setTableData = res.data.list || []
        this.pageTotal = res.data.total || 0
        this.buttonLoading = false
      }).finally(() => {
        this.buttonLoading = false
      })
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
          return 'processs '
        case 1:
          return 'waits'
          // case 3:
          //   return 'completes waits'
        default:
          return '-'
      }
    },
    dateChange(val) {
      if (val && val.length > 1) {
        this.searchData.taskBegin = val[0]
        this.searchData.taskEnd = val[1]
      }
    },
    addDateChange(val) {
      if (val && val.length > 1) {
        this.formData.taskBegin = val[0]
        this.formData.taskEnd = val[1]
      } else {
        this.formData.taskBegin = ''
        this.formData.taskEnd = ''
      }
    },
    // 负责人下拉
    userList() {
      listUser().then(res => {
        this.principalList = res.rows || []
      })
    },
    // 关联设备1下拉
    correlationList1() {
      correlationList1().then(res => {
        this.correlation1 = res.rows || []
        this.formData.devices[0].correlation1 = this.correlation1
      })
    },
    // 关联设备2下拉
    correlationList2(item, index) {
      const datas = item
      datas.correlation2 = []
      const obj = {
        productId: item.productId
      }
      correlationList2(obj).then(res => {
        datas.correlation2 = res.rows || []
        this.$set(this.formData.devices, index, datas)
      })

    },
    // 发布任务
    addTask() {
      this.showAddTask = true
    },
    // 新增一项关联设备
    addOneCorrelation() {
      this.formData.devices.push({
        deviceId: '',
        productName: '',
        correlation1: this.correlation1,
        correlation2: []
      })
    },
    // 删除一项关联设备
    delOneCorrelation(val) {
      this.formData.devices.splice(val, 1)
    },
    // 取消发布任务
    addTaskCancel() {
      this.showAddTask = false
      this.formData = {
        devices: [{
          deviceId: '',
          productName: '',
          correlation1: this.correlation1,
          correlation2: []
        }],
        taskType: '3'
      }
    },
    // 提交发布任务
    addTaskSubmit() {
      addTask(this.formData).then(res => {
        if (res.code == 200) {
          this.$message.success('新增成功');
          this.addTaskCancel()
          // this.searchData.pageNum = 1
          // this.getPageList()
          this.$router.push('/yuanchengyunwei/taskManage')
        }
      })
    },
    // 查看详情
    showDetail(val) {
      const obj = {
        taskType: val.taskType,
        id: val.id
      }
      getDetails(obj).then(res => {
        this.detailData = res.data || {}
        this.detailData.imgLists = []
        if (this.detailData.imageUrlList && this.detailData.imageUrlList.length > 0) {
          this.detailData.imageUrlList.map(item => {
            this.detailData.imgLists.push(item.imgUrl)
          })
        }
        this.showDetailTask = true
      })
    },
    // 详情弹窗关闭
    detailTaskCancel() {
      this.showDetailTask = false
    },

  }
}
</script>

<style lang="scss" scoped>
.common_page {
  height: 100%;
  // background: #fff !important;
  overflow: hidden !important;
}

.special_class {
  background: #f3f4f5 !important;
  padding: 16px 20px;
  overflow: auto !important;
}

.page_content_bottom {
  background: #fff;
  padding: 15px;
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
  background: #fff;

  .special_form_item {
    .el-form-item__content {
      height: 35px !important;
      line-height: 35px !important;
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


.alone_title {
  margin: 20px 0;
}

.route_bottom_data {
  .single_route {
    display: flex;
    align-items: center;
    margin-bottom: 10px;

    .single_route_num {
      height: 24px;
      width: 24px;
      background: #3399FF;
      border-radius: 4px 0px 0px 4px;
      color: #fff;
      line-height: 24px;
      font-size: 14px;
      text-align: center;
    }

    .single_route_icon {
      cursor: pointer;
    }
  }
}

.add_box {
  display: flex;
  align-items: center;
  margin-top: 18px;
  cursor: pointer;

  .add_box_title {
    margin-left: 4px;
    line-height: 20px;
    color: #3399FF;
    font-size: 14px;
  }
}

::v-deep.special_line_detail {
  .el-dialog__body {
    min-height: 200px;
  }
}

.routeDetailBox {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  margin-bottom: 10px;

  .single_detail_route {
    display: flex;
    align-items: center;
    margin-bottom: 10px;

    .single_detail_line {
      width: 20px;
      height: 2px;
      background: #3399FF;
    }

    .single_detail_data {
      display: flex;
      align-items: center;
      margin: 0 4px;

      .single_detail_num {
        width: 24px;
        height: 24px;
        background: #3399FF;
        border-radius: 4px 0px 0px 4px;
        font-size: 14px;
        color: #fff;
        line-height: 24px;
        text-align: center;
      }

      .single_detail_name {
        width: 66px;
        height: 24px;
        border-radius: 0px 4px 4px 0px;
        box-sizing: border-box;
        opacity: 1;
        border: 1px solid #3399FF;
        font-size: 14px;
        color: #333;
        line-height: 24px;
        text-align: center;
      }
    }
  }
}

.common_line {
  margin-bottom: 20px;
  height: 1px;
  background: rgba(0, 0, 0, 0.08);
}

.customize_box {
  display: flex;
  align-items: center;
}

.check_box {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  margin-bottom: 10px;

  .single_check_item {
    margin-bottom: 10px;
  }
}

.maintenan_item {
  .maintenan_item_tips {
    color: #999999;
    line-height: 20px;
    font-size: 14px;
    margin: 20px 0px;
  }

  .maintenan_item_data {
    display: flex;
    align-items: center;
    flex-wrap: wrap;

    .single_maintenan_item {
      background: #FFFFFF;
      border-radius: 4px 4px 4px 4px;
      border: 1px solid #3399FF;
      min-width: 52px;
      // height: 36px;
      padding: 8px 12px;
      font-size: 14px;
      color: #3399FF;
      text-align: center;
      margin-right: 10px;
      margin-bottom: 10px;
    }
  }
}

.single_check_item {
  margin-right: 10px;
  margin-bottom: 10px;
  display: flex;
  align-items: center;
  padding: 0 6px 0px 12px;
  background: rgba(51, 153, 255, 0.1);
  border-radius: 4px 4px 4px 4px;
  line-height: 14px;
  height: 24px;
  font-size: 14px;
  color: #333;
}

.card_block {
  background: #fff;
  padding: 15px 15px 0px 15px;
  margin-bottom: 20px;
}

.operation_btn {
  position: absolute;
  right: 0px;
  top: 0px;

  .operation_btn_content {
    height: 33px;
    display: flex;
    align-items: center;

  }
}

.detail_bottom {
  height: 200px;
  background: #F7F8F9;
  border: 1px solid rgba(0, 0, 0, 0.08);
  padding: 20px;
  margin-bottom: 20px;

  .detail_bottom_title {
    font-size: 14px;
    font-weight: 400;
    color: #333333;
    line-height: 20px;
    margin-bottom: 10px;
  }

  .detail_bottom_content {
    height: 130px;
    overflow: auto;

    .single_progress {
      height: 40px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 10px;
      background: #FFFFFF;
      border-radius: 4px 4px 4px 4px;
      border: 1px solid rgba(0, 0, 0, 0.08);
      position: relative;
      margin-bottom: 10px;

      .single_progress_left {
        display: flex;
        align-items: center;

        .single_progress_serial {
          width: 20px;
          height: 20px;
          background: #3399FF;
          border-radius: 10px 10px 10px 10px;
          line-height: 20px;
          text-align: center;
          color: #fff;
        }

        .single_progress_text {
          margin-left: 10px;
          font-size: 14px;
          font-weight: 400;
          color: #333333;
          line-height: 20px;
        }
      }

      .single_progress_time {
        font-size: 14px;
        font-weight: 400;
        color: #999999;
        line-height: 20px;
      }

      .single_progress_line {
        position: absolute;
        width: 1px;
        height: 10px;
        background: rgba(0, 0, 0, 0.08);
        left: 20px;
        bottom: -10px;
      }
    }

    .single_progress:last-of-type {
      .single_progress_line {
        display: none;
      }
    }
  }
}

.special_bottom {
  height: unset;
}
</style>
