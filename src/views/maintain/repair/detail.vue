<template>
  <div class="common_page">
    <div ref="mainContent" class="main_content">
      <el-card :body-style="{ padding: '0px' }" style="margin-bottom:10px;">
        <div class="top">
          <div class="top-title">
            <div class="title">
              <img height="50" src="../images/repair.svg" width="50"/>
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
          <div v-for="(item,index) in formData.devices" :key="index" class="top-content">
            <div class="items">
              <div class="item">
                <div class="item-label">设备名称 ：</div>
                <div class="item-text">{{ item.deviceName }}</div>
              </div>
              <div class="item">
                <div class="item-label">设备类型 ：</div>
                <div class="item-text">{{ item.productName }}</div>
              </div>
            </div>
            <div class="items">
              <div class="item">
                <div class="item-label">设备编号 ：</div>
                <div class="item-text">{{ item.serialNumber }}</div>
              </div>
              <div class="item">
                <div class="item-label">存放位置 ：</div>
                <div class="item-text">{{ item.placement }}</div>
              </div>
              <div class="item">
                <div class="item-label">规格型号 ：</div>
                <div class="item-text">{{ item.modelName }}</div>
              </div>
            </div>
          </div>
          <div class="common_line"></div>
          <div class="top-tabs">
            <el-tabs v-model="activeName" @tab-click="handleTabClick">
              <el-tab-pane label="故障信息" name="gzxx"></el-tab-pane>
              <el-tab-pane label="维修信息" name="wxxx"></el-tab-pane>
              <el-tab-pane v-if="false" label="处理进度" name="cljd"></el-tab-pane>
              <el-tab-pane label="更换备件" name="ghbj"></el-tab-pane>
              <el-tab-pane label="图片信息" name="tpxx"></el-tab-pane>
            </el-tabs>
          </div>
        </div>
      </el-card>
      <!-- tabPane-->
      <div v-if="activeName == 'gzxx'">
        <el-card style="margin-bottom:10px;">
          <div class="common_titless alone_title">
            <span>报修信息</span>
            <div v-if="false" class="btns">
              <el-button v-if="!bxxxEdit" type="primary" @click="bxxxEditClick">修改</el-button>
              <el-button v-if="bxxxEdit" @click="bxxxCencelClick">取消</el-button>
              <el-button v-if="bxxxEdit" type="success" @click="bxxxSaveClick">保存</el-button>
            </div>
          </div>
          <div class="common_line"></div>
          <el-form ref="queryForm" :model="formData" label-width="150px">
            <el-row>
              <el-col :span="12">
                <el-form-item label="报修单号:" prop="taskNumber">
                  <el-input v-if="bxxxEdit" v-model="formData.taskNumber"></el-input>
                  <div v-else class="detail_info">{{ formData.taskNumber || '-' }}</div>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="报修主题:" prop="taskName">
                  <el-input v-if="bxxxEdit" v-model="formData.taskName"></el-input>
                  <div v-else class="detail_info">{{ formData.taskName || '-' }}</div>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="报修人:" prop="creator">
                  <el-input v-if="bxxxEdit" v-model="formData.createName"></el-input>
                  <div v-else class="detail_info">{{ formData.createName || '-' }}</div>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="所属部门:" prop="deptName">
                  <el-input v-if="bxxxEdit" v-model="formData.deptName"></el-input>
                  <div v-else class="detail_info">{{ formData.deptName || '-' }}</div>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="联系方式:" prop="telephone">
                  <el-input v-if="bxxxEdit" v-model="formData.telephone"></el-input>
                  <div v-else class="detail_info">{{ formData.telephone || '-' }}</div>
                </el-form-item>
              </el-col>
            </el-row>
          </el-form>
        </el-card>
        <el-card style="margin-bottom:10px;">
          <div class="common_titless alone_title">
            <span>故障信息</span>
            <div class="btns">
              <el-button v-if="!gzxxEdit" type="primary" @click="gzxxEditClick">修改</el-button>
              <el-button v-if="gzxxEdit" @click="gzxxCencelClick">取消</el-button>
              <el-button v-if="gzxxEdit" type="success" @click="gzxxSaveClick">保存</el-button>
            </div>
          </div>
          <div class="common_line"></div>
          <el-form ref="queryForm" :model="formData" label-width="150px">
            <el-row>
              <el-col :span="12">
                <el-form-item label="故障时间:" prop="taskDate">
                  <el-date-picker
                      v-if="gzxxEdit"
                      v-model="formData.taskDate"
                      format="yyyy-MM-dd HH:mm:ss"
                      placeholder="选择日期"
                      type="datetime"
                      value-format="yyyy-MM-dd HH:mm:ss">
                  </el-date-picker>
                  <div v-else class="detail_info">{{ formData.taskDate || '-' }}</div>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="故障等级:">
                  <el-select v-if="gzxxEdit" v-model="formData.repair.repairLevel"
                             clearable placeholder="请选择故障等级" size="small">
                    <el-option v-for="dict in dict.type.devops_repair_level" :key="dict.value"
                               :label="dict.label" :value="parseInt(dict.value)"/>
                  </el-select>
                  <dict-tag v-else :options="dict.type.devops_repair_level"
                            :value="formData.repair.repairLevel"/>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="故障类型:" prop="repair.repairType">
                  <el-select v-if="gzxxEdit" v-model="formData.repair.repairType"
                             clearable placeholder="请选择故障类型" size="small">
                    <el-option v-for="dict in dict.type.devops_repair_type" :key="dict.value"
                               :label="dict.label" :value="dict.value"/>
                  </el-select>
                  <dict-tag v-else :options="dict.type.devops_repair_type"
                            :value="formData.repair.repairType"/>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="是否停机:" prop="repair.isDown">
                  <el-select v-if="gzxxEdit" v-model="formData.repair.isDown"
                             clearable placeholder="请选择是否停机" size="small">
                    <el-option v-for="dict in dict.type.devops_repair_isdown" :key="dict.value"
                               :label="dict.label" :value="parseInt(dict.value)"/>
                  </el-select>
                  <dict-tag v-else :options="dict.type.devops_repair_isdown"
                            :value="formData.repair.isDown"/>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="故障描述:" prop="content">
                  <el-input v-if="gzxxEdit" v-model="formData.content" type="textarea"></el-input>
                  <div v-else class="detail_info">{{ formData.content || '-' }}</div>
                </el-form-item>
              </el-col>
            </el-row>
          </el-form>
        </el-card>
        <el-card style="margin-bottom:10px;">
          <div class="common_titless alone_title">
            <span>故障图片</span>
            <div class="btns">
              <el-button type="success" @click="gztpClick">保存</el-button>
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
      </div>
      <div v-if="activeName == 'wxxx'">
        <el-card style="margin-bottom:10px;">
          <div class="common_titless alone_title">
            <span>维修工单</span>
            <div class="btns">
              <el-button v-if="!wxgdEdit" type="primary" @click="wxgdEditClick">修改</el-button>
              <el-button v-if="wxgdEdit" @click="wxgdCencelClick">取消</el-button>
              <el-button v-if="wxgdEdit" type="success" @click="wxgdSaveClick">保存</el-button>
            </div>
          </div>
          <div class="common_line"></div>
          <el-form ref="queryForm" :model="formData" label-width="150px">
            <el-row>
              <el-col :span="12">
                <el-form-item label="开始时间:">
                  <el-date-picker
                      v-if="wxgdEdit"
                      v-model="formData.taskBegin"
                      format="yyyy-MM-dd HH:mm:ss"
                      placeholder="选择日期"
                      type="datetime"
                      value-format="yyyy-MM-dd HH:mm:ss">
                  </el-date-picker>
                  <div v-else class="detail_info">{{ formData.taskBegin || '-' }}</div>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="结束时间:" prop="partNumber">
                  <el-date-picker
                      v-if="wxgdEdit"
                      v-model="formData.taskEnd"
                      format="yyyy-MM-dd HH:mm:ss"
                      placeholder="选择日期"
                      type="datetime"
                      value-format="yyyy-MM-dd HH:mm:ss">
                  </el-date-picker>
                  <div v-else class="detail_info">{{ formData.taskEnd || '-' }}</div>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="维修人员:" prop="repair.repairPersonName">
                  <el-input v-if="wxgdEdit" v-model="formData.repair.repairPersonName"
                            @click.native="selectUser"></el-input>
                  <div v-else class="detail_info">{{ formData.repair.repairPersonName || '-' }}</div>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="维修负责人:" prop="repair.repairHumanName">
                  <el-input v-if="wxgdEdit" v-model="formData.repair.repairHumanName"
                            @click.native="selectHumanUser"></el-input>
                  <div v-else class="detail_info">{{ formData.repair.repairHumanName || '-' }}</div>
                </el-form-item>
              </el-col>
              <!--<el-col :span="12">
                  <el-form-item label="维修类型:" prop="specification">
                      <el-input v-if="wxgdEdit" v-model="formData.repair.repairType"></el-input>
                      <div v-else class="detail_info">{{ formData.repair.repairType || '-' }}</div>
                  </el-form-item>
              </el-col>-->
              <el-col :span="24">
                <el-form-item label="故障描述:" prop="specification">
                  <el-input v-if="wxgdEdit" v-model="formData.repair.repairNotes"
                            type="textarea"></el-input>
                  <div v-else class="detail_info">{{ formData.repair.repairNotes || '-' }}</div>
                </el-form-item>
              </el-col>
            </el-row>
          </el-form>
        </el-card>
        <el-card style="margin-bottom:10px;">
          <div class="common_titless alone_title">
            <span>处理情况</span>
            <div class="btns">
              <el-button v-if="!wxgdEdit" type="primary" @click="wxgdEditClick">修改</el-button>
              <el-button v-if="wxgdEdit" @click="wxgdCencelClick">取消</el-button>
              <el-button v-if="wxgdEdit" type="success" @click="wxgdSaveClick">保存</el-button>
            </div>
          </div>
          <div class="common_line"></div>
          <el-form ref="queryForm" :model="formData" label-width="150px">
            <el-row>
              <el-col :span="12">
                <el-form-item label="维修状态:" prop="taskStatus">
                  <el-select v-if="wxgdEdit" v-model="formData.taskStatus" clearable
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
                <el-form-item label="处理意见:" prop="recommended">
                  <el-input v-if="wxgdEdit" v-model="formData.recommended" type="textarea"></el-input>
                  <div v-else class="detail_info">{{ formData.recommended || '-' }}</div>
                </el-form-item>
              </el-col>
            </el-row>
          </el-form>
        </el-card>
      </div>
      <el-card v-if="activeName == 'cljd'">
        <div class="page_content" style="width: 100%">
          <div class="common_titless alone_title">出库信息</div>
          <div class="page_content_bottom">
            <div style="height: 1000px;">
              <el-steps :active="1" direction="vertical">
                <el-step class="common_step_title" title="报修申请">
                  <template slot="description">
                    <!-- 这里是第一步的自定义描述 -->
                    <p>填写个人信息，包括姓名、邮箱等。</p>
                  </template>

                </el-step>
                <el-step title="通过审核">
                  <template slot="description">
                    <!-- 这里是第一步的自定义描述 -->
                    <p>填写个人信息，包括姓名、邮箱等。</p>
                  </template>
                </el-step>
                <el-step description="这是一段很长很长很长的描述性文字" title="派工"></el-step>
                <el-step description="这是一段很长很长很长的描述性文字" title="接单"></el-step>
                <el-step description="这是一段很长很长很长的描述性文字" title="开始维修"></el-step>
                <el-step description="这是一段很长很长很长的描述性文字" title="暂停维修"></el-step>
                <el-step description="这是一段很长很长很长的描述性文字" title="继续维修"></el-step>
                <el-step description="这是一段很长很长很长的描述性文字" title="完成维修"></el-step>
                <el-step description="这是一段很长很长很长的描述性文字" title="验证"></el-step>
                <el-step description="这是一段很长很长很长的描述性文字" title="已维修"></el-step>
              </el-steps>
            </div>
          </div>
        </div>
      </el-card>
      <div v-if="activeName == 'ghbj'" style="width: 100%">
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
                <el-form-item label="是否更换备件:" prop="repair.isReplaceParts">
                  <el-select v-if="ghbjEdit" v-model="formData.repair.isReplaceParts"
                             clearable placeholder="状态" size="small">
                    <el-option v-for="st in isReplacePartsList" :key="st.id" :label="st.name"
                               :value="parseInt(st.id)"/>
                  </el-select>
                  <div v-else class="detail_info">
                                        <span
                                            v-if="formData.repair.isReplaceParts && formData.repair.isReplaceParts == 2">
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
                  <el-input v-if="ghbjEdit" v-model="formData.repair.reqPartsNumber"></el-input>
                  <div v-else class="detail_info">{{ formData.repair.reqPartsNumber || '-' }}</div>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="领用主题:" prop="brand">
                  <el-input v-if="ghbjEdit" v-model="formData.repair.reqPartsSubject"></el-input>
                  <div v-else class="detail_info">{{ formData.repair.reqPartsSubject || '-' }}</div>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="申请时间:" prop="specification">
                  <el-date-picker
                      v-if="ghbjEdit"
                      v-model="formData.repair.reqPartsDate"
                      format="yyyy-MM-dd HH:mm:ss"
                      placeholder="选择日期"
                      type="datetime"
                      value-format="yyyy-MM-dd HH:mm:ss">
                  </el-date-picker>
                  <div v-else class="detail_info">{{ formData.repair.reqPartsDate || '-' }}</div>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="24">
                <el-form-item label="领用原因:" prop="specification">
                  <el-input v-if="ghbjEdit" v-model="formData.repair.reqPartsReason"
                            type="textarea"></el-input>
                  <div v-else class="detail_info">{{ formData.repair.reqPartsReason || '-' }}</div>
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
      <el-card v-if="activeName == 'tpxx'" style="margin-bottom:10px;">
        <div class="common_titless alone_title">
          <span>图片信息</span>
          <div class="btns">
            <el-button type="success" @click="tpxxClick">保存</el-button>
          </div>
        </div>
        <div class="common_line" style="margin-bottom: 15px;"></div>
        <el-row>
          <el-col :span="24">
            <image-upload ref="image-upload" v-model="confirmImages" :fileSize="10"
                          :limit="10"></image-upload>
          </el-col>
        </el-row>
      </el-card>
      <el-card style="text-align: center">
        <el-button @click="closeDetail">关 闭</el-button>
      </el-card>
    </div>

    <parts-list ref="partsList" @partsEvent="getSelectParts"></parts-list>

    <!-- 选择用户 -->
    <user-list ref="userList" @userEvent="getUserData($event)"/>
    <!-- 选择用户 -->
    <user-list ref="userHumanList" @userEvent="getHumanUserData($event)"/>
  </div>
</template>

<script>
import {giveBackLibrary, outOrInLibrary, queryPartsLog} from '../api/maintain/spareParts'
import Title from '../components/Title/index.vue';
import sysTable from '../components/SysTable/index.vue'
import {getDetails, putTask} from "@/views/maintain/api/maintain/devops";
import partsList from "@/views/maintain/spareParts/parts-list.vue";
import ImageUpload from "../components/ImageUpload";
import {
  confirmRepairImgs,
  repairImgs,
  saveConfirmRepairImgs,
  saveRepairImgs
} from "@/views/maintain/api/maintain/repair";
import userList from "@/views/iot/sip/user-list.vue";

export default {
  name: 'equipmentEnergy',
  dicts: ['devops_repair_type', 'devops_repair_level', 'devops_repair_isdown'],
  components: {
    userList,
    sysTable,
    Title,
    partsList,
    ImageUpload
  },
  data() {
    return {
      activeName: 'gzxx',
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
      statusList: [
        {id: 1, name: '已提交'},
        {id: 2, name: '未指派'},
        {id: 3, name: '未接单'},
        {id: 4, name: '处理中'},
        {id: 5, name: '未确认'},
        {id: 6, name: '已确认'},
        {id: 7, name: '已驳回'},
      ],
      isReplacePartsList: [
        {id: 1, name: '不更换'},
        {id: 2, name: '更换'},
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
        repair: {}
      },
      addOrEditTitle: '新增',
      addOrEditDialog: false,
      warehousingDialog: false,
      outLibraryDialog: false,
      materialNumber: '',

      kcxxTable: {
        pageNum: 0,
        pageTotal: 0,
        pageSize: 0,
      },
      kcxxTableData: [],
      kcxxTableColumns: [
        {label: '仓库名称', prop: 'typeName', align: 'center'},
        {label: '库存', prop: 'typeName', align: 'center'},
        {label: '存放位置', prop: 'typeName', align: 'center'},
      ],

      ckmxTable: {
        pageNum: 0,
        pageTotal: 0,
        pageSize: 0,
      },
      ckmxTableData: [],
      ckmxTableColumns: [
        {label: '出库单号', prop: 'typeName', align: 'center'},
        {label: '出库日期', prop: 'typeName', align: 'center'},
        {label: '仓库名称', prop: 'typeName', align: 'center'},
        {label: '出库类型', prop: 'typeName', align: 'center'},
        {label: '出库申请人', prop: 'typeName', align: 'center'},
        {label: '所在部门', prop: 'typeName', align: 'center'},
        {label: '仓库管理员', prop: 'typeName', align: 'center'},
        {label: '出库人员', prop: 'typeName', align: 'center'},
        {label: '存放位置', prop: 'typeName', align: 'center'},
        {label: '出库数量', prop: 'typeName', align: 'center'},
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
      glsbTable: {
        pageNum: 0,
        pageTotal: 0,
        pageSize: 0,
      },
      glsbTableData: [],
      glsbTableColumns: [
        {label: '设备编号', prop: 'typeName', align: 'center'},
        {label: '设备名称', prop: 'typeName', align: 'center'},
        {label: '规格型号', prop: 'typeName', align: 'center'},
        {label: '设备类型', prop: 'typeName', align: 'center'},
        {label: '设备种类', prop: 'typeName', align: 'center'},
        {label: '设备部位', prop: 'typeName', align: 'center'},
        {label: '存放位置', prop: 'typeName', align: 'center'},
        {label: '设备状态', prop: 'typeName', align: 'center'},
        {label: '使用部门', prop: 'typeName', align: 'center'},
        {label: '负责人', prop: 'typeName', align: 'center'},
      ],


      bxxxEdit: false,
      bxxxFormData: {},

      gzxxEdit: false,
      gzxxFormData: {},

      wxgdEdit: false,
      wxgdFormData: {},

      ghbjEdit: false,
      ghbjFormData: {},

      imageUrlList: [],
      confirmImages: []
    }
  },
  mounted() {
    console.log(this.$route, this.$router)
    if (this.$route.query.id) {
      this.searchData.itemId = this.$route.query.id
      this.getPageDetail(this.$route.query.id)
    }
  },
  methods: {
    closeDetail() {
      this.$router.push(`/device-maintain/repair-list`)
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
    },
    getPageDetail(id) {
      const obj = {
        taskType: '1',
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

    handleTabClick(tab) {
      switch (tab.name) {
        case "gzxx": {
          if (this.$route.query.id) {
            this.searchData.itemId = this.$route.query.id
            this.getPageDetail(this.$route.query.id)
          }
          break;
        }
        case "ghbj": {
          this.bjmxTableList();
          break;
        }
        case "tpxx": {
          this.getConfirmImgs();
          break;
        }
      }
    },

    bxxxEditClick() {
      this.bxxxEdit = true;
      this.bxxxFormData = JSON.parse(JSON.stringify(this.formData));
    },
    bxxxCencelClick() {
      this.bxxxEdit = false;
      this.formData = JSON.parse(JSON.stringify(this.bxxxFormData));
    },
    bxxxSaveClick() {
      this.bxxxEdit = false;
      this.$modal.msgSuccess("修改成功");
    },

    gzxxEditClick() {
      this.gzxxEdit = true;
      this.gzxxFormData = JSON.parse(JSON.stringify(this.formData));
    },
    gzxxCencelClick() {
      this.gzxxEdit = false;
      this.formData = JSON.parse(JSON.stringify(this.gzxxFormData));
    },
    gzxxSaveClick() {
      putTask(this.formData).then(res => {
        if (res.code == 200) {
          this.$modal.msgSuccess("操作成功");
          this.gzxxEdit = false;
          if (this.$route.query.id) {
            this.searchData.itemId = this.$route.query.id
            this.getPageDetail(this.$route.query.id)
          }
        }
      });
    },
    bjmxClick() {
      this.$refs.partsList.queryParams.pageNum = 1;
      this.$refs.partsList.openPartsList = true;
      this.$refs.partsList.getList();
    },
    bjmxTableList() {
      this.bjmxTable.relatedOrderNo = this.formData.taskNumber;
      this.bjmxTable.relatedOrderId = this.formData.id;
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
    // 备件明细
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
            relatedOrderType: 1,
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
    getImgs() {
      repairImgs({
        id: this.formData.id,
        type: 1,
      }).then(resp => {
        const list = resp.rows;
        this.imageUrlList = list.map(row => row.imgUrl);
        this.oldImgs = JSON.parse(JSON.stringify(this.imageUrlList));
      })
    },
    getConfirmImgs() {
      confirmRepairImgs({
        id: this.formData.id,
        type: 2,
      }).then(resp => {
        const list = resp.rows;
        this.confirmImages = list.map(row => row.imgUrl);
        this.oldImgs = JSON.parse(JSON.stringify(this.confirmImages));
      })
    },
    gztpClick() {
      if (this.imageUrlList && this.imageUrlList.length > 0) {
        const imgs = this.imageUrlList.split(',');
        const imgList = imgs.map(i => ({
          imgUrl: i,
        }))
        saveRepairImgs({
          id: this.formData.id,
          imageUrlList: imgList
        }).then(resp => {
          this.$modal.msgSuccess("保存成功");
        })
      }
    },
    tpxxClick() {
      if (this.confirmImages && this.confirmImages.length > 0) {
        const imgs = this.confirmImages.split(',');
        const imgList = imgs.map(i => ({
          imgUrl: i,
        }))
        saveConfirmRepairImgs({
          id: this.formData.id,
          imageUrlList: imgList
        }).then(resp => {
          this.$modal.msgSuccess("保存成功");
        })
      }
    },

    wxgdEditClick() {
      this.wxgdEdit = true;
      this.wxgdFormData = JSON.parse(JSON.stringify(this.formData));
    },
    wxgdCencelClick() {
      this.wxgdEdit = false;
      this.formData = JSON.parse(JSON.stringify(this.wxgdFormData));
    },
    wxgdSaveClick() {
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
    selectUser() {
      this.$refs.userList.open = true;
      this.$refs.userList.getList();
    },
    getUserData(user) {
      if (user) {
        this.$set(this.formData.repair, 'repairPerson', user.userId)
        this.$set(this.formData.repair, 'repairPersonName', user.nickName)
      }
    },
    selectHumanUser() {
      this.$refs.userHumanList.open = true;
      this.$refs.userHumanList.getList();
    },
    getHumanUserData(user) {
      if (user) {
        this.$set(this.formData.repair, 'repairHuman', user.userId)
        this.$set(this.formData.repair, 'repairHumanName', user.nickName)
      }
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

//::v-deep .el-tabs__nav-wrap {
//    display: flex;
//    justify-content: center;
//}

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
