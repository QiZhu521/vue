<template>
  <div class="common_page">
    <div ref="mainContent" class="main_content">
      <!-- <el-card style="margin-bottom:10px;">
      </el-card> -->
      <div class="page_content" style="width: 100%">
        <el-tabs v-model="activeName">
          <el-tab-pane label="发布任务" name="first">
            <div class="common_back">
              <releaseTask v-if="activeName == 'first'" ref="releaseTask"></releaseTask>
            </div>
          </el-tab-pane>
          <el-tab-pane label="巡检记录" name="second">
            <div class="common_back">
              <inspectionRecord v-if="activeName == 'second'" ref="inspectionRecord"></inspectionRecord>
            </div>
            <!-- <inspectionRecord ref="inspectionRecord"></inspectionRecord> -->
          </el-tab-pane>
          <el-tab-pane label="保养记录" name="third">
            <div class="common_back">
              <maintainRecord v-if="activeName == 'third'" ref="maintainRecord"></maintainRecord>
            </div>
            <!-- <maintainRecord ref="maintainRecord"></maintainRecord> -->
          </el-tab-pane>
          <el-tab-pane label="维修记录" name="fourth">
            <div class="common_back">
              <upkeepRecord v-if="activeName == 'fourth'" ref="upkeepRecord"></upkeepRecord>
            </div>
          </el-tab-pane>
        </el-tabs>
      </div>
    </div>
  </div>
</template>

<script>
import releaseTask from './releaseTask.vue'
import inspectionRecord from './inspectionRecord.vue'
import maintainRecord from './maintainRecord.vue'
import upkeepRecord from '../repair/list.vue'

export default {
  name: 'DevOps',
  components: {
    releaseTask,
    inspectionRecord,
    maintainRecord,
    upkeepRecord,
  },
  data() {
    return {
      activeName: 'first',
    }
  },
  mounted() {

  },
  methods: {}
}
</script>

<style lang="scss" scoped>
.common_page {
  height: 100%;
  width: 100%;
  background: #f3f4f5;
  // overflow: auto;
}

.main_content {
  padding: 16px 20px;
}

::v-deep.el-card {
  border-radius: 8px;
}

.page_content {
  // background: #fff;
  padding-bottom: 30px;
  box-sizing: border-box;
  // padding: 20px 20px 30px 20px;
  border-radius: 8px;

  .page_content_head {
    display: flex;
  }
}

::v-deep.el-tabs {
  .el-tabs__header {
    background: #fff;
    padding: 0px 0 0 20px;

    .el-tabs__active-bar {
      height: 4px;
    }

    .el-tabs__nav-wrap::after {
      height: 0px !important;
    }

    // .el-tabs__item {
    //   height: 50px;
    //   line-height: 50px;
    // }
  }

  .el-tabs__item {
    font-size: 17px;
    height: 45px;
    line-height: 45px;
  }
}

.common_back {
  background: #f3f4f5;
  // padding: 20px;
}
</style>
