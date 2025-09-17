<template>
  <div class="common_page">
    <div ref="mainContent" class="main_content">
      <div v-if="false" class="main_content_head">
        <Ntitle titles="能源单价设置"/>
        <sysTable
            :columns="setTableColumns"
            :curr-page="setSerach.currPage"
            :data="setTableData"
            :page-size="setSerach.pageSize"
            :show-pagination="false"
            :total-page="setDataTotal"
        >
          <template #operation="scope">
            <el-button v-hasPermi="['energy:energyCostsSet:set']" class="ope_btn" type="text"
                       @click="toDetail(scope.scope.row)">设置
            </el-button>
          </template>
        </sysTable>
      </div>
      <div class="main_content_bottom">
        <Ntitle :titles="title"/>
        <sysTable
            :columns="tableColumns"
            :curr-page="searchData.currPage"
            :data="tableData"
            :page-size="searchData.pageSize"
            :total-page="dataTotal"
            @currentChange="currentChange"
            @sizeChange="sizeChange"
        >
          <template #deptName="scope">
            <span>{{
                scope.scope.row.sysDept && scope.scope.row.sysDept.deptName ? scope.scope.row.sysDept.deptName : '-'
              }}</span>
          </template>
          <template #deptPositionId="scope">
            <span>{{
                scope.scope.row.sysUser && scope.scope.row.sysUser.remark ? scope.scope.row.sysUser.remark : '-'
              }}</span>
          </template>
        </sysTable>
      </div>
    </div>
    <!-- 添加或修改用户配置对话框 -->
    <el-dialog :title="title" :visible.sync="open" append-to-body class="set_dialog" width="1100px" @close="cancel">
      <div class="dialog_content">
        <div class="dialog_content_top">
          <div class="dialog_top_item">
            尖电：
            <el-input v-model="submitData.spikesPrice" placeholder="请输入内容" style="width: 100px"
                      type="number"></el-input>
            （元/千瓦时）
          </div>
          <div class="dialog_top_item">
            峰电：
            <el-input v-model="submitData.peaksPrice" placeholder="请输入内容" style="width: 100px"
                      type="number"></el-input>
            （元/千瓦时）
          </div>
          <div class="dialog_top_item">
            平电：
            <el-input v-model="submitData.parityPrice" placeholder="请输入内容" style="width: 100px"
                      type="number"></el-input>
            （元/千瓦时）
          </div>
          <div class="dialog_top_item">
            谷电：
            <el-input v-model="submitData.lowEbbPrice" placeholder="请输入内容" style="width: 100px"
                      type="number"></el-input>
            （元/千瓦时）
          </div>
        </div>
        <div class="dialog_content_bottom">
          <div v-for="(item, index) in dataList" :key="index" class="single_bottom_data">
            {{ item.begin }} 至 {{ item.end }}
            <el-select
                v-model="item.type"
                clearable
                placeholder="请选择">
              <el-option
                  v-for="item in options"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value">
              </el-option>
            </el-select>
          </div>
        </div>
      </div>
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="submitForm">确 定</el-button>
        <el-button @click="cancel">取 消</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import Ntitle from '../components/Title'
import sysTable from '../components/SysTable'
import {
  electricitySelect,
  priceEcho,
  putUnitPriceSet,
  unitPriceSet,
  unitPriceSetRecord
} from '../api/energy/energyCostsSet';

export default {
  name: 'energyCostsSet',
  components: {
    Ntitle,
    sysTable
  },
  data() {
    return {
      userInfo: {},
      dataList: [
        {
          begin: '00:00:00',
          end: '00:59:59',
          type: ''
        },
        {
          begin: '01:00:00',
          end: '01:59:59',
          type: ''
        },
        {
          begin: '02:00:00',
          end: '02:59:59',
          type: ''
        },
        {
          begin: '03:00:00',
          end: '03:59:59',
          type: ''
        },
        {
          begin: '04:00:00',
          end: '04:59:59',
          type: ''
        },
        {
          begin: '05:00:00',
          end: '05:59:59',
          type: ''
        },
        {
          begin: '06:00:00',
          end: '06:59:59',
          type: ''
        },
        {
          begin: '07:00:00',
          end: '07:59:59',
          type: ''
        },
        {
          begin: '08:00:00',
          end: '08:59:59',
          type: ''
        },
        {
          begin: '09:00:00',
          end: '09:59:59',
          type: ''
        },
        {
          begin: '10:00:00',
          end: '10:59:59',
          type: ''
        },
        {
          begin: '11:00:00',
          end: '11:59:59',
          type: ''
        },
        {
          begin: '12:00:00',
          end: '13:59:59',
          type: ''
        },
        {
          begin: '13:00:00',
          end: '13:59:59',
          type: ''
        },
        {
          begin: '14:00:00',
          end: '14:59:59',
          type: ''
        },
        {
          begin: '15:00:00',
          end: '15:59:59',
          type: ''
        },
        {
          begin: '16:00:00',
          end: '16:59:59',
          type: ''
        },
        {
          begin: '17:00:00',
          end: '17:59:59',
          type: ''
        },
        {
          begin: '18:00:00',
          end: '18:59:59',
          type: ''
        },
        {
          begin: '19:00:00',
          end: '19:59:59',
          type: ''
        },
        {
          begin: '20:00:00',
          end: '20:59:59',
          type: ''
        },
        {
          begin: '21:00:00',
          end: '21:59:59',
          type: ''
        },
        {
          begin: '22:00:00',
          end: '22:59:59',
          type: ''
        },
        {
          begin: '23:00:00',
          end: '23:59:59',
          type: ''
        }
      ],
      setSerach: {
        currPage: 1,
        pageSize: 9,
        types: []
      },
      submitData: {
        spikesPrice: '',
        peaksPrice: '',
        parityPrice: '',
        lowEbbPrice: ''
      },
      options: [],
      setTableData: [],
      setDataTotal: 0,
      setTableColumns: [
        {
          label: '尖峰电价(元/千瓦时)',
          prop: 'spikesPrice',
          minWidth: '180',
          align: 'center',
          showOverflowTooltip: true
        },
        {
          label: '高峰电价电价(元/千瓦时)',
          prop: 'peaksPrice',
          minWidth: '180',
          align: 'center',
          showOverflowTooltip: true
        },
        {
          label: '平均电价(元/千瓦时)',
          prop: 'parityPrice',
          minWidth: '180',
          align: 'center',
          showOverflowTooltip: true
        },
        {
          label: '低谷电价(元/千瓦时)',
          prop: 'lowEbbPrice',
          minWidth: '180',
          align: 'center',
          showOverflowTooltip: true
        },
        // {
        //   label: '压缩空气(元/立方米)',
        //   prop: 'compressedAir',
        //   width: '180',
        //   align: 'center',
        //   showOverflowTooltip: true
        // },
        // {
        //   label: '蒸汽费用(元/立方米)',
        //   prop: 'steam',
        //   width: '180',
        //   align: 'center',
        //   showOverflowTooltip: true
        // },
        // {
        //   label: '空调热能(元/平方米)',
        //   prop: 'airHeat',
        //   width: '180',
        //   align: 'center',
        //   showOverflowTooltip: true
        // },
        {
          label: '软化水(元/平方米)',
          prop: 'softeningType',
          minWidth: '180',
          align: 'center',
          showOverflowTooltip: true
        },
        {
          label: '操作',
          prop: 'operation',
          minWidth: '180',
          fixed: 'right',
          align: 'center'
        }
      ],
      searchData: {
        currPage: 1,
        pageSize: 10
      },
      tableData: [],
      dataTotal: 0,
      tableColumns: [
        {
          label: '设置日期',
          prop: 'createdDate',
          minWidth: '220',
          align: 'center',
          showOverflowTooltip: true
        },
        {
          label: '姓名',
          prop: 'createdBy',
          width: '180',
          align: 'center',
          showOverflowTooltip: true
        },
        {
          label: '所属部门',
          prop: 'deptName',
          width: '180',
          align: 'center',
          showOverflowTooltip: true
        },
        {
          label: '职位',
          prop: 'deptPositionId',
          width: '180',
          align: 'center',
          showOverflowTooltip: true
        },
        {
          label: '设置对象',
          prop: 'name',
          width: '180',
          align: 'center',
          showOverflowTooltip: true
        },
        {
          label: '设置前单价',
          prop: 'unitPriceBefore',
          width: '180',
          align: 'center',
          showOverflowTooltip: true
        },
        {
          label: '设置后单价',
          prop: 'unitPriceAfter',
          width: '180',
          align: 'center',
          showOverflowTooltip: true
        },
        {
          label: '设置前时间',
          prop: 'startTime',
          width: '180',
          align: 'center',
          showOverflowTooltip: true
        },
        {
          label: '设置后时间',
          prop: 'endTime',
          width: '180',
          align: 'center',
          showOverflowTooltip: true
        },
      ],
      open: false,
      title: '能源单价设置历史记录',
      form: {
        list: []
      },
      listBackup: [],
      types: [
        {type: 1, value: 'coolingType', name: '冷却水'},
        {type: 2, value: 'softeningType', name: '软化水'},
        {type: 3, value: 'tapType', name: '自来水'},
        {type: 4, value: 'compressedAir', name: '压缩空气'},
        {type: 5, value: 'naturalGas', name: '燃气'},
        {type: 6, value: 'steam', name: '蒸汽'},
        {type: 7, value: 'spikesPrice', name: '尖电'},
        {type: 8, value: 'peaksPrice', name: '峰电'},
        {type: 9, value: 'parityPrice', name: '平电'},
        {type: 10, value: 'lowEbbPrice', name: '谷电'},
        {type: 11, value: 'airHeat', name: '压缩空气'},
        {type: 12, value: 'coolCapacity', name: '冷量'},
        {type: 13, value: 'heatCapacity', name: '热量'},
      ]
    }
  },
  mounted() {
    this.getUnitPriceSet()
    this.getUnitPriceSetRecord()
    this.getSelectList()
  },
  methods: {
    getSelectList() {
      electricitySelect({cId: 2}).then(res => {
        res.data.map(item => {
          item.label = item.date
          item.value = item.count
        })
        this.options = res.data
      })
    },
    getUnitPriceSet() {
      unitPriceSet(this.setSerach).then(response => {
        const res = response.data
        const obj = {}
        this.setTableData = []
        this.form.list = []
        res.list.map(item => {
          var names = this.jumpType(item.type)
          obj[names] = item.price
          if (item.type == 5 || item.type == 7 || item.type == 8 || item.type == 9 || item.type == 10) {
            const objs = {
              id: item.id,
              price: item.price,
              type: item.type,
              startTime: item.startTime ? item.startTime.slice(11) : '',
              endTime: item.endTime ? item.endTime.slice(11) : ''
            }
            this.form.list.push(objs)
          }
        })
        this.form.list.reverse()
        this.setTableData.push(obj)
        this.setDataTotal = this.setTableData.length
      })
    },
    getUnitPriceSetRecord() {
      const obj = {
        currPage: this.searchData.currPage,
        pageSize: this.searchData.pageSize
      }

      if (this.$route.query.type) {
        obj['types'] = this.$route.query.type
      }

      unitPriceSetRecord(obj).then(response => {
        const res = response.data
        this.tableData = res.list || []
        this.tableData.map(item => {
          item.startTime = item.startTime ? item.startTime.slice(11) : ''
          item.endTime = item.endTime ? item.endTime.slice(11) : ''
        })
        this.dataTotal = res.total
      })
    },
    sizeChange(val) {
      this.searchData.pageSize = val
      this.getUnitPriceSetRecord()
    },
    currentChange(val) {
      this.searchData.currPage = val
      this.getUnitPriceSetRecord()
    },
    toDetail(val) {
      priceEcho().then(res => {
        res.data.map(item => {
          item.begin = item.startTime
          item.end = item.endTime
          // if(item.type == 7 ) {
          //   this.submitData.spikesPrice = item.price || ''
          // } else if (item.type == 8) {
          //   this.submitData.peaksPrice = item.price || ''
          // } else if (item.type == 9) {
          //   this.submitData.parityPrice = item.price || ''
          // } else if (item.type == 10) {
          //   this.submitData.lowEbbPrice =  item.price || ''
          // }
        })
        this.submitData.spikesPrice = val.spikesPrice
        this.submitData.peaksPrice = val.peaksPrice
        this.submitData.parityPrice = val.parityPrice
        this.submitData.lowEbbPrice = val.lowEbbPrice
        this.dataList = res.data
        this.open = true;
      })
      // this.open = true;
      // this.listBackup = JSON.parse(JSON.stringify(this.form.list))
    },
    jumpType(ty) {
      const it = this.types.filter(item => item.type == ty);
      if (it && it.length > 0) {
        return it[0].value;
      }
      return null;
    },
    jumpTypeName(ty) {
      const it = this.types.filter(item => item.type == ty);
      if (it && it.length > 0) {
        return it[0].name;
      }
      return null;
    },
    // 取消按钮
    cancel() {
      this.open = false;
      this.form.list = this.listBackup
      this.dataList = [
        {
          begin: '00:00:00',
          end: '00:59:59',
          type: ''
        },
        {
          begin: '01:00:00',
          end: '01:59:59',
          type: ''
        },
        {
          begin: '02:00:00',
          end: '02:59:59',
          type: ''
        },
        {
          begin: '03:00:00',
          end: '03:59:59',
          type: ''
        },
        {
          begin: '04:00:00',
          end: '04:59:59',
          type: ''
        },
        {
          begin: '05:00:00',
          end: '05:59:59',
          type: ''
        },
        {
          begin: '06:00:00',
          end: '06:59:59',
          type: ''
        },
        {
          begin: '07:00:00',
          end: '07:59:59',
          type: ''
        },
        {
          begin: '08:00:00',
          end: '08:59:59',
          type: ''
        },
        {
          begin: '09:00:00',
          end: '09:59:59',
          type: ''
        },
        {
          begin: '10:00:00',
          end: '10:59:59',
          type: ''
        },
        {
          begin: '11:00:00',
          end: '11:59:59',
          type: ''
        },
        {
          begin: '12:00:00',
          end: '13:59:59',
          type: ''
        },
        {
          begin: '13:00:00',
          end: '13:59:59',
          type: ''
        },
        {
          begin: '14:00:00',
          end: '14:59:59',
          type: ''
        },
        {
          begin: '15:00:00',
          end: '15:59:59',
          type: ''
        },
        {
          begin: '16:00:00',
          end: '16:59:59',
          type: ''
        },
        {
          begin: '17:00:00',
          end: '17:59:59',
          type: ''
        },
        {
          begin: '18:00:00',
          end: '18:59:59',
          type: ''
        },
        {
          begin: '19:00:00',
          end: '19:59:59',
          type: ''
        },
        {
          begin: '20:00:00',
          end: '20:59:59',
          type: ''
        },
        {
          begin: '21:00:00',
          end: '21:59:59',
          type: ''
        },
        {
          begin: '22:00:00',
          end: '22:59:59',
          type: ''
        },
        {
          begin: '23:00:00',
          end: '23:59:59',
          type: ''
        }
      ]
      this.submitData = {
        spikesPrice: '',
        peaksPrice: '',
        parityPrice: '',
        lowEbbPrice: ''
      }
    },
    submitForm() {
      this.submitData.list = this.dataList
      const objs = JSON.parse(JSON.stringify(this.submitData))
      objs.list.map(item => {
        if (item.type && item.type == 7) {
          item.price = objs.spikesPrice
        } else if (item.type && item.type == 8) {
          item.price = objs.peaksPrice
        } else if (item.type && item.type == 9) {
          item.price = objs.parityPrice
        } else if (item.type && item.type == 10) {
          item.price = objs.lowEbbPrice
        } else {
          item.price = 0
        }
      })
      const objss = {
        priceStatistics: []
      }
      objs.list.map(item => {
        const datas = {
          begin: item.begin,
          end: item.end,
          type: item.type,
          price: item.price
        }
        objss.priceStatistics.push(datas)
      })
      putUnitPriceSet(objss.priceStatistics).then(res => {
        if (res) {
          this.open = false;
          this.getUnitPriceSet()
          this.getUnitPriceSetRecord()
          this.cancel()
        }
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.main_content {
  width: 100%;
  height: 100%;
  background: #fff;
  padding: 20px;

  .main_content_head {
    margin-bottom: 30px;
  }
}

.set_dialog {
  ::v-deep .el-dialog {
    .el-dialog__body {
      padding: 0px 20px !important;
      padding-top: 10px;
    }
  }
}

.dialog_content_top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 20px;
  margin-bottom: 20px;

  .dialog_top_item {
    display: flex;
    align-items: center;
  }
}

.dialog_content_bottom {
  height: 480px;
  display: flex;
  flex-direction: column;
  flex-wrap: wrap;

  .single_bottom_data {
    margin-bottom: 15px;
  }
}

</style>
