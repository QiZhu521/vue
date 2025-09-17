<template>
  <div class="common_page">
    <div ref="mainContent" class="main_content">
      <el-card style="margin-bottom:10px;">
        <el-form ref="queryForm" :inline="true" :model="searchData" label-width="100px" style="margin-bottom:-20px;">
          <el-form-item label=" " label-width="1px" prop="texts">
            <el-input
                v-model="searchData.texts"
                placeholder="工艺/系统/类别/区域"
                @change="togetDeveiceList">
            </el-input>
          </el-form-item>
          <el-form-item label=" " label-width="1px" prop="name">
            <el-select v-model="searchData.deviceId" clearable placeholder="请选择设备" @change="selectDevice">
              <el-option
                  v-for="item in buildList"
                  :key="item.deviceId"
                  :label="item.deviceName"
                  :value="item.deviceId"
              />
            </el-select>
          </el-form-item>
          <div>
            <el-form-item label="触发规则：" prop="person">
              <div v-for="(ite, inx) in triggerRules" :key="inx" class="imput_box">
                <div class="single_input">
                  <el-select v-model="ite.category" clearable placeholder="请选择分类"
                             @change="groupControlSelectParame(ite, inx)">
                    <el-option
                        v-for="item in ite.triggerType"
                        :key="item.value"
                        :label="item.name"
                        :value="item.value"
                    />
                  </el-select>
                </div>
                <div class="single_input">
                  <el-select v-model="ite.parameter" clearable placeholder="请选择参数">
                    <el-option
                        v-for="item in ite.triggerParame"
                        :key="item.value"
                        :label="item.name"
                        :value="item.value"
                    />
                  </el-select>
                </div>
                <div class="single_input">
                  <el-select v-model="ite.condition" clearable placeholder="条件">
                    <el-option
                        v-for="item in ite.triggerCondition"
                        :key="item.value"
                        :label="item.name"
                        :value="item.value"
                    />
                  </el-select>
                </div>
                <div class="single_input">
                  <el-input v-model="ite.numbers" placeholder="数值">
                    <!-- <template slot="append">kW·h</template> -->
                  </el-input>
                </div>
                <el-image v-if="inx!=0" :src="require('../images/common_del.png')" style="width:20px;height: 20px;cursor: pointer;"
                          @click="delNewRule(inx)"></el-image>
              </div>
              <div class="add_box" @click="addNewRule">
                <el-image :src="require('../images/common_add.png')" style="width:20px;height: 20px;"></el-image>
                <div class="add_box_title">添加触发规则</div>
              </div>
            </el-form-item>
          </div>
          <div>
            <el-form-item label="反控动作：" prop="telephone">
              <div v-for="(ite, inx) in reverseControl" :key="inx" class="imput_box">
                <div class="single_input">
                  <el-select v-model="ite.attribute" clearable placeholder="属性">
                    <el-option
                        v-for="item in ite.triggerAttribute"
                        :key="item.value"
                        :label="item.name"
                        :value="item.value"
                    />
                  </el-select>
                </div>
                <div class="single_input">
                  <el-select v-model="ite.integer" clearable placeholder="整数">
                    <el-option
                        v-for="item in ite.triggerInteger"
                        :key="item.value"
                        :label="item.name"
                        :value="item.value"
                    />
                  </el-select>
                </div>
                <div class="single_input">
                  <el-input v-model="ite.numbers" placeholder="数值">
                    <!-- <template slot="append">kW·h</template> -->
                  </el-input>
                </div>
                <el-image v-if="inx!=0" :src="require('../images/common_del.png')" style="width:20px;height: 20px;cursor: pointer;"
                          @click="delNewControl(inx)"></el-image>
              </div>
              <div class="add_box" @click="addNewControl">
                <el-image :src="require('../images/common_add.png')" style="width:20px;height: 20px;"></el-image>
                <div class="add_box_title">添加反控动作</div>
              </div>
            </el-form-item>
          </div>
        </el-form>
        <div style="margin-top:20px;">
          <el-button icon="el-icon-plus" type="primary" @click="addNewGroupControl">新增群控设备</el-button>
        </div>
      </el-card>
      <div class="page_content" style="width: 100%">
        <!-- <div class="page_content_head">
          <div class="mode_name">执行模式：</div>
          <el-radio-group v-model="modeMode">
            <el-radio :label="1">等待上台设备完成</el-radio>
            <el-radio :label="2">异步</el-radio>
          </el-radio-group>
        </div> -->
        <div class="page_content_bottom">
          <sysTable
              :columns="setTableColumns"
              :curr-page="searchData.currPage"
              :data="setTableData"
              :page-size="searchData.pageSize"
              :showPagination="false"
              :total-page="pageTotal"
          >
            <template #No="scope">
              <div>{{ setIndex(scope) }}</div>
            </template>
            <template #execModel="scope">
              <el-select v-model="scope.scope.row.execModel" clearable placeholder="请选择">
                <el-option
                    v-for="item in execModelList"
                    :key="item.value"
                    :label="item.name"
                    :value="item.value"
                />
              </el-select>
            </template>
            <template #operation="scope">
              <el-button :disabled="setTableData.length < 2 || scope.scope.$index == 0" class="ope_btn" type="text"
                         @click="upward(scope.scope.$index)">上移
              </el-button>
              <el-button :disabled="setTableData.length < 2 || scope.scope.$index == setTableData.length - 0"
                         class="ope_btn"
                         type="text" @click="downs(scope.scope.$index)">下移
              </el-button>
              <el-button class="ope_btn" type="text" @click="delthis(scope.scope)">删除</el-button>
            </template>
          </sysTable>
        </div>
        <div class="submit_box">
          <el-button type="primary" @click="submitdata">提交</el-button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import {getMaterialManageList} from '../api/maintain/product'
import {
  groupControlEquipment,
  groupControlSelectType,
  groupControlSelectParame,
  groupControlSelectCondition,
  groupControlgetAttribute,
  groupControlgetNumType,
  groupControlSubmit,
  groupControlgetDetail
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
        texts: '',
        deviceId: '',
      },
      formWorkId: '',
      modeMode: 1,
      setTableData: [],
      pageTotal: 0,
      setTableColumns: [
        {
          label: '执行排序',
          prop: 'No',
          minWidth: '180',
          align: 'center',
          fixed: 'left',
          showOverflowTooltip: true
        },
        {
          label: '设备名称',
          prop: 'deviceName',
          minWidth: '180',
          align: 'center',
          showOverflowTooltip: true
        },
        {
          label: '触发规则',
          prop: 'ruleText',
          minWidth: '180',
          align: 'center',
          showOverflowTooltip: true
        },
        {
          label: '反控动作',
          prop: 'actionText',
          minWidth: '180',
          align: 'center',
          showOverflowTooltip: true
        },
        {
          label: '执行模式',
          prop: 'execModel',
          minWidth: '180',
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
      buildList: [],
      execModelList: [
        {
          name: '等待上台设备完成',
          value: 0
        },
        {
          name: '异步',
          value: 1
        }
      ],
      buttonLoading: false,
      reverseControl: [
        {
          attribute: '',
          integer: '',
          numbers: '',
          triggerAttribute: [],
          triggerInteger: []
        }
      ],
      triggerRules: [
        {
          category: '',
          parameter: '',
          condition: '',
          numbers: '',
          triggerType: [],
          triggerParame: [],
          triggerCondition: [],
        }
      ]
    }
  },
  mounted() {
    this.formWorkId = this.$route.query.id
    this.togetDeveiceList()
  },
  methods: {
    addNewGroupControl() {
      const obj = {
        deviceId: this.searchData.deviceId,
        deviceName: '',
        execModel: '',
        formWorkId: this.formWorkId,
        actionText: '',
        reversals: [],
        ruleText: '',
        rules: []
      }
      this.buildList.map(item => {
        if (item.deviceId == this.searchData.deviceId) {
          obj.deviceName = item.deviceName
        }
      })
      this.reverseControl.map((item, index) => {
        const objs = {
          paramCode: item.attribute,
          paramName: '',
          propertyCode: item.integer,
          propertyName: '',
          setValue: item.numbers
        }
        item.triggerAttribute.map(ite => {
          if (ite.value == item.attribute) {
            objs.paramName = ite.name
          }
        })
        item.triggerInteger.map(ite => {
          if (ite.value == item.integer) {
            objs.propertyName = ite.name
          }
        })
        const texts = objs.paramName + ':' + objs.propertyName + ' ' + item.numbers
        if (index == 0) {
          obj.actionText = texts
        } else {
          obj.actionText = obj.actionText + '、' + texts
        }
        obj.reversals.push(objs)
      })
      this.triggerRules.map((item, index) => {
        const objs = {
          categoryCode: item.category,
          categoryName: '',
          conditionCode: item.condition,
          conditionName: '',
          judgeNumber: item.numbers,
          paramCode: item.parameter,
          paramName: ''
        }
        item.triggerType.map(ite => {
          if (ite.value == item.category) {
            objs.categoryName = ite.name
          }
        })
        item.triggerParame.map(ite => {
          if (ite.value == item.parameter) {
            objs.paramName = ite.name
          }
        })
        item.triggerCondition.map(ite => {
          if (ite.value == item.condition) {
            objs.conditionName = ite.name
          }
        })
        const texts = objs.categoryName + ' ' + objs.paramName + ' ' + objs.conditionName + ' ' + item.numbers
        if (index == 0) {
          obj.ruleText = texts
        } else {
          obj.ruleText = obj.ruleText + '、' + texts
        }
        obj.rules.push(objs)
      })
      console.log(obj, '处理后的数据')
      this.setTableData.unshift(obj)
      this.pageTotal = this.pageTotal + 1
      this.resetFields()
    },
    resetFields() {
      this.searchData = {
        texts: '',
        deviceId: '',
      }
      // this.buildList = []
      this.reverseControl = [
        {
          attribute: '',
          integer: '',
          numbers: '',
          triggerAttribute: [],
          triggerInteger: []
        }
      ],
          this.triggerRules = [
            {
              category: '',
              parameter: '',
              condition: '',
              numbers: '',
              triggerType: [],
              triggerParame: [],
              triggerCondition: [],
            }
          ]

    },
    getPageList() {
      getMaterialManageList(this.searchData).then(res => {
        this.setTableData = res.data.list
        this.pageTotal = res.data.total || 0
      }).finally(() => {
        this.buttonLoading = false
      })
    },
    submitdata() {
      groupControlSubmit(this.setTableData).then(res => {
        if (res.code == 200) {
          window.history.go(-1);
        }
      })
    },
    delthis(val) {
      this.setTableData.splice(val.$index, 1)
    },
    selectDevice(val) {
      this.groupControlgetNumType()
      this.groupControlgetAttribute()
      this.groupControlSelectType()
      this.groupControlSelectCondition()
    },
    setIndex(val) {
      console.log(val.scope.$index, '3323')
      return val.scope.$index + 1
    },
    togetDeveiceList() {
      const obj = {
        text: this.searchData.texts
      }
      groupControlEquipment(obj).then(res => {
        console.log('12312', res)
        this.buildList = res.data || []
      })
    },
    upward(val) {
      const data1 = JSON.parse(JSON.stringify(this.setTableData[val]))
      const data2 = JSON.parse(JSON.stringify(this.setTableData[val - 1]))
      this.setTableData[val - 1] = data1
      this.setTableData[val] = data2
    },
    downs(val) {
      const data1 = JSON.parse(JSON.stringify(this.setTableData[val]))
      const data2 = JSON.parse(JSON.stringify(this.setTableData[val + 1]))
      this.setTableData[val + 1] = data1
      this.setTableData[val] = data2
    },
    addNewRule() {
      const obj = {
        category: '',
        parameter: '',
        condition: '',
        numbers: '',
        triggerType: [],
        triggerParame: [],
        triggerCondition: [],
      }
      obj.triggerType = this.triggerRules[0].triggerType
      obj.triggerCondition = this.triggerRules[0].triggerCondition
      this.triggerRules.push(obj)
    },
    delNewRule(index) {
      this.triggerRules.splice(index, 1)
    },
    addNewControl() {
      const obj = {
        attribute: '',
        integer: '',
        condition: '',
        numbers: '',
        triggerAttribute: [],
        triggerInteger: []
      }
      obj.triggerAttribute = this.reverseControl[0].triggerAttribute
      obj.triggerInteger = this.reverseControl[0].triggerInteger
      this.reverseControl.push(obj)
    },
    delNewControl(index) {
      this.reverseControl.splice(index, 1)
    },
    // 触发规则 系列下拉
    groupControlSelectType() {
      groupControlSelectType().then(res => {
        this.triggerRules.map(item => {
          item.triggerType = res.data || []
        })
      })
    },
    groupControlSelectParame(val, index) {
      const obj = {
        category: val.category,
        deviceId: this.searchData.deviceId
      }
      groupControlSelectParame(obj).then(res => {
        this.triggerRules[index].triggerParame = res.data || []
      })
    },
    groupControlSelectCondition(index) {
      groupControlSelectCondition().then(res => {
        this.triggerRules.map(item => {
          item.triggerCondition = res.data || []
        })
      })
    },
    // 反控系列下拉
    groupControlgetAttribute() {
      const obj = {
        category: 'model',
        deviceId: this.searchData.deviceId
      }
      groupControlgetAttribute(obj).then(res => {
        this.reverseControl.map(item => {
          item.triggerAttribute = res.data || []
        })
      })
    },
    groupControlgetNumType() {
      groupControlgetNumType().then(res => {
        this.reverseControl.map(item => {
          item.triggerInteger = res.data || []
        })
      })
    }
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
    align-items: center;
    margin-bottom: 20px;

    .mode_name {
      font-weight: 400;
      color: #333333;
      line-height: 20px;
      font-size: 14px;
      margin-right: 10px;
    }
  }

  .submit_box {
    margin-top: 20px;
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

.imput_box {
  display: flex;
  align-items: center;
  margin-bottom: 10px;

  .single_input {
    margin-right: 10px;
  }
}

.add_box {
  display: flex;
  align-items: center;
  cursor: pointer;

  .add_box_title {
    margin-left: 4px;
    line-height: 20px;
    color: #3399FF;
    font-size: 14px;
  }
}
</style>
