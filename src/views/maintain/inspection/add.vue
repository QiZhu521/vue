<template>
  <div class="common_page special_class">
    <el-form ref="form" :model="formData" :rules="rules" label-width="150px">
      <!-- 执行巡检任务 -->
      <el-card style="margin-bottom:10px;">
        <div class="common_titless alone_title">任务信息</div>
        <div class="common_line"></div>
        <el-row>
          <el-col :span="12">
            <el-form-item label="任务名称:" prop="taskName">
              <el-input v-model="formData.taskName" placeholder="请输入任务名称"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="任务编号:" prop="taskNumber">
              <el-input v-model="formData.taskNumber" :readonly="true" placeholder="自动生成"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="开始时间:" prop="taskBegin">
              <el-date-picker
                  v-model="formData.taskBegin"
                  default-time=""
                  format="yyyy-MM-dd HH:mm:ss"
                  placeholder="选择日期时间"
                  style="width: 100%"
                  type="datetime"
                  value-format="yyyy-MM-dd HH:mm:ss">
              </el-date-picker>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="计划结束时间:" prop="taskEnd">
              <el-date-picker
                  v-model="formData.taskEnd"
                  default-time=""
                  format="yyyy-MM-dd HH:mm:ss"
                  placeholder="选择日期时间"
                  style="width: 100%"
                  type="datetime"
                  value-format="yyyy-MM-dd HH:mm:ss">
              </el-date-picker>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="备注:" prop="remark">
              <el-input v-model="formData.remark" placeholder="请输入备注"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
      </el-card>
      <el-card style="margin-bottom:10px;">
        <div class="common_titless alone_title">巡检人员</div>
        <div class="common_line"></div>
        <el-row>
          <el-col :span="12">
            <el-form-item label="巡检人:" prop="inspection.executorName">
              <el-input v-model="formData.inspection.executorName" placeholder="请选择巡检人"
                        suffix-icon="el-icon-search"
                        @click.native="selectStaffUser"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="巡检负责人:" prop="inspection.principalName">
              <el-input v-model="formData.inspection.principalName"
                        placeholder="请选择巡检负责人"
                        suffix-icon="el-icon-search" @click.native="selectMaintainHumanUser"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="巡检类型:" prop="type">
              <el-radio-group v-model="formData.type">
                <el-radio v-for="dict in inspectionTypeList" :key="dict.value" :label="dict.value">
                  {{ dict.label }}
                </el-radio>
              </el-radio-group>
            </el-form-item>
          </el-col>
        </el-row>
      </el-card>
      <el-card style="margin-bottom:10px;">
        <div class="common_titless alone_title">
          <span>巡检路线</span>
          <div class="btns">
            <el-button type="success" @click="xjlxSaveClick">选择路线</el-button>
          </div>
        </div>
        <div class="common_line" style="margin-bottom: 15px;"></div>
        <el-row>
          <el-col :span="12">
            <el-form-item label="路线名称:">
              <div class="detail_info">{{ currentRoute.name || '-' }}</div>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="备注信息:">
              <div class="detail_info">{{ currentRoute.name || '-' }}</div>
            </el-form-item>
          </el-col>
        </el-row>
        <sysTable
            :columns="xjlxTableColumns"
            :data="currentRoute.routeList"
        >
          <template #remark="{scope}">
            <el-input v-model="scope.row.remark" placeholder="请输入"/>
          </template>
        </sysTable>
      </el-card>
    </el-form>
    <div class="page_content_bottom">
      <el-row>
        <el-col :span="24" class="text-center">
          <el-button :loading="buttonLoading" @click="toBack">
            关闭
          </el-button>
          <el-button :loading="buttonLoading" type="primary" @click="submitClick">
            确认
          </el-button>
        </el-col>
      </el-row>

    </div>

    <el-dialog
        :before-close="handleXjlxItemDialogClose"
        :visible.sync="xjlxItemDialog.open"
        append-to-body
        title="提示"
        width="30%">
      <sysTable
          :columns="xjlxItemTableColumns"
          :data="xjlxItemTableData"
      >
        <template #radio="scope">
          <input name="xjlxItemRadio" type="radio" @click="clickRadioRow($event, scope.scope.row)"/>
        </template>
      </sysTable>
      <span slot="footer" class="dialog-footer">
                <el-button @click="handleXjlxItemDialogClose">取 消</el-button>
                <el-button type="primary" @click="handleXjlxItemDialogClick">确 定</el-button>
            </span>
    </el-dialog>


    <!-- 选择用户 -->
    <user-list ref="userStaffList" @userEvent="getUserStaffData($event)"/>
    <!-- 选择用户 -->
    <user-list ref="userMaintainHumanList" @userEvent="getUserMaintainHumanData($event)"/>
  </div>
</template>

<script>

import {addTask, getDetails, getMaintenanceList, getRouteList} from '../api/maintain/devops';
import {listUser} from '@/api/system/user';
import sysTable from '../components/SysTable/index.vue';
import Title from '../components/Title/index.vue';
import userList from "@/views/iot/sip/user-list.vue";
import inspection from "@/views/maintain/inspection/index.vue";

export default {
  name: 'equipmentEnergy',
  computed: {
    inspection() {
      return inspection
    }
  },
  dicts: ['devops_task_type', 'devops_task_status'],
  components: {
    userList,
    sysTable,
    Title,
  },
  data() {
    ////
    return {
      xjlxTable: {
        pageNum: 0,
        pageTotal: 0,
        pageSize: 0,
      },
      xjlxTableData: [],
      xjlxTableColumns: [
        {label: '序号', type: 'index', align: 'center'},
        {label: '设备名称', prop: 'name', align: 'center'},
        {label: '设备类型', prop: 'productName', align: 'center'},
        {label: '是否已巡检', prop: 'checked', align: 'center'},
        {label: '巡检时间', prop: 'checkedTime', align: 'center'},
        {label: '备注', prop: 'remark', align: 'center'},
      ],
      isEdit: false,
      searchData: {
        pageSize: 10,
        pageNum: 1,
        taskType: 1,
        taskName: '',
        principal: '',
        taskBegin: '',
        taskEnd: '',
        dates: [],
      },
      setTableData: [],
      pageTotal: 0,
      buildList: [],
      buttonLoading: false,
      // 类型下拉
      typeList: [],
      // 负责人下拉
      principalList: [],
      formData: {
        type: 1,
        inspection: {
          routeLists: []
        },
        taskType: '2'
      },
      // 处理意见数据
      dealData: {},
      // 详情数据
      detailData: {},
      // 发布任务
      showAddTask: false,
      // 关联设备1
      correlation1: [],
      // 零备件1
      spareParts1: [],
      // 任务详情弹窗
      showDetailTask: false,
      route1: [],
      xjlxItemDialog: {
        open: false,
      },
      xjlxItemTableData: [],
      xjlxItemTableColumns: [
        {prop: 'radio', width: '50'},
        {label: '序号', type: 'index', align: 'center'},
        {label: '巡检路线', prop: 'name', align: 'center'},
        {label: '备注', prop: 'remark', align: 'center', showOverflowTooltip: true},
      ],
      selectedRoute: {
        routeList: [],
      },
      currentRoute: {
        routeList: [],
      },
      rules: {
        "taskName": [
          {required: true, message: "任务主题不能为空",}
        ],
        "taskBegin": [
          {required: true, message: "任务开始时间",}
        ],
        "taskEnd": [
          {required: true, message: "任务结束时间",}
        ],
        "inspection.executorName": [
          {required: true, message: "巡检人不能为空",}
        ],
        "inspection.principalName": [
          {required: true, message: "巡检负责人不能为空",}
        ],
        "type": [
          {required: true, message: "巡检类型不能为空",}
        ],
      },
      inspectionTypeList: [
        {label: '巡检', value: 1},
        {label: '点检', value: 2},
      ]
    };
  },
  mounted() {
    this.getRouteList();
  },
  methods: {
    resetFields() {
      this.searchData = {
        pageSize: 10,
        pageNum: 1,
        taskType: 1,
        taskName: '',
        principal: '',
        taskBegin: '',
        taskEnd: '',
        dates: [],
      };
    },
    toBack() {
      this.$router.go(-1)
    },
    sizeChange(val) {
      this.searchData.pageSize = val;
      this.getPageList();
    },
    currentChange(val) {
      this.searchData.pageNum = val;
      this.getPageList();
    },
    getPageList() {
      if (this.device && this.device.deviceId) {
        this.searchData.deviceId = this.device.deviceId;
      }
      getMaintenanceList(this.searchData).then(res => {
        console.log(res, '列表');
        this.setTableData = res.data.list || [];
        this.pageTotal = res.data.total || 0;
        this.buttonLoading = false;
      }).finally(() => {
        this.buttonLoading = false;
      });
    },
    jumpState(val) {
      switch (val) {
        case 0:
          return '停用';
        case 1:
          return '启用';
        default:
          return '-';
      }
    },
    jumpClass(val) {
      switch (val) {
        case 0:
          return 'processs';
        case 1:
          return 'waits';
          // case 3:
          //   return 'completes waits'
        default:
          return '-';
      }
    },
    dateChange(val) {
      if (val && val.length > 1) {
        this.searchData.taskBegin = val[0];
        this.searchData.taskEnd = val[1];
      }
    },
    // 负责人下拉
    userList() {
      listUser().then(res => {
        this.principalList = res.rows || [];
      });
    },
    // 发布任务
    addTask() {
      this.showAddTask = true;
    },
    // 查看详情
    showDetail(val) {
      const obj = {
        taskType: val.taskType,
        id: val.id,
      };
      getDetails(obj).then(res => {
        this.detailData = res.data || {};
        this.detailData.imgLists = [];
        if (this.detailData.imageUrlList && this.detailData.imageUrlList.length > 0) {
          this.detailData.imageUrlList.map(item => {
            this.detailData.imgLists.push(item.imgUrl);
          });
        }
        this.showDetailTask = true;
      });
    },
    xjlxSaveClick() {
      this.xjlxItemDialog.open = true;

    },
    // 获取路线下拉
    getRouteList() {
      const obj = {};
      getRouteList(obj).then(res => {
        this.xjlxItemTableData = res.data?.list || [];
      });
    },
    handleXjlxItemDialogClose() {
      this.xjlxItemDialog.open = false;
    },
    handleXjlxItemDialogClick() {
      this.handleXjlxItemDialogClose();
      this.currentRoute = this.selectedRoute;
    },
    clickRadioRow(event, row) {
      this.selectedRoute = row;
    },
    submitClick() {
      console.log(this.currentRoute.routeList.length)
      if (!this.currentRoute.routeList || this.currentRoute.routeList.length <= 0) {
        this.$modal.msgError("未选择路线");
        return false;
      }

      this.formData.inspection.routesId = this.currentRoute.id;
      this.formData.inspection.routesName = this.currentRoute.name;
      this.formData.inspection.routeLists = this.currentRoute.routeList;
      this.$refs.form.validate((valid) => {
        if (valid) {
          if (this.repairImgs && this.repairImgs.length > 0) {
            const imgs = this.repairImgs.split(',');
            const imgList = imgs.map(i => ({
              imgUrl: i,
            }))
            this.formData.imageUrlList = imgList;
          }
          addTask(this.formData).then(resp => {
            this.$modal.msgSuccess("保存成功");
            this.$router.go(-1);
          })
        }
      });

    },

    selectStaffUser() {
      this.$refs.userStaffList.open = true;
      this.$refs.userStaffList.getList();
    },
    getUserStaffData(user) {
      if (user) {
        this.$set(this.formData.inspection, 'executor', user.userId)
        this.$set(this.formData.inspection, 'executorName', user.nickName)
      }
    },
    selectMaintainHumanUser() {
      this.$refs.userMaintainHumanList.open = true;
      this.$refs.userMaintainHumanList.getList();
    },
    getUserMaintainHumanData(user) {
      if (user) {
        this.$set(this.formData.inspection, 'principalId', user.userId)
        this.$set(this.formData.inspection, 'principalName', user.nickName)
      }
    },

  },
};
</script>

<style lang="scss" scoped>
.el-card {
  margin-bottom: 20px;
}

.common_page {
  height: 100%;
  overflow: hidden !important;

  .common_titless {
    margin: 10px 0;
    display: flex;
    justify-content: space-between;
    align-items: center;

    .btns {
      text-align: right;
    }
  }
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

.top {
  .top-title {
    display: flex;
    justify-content: space-between;
    padding: 20px 20px 0 20px;

    .title {
      display: flex;
      align-items: center;
      height: 50px;
      font-size: 30px;
      font-weight: 700;

      span {
        margin-left: 10px;
      }
    }

    .oper-btn {

    }
  }

  .top-content {
    padding: 0 20px;
    display: flex;

    .item {
      display: flex;
      width: 300px;
      line-height: 50px;
      flex-direction: column;

      .item-label {
        width: 120px;
      }

      .item-text {
        flex: 1;
      }
    }
  }

  .top-tabs {
    padding: 0 40px;

    ::v-deep .el-tabs__header {
      margin-bottom: 0;

      .el-tabs__item {
        font-size: 15px;
        height: 50px;
        line-height: 50px;
      }
    }
  }
}

</style>
