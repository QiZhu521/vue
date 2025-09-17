<template>
  <div class="common_page">
    <el-form ref="queryForm" :inline="true" :model="taskData" label-width="80px" style="margin-bottom:-20px;">
      <el-form-item label="任务编号" prop="number">
        <el-input
            v-model="taskData.number"
            placeholder="请输入内容">
        </el-input>
      </el-form-item>
      <el-form-item label="任务类型" prop="type">
        <el-select v-model="taskData.type" clearable placeholder="请选择">
          <el-option
              v-for="item in taskType"
              :key="item.id"
              :label="item.name"
              :value="item.id"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="巡检人" prop="name">
        <el-input
            v-model="taskData.name"
            placeholder="请输入内容">
        </el-input>
      </el-form-item>
      <el-form-item label="缺陷" prop="flaw">
        <el-select v-model="taskData.flaw" clearable placeholder="请选择">
          <el-option
              v-for="item in flawList"
              :key="item.id"
              :label="item.name"
              :value="item.id"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="选择时间" prop="batchNumber">
        <el-date-picker
            v-model="taskData.date"
            end-placeholder="结束日期"

            format="yyyy-MM-dd"
            range-separator="至"
            start-placeholder="开始日期"
            type="daterange"
            value-format="yyyy-MM-dd"
            @change="dateChange"
        >
        </el-date-picker>
      </el-form-item>

      <el-form-item>
        <el-button v-hasPermi="['inspection:task:query']" :loading="buttonLoading" icon="el-icon-search" size="mini"
                   type="primary" @click="Tasksearch">搜索
        </el-button>
        <el-button v-hasPermi="['inspection:task:query']" :loading="buttonLoading" icon="el-icon-refresh" size="mini"
                   @click="TaskresetFields">重置
        </el-button>
      </el-form-item>
      <el-form-item style="float:right;">
        <el-button v-hasPermi="['inspection:task:add']" :loading="buttonLoading" icon="el-icon-plus" plain size="mini"
                   type="primary" @click="addTask">新增路线
        </el-button>
        <!-- <el-button v-hasPermi="['productManage:stationRecord:add']" type="primary" @click="addTask" icon="el-icon-search" size="mini" :loading="buttonLoading">新增路线</el-button> -->
      </el-form-item>
    </el-form>

    <div class="page_content_bottom">
      <sysTable
          :columns="taskTableColumns"
          :curr-page="taskData.currPage"
          :data="taskTableData"
          :page-size="taskData.pageSize"
          :total-page="taskTableTotal"
          @currentChange="TaskcurrentChange"
          @sizeChange="TasksizeChange"
      >
        <template #regular="scope">
          <div>{{ scope.scope.row.regular == 1 ? '定期' : '临时' }}</div>
        </template>
        <template #state="scope">
          <div :class="jumpClass(scope.scope.row.state)">{{ jumpState(scope.scope.row.state) }}</div>
        </template>
        <template #operation="scope">
          <el-button v-hasPermi="['inspection:task:edit']" class="ope_btn" type="text"
                     @click="showTaskEdit(scope.scope.row)">编辑
          </el-button>
          <el-button v-hasPermi="['inspection:task:detail']" class="ope_btn" type="text"
                     @click="showTaskDetail(scope.scope.row)">详情
          </el-button>
          <el-button v-hasPermi="['inspection:task:delete']" class="ope_btn" type="text"
                     @click="delOneTask(scope.scope.row)">删除
          </el-button>
        </template>
      </sysTable>
    </div>
    <el-dialog :title="addOrEditTitle" :visible.sync="showAddPlan" append-to-body width="748px">
      <el-form ref="form" :model="formData" label-width="80px">
        <!-- <div style="opacity: 0;">1</div> -->

        <el-row>
          <el-col :span="12">
            <el-form-item label="任务编号" prop="number">
              <el-input v-model="formData.number" placeholder="请输入" style="width:265px;"/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="任务名称" prop="name">
              <el-input v-model="formData.name" placeholder="请输入" style="width:265px;"/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="巡检规则" prop="classifyNumber">
              <el-select v-model="formData.regular" disabled placeholder="请选择" style="width:265px;">
                <el-option
                    v-for="item in isPeriodically"
                    :key="item.id"
                    :label="item.name"
                    :value="item.id"
                />
              </el-select>
              <!-- <el-select v-model="formData.rule" style="width:135px;margin-left: 10px;" placeholder="请选择">
                <el-option
                  v-for="item in ruleList"
                  :key="item.id"
                  :label="item.number"
                  :value="item.id"
                />
              </el-select> -->
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="巡检路线" prop="routesId">
              <el-select v-model="formData.routesId" clearable placeholder="请选择" style="width:265px;"
                         @change="chooseRoute">
                <el-option
                    v-for="item in addRouteList"
                    :key="item.id"
                    :label="item.number"
                    :value="item.id"
                />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="巡检人员" prop="executor">
              <el-select v-model="formData.executor" clearable placeholder="请选择" style="width:265px;">
                <el-option
                    v-for="item in maintainPerson"
                    :key="item.userId"
                    :label="item.nickName"
                    :value="item.userId"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="所属计划" prop="planId">
              <el-select v-model="formData.planId" clearable clearable placeholder="请选择" style="width:265px;">
                <el-option
                    v-for="item in BelongToPlan"
                    :key="item.id"
                    :label="item.number"
                    :value="item.id"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="巡检时间" prop="brand">
              <el-date-picker
                  v-model="formData.timeArray"
                  end-placeholder="结束日期"
                  format="yyyy-MM-dd HH:mm:ss"
                  start-placeholder="开始日期"
                  type="datetimerange"
                  value-format="yyyy-MM-dd HH:mm:ss"
                  @change="timeChange"
              >
              </el-date-picker>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div v-if="formData.routeLists && formData.routeLists.length>0">
        <div class="common_line"></div>
        <div class="common_titless alone_title">巡检路线</div>
        <div class="routeDetailBox">
          <div v-for="(item, index) in this.formData.routeLists" :key="index" class="single_detail_route">
            <div v-if="index != 0" class="single_detail_line"></div>
            <div class="single_detail_data">
              <div class="single_detail_num">{{ index + 1 }}</div>
              <div class="single_detail_name">{{ item.name }}</div>
            </div>
          </div>
        </div>
        <div class="common_line"></div>
        <div class="common_titless alone_title">检查项</div>
        <div class="check_item">
          <div v-for="(item, index) in this.formData.routeLists" :key="index" class="single_check">
            <div class="single_check_left">
              <div class="single_detail_data">
                <div class="single_detail_num">{{ index + 1 }}</div>
                <div class="single_detail_name">{{ item.name }}</div>
              </div>
            </div>
            <div class="single_check_right">
              <div v-for="(ite, inx) in item.checkList" :key="inx" class="single_check_item">
                {{ ite && ite.name }}
                <el-image :src="require('../images/maintain_close.png')"
                          style="width:16px;height: 16px;margin-left: 4px;cursor: pointer;" @click="delOneCheck(index, inx)"></el-image>
              </div>
              <div class="add_btn">
                <el-image :src="require('../images/maintain_add.png')" style="width:16px;height: 16px;"
                          @click="addOneCheck(index)"></el-image>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div slot="footer" class="dialog-footer">
        <el-button @click="addTaskCancel">取 消</el-button>
        <el-button type="primary" @click="addTaskSubmit">提 交</el-button>
      </div>
      <!-- <div slot="footer" class="dialog-footer">
          <el-button @click="routeDetailCancel">取 消</el-button>
      </div> -->
    </el-dialog>
    <el-dialog :visible.sync="addMaintenanItem" append-to-body title="新增保养项" width="748px">
      <div class="maintenan_item">
        <div class="common_titless alone_title" style="margin-top:0px;">位置-区域-设备保养项</div>

        <div class="customize_box">
          <div>自定义保养项：</div>
          <el-input
              v-model="customizeInput"
              placeholder="请输入"
              style="width:256px;margin-right: 10px;">
          </el-input>
          <el-button type="primary" @click="addCustomizeCheck">确定</el-button>
        </div>
        <div class="common_line"></div>
        <div class="check_box">
          <div v-for="(ite, inx) in checkItemList" :key="inx" class="single_check_item">
            {{ ite.name }}
            <el-image :src="require('../images/maintain_close.png')" style="width:16px;height: 16px;margin-left: 4px;cursor: pointer;"
                      @click="delCheckItem(inx)"></el-image>
          </div>
        </div>

        <!-- <div class="maintenan_item_tips">点击下方保养项即可添加</div>
        <div class="maintenan_item_data">
          <div class="single_maintenan_item" v-for="(item, index) in 9" :key="index">{{ item + 1 }}</div>
        </div> -->
      </div>
      <div slot="footer" class="dialog-footer">
        <el-button @click="checkItemCancel">取 消</el-button>
        <el-button type="primary" @click="submitcheckItem">提 交</el-button>
      </div>
    </el-dialog>
    <el-dialog :visible.sync="detailDialog" append-to-body class="warehousing_dialog" title="设备巡检任务详情"
               width="700px">
      <div class="insTaskDetail pa_scrollbar_primary">
        <div class="common_titless" style="margin-bottom: 20px">巡检任务</div>
        <el-form ref="form" :model="detailData" class="detail_form" label-width="90px">
          <el-row>
            <el-col :span="24">
              <el-form-item label="巡检单号:" prop="number">
                <div class="detail_info">{{ detailData.number }}</div>
              </el-form-item>
            </el-col>
            <el-col :span="24">
              <el-form-item label="计划名称:" prop="name">
                <div class="detail_info">{{ detailData.name }}</div>
              </el-form-item>
            </el-col>
            <el-col :span="24">
              <el-form-item label="巡检路线:" prop="routeName">
                <div class="detail_info">{{ detailData.routeName || '-' }}</div>
              </el-form-item>
            </el-col>
            <el-col :span="24">
              <el-form-item label="巡检人员:" prop="principal">
                <div class="detail_info">{{ detailData.principal || '-' }}</div>
              </el-form-item>
            </el-col>
            <el-col :span="24">
              <el-form-item label="巡检时间:" prop="type">
                <div class="detail_info">{{ detailData.beginDate || '-' }} - {{ detailData.endDate || '-' }}</div>
              </el-form-item>
            </el-col>
            <el-col :span="24">
              <el-form-item label="巡检缺陷:" prop="flawTotal">
                <div class="detail_info">{{ detailData.flawTotal }}</div>
              </el-form-item>
            </el-col>
            <el-col :span="24">
              <el-form-item label="巡检规则:" prop="type">
                <div class="detail_info">{{ detailData.regularName }} - {{ detailData.ruleName }}</div>
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
        <div v-if="detailData.routeLists && detailData.routeLists.length>0">
          <div class="common_titless alone_title">巡检路线</div>
          <div class="routeDetailBox">
            <div v-for="(item, index) in detailData.routeLists" :key="index" class="single_detail_route">
              <div v-if="index != 0" class="single_detail_line"></div>
              <div class="single_detail_data">
                <div class="single_detail_num">{{ index + 1 }}</div>
                <div class="single_detail_name">{{ item.name }}</div>
              </div>
            </div>
          </div>
        </div>
        <div class="common_titless alone_title">巡检详情</div>
        <el-form ref="form" :model="detailData" class="detail_form" label-width="90px">
          <el-row>
            <el-col :span="24">
              <el-form-item label="巡检记录:" prop="supplierName">
                <!-- <div>最多可添加6张</div> -->
                <div v-if="formData.img_url && formData.img_url.length>0" class="dialog_img_list">
                  <el-image
                      v-for="(item, index) in formData.img_url"
                      :key="index"
                      :src="uploadImgUrl + item.imgUrl"
                      fit="fill"
                      style="width: 116px; height: 116px;margin: 0 8px 0px 0px"></el-image>
                </div>
                <div v-else>-</div>
              </el-form-item>
            </el-col>
            <el-col :span="24">
              <el-form-item label="异常备注:" prop="matterDescribe">
                <div class="detail_info">{{ detailData.remark }}</div>
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
        <div class="common_titless alone_title">巡检报告</div>
        <sysTable
            :columns="setTableColumns"
            :curr-page="searchData.currPage"
            :data="setTableData"
            :page-size="searchData.pageSize"
            :showPagination="false"
            :total-page="pageTotal"
        >
          <template #state="scope">
            <div :class="jumpClass2(scope.scope.row.state)">{{ jumpState2(scope.scope.row.state) }}</div>
          </template>
        </sysTable>
      </div>
      <div slot="footer" class="dialog-footer">
        <el-button type="primary">确 定</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import {
  getInspectionTask,
  editInspectionTask,
  addInspectionTask,
  detailInspectionTask,
  delInspectionTask,
  inspectionPlanRuleList,
  getRouteDetailById,
  getinspectionPlanRouteList,
  getInspectionPlanDetail,
  inspectionTaskBelongToList

} from '../api/maintain/index'
import {listUser} from '@/api/system/user'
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
        pageSize: 1000,
        currPage: 1,
      },
      setTableColumns: [
        {
          label: '编号',
          // prop: 'stationName',
          minWidth: '60',
          type: 'index',
          align: 'center',
          showOverflowTooltip: true
        },
        {
          label: '检查内容',
          prop: 'name',
          minWidth: '180',
          align: 'center',
          showOverflowTooltip: true
        },
        {
          label: '检查结果',
          prop: 'state',
          minWidth: '180',
          align: 'center',
          showOverflowTooltip: true
        },
      ],
      setTableData: [],
      pageTotal: 0,
      routedataDetail: [
        {
          id: 1,
          name: '配电房1'
        },
        {
          id: 2,
          name: '配电房2'
        },
        {
          id: 3,
          name: '配电房3'
        },
        {
          id: 4,
          name: '配电房4'
        },
        {
          id: 5,
          name: '配电房5'
        },
        {
          id: 6,
          name: '配电房6'
        },
        {
          id: 7,
          name: '配电房7'
        },
      ],
      buildList: [],
      buttonLoading: false,

      taskList: false,
      // 巡检任务
      taskData: {
        number: '',
        type: '',
        name: '',
        flaw: '',
        beginDate: '',
        endDate: '',
        date: [],
        pageSize: 10,
        currPage: 1,
      },
      taskTableColumns: [
        {
          label: '任务编号',
          prop: 'number',
          minWidth: '180',
          align: 'center',
          fixed: 'left',
          showOverflowTooltip: true
        },
        {
          label: '所属计划',
          prop: 'planName',
          width: '180',
          align: 'center',
          showOverflowTooltip: true
        },
        {
          label: '任务名称',
          prop: 'name',
          width: '180',
          align: 'center',
          showOverflowTooltip: true
        },
        {
          label: '巡检时间',
          prop: 'date',
          width: '180',
          align: 'center',
          showOverflowTooltip: true
        },
        {
          label: '周期',
          prop: 'periodDate',
          width: '180',
          align: 'center',
          showOverflowTooltip: true
        },
        {
          label: '类型',
          prop: 'regular',
          width: '180',
          align: 'center',
          showOverflowTooltip: true
        },
        {
          label: '巡检项数',
          prop: 'planCount',
          width: '180',
          align: 'center',
          showOverflowTooltip: true
        },
        {
          label: '发现缺陷数',
          prop: 'flawTotal',
          width: '180',
          align: 'center',
          showOverflowTooltip: true
        },
        {
          label: '巡检人',
          prop: 'principal',
          width: '180',
          align: 'center',
          showOverflowTooltip: true
        },
        {
          label: '联系方式',
          prop: 'telephone',
          width: '180',
          align: 'center',
          showOverflowTooltip: true
        },
        {
          label: '状态',
          prop: 'state',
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
      taskTableData: [],
      taskTableTotal: 0,
      detailDialog: false,
      taskType: [
        {
          id: 1,
          name: '定期任务'
        },
        {
          id: 0,
          name: '临时任务'
        }
      ],
      flawList: [
        {
          id: 1,
          name: '有缺陷'
        },
        {
          id: 0,
          name: '无缺陷'
        }
      ],

      // 巡检任务新增
      addOrEditTitle: '新增巡检任务',
      showAddPlan: false,
      maintainPerson: [],
      addRouteList: [],
      isPeriodically: [
        {
          id: 1,
          name: '定期'
        },
        {
          id: 0,
          name: '临时'
        },
      ],
      ruleList: [],
      BelongToPlan: [],
      formData: {
        beginDate: '',
        endDate: '',
        number: '',
        name: '',
        regular: 0,
        rule: '',
        routesId: '',
        planId: '',
        executor: '',
        timeArray: [],
        routeLists: []
      },


      // 新增保养项
      addMaintenanItem: false,
      customizeInput: '',
      checkItemList: [],


      // 巡检任务详情
      detailData: {}
    }
  },
  mounted() {
    this.getInspectionTask()
    this.inspectionPlanRuleList()
    this.getRouteList()
    this.userList()
    this.inspectionTaskBelongToList()
  },
  methods: {
    sizeChange(val) {
      this.searchData.pageSize = val
      this.getPageList()
    },
    currentChange(val) {
      this.searchData.currPage = val
      this.getPageList()
    },
    jumpState(val) {
      switch (val) {
        case 1:
          return '使用中'
        case 2:
          return '已结束'
        case 3:
          return '未开始'
        default:
          return '-'
      }
    },
    jumpClass(val) {
      switch (val) {
        case 1:
          return 'waits'
        case 2:
          return 'processs'
        case 3:
          return 'completes'
        default:
          return '-'
      }
    },
    jumpState2(val) {
      switch (val) {
        case 0:
          return '不达标'
        case 1:
          return '达标'
        default:
          return '-'
      }
    },
    jumpClass2(val) {
      switch (val) {
        case 0:
          return 'waits'
        case 1:
          return 'completes'
        default:
          return '-'
      }
    },
    // 巡检任务
    getInspectionTask() {
      const obj = JSON.parse(JSON.stringify(this.taskData))
      getInspectionTask(obj).then(res => {
        this.taskTableData = res.data.list || []
        this.taskTableTotal = res.data.total || 0
      })
    },
    TasksizeChange(val) {
      this.taskData.pageSize = val
      this.getInspectionTask()
    },
    TaskcurrentChange(val) {
      this.taskData.currPage = val
      this.getInspectionTask()
    },
    dateChange(val) {
      this.taskData.beginDate = val[0] || ''
      this.taskData.endDate = val[1] || ''
    },

    showTaskEdit(val) {
      console.log(val, '列表数据')
      const obj = {
        id: val.routesId
      }
      this.formData = val
      this.addOrEditTitle = '编辑巡检任务'
      if (val.beginDate) {
        this.formData.timeArray = [val.beginDate || '', val.endDate || '']
      } else {
        this.formData.timeArray = []
      }
      this.showAddPlan = true
      // getInspectionPlanDetail(obj).then(res=> {
      //   console.log(res, '3333')
      //   this.formData = val
      //   this.addOrEditTitle = '编辑巡检任务'
      //   if(val.beginDate) {
      //     this.formData.timeArray = [val.beginDate || '',  val.endDate || '']
      //   } else {
      //     this.formData.timeArray = []
      //   }
      //   // this.formData.routeLists = res.data && res.data[0].routeLists || []
      //   this.showAddPlan = true
      // })

    },
    TaskresetFields() {
      this.taskData = {
        number: '',
        type: '',
        name: '',
        flaw: '',
        beginDate: '',
        endDate: '',
        date: [],
        pageSize: 10,
        currPage: 1,
      }
      this.getInspectionTask()
    },
    Tasksearch() {
      this.taskData.currPage = 1
      this.getInspectionTask()
    },
    delOneTask(val) {
      this.$confirm('此操作将永久删除该条数据, 是否继续?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        delInspectionTask(val.id).then(res => {
          if (res.code == 200) {
            this.$message.success('删除成功');
            this.Tasksearch()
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
    // 巡检任务end
    // 巡检任务新增
    addTask() {
      this.addOrEditTitle = '新增巡检任务'
      this.showAddPlan = true
    },
    addTaskCancel() {
      this.showAddPlan = false
      this.formData = {
        beginDate: '',
        endDate: '',
        number: '',
        name: '',
        regular: 0,
        rule: '',
        planId: '',
        routesId: '',
        executor: '',
        timeArray: [],
        routeLists: []
      }
    },
    addTaskSubmit() {
      if (this.addOrEditTitle == '新增巡检任务') {
        addInspectionTask(this.formData).then(res => {
          if (res.code == 200) {
            this.addTaskCancel()
            this.taskData.currPage = 1
            this.getInspectionTask()
          }
        })
      } else {
        editInspectionTask(this.formData).then(res => {
          if (res.code == 200) {
            this.addTaskCancel()
            this.taskData.currPage = 1
            this.getInspectionTask()
          }
        })
      }

    },
    delOneCheck(index, inx) {
      this.formData.routeLists[index].checkList.splice(inx, 1)
    },
    addOneCheck(index) {
      this.nowAddDataIndex = index
      this.checkItemList = JSON.parse(JSON.stringify(this.formData.routeLists[this.nowAddDataIndex].checkList))
      this.addMaintenanItem = true
    },
    inspectionPlanRuleList() {
      inspectionPlanRuleList().then(res => {
        this.ruleList = res.data || []
      })
    },
    inspectionTaskBelongToList() {
      inspectionTaskBelongToList().then(res => {
        this.BelongToPlan = res.data || []
      })
    },
    userList() {
      listUser().then(res => {
        this.maintainPerson = res.rows || []
      })
    },
    getRouteList() {
      getinspectionPlanRouteList().then(res => {
        this.addRouteList = res.data || []
      })
    },
    chooseRoute(val) {
      getRouteDetailById(val).then(res => {
        this.formData.routeLists = res.data || []
      })
    },
    timeChange(val) {
      if (val && val.length > 0) {
        this.formData.beginDate = val[0]
        this.formData.endDate = val[1]
      }
    },


    // 新增保养项
    addCustomizeCheck() {
      this.checkItemList.push({
        name: this.customizeInput
      })
      this.customizeInput = ''
    },
    delCheckItem(val) {
      // this.formData.routeLists[this.nowAddDataIndex].checkList.splice(val, 1)
      this.checkItemList.splice(val, 1)
    },
    checkItemCancel() {
      this.addMaintenanItem = false
      this.checkItemList = []
    },
    submitcheckItem() {
      this.formData.routeLists[this.nowAddDataIndex].checkList = this.checkItemList
      this.addMaintenanItem = false
      this.checkItemList = []
    },

    // 巡检任务详情
    showTaskDetail(val) {
      const obj = {
        id: val.planId
      }
      getInspectionPlanDetail(obj).then(res => {
        this.detailData = val
        this.detailData.routeLists = res.data && res.data[0].routeLists
        this.setTableData = this.detailData.checkListBodies || []
        this.pageTotal = this.detailData.checkListBodies && this.detailData.checkListBodies.length || 0
        console.log(this.setTableData, this.pageTotal, '详情33333')
        this.detailDialog = true
      })

    },
  }
}
</script>

<style lang="scss" scoped>
.common_page {
  height: 100%;
  background: #fff !important;
  overflow: hidden !important;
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


.special_info_box {
  display: flex;
  height: 36px;
  align-items: center;
}

.special_info {
  // height: 20px;
  // line-height: 20px;
  margin: 0px 0px;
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

.insTaskDetail {
  height: 600px;
  overflow: auto;
}

.check_item {
  .single_check {
    display: flex;
    align-items: flex-start;
    margin-bottom: 12px;
  }

  .single_check_left {
    width: 100px;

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

  .single_check_right {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    margin-left: 36px;

    .add_btn {
      width: 24px;
      height: 24px;
      background: #3399FF;
      border-radius: 4px 4px 4px 4px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      margin-bottom: 10px;
    }
  }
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
</style>
