<template>
  <div class="common_page">
    <el-form ref="queryForm" :inline="true" :model="planData" label-width="80px" style="margin-bottom:-20px;">
      <el-form-item label="巡检单号" prop="number">
        <el-input
            v-model="planData.number"
            placeholder="请输入内容">
        </el-input>
      </el-form-item>
      <el-form-item label="巡检名称" prop="name">
        <el-input
            v-model="planData.name"
            placeholder="请输入内容">
        </el-input>
      </el-form-item>
      <el-form-item label="巡检规则" prop="rule">
        <el-select v-model="planData.rule" clearable placeholder="请选择">
          <el-option
              v-for="item in ruleList"
              :key="item.id"
              :label="item.number"
              :value="item.id"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="巡检项数" prop="total">
        <el-input
            v-model="planData.total"
            placeholder="请输入内容">
        </el-input>
      </el-form-item>
      <el-form-item label="是否定期巡检" label-width="120px" prop="regular">
        <el-select v-model="planData.regular" clearable placeholder="请选择">
          <el-option
              v-for="item in isPeriodically"
              :key="item.id"
              :label="item.name"
              :value="item.id"
          />
        </el-select>
      </el-form-item>
      <el-form-item>
        <el-button v-hasPermi="['inspection:plan:query']" :loading="buttonLoading" icon="el-icon-search" size="mini"
                   type="primary" @click="search">搜索
        </el-button>
        <el-button v-hasPermi="['inspection:plan:query']" :loading="buttonLoading" icon="el-icon-refresh" size="mini"
                   @click="resetFields">重置
        </el-button>
      </el-form-item>
      <el-form-item style="float:right;">
        <el-button v-hasPermi="['inspection:plan:add']" :loading="buttonLoading" icon="el-icon-plus" plain size="mini"
                   type="primary" @click="addPlan">新增计划
        </el-button>
        <!-- <el-button v-hasPermi="['productManage:stationRecord:add']" type="primary" @click="addPlan" icon="el-icon-search" size="mini" :loading="buttonLoading">新增计划</el-button> -->
      </el-form-item>
    </el-form>

    <div class="page_content_bottom">
      <sysTable
          :columns="planTableColumns"
          :curr-page="planData.currPage"
          :data="planTableData"
          :page-size="planData.pageSize"
          :total-page="planTableTotal"
          @currentChange="plancurrentChange"
          @sizeChange="plansizeChange"
      >
        <template #regular="scope">
          <div>
            {{ scope.scope.row.regular ? '定期' : '临时' }}
          </div>
        </template>
        <template #operation="scope">
          <el-button v-hasPermi="['inspection:plan:edit']" class="ope_btn" type="text"
                     @click="showEdit(scope.scope.row)">编辑
          </el-button>
          <el-button v-hasPermi="['inspection:plan:detail']" class="ope_btn" type="text"
                     @click="showDetail(scope.scope.row)">计划详情
          </el-button>
          <el-button v-hasPermi="['inspection:plan:list']" class="ope_btn" type="text"
                     @click="getInspectionTask(scope.scope.row)">任务列表
          </el-button>
        </template>
      </sysTable>
    </div>
    <el-dialog :title="addOrEditTitle" :visible.sync="showAddPlan" append-to-body width="748px">
      <el-form ref="form" :model="formData" label-width="80px">
        <!-- <div style="opacity: 0;">1</div> -->

        <el-row>
          <el-col :span="12">
            <el-form-item label="巡检单号" prop="oddNumber">
              <el-input v-model="formData.oddNumber" placeholder="请输入" style="width:265px;"/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="巡检名称" prop="name">
              <el-input v-model="formData.name" placeholder="请输入" style="width:265px;"/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="巡检规则" prop="classifyNumber">
              <el-select v-model="formData.regular" disabled placeholder="请选择" style="width:120px;">
                <el-option
                    v-for="item in isPeriodically"
                    :key="item.id"
                    :label="item.name"
                    :value="item.id"
                />
              </el-select>
              <el-select v-model="formData.rule" clearable placeholder="请选择" style="width:135px;margin-left: 10px;">
                <el-option
                    v-for="item in ruleList"
                    :key="item.id"
                    :label="item.number"
                    :value="item.id"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="巡检路线" prop="routeId">
              <el-select v-model="formData.routeId" clearable placeholder="请选择" style="width:265px;"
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
          <el-col :span="24">
            <el-form-item label="巡检时间" prop="brand">
              <!-- <el-time-picker
                is-range
                v-model="formData.timeArray"
                range-separator="至"
                start-placeholder="开始时间"
                end-placeholder="结束时间"
                format="HH:mm"
                value-format="HH:mm"
                style="width:265px;"
                placeholder="选择时间范围">
              </el-time-picker> -->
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
                {{ ite.name }}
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
    <!-- <el-dialog title="新增保养项" :visible.sync="addMaintenanItem" width="748px" append-to-body>
      <div class="maintenan_item">
        <div class="common_titless alone_title">位置-区域-设备保养项</div>
        <div class="check_box">
          <div class="single_check_item" v-for="(ite, inx) in checkItemList" :key="inx">
            {{ ite }}
            <el-image style="width:16px;height: 16px;margin-left: 4px;cursor: pointer;" @click="delCheckItem(inx)" :src="require('../images/maintain_close.png')"></el-image>
          </div>
        </div>
        <div class="common_line"></div>
        <div class="customize_box">
          <div>自定义保养项：</div>
          <el-input
            placeholder="请输入内容"
            style="width:256px;margin-right: 10px;"
            v-model="customizeInput">
          </el-input>
          <el-button type="primary" @click="addCustomizeCheck">确定</el-button>
        </div>
        <div class="maintenan_item_tips">点击下方保养项即可添加</div>
        <div class="maintenan_item_data">
          <div class="single_maintenan_item" v-for="(item, index) in 9" :key="index">{{ item + 1 }}</div>
        </div>
      </div>
      <div slot="footer" class="dialog-footer">
          <el-button>取 消</el-button>
          <el-button type="primary">提 交</el-button>
      </div>
    </el-dialog> -->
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
    <el-dialog :visible.sync="showDetailPlan" append-to-body title="巡检计划详情" width="748px">
      <el-form ref="form" :model="detailData" label-width="100px">
        <el-row>
          <el-col :span="24">
            <el-form-item label="巡检单号" prop="oddNumber">
              <!-- <el-input v-model="formData.oddNumber" placeholder="请输入" style="width:265px;" /> -->
              {{ detailData.oddNumber || '-' }}
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="巡检名称" prop="name">
              {{ detailData.name || '-' }}
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="巡检规则" prop="classifyNumber">
              {{ detailData.regularName || '-' }} - {{ detailData.ruleName }}
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="巡检路线" prop="routeName">
              {{ detailData.routeName || '-' }}
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="24">
            <el-form-item label="巡检人员" prop="principal">
              {{ detailData.principal || '-' }}
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="巡检时间" prop="brand">
              {{ detailData.beginDate || '-' }} - {{ detailData.endDate || '-' }}
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div class="common_line"></div>
      <div class="common_titless alone_title">巡检路线</div>
      <div class="routeDetailBox">
        <div v-for="(item, index) in this.detailData.routeLists" :key="index" class="single_detail_route">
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
        <div v-for="(item, index) in this.detailData.routeLists" :key="index" class="single_check">
          <div class="single_check_left">
            <div class="single_detail_data">
              <div class="single_detail_num">{{ index + 1 }}</div>
              <div class="single_detail_name">{{ item.name }}</div>
            </div>
          </div>
          <div class="single_check_right">
            <div v-for="(ite, inx) in item.checkList" :key="inx" class="single_check_item">
              {{ ite && ite.name }}
            </div>
          </div>
        </div>
      </div>
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="closeDetailDialog">确认</el-button>
      </div>

    </el-dialog>
    <el-dialog :visible.sync="taskList" append-to-body title="任务列表" width="748px">
      <sysTable
          :columns="setTableColumns"
          :curr-page="searchData.currPage"
          :data="setTableData"
          :page-size="searchData.pageSize"
          :total-page="pageTotal"
          @currentChange="currentChange"
          @sizeChange="sizeChange"
      >
        <template #state="scope">
          <div :class="jumpClass(scope.scope.row.state)">{{ jumpState(scope.scope.row.state) }}</div>
        </template>
      </sysTable>
    </el-dialog>
  </div>
</template>

<script>
import {
  getInspectionPlanList,
  inspectionPlanRuleList,
  addInspectionPlan,
  editInspectionPlan,
  getInspectionPlanDetail,
  getinspectionPlanRouteList,
  getRouteDetailById,
  getInspectionTask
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
        pageSize: 10,
        currPage: 1,
      },
      pageTotal: 0,
      setTableData: [],
      setTableColumns: [
        {
          label: '任务编号',
          prop: 'number',
          minWidth: '120',
          align: 'center',
          fixed: 'left',
          showOverflowTooltip: true
        },
        {
          label: '巡检时间',
          prop: 'date',
          width: '240',
          align: 'center',
          showOverflowTooltip: true
        },
        {
          label: '缺陷总个数',
          prop: 'flawTotal',
          width: '90',
          align: 'center',
          showOverflowTooltip: true
        },
        {
          label: '未处理个数',
          prop: 'flawUntreated',
          width: '90',
          align: 'center',
          showOverflowTooltip: true
        },
        {
          label: '巡检人',
          prop: 'executor',
          width: '100',
          align: 'center',
          showOverflowTooltip: true
        },
        {
          label: '联系方式',
          prop: 'telephone',
          width: '120',
          align: 'center',
          showOverflowTooltip: true
        },
        {
          label: '状态',
          prop: 'state',
          width: '100',
          align: 'center',
          showOverflowTooltip: true
        }
      ],
      addOrEditTitle: '新增巡检计划',
      buildList: [],
      buttonLoading: false,
      formData: {
        beginDate: '',
        endDate: '',
        oddNumber: '',
        name: '',
        regular: 1,
        rule: '',
        routeId: '',
        executor: '',
        timeArray: [],
        routeLists: []
      },
      taskList: false,
      // 巡检计划
      planData: {
        pageSize: 10,
        currPage: 1,
        number: '',
        name: '',
        rule: '',
        total: '',
        regular: ''
      },
      customizeInput: '',
      addMaintenanItem: false,
      nowAddDataIndex: '',
      checkItemList: [],
      planTableData: [],
      planTableTotal: 0,
      planTableColumns: [
        {
          label: '巡检计划',
          prop: 'name',
          minWidth: '180',
          align: 'center',
          fixed: 'left',
          showOverflowTooltip: true
        },
        {
          label: '巡检规则',
          prop: 'rule',
          width: '180',
          align: 'center',
          showOverflowTooltip: true
        },
        {
          label: '巡检周期',
          prop: 'periodDate',
          width: '180',
          align: 'center',
          showOverflowTooltip: true
        },
        {
          label: '巡检项数',
          prop: 'number',
          width: '180',
          align: 'center',
          showOverflowTooltip: true
        },
        {
          label: '是否定期巡检',
          prop: 'regular',
          width: '180',
          align: 'center',
          showOverflowTooltip: true
        },
        {
          label: '负责人',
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
          label: '操作',
          prop: 'operation',
          minWidth: '240',
          fixed: 'right',
          align: 'center'
        },
      ],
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

      showAddPlan: false,
      checkList: [
        {
          id: 1,
          list: ['打孔胶带', '配电箱'],
          name: '配电房1'
        },
        {
          id: 2,
          list: [],
          name: '配电房2'
        },
        {
          id: 3,
          list: [],
          name: '配电房3'
        },
        {
          id: 4,
          list: [],
          name: '配电房4'
        },
        {
          id: 5,
          list: [],
          name: '配电房5'
        },
        {
          id: 6,
          list: [],
          name: '配电房6'
        },
      ],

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
      maintainPerson: [],
      addRouteList: [],
      // 计划详情
      showDetailPlan: false,
      detailData: {}
    }
  },
  mounted() {
    this.getPageList()
    this.inspectionPlanRuleList()
    this.userList()
    this.getRouteList()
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
    search() {
      this.buttonLoading = true
      this.planData.currPage = 1
      this.getPageList()
    },
    resetFields() {
      this.planData = {
        pageSize: 10,
        currPage: 1,
        number: '',
        name: '',
        rule: '',
        total: '',
        regular: ''
      }
      this.search()
    },
    getPageList() {
      getInspectionPlanList(this.planData).then(res => {
        console.log(res, '列表111')
        this.planTableData = res.data.list || []
        this.planTableTotal = res.data.total || 0
        this.buttonLoading = false
      }).finally(() => {
        this.buttonLoading = false
      })
    },
    inspectionPlanRuleList() {
      inspectionPlanRuleList().then(res => {
        this.ruleList = res.data || []
      })
    },
    //  巡检计划
    addPlan() {
      this.addOrEditTitle = '新增巡检计划'
      this.showAddPlan = true
    },
    showEdit(val) {
      console.log(val, '详情')
      this.formData = val
      if (this.formData.beginDate) {
        this.formData.timeArray = [this.formData.beginDate || '', this.formData.endDate || '']
      } else {
        this.formData.timeArray = []
      }
      this.addOrEditTitle = '编辑巡检计划'
      this.showAddPlan = true
      // const obj = {
      //   id: val.id
      // }
      // getInspectionPlanDetail(obj).then(res=> {
      //   console.log(res, '33233')
      //   this.formData = res.data[0] || {}
      //   this.formData.timeArray = [this.formData.startTime || '',  this.formData.endTime || '']
      //   this.showAddTaskDialog = true
      // })
    },
    timeChange(val) {
      if (val && val.length > 0) {
        this.formData.beginDate = val[0]
        this.formData.endDate = val[1]
      }
    },
    userList() {
      listUser().then(res => {
        this.maintainPerson = res.rows || []
      })
    },
    delOneCheck(index, inx) {
      this.formData.routeLists[index].checkList.splice(inx, 1)
    },
    addOneCheck(index) {
      this.nowAddDataIndex = index
      this.checkItemList = JSON.parse(JSON.stringify(this.formData.routeLists[this.nowAddDataIndex].checkList))
      this.addMaintenanItem = true
    },
    plansizeChange(val) {
      this.planData.pageSize = val
      this.getPageList()
    },
    plancurrentChange(val) {
      this.planData.currPage = val
      this.getPageList()
    },
    addTaskCancel() {
      this.showAddPlan = false
      this.formData = {
        beginDate: '',
        endDate: '',
        oddNumber: '',
        name: '',
        regular: 1,
        rule: '',
        routeId: '',
        executor: '',
        timeArray: [],
        routeLists: []
      }
    },
    addTaskSubmit() {
      if (this.addOrEditTitle = '新增巡检计划') {
        addInspectionPlan(this.formData).then(res => {
          if (res.code == 200) {
            this.addTaskCancel()
            this.planData.currPage = 1
            this.getPageList()
          }
        })
      } else {
        editInspectionPlan(this.formData).then(res => {
          if (res.code == 200) {
            this.addTaskCancel()
            this.planData.currPage = 1
            this.getPageList()
          }
        })
      }

    },
    closeDetailDialog() {
      this.showDetailPlan = false
      this.formData = {
        beginDate: '',
        endDate: '',
        oddNumber: '',
        name: '',
        regular: 1,
        rule: '',
        routeId: '',
        executor: '',
        timeArray: [],
        routeLists: []
      }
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
    // 巡检计划end
    routeDetailCancel() {
      this.routeDetail = false
      this.routedataList = [
        {
          value: ''
        }
      ]
    },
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

    // 巡检计划任务列表
    getInspectionTask(val) {
      const obj = Object.assign({
        id: val.id
      }, this.searchData)
      getInspectionTask(obj).then(res => {
        console.log(res, '列表数据')
        this.setTableData = res.data.list || []
        this.pageTotal = res.data.total || 0
        this.taskList = true
      })

    },
    jumpState(val) {
      switch (val) {
        case 1:
          return '待处理'
        case 2:
          return '处理中'
        case 3:
          return '已完成'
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

    // 巡检计划详情
    showDetail(val) {
      // console.log(val, '详情')
      this.detailData = val
      console.log(this.detailData, '2222')
      this.showDetailPlan = true
    }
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

.calendar_box {
  height: 100%;
  overflow: auto;

  .calendar_data {
    margin-bottom: 14px;
  }

  .single_task {
    width: 80%;
    height: 24px;
    line-height: 24px;
    font-size: 14px;
    color: #333;
    background: transparent;
    border-radius: 0px 0px 0px 0px;
    opacity: 1;
    border-left: 2px solid transparent;
    padding-left: 8px;
    margin-bottom: 12px;
  }

  .inswaits {
    border-color: #FF7733;
    background-color: rgba(255, 119, 51, 0.1);
  }

  .insOverdue {
    border-color: #FF4C4C;
    background: rgba(255, 76, 76, 0.1);
  }

  .insComplete {
    border-color: #00B24A;
    background: rgba(0, 178, 74, 0.1);
  }

  .insTemporary {
    border-color: #3399FF;
    background: rgba(51, 153, 255, 0.1);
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

.insTaskDetail {
  height: 600px;
  overflow: auto;
}

::v-deep.el-calendar {
  .el-calendar-day {
    height: 140px;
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

.customize_box {
  display: flex;
  align-items: center;
  margin-bottom: 20px;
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
</style>
