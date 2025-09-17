<template>
  <div class="common_page">
    <div ref="mainContent" class="main_content">
      <!-- <el-card style="margin-bottom:10px;">
      </el-card> -->
      <div class="page_content" style="width: 100%">
        <el-tabs v-model="activeName">
          <el-tab-pane label="巡检日程" name="first">
            <inspectionSchedule ref="schedule" @toScheduleDetail="toScheduleDetail"></inspectionSchedule>
          </el-tab-pane>
          <el-tab-pane label="巡检任务" name="second">
            <InspectionTask ref="task"></InspectionTask>
          </el-tab-pane>
          <el-tab-pane label="巡检计划" name="third">
            <InspectionPlan ref="plan"></InspectionPlan>
          </el-tab-pane>
          <el-tab-pane label="巡检路线" name="four">
            <InspectionRoute ref="route"></InspectionRoute>
          </el-tab-pane>
        </el-tabs>

      </div>
    </div>
  </div>
</template>

<script>
import InspectionPlan from './InspectionPlan.vue'
import InspectionRoute from './InspectionRoute.vue'
import inspectionSchedule from './inspectionSchedule.vue'
import InspectionTask from './InspectionTask.vue'

export default {
  name: 'equipmentEnergy',
  components: {
    InspectionPlan,
    InspectionRoute,
    inspectionSchedule,
    InspectionTask
  },
  data() {
    return {
      activeName: 'first',
    }
  },
  mounted() {

  },
  methods: {
    toScheduleDetail(val) {
      this.activeName = 'second'
      this.$refs.task.showTaskDetail(val)
    }
  }
}
</script>

<style lang="scss" scoped>
.common_page {
  height: 100%;
  width: 100%;
  background: #fff !important;
  // overflow: auto;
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
  }
}

</style>
