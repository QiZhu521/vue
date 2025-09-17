<template>
  <div class="common_page">
    <div class="common_page_head">
      <el-button size="small" style="margin-right:10px" @click="goBack">返回</el-button>
      <div class="common_page_title">电单价设置</div>
    </div>
    <div class="page_main">
      <div class="page_main_head">
        <div class="page_main_title">时间段详情设置</div>
        <el-button v-if="isEdit" size="mini" type="primary" @click="toEditData">修改</el-button>
        <div v-else class="operation_box">
          <el-button size="mini" style="margin-right:10px" type="primary" @click="saveData">保存</el-button>
          <el-button size="mini" @click="cancel">取消</el-button>
        </div>
      </div>
      <div class="page_main_bottom">
        <el-row>
          <el-col v-for="(item, index) in dataList" :key="index" :lg="6" :md="24" :sm="24" :xl="6"
                  :xs="24" style="margin-top: 16px;">
            <div class="page_data_name">
              <div class="first_word">{{ item.firstWord }}</div>
              {{ item.startTime.slice(2, 5) }} 至 {{ item.endTime.slice(0, 6) }}
              <!-- <el-select
                v-model="item.type"
                clearable
                :disabled="isCanSet"
                style="margin-left: 10px;"
                placeholder="请选择">
                <el-option
                  v-for="item in options"
                  :key="item.id"
                  :label="item.name"
                  :value="item.id">
                </el-option>
              </el-select> -->
              <el-select v-model="item.type" :disabled="isCanSet" clearable placeholder="请选择"
                         style="margin-left: 10px;">
                <el-option v-for="dict in dict.type.typological" :key="dict.value" :label="dict.label"
                           :value="dict.value"/>
              </el-select>
            </div>
          </el-col>

        </el-row>
        <!-- <div class="single_bottom_data" v-for="(item, index) in dataList" :key="index">
          {{ item.begin }} 至 {{item.end}}
          <el-select
            v-model="item.type"
            clearable
            placeholder="请选择">
            <el-option
              v-for="item in options"
              :key="item.id"
              :label="item.name"
              :value="item.id">
            </el-option>
          </el-select>
        </div> -->
      </div>
    </div>
  </div>
</template>

<script>
import {energySetPrice, getElectricityByHour} from '../api/energy/energyCostSet';

export default {
  name: 'energyCostsSet',
  dicts: ['typological'],
  data() {
    return {
      dataList: [
        {
          firstWord: '00',
          begin: ':00',
          end: '00:59',
          type: ''
        },
        {
          firstWord: '01',
          begin: ':00',
          end: '01:59',
          type: ''
        },
        {
          firstWord: '02',
          begin: ':00',
          end: '02:59',
          type: ''
        },
        {
          firstWord: '03',
          begin: ':00',
          end: '03:59',
          type: ''
        },
        {
          firstWord: '04',
          begin: ':00',
          end: '04:59',
          type: ''
        },
        {
          firstWord: '05',
          begin: ':00',
          end: '05:59',
          type: ''
        },
        {
          firstWord: '06',
          begin: ':00',
          end: '06:59',
          type: ''
        },
        {
          firstWord: '07',
          begin: ':00',
          end: '07:59',
          type: ''
        },
        {
          firstWord: '08',
          begin: ':00',
          end: '08:59',
          type: ''
        },
        {
          firstWord: '09',
          begin: ':00',
          end: '09:59',
          type: ''
        },
        {
          firstWord: '10',
          begin: ':00',
          end: '10:59',
          type: ''
        },
        {
          firstWord: '11',
          begin: ':00',
          end: '11:59',
          type: ''
        },
        {
          firstWord: '12',
          begin: ':00',
          end: '12:59',
          type: ''
        },
        {
          firstWord: '13',
          begin: ':00',
          end: '13:59',
          type: ''
        },
        {
          firstWord: '14',
          begin: ':00',
          end: '14:59',
          type: ''
        },
        {
          firstWord: '15',
          begin: ':00',
          end: '15:59',
          type: ''
        },
        {
          firstWord: '16',
          begin: ':00',
          end: '16:59',
          type: ''
        },
        {
          firstWord: '17',
          begin: ':00',
          end: '17:59',
          type: ''
        },
        {
          firstWord: '18',
          begin: ':00',
          end: '18:59',
          type: ''
        },
        {
          firstWord: '19',
          begin: ':00',
          end: '19:59',
          type: ''
        },
        {
          firstWord: '20',
          begin: ':00',
          end: '20:59',
          type: ''
        },
        {
          firstWord: '21',
          begin: ':00',
          end: '21:59',
          type: ''
        },
        {
          firstWord: '22',
          begin: ':00',
          end: '22:59',
          type: ''
        },
        {
          firstWord: '23',
          begin: ':00',
          end: '23:59',
          type: ''
        }
      ],
      options: [
        {
          name: '尖电',
          id: 7
        },
        {
          name: '峰电',
          id: 8
        },
        {
          name: '平电',
          id: 9
        },
        {
          name: '谷电',
          id: 10
        },
      ],
      backupData: null,
      isCanSet: true,
      isEdit: true
    }
  },
  mounted() {
    this.getListData()
  },
  methods: {
    goBack() {
      this.$router.go(-1)
    },
    getListData() {
      getElectricityByHour().then(res => {
        console.log(res, '电数据')
        this.dataList = res.data || []
        this.dataList.map(item => {
          item.firstWord = item.startTime.slice(0, 2)
          item.type = item.type + ''
        })
      })
    },
    toEditData() {
      this.isEdit = false
      this.isCanSet = false
      this.backupData = JSON.parse(JSON.stringify(this.dataList))
    },
    cancel() {
      this.dataList = JSON.parse(JSON.stringify(this.backupData))
      this.backupData = null
      this.isCanSet = true
      this.isEdit = true
    },
    saveData() {
      const obj = JSON.parse(JSON.stringify(this.dataList))
      obj.map(item => {
        item.type = item.type - 0
      })
      energySetPrice(obj).then(res => {
        if (res.code == 200) {
          this.$message({
            type: 'success',
            message: '修改成功'
          });
          this.getListData()
        }

      })
    },
    getPageList() {

    },
  }
}
</script>

<style lang="scss" scoped>
.common_page {
  height: 100%;
  // width: 100%;
  background: #f7f8f9;
  padding: 16px;
  overflow: auto;
}

.common_page_title {
  font-size: 26px;
  font-weight: bold;
  color: #333;
  line-height: 40px;
}

.page_main {
  width: 100%;
  padding: 20px;
  background: #fff;

  .page_main_head {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-bottom: 16px;
    border-bottom: 1px solid rgba(0, 0, 0, 0.08);

    .operation_box {
      display: flex;
      align-items: center;
    }
  }

  .page_main_bottom {
    display: flex;
    align-items: center;
    flex-wrap: wrap;

    .page_data_name {
      display: flex;
      align-items: center;
      font-size: 14px;
      font-weight: 500;
      color: #666;

      .first_word {
        font-size: 18px;
        color: #333;
      }
    }
  }
}

.common_page_head {
  display: flex;
  align-items: center;
  margin-bottom: 16px;
}

.el-button + .el-button {
  margin-left: 0px !important;
}
</style>
