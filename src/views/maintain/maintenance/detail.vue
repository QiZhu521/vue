<template>
  <div class="common_page">
    <div ref="mainContent" class="main_content">
      <el-card :body-style="{ padding: '0px' }" style="margin-bottom:10px;">
        <div class="top">
          <div class="top-title">
            <div class="title">
              <img height="50" src="../images/maintain.svg" width="50"/>
              <span>{{ formData.taskName }}</span>
            </div>
            <div class="oper-btn">
              <el-select v-model="formData.taskStatus" clearable placeholder="状态" size="small"
                         @change="handleStatusChange">
                <el-option v-for="st in statusList" :key="st.id" :label="st.name"
                           :value="parseInt(st.id)"/>
              </el-select>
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
              <el-tab-pane label="计划信息" name="jhxx"></el-tab-pane>
              <el-tab-pane label="设备信息" name="sbxx"></el-tab-pane>
              <el-tab-pane label="保养项目" name="byxm"></el-tab-pane>
              <el-tab-pane label="更换配件" name="ghbj"></el-tab-pane>
              <el-tab-pane label="关联图片" name="gltp"></el-tab-pane>
              <!--                            <el-tab-pane label="备件图片" name="bjtp"></el-tab-pane>-->
            </el-tabs>
          </div>
        </div>
      </el-card>
      <el-form ref="queryForm" :model="formData" label-width="150px">
        <!-- tabPane-->
        <div v-if="activeName == 'jhxx'">
          <el-card style="margin-bottom:10px;">
            <div class="common_titless alone_title">
              <span>计划信息</span>
              <div class="btns">
                <el-button v-if="!jhxxEdit" type="primary" @click="jhxxEditClick">修改</el-button>
                <el-button v-if="jhxxEdit" @click="jhxxCencelClick">取消</el-button>
                <el-button v-if="jhxxEdit" type="success" @click="jhxxSaveClick">保存</el-button>
              </div>
            </div>
            <div class="common_line"></div>
            <el-row>
              <el-col :span="12">
                <el-form-item label="计划编号:" prop="partNumber">
                  <div class="detail_info">{{ formData.taskNumber || '-' }}</div>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="计划名称:" prop="taskName">
                  <el-input v-if="jhxxEdit" v-model="formData.taskName"></el-input>
                  <div v-else class="detail_info">{{ formData.taskName || '-' }}</div>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="计划类型:" prop="maintain.taskTypeId">
                  <el-radio-group v-if="jhxxEdit" v-model="formData.maintain.taskTypeId">
                    <el-radio v-for="dict in dict.type.devops_maintain_type" :key="dict.value" :label="dict.value">
                      {{ dict.value }}
                    </el-radio>
                  </el-radio-group>
                  <div v-else class="detail_info">
                    <dict-tag :options="dict.type.devops_maintain_type" :value="formData.maintain.taskTypeId"/>
                  </div>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="计划开始时间:" prop="taskBegin">
                  <el-date-picker
                      v-if="jhxxEdit"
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
                      v-if="jhxxEdit"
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
              <el-col :span="12">
                <el-form-item label="执行周期规则:" prop="maintain.period">
                  <el-input v-if="jhxxEdit" v-model="formData.maintain.period" type="number"></el-input>
                  <div v-else class="detail_info">{{ formData.maintain.period || '-' }}</div>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="执行规则描述:" prop="content">
                  <el-input v-if="jhxxEdit" v-model="formData.content"></el-input>
                  <div v-else class="detail_info">{{ formData.content || '-' }}</div>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="计划状态:" prop="taskStatus">
                  <el-select v-if="jhxxEdit" v-model="formData.taskStatus" clearable
                             placeholder="维修状态" size="small">
                    <el-option v-for="st in statusList" :key="st.id" :label="st.name"
                               :value="parseInt(st.id)"/>
                  </el-select>
                  <div v-else class="detail_info">
                    {{ statusList.find(st => st.id == formData.taskStatus).name || '-' }}
                  </div>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="备注:" prop="specification">
                  <el-input v-if="jhxxEdit" v-model="formData.maintain.remark"></el-input>
                  <div v-else class="detail_info">{{ formData.maintain.remark || '-' }}</div>
                </el-form-item>
              </el-col>
            </el-row>
          </el-card>
          <el-card style="margin-bottom:10px;">
            <div class="common_titless alone_title">
              <span>保养人员</span>
              <div class="btns">
                <el-button v-if="!jhxxEdit" type="primary" @click="jhxxEditClick">修改</el-button>
                <el-button v-if="jhxxEdit" @click="jhxxCencelClick">取消</el-button>
                <el-button v-if="jhxxEdit" type="success" @click="jhxxSaveClick">保存</el-button>
              </div>
            </div>
            <div class="common_line"></div>
            <el-row>
              <el-col :span="12">
                <el-form-item label="保养人:" prop="maintain.staffName">
                  <el-input v-if="jhxxEdit" v-model="formData.maintain.staffName"
                            @click.native="selectStaffUser"></el-input>
                  <div v-else class="detail_info">{{ formData.maintain.staffName || '-' }}</div>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="保养负责人:" prop="maintain.maintainHumanName">
                  <el-input v-if="jhxxEdit" v-model="formData.maintain.maintainHumanName"
                            @click.native="selectMaintainHumanUser"></el-input>
                  <div v-else class="detail_info">{{ formData.maintain.maintainHumanName || '-' }}</div>
                </el-form-item>
              </el-col>
            </el-row>
          </el-card>
        </div>
        <div v-if="activeName == 'sbxx'">
          <el-card style="margin-bottom:10px;">
            <div class="common_titless alone_title">
              <span>设备信息</span>
              <div class="btns">
                <el-button v-if="!sbxxEdit" type="primary" @click="sbxxEditClick">修改</el-button>
                <el-button v-if="sbxxEdit" @click="sbxxCencelClick">取消</el-button>
                <el-button v-if="sbxxEdit" type="success" @click="sbxxSaveClick">保存</el-button>
              </div>
            </div>
            <div class="common_line"></div>
            <el-row v-for="item in formData.devices" v-if="formData && formData.devices.length > 0"
                    :key="item.deviceId">
              <el-col :span="12">
                <el-form-item label="设备名称:">
                  <div class="detail_info">{{ item.deviceName || '-' }}</div>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="设备编号:">
                  <div class="detail_info">{{ item.serialNumber || '-' }}</div>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="规格型号:">
                  <div class="detail_info">{{ item.modelName || '-' }}</div>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="设备类型:">
                  <div class="detail_info">{{ item.productName || '-' }}</div>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="存放位置:">
                  <div class="detail_info">{{ item.placement || '-' }}</div>
                </el-form-item>
              </el-col>
            </el-row>
          </el-card>
        </div>
        <el-card v-if="activeName == 'byxm'" style="margin-bottom:10px;">
          <div class="page_content" style="width: 100%">
            <div class="common_titless alone_title">
              <span>保养项目</span>
              <div class="btns">
                <el-button type="primary" @click="byxmClick">添加</el-button>
                <el-button icon="el-icon-refresh" plain type="info" @click="byxmTableList"></el-button>
              </div>
            </div>

            <sysTable
                :columns="byxmTableColumns"
                :curr-page="byxmTable.pageNum"
                :data="byxmTableData"
                :page-size="byxmTable.pageSize"
                :total-page="byxmTable.pageTotal"
                @currentChange="byxmCurrentChange"
                @sizeChange="byxmSizeChange"
            >
              <template #maintainArea="scope">
                <dict-tag :options="dict.type.devops_maintain_item_area" :value="scope.scope.row.maintainArea"
                          size="small"/>
              </template>
              <template #maintainLevel="scope">
                <dict-tag :options="dict.type.devops_maintain_item_level" :value="scope.scope.row.maintainLevel"
                          size="small"/>
              </template>
              <template #operation="scope">
                <el-button
                    icon="el-icon-edit"
                    size="mini"
                    type="text"
                    @click="handleTaskItemsUpdate(scope.scope.row)"
                >修改
                </el-button>
                <el-button
                    icon="el-icon-delete"
                    size="mini"
                    type="text"
                    @click="handleTaskItemsDelete(scope.scope.row)"
                >删除
                </el-button>
              </template>
            </sysTable>
          </div>
        </el-card>
        <div v-if="activeName == 'ghbj'">
          <el-card style="margin-bottom:10px;">
            <div class="common_titless alone_title">
              <span>更换信息</span>
              <div class="btns">
                <el-button v-if="!ghbjEdit" type="primary" @click="ghbjEditClick">修改</el-button>
                <el-button v-if="ghbjEdit" @click="ghbjCencelClick">取消</el-button>
                <el-button v-if="ghbjEdit" type="success" @click="ghbjSaveClick">保存</el-button>
              </div>
            </div>
            <div class="common_line"></div>
            <el-form ref="queryForm" :model="formData" label-width="150px">
              <el-row>
                <el-col :span="12">
                  <el-form-item label="是否更换备件:" prop="maintain.isReplaceParts">
                    <el-select v-if="ghbjEdit" v-model="formData.maintain.isReplaceParts"
                               clearable placeholder="状态" size="small">
                      <el-option v-for="st in isReplacePartsList" :key="st.id" :label="st.name"
                                 :value="parseInt(st.id)"/>
                    </el-select>
                    <div v-else class="detail_info">
                                        <span
                                            v-if="formData.maintain.isReplaceParts && formData.maintain.isReplaceParts == 2">
                                            更换
                                        </span>
                      <span v-else>
                                            不更换
                                        </span>
                    </div>
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="领用单号:" prop="partName">
                    <el-input v-if="ghbjEdit" v-model="formData.maintain.reqPartsNumber"></el-input>
                    <div v-else class="detail_info">{{ formData.maintain.reqPartsNumber || '-' }}</div>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="12">
                  <el-form-item label="领用主题:" prop="brand">
                    <el-input v-if="ghbjEdit" v-model="formData.maintain.reqPartsSubject"></el-input>
                    <div v-else class="detail_info">{{ formData.maintain.reqPartsSubject || '-' }}</div>
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="申请时间:" prop="specification">
                    <el-date-picker
                        v-if="ghbjEdit"
                        v-model="formData.maintain.reqPartsDate"
                        format="yyyy-MM-dd HH:mm:ss"
                        placeholder="选择日期"
                        type="datetime"
                        value-format="yyyy-MM-dd HH:mm:ss">
                    </el-date-picker>
                    <div v-else class="detail_info">{{ formData.maintain.reqPartsDate || '-' }}</div>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="24">
                  <el-form-item label="领用原因:" prop="specification">
                    <el-input v-if="ghbjEdit" v-model="formData.maintain.reqPartsReason"
                              type="textarea"></el-input>
                    <div v-else class="detail_info">{{ formData.maintain.reqPartsReason || '-' }}</div>
                  </el-form-item>
                </el-col>
              </el-row>
            </el-form>
          </el-card>
          <el-card style="margin-bottom:10px;">
            <div class="common_titless alone_title">
              <span>备件明细</span>
              <div class="btns">
                <el-button type="primary" @click="bjmxClick">添加</el-button>
                <el-button icon="el-icon-refresh" plain type="info" @click="bjmxTableList"></el-button>
              </div>
            </div>
            <div class="page_content_bottom">
              <sysTable
                  :columns="bjmxTableColumns"
                  :curr-page="bjmxTable.pageNum"
                  :data="bjmxTableData"
                  :page-size="bjmxTable.pageSize"
                  :total-page="bjmxTable.pageTotal"
                  @currentChange="bjmxCurrentChange"
                  @sizeChange="bjmxSizeChange"
              >
                <template #type="{scope}">
                                <span v-if="scope.row.type == 1">
                                    入库
                                </span>
                  <span v-else-if="scope.row.type == 2">
                                    出库
                                </span>
                  <span v-else>
                                    未知
                                </span>
                </template>
                <template #operation="scope">
                  <el-button :disabled="scope.scope.row.type == 1" type="text"
                             @click="bjmxCancelAsso(scope.scope.row)">归还
                  </el-button>
                </template>
              </sysTable>
            </div>
          </el-card>
        </div>
        <el-card v-if="activeName == 'gltp'" style="margin-bottom:10px;">
          <div class="common_titless alone_title">
            <span>图片信息</span>
            <div class="btns">
              <el-button type="success" @click="tpxxClick">保存</el-button>
            </div>
          </div>
          <div class="common_line" style="margin-bottom: 15px;"></div>
          <el-row>
            <el-col :span="24">
              <image-upload ref="image-upload" v-model="imageUrlList" :fileSize="10" :limit="10"></image-upload>
            </el-col>
          </el-row>
        </el-card>
        <el-card style="text-align: center">
          <el-button @click="closeDetail">关 闭</el-button>
        </el-card>
      </el-form>
    </div>


    <!-- 设备列表 -->
    <deviceList ref="deviceList" :single="true" @deviceEvent="getSelectProductDevice($event, 1)"></deviceList>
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
                :value="item.label">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="保养部位:" prop="maintainArea">
          <el-select v-model="byxmItemForm.maintainArea" placeholder="请选择">
            <el-option
                v-for="item in dict.type.devops_maintain_item_area"
                :key="item.value"
                :label="item.label"
                :value="item.label">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="保养级别:" prop="maintainLevel">
          <el-select v-model="byxmItemForm.maintainLevel" placeholder="请选择">
            <el-option
                v-for="item in dict.type.devops_maintain_item_level"
                :key="item.value"
                :label="item.label"
                :value="item.label">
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
    <parts-list ref="partsList" @partsEvent="getSelectParts"></parts-list>
  </div>
</template>

<script>
import {giveBackLibrary, outOrInLibrary, outOrInLibraryLog, queryPartsLog} from '../api/maintain/spareParts'
import Title from '../components/Title/index.vue';
import sysTable from '../components/SysTable/index.vue'
import {
  addTaskItems,
  delTaskItems,
  getDetails,
  getTaskItems,
  maintainImgs,
  putTask,
  saveMaintainImgs,
  taskItemsList,
  updateTaskItems
} from "@/views/maintain/api/maintain/devops";
import deviceList from "@/views/maintain/device/device-list.vue";
import item from "@/layout/components/Sidebar/Item.vue";
import userList from "@/views/iot/sip/user-list.vue";
import partsList from "@/views/maintain/spareParts/parts-list.vue";
import ImageUpload from "../components/ImageUpload";

export default {
  name: 'equipmentEnergy',
  computed: {
    item() {
      return item
    }
  },
  dicts: ['devops_maintain_item', 'devops_maintain_item_area', 'devops_maintain_item_level', 'devops_maintain_type'],
  components: {
    partsList,
    userList,
    deviceList,
    sysTable,
    Title,
    ImageUpload
  },
  data() {
    return {
      activeName: 'jhxx',
      searchData: {
        itemType: 1,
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
      formData: {
        device: {},
        devices: [],
        maintain: {}
      },
      addOrEditTitle: '新增',
      addOrEditDialog: false,
      warehousingDialog: false,
      outLibraryDialog: false,
      materialNumber: '',
      jhxxEdit: false,
      jhxxFormData: {},
      sbxxEdit: false,
      sbxxFormData: {},
      byxmEdit: false,
      ghbjEdit: false,
      byxmTable: {
        pageNum: 1,
        pageTotal: 0,
        pageSize: 10,
      },
      byxmTableData: [],
      byxmTableColumns: [
        {label: '序号', type: 'index', prop: 'index', align: 'center'},
        {label: '保养项目名称', prop: 'itemName', align: 'center'},
        {label: '保养部位', prop: 'maintainArea', align: 'center'},
        {label: '保养级别', prop: 'maintainLevel', align: 'center'},
        {label: '保养要求', prop: 'maintainContent', align: 'center'},
        {label: '操作', prop: 'operation', align: 'center'},
      ],
      statusList: [
        {id: 1, name: '已提交'},
        {id: 2, name: '未指派'},
        {id: 3, name: '未接单'},
        {id: 4, name: '处理中'},
        {id: 5, name: '未确认'},
        {id: 6, name: '已确认'},
        {id: 7, name: '已驳回'},
      ],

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
      isReplacePartsList: [
        {id: 1, name: '不更换'},
        {id: 2, name: '更换'},
      ],

      bjmxTable: {
        pageNum: 1,
        pageTotal: 0,
        pageSize: 10,
        itemType: 1,
        itemId: '',
        operatorName: '',
        relatedOrderNo: '',
        date: [],
        dateBegin: '',
        dateEnd: '',
      },
      bjmxTableData: [],
      bjmxTableColumns: [
        {label: '备件名称', prop: 'parts.partName', align: 'center'},
        {label: '备件编码', prop: 'parts.partNumber', align: 'center'},
        {label: '规格型号', prop: 'parts.modal', align: 'center'},
        {label: '备件类型', prop: 'parts.partType', align: 'center'},
        {label: '出入库类型', prop: 'type', align: 'center'},
        {label: '单位', prop: 'parts.partUnit', align: 'center'},
        {label: '领用数量', prop: 'quantity', align: 'center'},
        {label: '操作', prop: 'operation', align: 'center'}
      ],
      imageUrlList: [],
    }
  },
  mounted() {
    if (this.$route.query.id) {
      this.searchData.itemId = this.$route.query.id
      this.getPageDetail(this.$route.query.id)
    }
  },
  methods: {
    closeDetail() {
      this.$router.push(`/device-maintain/maintenance-list`)
    },
    search() {
      this.searchData.pageNum = 1
      this.buttonLoading = true
      this.getPageList()
    },
    resetFields() {
      this.searchData = {
        itemType: 1,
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
    getPageDetail(id) {
      const obj = {
        taskType: '3',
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

    handleTabClick(tab) {
      switch (tab.name) {
        case "jhxx": {
          if (this.$route.query.id) {
            this.searchData.itemId = this.$route.query.id
            this.getPageDetail(this.$route.query.id)
          }
          break;
        }
        case "sbxx": {
          break;
        }
        case "byxm": {
          this.byxmCurrentChange(1);
          break;
        }
        case "ghbj": {
          this.bjmxTableList();
          break;
        }
        case "gltp": {
          this.getImgs();
          break;
        }
      }
    },
    getImgs() {
      maintainImgs({
        id: this.formData.id,
        type: 1,
      }).then(resp => {
        const list = resp.rows;
        this.imageUrlList = list.map(row => row.imgUrl);
        this.oldImgs = JSON.parse(JSON.stringify(this.imageUrlList));
      })
    },
    handleStatusChange(val) {
      putTask(this.formData).then(res => {
        if (res.code == 200) {
          this.$modal.msgSuccess("操作成功");
          this.wxgdEdit = false;
          if (this.$route.query.id) {
            this.searchData.itemId = this.$route.query.id
            this.getPageDetail(this.$route.query.id)
          }
        }
      });
    },

    jhxxEditClick() {
      this.jhxxEdit = true;
      this.jhxxFormData = JSON.parse(JSON.stringify(this.formData));
    },
    jhxxCencelClick() {
      this.jhxxEdit = false;
      this.formData = JSON.parse(JSON.stringify(this.jhxxFormData));
    },
    jhxxSaveClick() {
      putTask(this.formData).then(res => {
        if (res.code == 200) {
          this.$modal.msgSuccess("操作成功");
          this.jhxxEdit = false;
          if (this.$route.query.id) {
            this.searchData.itemId = this.$route.query.id
            this.getPageDetail(this.$route.query.id)
          }
        }
      });
    },

    sbxxEditClick() {
      this.sbxxEdit = true;
      this.sbxxFormData = JSON.parse(JSON.stringify(this.formData));
      // 刷新子组件
      this.$refs.deviceList.queryParams.pageNum = 1;
      this.$refs.deviceList.openDeviceList = true;
      this.$refs.deviceList.getList();
    },
    sbxxCencelClick() {
      this.sbxxEdit = false;
      this.formData = JSON.parse(JSON.stringify(this.sbxxFormData));
    },
    sbxxSaveClick() {
      putTask(this.formData).then(res => {
        if (res.code == 200) {
          this.$modal.msgSuccess("操作成功");
          this.sbxxEdit = false;
          if (this.$route.query.id) {
            this.searchData.itemId = this.$route.query.id
            this.getPageDetail(this.$route.query.id)
          }
        }
      });
    },
    /**获取选中的产品或设备
     * type 1=设备集合，2=产品
     */
    getSelectProductDevice(data, type) {
      if (data.selectedDeviceList) {
        this.formData.devices = data.selectedDeviceList
        this.formData.devices.forEach(device => {
          device.createTime = null;
        })
      }
      this.sbxxSaveClick();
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

    // 备件明细
    byxmSizeChange(val) {
      this.byxmTable.pageSize = val
      this.byxmTableList()
    },
    byxmCurrentChange(val) {
      this.byxmTable.pageNum = val
      this.byxmTableList()
    },
    byxmClick() {
      this.byxmItemDialog.open = true;
    },
    byxmTableList() {
      this.byxmTable.maintainTaskId = this.formData.id;
      taskItemsList(this.byxmTable).then(res => {
        if (res.code == 200) {
          this.byxmTableData = res.rows || []
          this.byxmTable.pageTotal = res.total || 0
        } else {
          this.byxmTableData = []
          this.byxmTable.pageTotal = 0
          this.$message.error(res.msg);
        }
      })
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
          if (this.byxmItemForm.id != null) {
            updateTaskItems(this.byxmItemForm).then(res => {
              if (res.code == 200) {
                this.$modal.msgSuccess("保存成功");
                this.byxmTableList();
                this.handleByxmItemDialogClose();
              }
            })
          } else {
            addTaskItems(this.byxmItemForm).then(res => {
              if (res.code == 200) {
                this.$modal.msgSuccess("保存成功");
                this.byxmTableList();
                this.handleByxmItemDialogClose();
              }
            })
          }
        }
      });

      // taskItemsList
      // addTaskItems
      // updateTaskItems
      // delTaskItems
    },
    handleTaskItemsUpdate(row) {
      const id = row.id
      getTaskItems(id).then(response => {
        this.byxmItemForm = response.data;
        this.byxmItemDialog.open = true;
      })
    },
    handleTaskItemsDelete(row) {
      const ids = row.id;
      this.$modal.confirm('是否确认删除设备保养项目编号为"' + ids + '"的数据项？').then(function () {
        return delTaskItems(ids);
      }).then(() => {
        this.byxmTableList();
        this.$modal.msgSuccess("删除成功");
      });
    },
    ghbjEditClick() {
      this.ghbjEdit = true;
      this.ghbjFormData = JSON.parse(JSON.stringify(this.formData));
    },
    ghbjCencelClick() {
      this.ghbjEdit = false;
      this.formData = JSON.parse(JSON.stringify(this.ghbjFormData));
    },
    ghbjSaveClick() {
      putTask(this.formData).then(res => {
        if (res.code == 200) {
          this.$modal.msgSuccess("操作成功");
          this.ghbjEdit = false;
          if (this.$route.query.id) {
            this.searchData.itemId = this.$route.query.id
            this.getPageDetail(this.$route.query.id)
          }
        }
      });
    },
// 备件明细
    bjmxClick() {
      this.$refs.partsList.queryParams.pageNum = 1;
      this.$refs.partsList.openPartsList = true;
      this.$refs.partsList.getList();
    },
    bjmxTableList() {
      this.bjmxTable.relatedOrderId = this.formData.id;
      this.bjmxTable.relatedOrderNo = this.formData.taskNumber;
      queryPartsLog(this.bjmxTable).then(res => {
        if (res.code == 200) {
          this.bjmxTableData = res.rows || []
          this.bjmxTable.pageTotal = res.total || 0
        } else {
          this.bjmxTableData = []
          this.bjmxTable.pageTotal = 0
          this.$message.error(res.msg);
        }
      })
    },
    bjmxSizeChange(val) {
      this.bjmxTable.pageSize = val
      this.bjmxTableList()
    },
    bjmxCurrentChange(val) {
      this.bjmxTable.pageNum = val
      this.bjmxTableList()
    },
    async getSelectParts(data) {
      if (data.partsNums) {
        for (const item of data.selectedPartsList) {
          await outOrInLibrary({
            inventoryNumber: item.partNumber,
            itemId: item.id,
            type: '2',
            itemType: 1,
            partName: item.partName,
            model: item.model,
            brand: item.brand,
            relatedOrderType: 3,
            quantity: item.quantity,
            relatedOrderNo: this.formData.taskNumber,
            relatedOrderId: this.formData.id
          })
        }
        this.bjmxTableList();
        this.$modal.msgSuccess("添加成功！");
      }
      console.log(data)
    },
    tpxxClick() {
      if (this.imageUrlList && this.imageUrlList.length > 0) {
        const imgs = this.imageUrlList.split(',');
        const imgList = imgs.map(i => ({
          imgUrl: i,
        }))
        saveMaintainImgs({
          id: this.formData.id,
          imageUrlList: imgList
        }).then(resp => {
          this.$modal.msgSuccess("保存成功");
        })
      }
    },

    bjmxCancelAsso(row) {
      this.$prompt('确认归还？', '提示', {
        inputType: "number",
        inputPlaceholder: "归还数量",
        inputPattern: /[0-9\-]/,
        inputErrorMessage: '数量内容不正确',
        inpuValue: row.quantity,
      }).then(({value}) => {
        giveBackLibrary({
          inventoryNumber: row.parts.partNumber,
          itemId: row.itemId,
          type: '1',
          itemType: 1,
          partName: row.parts.partName,
          model: row.parts.model,
          brand: row.parts.brand,
          relatedOrderType: 3,
          quantity: value,
          relatedOrderNo: this.formData.taskNumber,
          relatedOrderId: this.formData.id
        }).then(resp => {
          this.$modal.msgSuccess("归还成功！");
          this.bjmxTableList();
        });
      });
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

//::v-deep .el-tabs__item.is-active{
//   border: 2px solid #1890ff;
//    border-radius: 25px;
//}
</style>
