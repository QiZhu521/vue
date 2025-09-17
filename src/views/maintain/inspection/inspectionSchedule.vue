<template>
  <div class="common_page">
    <el-form ref="queryForm" :inline="true" :model="scheduleData" label-width="80px" style="margin-bottom:-20px;">
      <el-form-item label="选择时间" prop="batchNumber">
        <el-date-picker
            v-model="scheduleData.date"
            format="yyyy-MM"
            placeholder="选择月"
            type="month"
            value-format="yyyy-MM">
        </el-date-picker>
      </el-form-item>

      <el-form-item>
        <el-button v-hasPermi="['inspection:schedule:query']" :loading="buttonLoading" icon="el-icon-search" size="mini"
                   type="primary" @click="getInspectionSchedule">搜索
        </el-button>
        <el-button v-hasPermi="['inspection:schedule:query']" :loading="buttonLoading" icon="el-icon-refresh"
                   size="mini" @click="resetFieldsSchedule">重置
        </el-button>
      </el-form-item>
    </el-form>
    <div>
      <el-calendar @change="scheduleChange">
        <!-- 这里使用的是 2.5 slot 语法，对于新项目请使用 2.6 slot 语法-->
        <template
            slot="dateCell"
            slot-scope="{date, data}">
          <div class="calendar_box pa_scrollbar_primary">
            <div class="calendar_data"> {{ setData(date, data) }}</div>
            <div v-if="setTask(date, data) && setTask(date, data).length>0">
              <div v-for="(item, index) in setTask(date, data)" :key="index" :class="jumpInsClass(item.state)"
                   class="single_task">{{ item.name }}
              </div>
            </div>
          </div>
        </template>
      </el-calendar>
    </div>
  </div>
</template>

<script>
import {
  getInspectionSchedule,
  getInspectionTask,
  editInspectionTask,
  addInspectionTask,
  detailInspectionTask,
  delInspectionTask
} from '../api/maintain/index'

export default {
  name: 'equipmentEnergy',
  data() {
    return {
      inspectionDateList: {},
      scheduleData: {
        date: ''
      },
      buttonLoading: false
    }
  },
  mounted() {
    this.scheduleData.date = this.jumpNowData()
    this.getInspectionSchedule()
  },
  methods: {
    // 巡检日程
    setData(val, index) {
      const vals = index.day.split('-')[2]
      return vals
    },
    setTask(val, index) {
      // console.log(index, '3322')
      const dataList = this.inspectionDateList[index.day] || []
      return dataList
    },
    getInspectionSchedule() {
      const obj = {
        date: this.scheduleData.date
      }
      getInspectionSchedule(obj).then(res => {
        this.inspectionDateList = res.data || {}
      })
    },
    scheduleChange(val) {
      console.log(val, '2123')
    },
    jumpNowData() {
      const date = new Date()
      const year = date.getFullYear()
      var months = date.getMonth() + 1
      if ((months + '').length > 1) {
      } else {
        months = '0' + months
      }
      const dates = year + '-' + months
      console.log(dates, '32321')
      return dates
    },
    resetFieldsSchedule() {
      this.scheduleData = {
        date: this.jumpNowData()
      }
      this.getInspectionSchedule()
    },
    jumpInsClass(val) {
      switch (val) {
        case 1:
          return 'inswaits'
        case 2:
          return 'insOverdue'
        case 3:
          return 'insComplete'
        case 4:
          return 'insTemporary'
        default:
          return ''
      }
    },
  }
}
</script>

<style lang="scss" scoped>
.common_page {
  height: 100%;
  width: 100%;
  background: #fff;
  // background: #f3f4f5;
  // overflow: auto;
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

::v-deep.el-calendar {
  .el-calendar-day {
    height: 140px;
  }
}

</style>
