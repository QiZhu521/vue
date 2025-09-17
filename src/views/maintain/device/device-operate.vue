<template>
    <div class="device-detail-page">
        <el-card class="main-card">
            <el-table :border="false" :data="tableData" style="width: 100%">
                <el-table-column align="center" label="设备名称" prop="deviceName"></el-table-column>
                <el-table-column align="center" label="操作名称" prop="maintainlogName"></el-table-column>
                <el-table-column align="center" label="操作时间" prop="address">
                    <template slot-scope="scope">
                        <span>{{ parseTime(scope.row.createTime) }}</span>
                    </template>
                </el-table-column>
                <el-table-column align="center" label="操作人" prop="createBy"></el-table-column>
            </el-table>
            <pagination v-show="total > 0" :limit.sync="queryParams.pageSize" :page.sync="queryParams.pageNum" :total="total" @pagination="getList" />
        </el-card>
    </div>
</template>

<script>
import Template from '@/views/iot/template/index.vue';
import { selectMaintainLogList } from '@/views/maintain/api/maintain/devops';
import { mapGetters } from 'vuex';

export default {
    components: { Template },
    data() {
        return {
            queryParams: {
                pageNum: 1,
                pageSize: 10,
                deviceId: null,
            },
            tableData: [],
            total: 0,
            form: {},
        };
    },
    created() {
        this.getList();
    },
    computed: {
        ...mapGetters(['theme']),
    },
    props: {
        device: {
            type: Object,
            default: null,
        },
    },
    watch: {
        // 获取到父组件传递的device后，刷新列表
        device: function (newVal, oldVal) {
            this.form = JSON.parse(JSON.stringify(newVal));
            console.log(this.form);
            this.queryParams.deviceId = this.form.deviceId;
            this.getList();
        },
    },
    methods: {
        getList() {
            selectMaintainLogList(this.queryParams).then((rp) => {
                this.tableData = rp.rows;
                this.total = rp.total;
            });
        },
    },
};
</script>
<style lang="scss" scoped>
</style>
