<template>
  <div class="common_page">
    <div ref="mainContent" class="main_content">
      <el-card :body-style="{ padding: '0px' }" style="margin-bottom:10px;">
        <div class="top">
          <div class="top-title">
            <div class="title">
              <img height="50" src="../images/inspection.svg" width="50"/>
              <span>{{ formData.taskName }}</span>
            </div>
          </div>
          <div class="top-content">
            <div class="items">
              <div class="item">
                <div class="item-label">创建人 ：</div>
                <div class="item-text">{{ formData.creator }}</div>
              </div>
              <div class="item">
                <div class="item-label">创建时间 ：</div>
                <div class="item-text">{{ formData.createTime }}</div>
              </div>
            </div>

            <div class="items">
              <div class="item">
                <div class="item-label">所在部门 ：</div>
                <div class="item-text">{{ formData.deviceName }}</div>
              </div>
            </div>
          </div>
          <div class="common_line"></div>
          <div class="top-tabs">
            <el-tabs v-model="activeName" @tab-click="handleTabClick">
              <el-tab-pane label="任务信息" name="rwxx"></el-tab-pane>
              <el-tab-pane label="巡检项目" name="xjxm"></el-tab-pane>
              <el-tab-pane label="关联图片" name="gltp"></el-tab-pane>
            </el-tabs>
          </div>
        </div>
      </el-card>
      <!-- tabPane-->
      <div v-if="activeName == 'rwxx'">
        <el-card style="margin-bottom:10px;">
          <div class="common_titless alone_title">
            <span>任务信息</span>
            <div class="btns">
              <el-button v-if="!rwxxEdit" type="primary" @click="rwxxEditClick">修改</el-button>
              <el-button v-if="rwxxEdit" @click="rwxxCencelClick">取消</el-button>
              <el-button v-if="rwxxEdit" type="success" @click="rwxxSaveClick">保存</el-button>
            </div>
          </div>
          <div class="common_line"></div>
          <el-form ref="queryForm" :model="formData" label-width="150px">
            <el-row>
              <el-col :span="12">
                <el-form-item label="计划编号:" prop="partNumber">
                  <div class="detail_info">{{ formData.taskNumber || '-' }}</div>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="计划名称:" prop="taskName">
                  <el-input v-if="rwxxEdit" v-model="formData.taskName"></el-input>
                  <div v-else class="detail_info">{{ formData.taskName || '-' }}</div>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="计划开始时间:" prop="taskBegin">
                  <el-date-picker
                      v-if="rwxxEdit"
                      v-model="formData.taskEnd"
                      default-time=""
                      format="yyyy-MM-dd HH:mm:ss"
                      placeholder="选择日期时间"
                      style="width: 100%"
                      type="datetime"
                      value-format="yyyy-MM-dd HH:mm:ss">
                  </el-date-picker>
                  <div v-else class="detail_info">{{ formData.taskBegin || '-' }}</div>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="计划结束时间:" prop="taskEnd">
                  <el-date-picker
                      v-if="rwxxEdit"
                      v-model="formData.taskEnd"
                      default-time=""
                      format="yyyy-MM-dd HH:mm:ss"
                      placeholder="选择日期时间"
                      style="width: 100%"
                      type="datetime"
                      value-format="yyyy-MM-dd HH:mm:ss">
                  </el-date-picker>
                  <div v-else class="detail_info">{{ formData.taskEnd || '-' }}</div>
                </el-form-item>
              </el-col>

              <el-col v-if="false" :span="12">
                <el-form-item label="执行周期规则:" prop="inspection.period">
                  <el-input v-if="rwxxEdit" v-model="formData.inspection.period"
                            type="number"></el-input>
                  <div v-else class="detail_info">{{ formData.inspection.period || '-' }}</div>
                </el-form-item>
              </el-col>
              <el-col v-if="false" :span="12">
                <el-form-item label="执行规则描述:" prop="content">
                  <el-input v-if="rwxxEdit" v-model="formData.content"></el-input>
                  <div v-else class="detail_info">{{ formData.content || '-' }}</div>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="巡检类型:" prop="inspection.type">
                  <el-radio-group v-if="rwxxEdit" v-model="formData.type">
                    <el-radio v-for="dict in inspectionTypeList" :key="dict.value"
                              :label="dict.value">
                      {{ dict.label }}
                    </el-radio>
                  </el-radio-group>
                  <div v-else class="detail_info">
                                        <span v-if="formData.taskStatus">
                                            {{ inspectionTypeList.find(st => st.value == formData.type).label || '-' }}
                                        </span>
                  </div>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="任务状态:" prop="taskStatus">
                  <el-select v-if="rwxxEdit" v-model="formData.taskStatus" clearable
                             placeholder="任务状态" size="small">
                    <el-option v-for="st in statusList" :key="st.id" :label="st.name"
                               :value="parseInt(st.id)"/>
                  </el-select>
                  <div v-else class="detail_info">
                                        <span v-if="formData.taskStatus">
                                            {{ statusList.find(st => st.id == formData.taskStatus).name || '-' }}
                                        </span>
                  </div>
                </el-form-item>
              </el-col>
              <el-col v-if="false" :span="12">
                <el-form-item label="计划类型:" prop="inspection.taskTypeId">
                  <el-radio-group v-if="rwxxEdit" v-model="formData.inspection.taskTypeId">
                    <el-radio v-for="dict in dict.type.devops_maintain_type" :key="dict.value"
                              :label="dict.value">
                      {{ dict.label }}
                    </el-radio>
                  </el-radio-group>
                  <div v-else class="detail_info">
                    <dict-tag :options="dict.type.devops_maintain_type"
                              :value="formData.inspection.taskTypeId"/>
                  </div>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="24">
                <el-form-item label="备注:" prop="specification">
                  <el-input v-if="rwxxEdit" v-model="formData.inspection.remark"></el-input>
                  <div v-else class="detail_info">{{ formData.inspection.remark || '-' }}</div>
                </el-form-item>
              </el-col>
            </el-row>
          </el-form>
        </el-card>
        <el-card style="margin-bottom:10px;">
          <div class="common_titless alone_title">
            <span>巡检人员</span>
            <div class="btns">
              <el-button v-if="!xjryEdit" type="primary" @click="xjryEditClick">修改</el-button>
              <el-button v-if="xjryEdit" @click="xjryCencelClick">取消</el-button>
              <el-button v-if="xjryEdit" type="success" @click="xjrySaveClick">保存</el-button>
            </div>
          </div>
          <div class="common_line"></div>
          <el-form ref="queryForm" :model="formData" label-width="150px">
            <el-row>
              <el-col :span="12">
                <el-form-item label="保养人:" prop="inspection.executorName">
                  <el-input v-if="xjryEdit" v-model="formData.inspection.executorName"
                            @click.native="selectStaffUser"></el-input>
                  <div v-else class="detail_info">{{ formData.inspection.executorName || '-' }}</div>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="保养负责人:" prop="inspection.principalName">
                  <el-input v-if="xjryEdit" v-model="formData.inspection.principalName"
                            @click.native="selectMaintainHumanUser"></el-input>
                  <div v-else class="detail_info">{{ formData.inspection.principalName || '-' }}</div>
                </el-form-item>
              </el-col>

            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="实际开始时间:" prop="inspection.date">
                  <el-date-picker
                      v-if="xjryEdit"
                      v-model="formData.inspection.date"
                      default-time=""
                      format="yyyy-MM-dd HH:mm:ss"
                      placeholder="选择日期时间"
                      style="width: 100%"
                      type="datetime"
                      value-format="yyyy-MM-dd HH:mm:ss">
                  </el-date-picker>
                  <div v-else class="detail_info">{{ formData.inspection.date || '-' }}</div>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="实际结束时间:" prop="inspection.finishTime">
                  <el-date-picker
                      v-if="xjryEdit"
                      v-model="formData.inspection.finishTime"
                      default-time=""
                      format="yyyy-MM-dd HH:mm:ss"
                      placeholder="选择日期时间"
                      style="width: 100%"
                      type="datetime"
                      value-format="yyyy-MM-dd HH:mm:ss">
                  </el-date-picker>
                  <div v-else class="detail_info">{{ formData.inspection.finishTime || '-' }}</div>
                </el-form-item>
              </el-col>
            </el-row>
          </el-form>
        </el-card>
      </div>
      <div v-if="activeName == 'xjxm'">
        <el-card style="margin-bottom:10px;">
          <div class="common_titless alone_title">
            <span>巡检路线</span>
            <div class="btns">
              <el-button type="success" @click="xjlxSaveClick">选择路线</el-button>
            </div>
          </div>
          <div class="common_line" style="margin-bottom: 15px;"></div>
          <el-form>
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
          </el-form>
          <sysTable
              :columns="xjxmTableColumns"
              :data="currentRoute.routeLogs"
          >
            <template #remark="{scope}">
              <el-input v-model="scope.row.remark" placeholder="请输入"/>
            </template>
          </sysTable>
        </el-card>
      </div>
      <el-card v-if="activeName == 'gltp'" style="margin-bottom:10px;">
        <div class="common_titless alone_title">
          <span>巡检图片</span>
          <div class="btns">
            <el-button type="success" @click="xjtpClick">保存</el-button>
          </div>
        </div>
        <div class="common_line" style="margin-bottom: 15px;"></div>
        <el-row>
          <el-col :span="24">
            <image-upload ref="image-upload" v-model="imageUrlList" :fileSize="10"
                          :limit="10"></image-upload>
          </el-col>
        </el-row>
      </el-card>
      <el-card style="text-align: center">
        <el-button @click="closeDetail">关 闭</el-button>
      </el-card>
    </div>

    <!-- 选择用户 -->
    <user-list ref="userStaffList" @userEvent="getUserStaffData($event)"/>
    <!-- 选择用户 -->
    <user-list ref="userMaintainHumanList" @userEvent="getUserMaintainHumanData($event)"/>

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

  </div>
</template>

<script>
import Title from '../components/Title/index.vue';
import sysTable from '../components/SysTable/index.vue'
import {
  findInspectionTaskRouteLog,
  getDetails,
  getRouteList,
  inspectionImgs,
  putTask,
  saveInspectionImgs, updateInspectionTaskRouteLog
} from "@/views/maintain/api/maintain/devops";
import ImageUpload from "../components/ImageUpload";
import userList from "@/views/iot/sip/user-list.vue";

export default {
  name: 'equipmentEnergy',
  dicts: ['devops_maintain_item', 'devops_maintain_item_area', 'devops_maintain_item_level', 'devops_maintain_type'],
  components: {
    userList,
    sysTable,
    Title,
    ImageUpload
  },
  data() {
    return {
      activeName: 'rwxx',
      searchData: {
        itemId: '',
      },
      setTableData: [],
      pageTotal: 0,
      buttonLoading: false,
      formData: {
        inspection: {}
      },
      addOrEditTitle: '新增',
      addOrEditDialog: false,
      warehousingDialog: false,
      outLibraryDialog: false,
      materialNumber: '',
      isEdit: false,
      rwxxEdit: false,
      xjryEdit: false,
      statusList: [
        {id: 1, name: '已提交'},
        {id: 2, name: '未指派'},
        {id: 3, name: '未接单'},
        {id: 4, name: '处理中'},
        {id: 5, name: '未确认'},
        {id: 6, name: '已确认'},
        {id: 7, name: '已驳回'},
      ],
      currentRoute: {
        routeLogs: []
      },
      xjxmTableData: [],
      xjxmTableColumns: [
        {label: '序号', type: 'index', align: 'center'},
        {label: '设备名称', prop: 'deviceName', align: 'center'},
        {label: '设备类型', prop: 'productName', align: 'center'},
        {label: '是否已巡检', prop: 'checked', align: 'center'},
        {label: '巡检时间', prop: 'checkedTime', align: 'center'},
        {label: '备注', prop: 'remark', align: 'center'},
      ],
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
      imageUrlList: [],
      inspectionTypeList: [
        {label: '巡检', value: 1},
        {label: '点检', value: 2},
      ]
    }
  },
  mounted() {
    if (this.$route.query.id) {
      this.searchData.itemId = this.$route.query.id
      this.getPageDetail(this.$route.query.id)
    }
    this.getRouteList();
  },
  methods: {
    closeDetail() {
      this.$router.push(`./inspection-list`)
    },
    getPageDetail(id) {
      const obj = {
        taskType: '2',
        id: id,
      };
      getDetails(obj).then(res => {
        this.formData = res.data || {};
        this.formData.imgLists = [];
        if (this.formData.imageUrlList && this.formData.imageUrlList.length > 0) {
          this.formData.imageUrlList.map(item => {
            this.formData.imgLists.push(item.imgUrl);
          });
        }
        this.getImgs()
        this.showDetailTask = true;
      });
    },
    getImgs() {
      inspectionImgs({
        id: this.formData.id,
        type: 1,
      }).then(resp => {
        const list = resp.rows;
        this.imageUrlList = list.map(row => row.imgUrl);
        this.oldImgs = JSON.parse(JSON.stringify(this.imageUrlList));
      })
    },
    xjtpClick() {
      if (this.imageUrlList && this.imageUrlList.length > 0) {
        const imgs = this.imageUrlList.split(',');
        const imgList = imgs.map(i => ({
          imgUrl: i,
        }))
        saveInspectionImgs({
          id: this.formData.id,
          imageUrlList: imgList
        }).then(resp => {
          this.$modal.msgSuccess("保存成功");
        })
      }
    },

    handleTabClick(tab) {
      switch (tab.name) {
        case "rwxx": {
          if (this.$route.query.id) {
            this.searchData.itemId = this.$route.query.id
            this.getPageDetail(this.$route.query.id)
          }
          break;
        }
        case "xjxm": {
          this.xjxmTableList();
          break;
        }
        case "gltp": {
          this.getImgs();
          break;
        }
      }
    },

    xjxmTableList() {
      findInspectionTaskRouteLog({
        id: this.formData.id,
      }).then(res => {
        if (res.code == 200) {
          this.currentRoute = res.data
        }
      })
    },
    xjryEditClick() {
      this.xjryEdit = true;
      this.xjryFormData = JSON.parse(JSON.stringify(this.formData));
    },
    xjryCencelClick() {
      this.xjryEdit = false;
      this.formData = JSON.parse(JSON.stringify(this.xjryFormData));
    },
    xjrySaveClick() {
      putTask(this.formData).then(res => {
        if (res.code == 200) {
          this.$modal.msgSuccess("操作成功");
          this.xjryEdit = false;
          if (this.$route.query.id) {
            this.searchData.itemId = this.$route.query.id
            this.getPageDetail(this.$route.query.id)
          }
        }
      });
    },
    rwxxEditClick() {
      this.rwxxEdit = true;
      this.rwxxFormData = JSON.parse(JSON.stringify(this.formData));
    },
    rwxxCencelClick() {
      this.rwxxEdit = false;
      this.formData = JSON.parse(JSON.stringify(this.rwxxFormData));
    },
    rwxxSaveClick() {
      this.xjrySaveClick();
      this.rwxxEdit = false;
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
    xjlxSaveClick() {
      this.xjlxItemDialog.open = true;
    },
    // 获取路线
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
      const this_ = this;
      this.$modal.confirm('确定选择该路线吗？该操作会替换掉原本的路线！')
          .then(() => {
            this_.currentRoute = this_.selectedRoute;
            this_.currentRoute.taskId = this_.formData.id;
            updateInspectionTaskRouteLog(this_.currentRoute).then(res => {
              if (res.code == 200) {
                this_.$modal.msgSuccess("操作成功");
                this_.xjlxItemDialog.open = false;
                this_.xjxmTableList();
              }
            });
          })
    },
    clickRadioRow(event, row) {
      this.selectedRoute = row;
    },
  }
}
</script>

<style lang="scss" scoped>
.common_step_title {
  font-family: "苹方 中等", "苹方 常规", 苹方;
  font-weight: 400;
  font-style: normal;
  font-size: 14px;
  color: rgb(102, 102, 102);

}

.common_page {
  height: 100%;
  width: 100%;
  background: #f3f4f5;
  overflow: auto;
}

.main_content {
  padding: 16px 20px;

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

      .items {
        display: flex;

        .item {
          display: flex;
          width: 300px;
          line-height: 50px;
          flex-direction: row;

          .item-label {
            width: 120px;
          }

          .item-text {
            flex: 1;
          }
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

::v-deep.el-card {
  border-radius: 8px;
}

.page_content {
  background: #fff;
  box-sizing: border-box;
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
  margin: 0;
  height: 1px;
  background: rgba(0, 0, 0, 0.08);
}

::v-deep .el-step__main {
  border: 1px solid rgba(180, 231, 212, 1);
  background-color: rgba(217, 243, 233, 0.454901960784314);
  margin-bottom: 15px;
}

</style>
