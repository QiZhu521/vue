<template>
    <div class="device-detail-page">
        <el-card class="main-card">
            <el-tabs>
                <el-tab-pane label="巡检记录">
                    <inspection-record :device="device" task-type="2"></inspection-record>
                </el-tab-pane>
                <el-tab-pane label="巡检任务">
                    <releaseTask :device="device" task-type="2"></releaseTask>
                </el-tab-pane>
                <el-tab-pane label="巡检路线">
                    <inspection-route :device="device" task-type="2"></inspection-route>
                </el-tab-pane>
            </el-tabs>
        </el-card>
    </div>
</template>
<script>
import inspectionRecord from '../devOps/inspectionRecord.vue';
import InspectionRoute from '../inspection/InspectionRoute.vue';
import releaseTask from '../devOps/releaseTask.vue';

export default {
    components: {
        releaseTask,
        inspectionRecord,
        InspectionRoute,
    },
    props: {
        device: {
            type: Object,
            default: null,
        },
    },
};
</script>
<style lang="scss" scoped>
</style>
