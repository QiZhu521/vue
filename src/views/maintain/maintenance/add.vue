<template>
  <div class="common_page special_class">
    <el-form ref="form" :model="formData" :rules="rules" label-width="130px">
      <!-- 故障报修列表 -->
      <el-card class="box-card">
        <div class="common_titless alone_title">
          <span>关联设备</span>
          <div class="btns">
            <el-button type="primary" @click="glsbClick">选择</el-button>
          </div>
        </div>
        <div class="common_line"></div>
        <el-row>
          <el-col :span="12">
            <el-form-item label="设备名称" prop="device.deviceName">
              <el-input v-model="formData.device.deviceName" :disabled="true" placeholder="请输入"/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="设备编号" prop="device.serialNumber">
              <el-input v-model="formData.device.serialNumber" :disabled="true" placeholder="请输入"/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="规格型号" prop="device.modelName">
              <el-input v-model="formData.device.modelName" :disabled="true" placeholder="请输入"/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="设备类型" prop="device.productName">
              <el-input v-model="formData.device.productName" :disabled="true" placeholder="请输入"/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="存放位置" prop="device.placement">
              <el-input v-model="formData.device.placement" :disabled="true" placeholder="请输入"/>
            </el-form-item>
          </el-col>
        </el-row>
      </el-card>
      <el-card class="box-card">
        <div class="common_titless alone_title">
          <span>计划信息</span>
          <div class="btns">
          </div>
        </div>
        <div class="common_line"></div>
        <el-row>
          <el-col :span="12">
            <el-form-item label="计划编号" prop="taskNumber">
              <el-input v-model="formData.taskNumber" :readonly="true" placeholder="自动生成"/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="计划名称" prop="taskName">
              <el-input v-model="formData.taskName" placeholder="请输入"/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="计划开始时间" prop="taskBegin">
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
            <el-form-item label="计划结束时间" prop="taskEnd">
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
          <el-col :span="12">
            <el-form-item label="计划类型" prop="maintain.taskTypeId">
              <el-select v-model="formData.maintain.taskTypeId" allow-create
                         clearable default-first-option
                         filterable placeholder="请选择" style="width:100%">
                <el-option v-for="dict in dict.type.devops_maintain_type"
                           :key="dict.value"
                           :label="dict.label" :value="dict.value"/>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="执行周期规则" prop="maintain.period">
              <el-input v-model="formData.maintain.period" type="number"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="执行规则描述" prop="content">
              <el-input v-model="formData.content" :rows="4"
                        placeholder="请输入" type="textarea"/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="是否停机" prop="maintain.isDown">
              <el-select v-model="formData.maintain.isDown" clearable placeholder="请选择是否停机"
                         size="small">
                <el-option v-for="dict in dict.type.devops_repair_isdown" :key="dict.value"
                           :label="dict.label" :value="parseInt(dict.value)"/>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="备注" prop="maintain.remark">
              <el-input v-model="formData.maintain.remark" :rows="4"
                        placeholder="请输入" type="textarea"/>
            </el-form-item>
          </el-col>
        </el-row>
      </el-card>
      <el-card class="box-card">
        <div class="common_titless alone_title">
          <span>保养人员</span>
          <div class="btns">
          </div>
        </div>
        <div class="common_line"></div>
        <el-row>
          <el-col :span="12">
            <el-form-item label="保养人" prop="maintain.staffName">
              <el-input v-model="formData.maintain.staffName" @click.native="selectStaffUser"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="保养负责人" prop="maintain.maintainHumanName">
              <el-input v-model="formData.maintain.maintainHumanName"
                        @click.native="selectMaintainHumanUser"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
      </el-card>
      <el-card style="margin-bottom:10px;">
        <div class="common_titless alone_title">
          <span>保养项目</span>
          <div class="btns">
            <el-button type="primary" @click="byxmClick">添加</el-button>
          </div>
        </div>
        <div class="common_line"></div>
        <div>
          <sysTable
              :columns="rkmxTableColumns"
              :data="rkmxTableData"
          ></sysTable>
        </div>
      </el-card>
      <el-card style="margin-bottom:10px;">
        <div class="common_titless alone_title">保养图片</div>
        <div class="common_line"></div>
        <el-row>
          <el-col :span="24">
            <image-upload ref="image-upload" v-model="maintainImgs" :fileSize="10" :limit="10"></image-upload>
          </el-col>
        </el-row>
      </el-card>

      <div class="page_content_bottom">
        <el-row>
          <el-col :span="24" class="text-center">
            <el-button :loading="buttonLoading" @click="closeDetail">关闭</el-button>
            <el-button :loading="buttonLoading" type="primary" @click="submitClick">提交</el-button>
          </el-col>
        </el-row>
      </div>
    </el-form>

    <!-- 设备列表 -->
    <deviceList ref="deviceList" @deviceEvent="getSelectProductDevice($event, 1)"></deviceList>
    <!-- 选择用户 -->
    <user-list ref="userStaffList" @userEvent="getUserStaffData($event)"/>
    <!-- 选择用户 -->
    <user-list ref="userMaintainHumanList" @userEvent="getUserMaintainHumanData($event)"/>

    <el-dialog
        :before-close="handleByxmItemDialogClose"
        :visible.sync="byxmItemDialog.open"
        append-to-body
        title="提示"
        width="30%">
      <el-form ref="byxmItemForm" :model="byxmItemForm" :rules="byxmItemRules" label-width="150px">
        <el-form-item label="保养项目:" prop="itemValue">
          <el-select v-model="byxmItemForm.itemValue" placeholder="请选择">
            <el-option
                v-for="item in dict.type.devops_maintain_item"
                :key="item.value"
                :label="item.label"
                :value="item.value">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="保养部位:" prop="maintainArea">
          <el-select v-model="byxmItemForm.maintainArea" placeholder="请选择">
            <el-option
                v-for="item in dict.type.devops_maintain_item_area"
                :key="item.value"
                :label="item.label"
                :value="item.value">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="保养级别:" prop="maintainLevel">
          <el-select v-model="byxmItemForm.maintainLevel" placeholder="请选择">
            <el-option
                v-for="item in dict.type.devops_maintain_item_level"
                :key="item.value"
                :label="item.label"
                :value="item.value">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="保养内容:" prop="maintainContent">
          <el-input v-model="byxmItemForm.maintainContent" type="textarea"></el-input>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
                <el-button @click="handleByxmItemDialogClose">取 消</el-button>
                <el-button type="primary" @click="handleByxmItemDialogClick">确 定</el-button>
            </span>
    </el-dialog>
  </div>

</template>

<script>

import {addTask,} from '../api/maintain/devops';
import sysTable from '../components/SysTable/index.vue';
import Title from '../components/Title/index.vue';
import userList from "@/views/iot/sip/user-list.vue";
import deviceList from "@/views/maintain/device/device-list.vue";
import ImageUpload from "../components/ImageUpload";

export default {
  name: 'equipmentEnergy',
  dicts: ['devops_maintain_type', 'devops_task_status', 'devops_repair_isdown', 'devops_maintain_item', 'devops_maintain_item_area', 'devops_maintain_item_level'],
  components: {
    deviceList, userList,
    sysTable,
    Title,
    ImageUpload,
  },
  data() {
    ////
    return {
      rkmxTableData: [],
      rkmxTableColumns: [
        {label: '序号', type: 'index', align: 'center'},
        {label: '保养项目名称', prop: 'itemName', align: 'center'},
        {label: '保养部位', prop: 'maintainArea', align: 'center'},
        {label: '保养级别', prop: 'maintainLevel', align: 'center'},
        {label: '保养要求', prop: 'maintainContent', align: 'center'},
      ],
      searchData: {
        pageSize: 10,
        pageNum: 1,
        taskType: 3,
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
      maintainImgs: [],
      formData: {
        device: {},
        maintain: {},
        devices: [{}],
        taskType: '3',
      },
      // 处理意见数据
      dealData: {},
      // 详情数据
      detailData: {},
      rules: {
        "device.deviceName": [
          {required: true, message: "请选择设备", trigger: "change"},
        ],
        "taskName": [
          {required: true, message: "请输入计划名称", trigger: "change"},
        ],
        "taskBegin": [
          {required: true, message: "请选择开始时间", trigger: "change"},
        ],
        "taskEnd": [
          {required: true, message: "请选择结束时间", trigger: "change"},
        ],
        "maintain.taskTypeId": [
          {required: true, message: "请选择计划类型", trigger: "change"},
        ],
        "content": [
          {required: true, message: "请输入执行规则描述", trigger: "blur"},
        ],
        "maintain.period": [
          {required: true, message: "请输入周期规则", trigger: "blur"},
        ],
        "maintain.isDown": [
          {required: true, message: "请选择是否停机", trigger: "change"},
        ],
        "maintain.staffName": [
          {required: true, message: "保养人不能为空", trigger: "change"}
        ],
        "maintain.maintainHumanName": [
          {required: true, message: "保养负责人不能为空", trigger: "change"}
        ],
      },
      // 发布任务
      showAddTask: false,
      // 关联设备1
      correlation1: [],
      // 零备件1
      spareParts1: [],
      // 任务详情弹窗
      showDetailTask: false,
      byxmItemDialog: {
        open: false,
      },
      byxmItemForm: {
        itemValue: '',
        itemName: '',
      },
      byxmItemRules: {
        itemName: [
          {required: true, message: "保养项目名称不能为空", trigger: "blur"}
        ],
        itemValue: [
          {required: true, message: "保养项目值不能为空", trigger: "blur"}
        ],
      },
    };
  },
  mounted() {
  },
  methods: {
    glsbClick() {
      // 刷新子组件
      this.$refs.deviceList.queryParams.pageNum = 1;
      this.$refs.deviceList.openDeviceList = true;
      this.$refs.deviceList.getList();
    },
    /**获取选中的产品或设备
     * type 1=设备集合，2=产品
     */
    getSelectProductDevice(data, type) {
      if (data.selectedDeviceList) {
        this.formData.device = data.selectedDeviceList[0]
      }
    },
    selectStaffUser() {
      this.$refs.userStaffList.open = true;
      this.$refs.userStaffList.getList();
    },
    getUserStaffData(user) {
      if (user) {
        this.$set(this.formData.maintain, 'staffId', user.userId)
        this.$set(this.formData.maintain, 'staffName', user.nickName)
      }
    },
    selectMaintainHumanUser() {
      this.$refs.userMaintainHumanList.open = true;
      this.$refs.userMaintainHumanList.getList();
    },
    getUserMaintainHumanData(user) {
      if (user) {
        this.$set(this.formData.maintain, 'maintainHuman', user.userId)
        this.$set(this.formData.maintain, 'maintainHumanName', user.nickName)
      }
    },

    handleByxmItemDialogClose() {
      this.byxmItemDialog.open = false;
    },
    handleByxmItemDialogClick() {
      this.$refs["byxmItemForm"].validate(valid => {
        if (valid) {
          this.byxmItemForm.maintainTaskId = this.formData.id;
          for (const it of this.dict.type.devops_maintain_item) {
            if (it.value == this.byxmItemForm.itemValue) {
              this.byxmItemForm.itemName = it.label;
            }
          }
          this.rkmxTableData.push(this.byxmItemForm);
          this.byxmItemDialog.open = false;
        }
      });
    },
    byxmClick() {
      this.byxmItemDialog.open = true;
    },
    closeDetail() {
      this.$router.push(`/device-maintain/maintenance-list`)
    },
    submitClick() {
      if (!this.rkmxTableData || this.rkmxTableData.length <= 0) {
        this.$modal.msgError('保养项目不能为空!');
        return false;
      }
      this.formData.maintain.tasksItems = this.rkmxTableData;
      // rkmxTableData
      this.formData.device.createTime = null;
      this.formData.devices = [this.formData.device];
      this.$refs.form.validate((valid) => {
        if (valid) {
          if (this.maintainImgs && this.maintainImgs.length > 0) {
            const imgs = this.maintainImgs.split(',');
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

    }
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
  //background: #f3f4f5 !important;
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
