<template>
    <div class="device-detail-page">
        <el-card class="main-card">
            <el-tabs>
                <el-tab-pane label="保养记录">
                    <upkeep-record task-type="3"></upkeep-record>
                </el-tab-pane>
                <el-tab-pane label="保养计划">
                    <releaseTask task-type="3"></releaseTask>
                </el-tab-pane>
            </el-tabs>
        </el-card>
    </div>
</template>
<script>
import releaseTask from '../devOps/releaseTask.vue';
import upkeepRecord from '../repair/list.vue';

export default {
    components: {
        releaseTask,
        upkeepRecord,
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
