<template>
    <div class="device-detail-page">
        <el-card class="main-card">
            <el-tabs>
                <el-tab-pane label="关联备件">
                    <spare-parts :device="device"></spare-parts>
                </el-tab-pane>
                <el-tab-pane label="出入库记录">
                    <spare-parts-detail :device="device"></spare-parts-detail>
                </el-tab-pane>
            </el-tabs>
        </el-card>
    </div>
</template>
<script>
import spareParts from '../spareParts/list.vue';
import sparePartsDetail from '../spareParts/detail.vue';

export default {
    components: {
        spareParts,
        sparePartsDetail,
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
