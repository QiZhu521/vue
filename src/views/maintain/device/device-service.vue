<template>
    <div class="device-detail-page">
        <el-card class="main-card">
            <el-tabs>
                <el-tab-pane label="维修记录">
                    <upkeep-record :device="device" task-type="1"></upkeep-record>
                </el-tab-pane>
                <el-tab-pane label="维修任务">
                    <releaseTask :device="device" task-type="1"></releaseTask>
                </el-tab-pane>
            </el-tabs>
        </el-card>
    </div>
</template>
<script>
import upkeepRecord from '../repair/list.vue';
import releaseTask from '../devOps/releaseTask.vue';

export default {
    components: {
        releaseTask,
        upkeepRecord,
    },
    props: {
        device: {
            type: Object,
            default: {},
        },
    },
    data() {
        return {};
    },
};
</script>
<style lang="scss" scoped>
</style>
