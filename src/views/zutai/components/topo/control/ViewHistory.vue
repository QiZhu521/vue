<template>
    <div
        :style="{
            width: detail.style.position.w + 'px',
            height: detail.style.position.h + 'px',
            background: this.detail.style.backColor,
        }"
        class="tableClass"
    >
        <div>
            <!-- <el-table
                :border="false"
                v-loading="loading"
                :cell-style="{ background: this.detail.style.backColor, color: this.detail.style.foreColor }"
                :data="historyList"
                :header-cell-style="{ background: this.detail.style.backColor, color: this.detail.style.foreColor }"
                :row-style="{ background: this.detail.style.backColor, color: this.detail.style.foreColor }"
            >
                <el-table-column align="center" label="序号" type="index" />
                <el-table-column align="center" label="设备编号" prop="serialNumber" />
                <el-table-column align="center" label="设备名称" prop="deviceName" />
                <el-table-column align="center" label="日志值" prop="logValue" />
                <el-table-column align="center" label="时间" prop="createTime" />
            </el-table> -->
            <!-- <dv-scroll-board :config="config"/> -->
            <vue-seamless-scroll :data="deviceLogList" :class-option="defaultOption" :cell-style="{ background: this.detail.style.backColor, color: this.detail.style.foreColor }">
                <div style="display: flex; margin-bottom: 10px; border-bottom: 2px dashed rgb(50 50 50)" v-for="(item, i) in deviceLogList" :key="i" :style="{ color: detail.style.foreColor }">
                    <div style="display: flex; flex-wrap: wrap">
                        <div style="width: 300px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">
                            <span style="font-size: 16px; line-height: 48px; font-weight: bolder">{{ i + 1 }}</span>
                            <span></span>
                        </div>
                        <div style="width: 300px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">
                            <span>标识符：</span>
                            <span>{{ item.id }}</span>
                        </div>
                        <div style="width: 300px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">
                            <span>上报值：</span>
                            <span>{{ item.shadow }}</span>
                        </div>
                        <div style="width: 300px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">
                            <span>备注：</span>
                            <span>{{ item.remark }}</span>
                        </div>
                    </div>
                </div>
            </vue-seamless-scroll>
        </div>
        <Pagination
            v-show="false"
            :limit.sync="queryParams.pageSize"
            :page-size="10"
            :page-sizes="[5, 10, 15]"
            :page.sync="queryParams.pageNum"
            :style="{ background: this.detail.style.backColor, color: this.detail.style.foreColor }"
            :total="total"
            @pagination="getList"
        />
    </div>
</template>

<script>
import Pagination from '@/components/Pagination';
import BaseView from './View';
import request from '@/utils/request';
import vueSeamlessScroll from 'vue-seamless-scroll';

export default {
    name: 'History',
    extends: BaseView,
    components: {
        Pagination,
        vueSeamlessScroll,
    },
    data() {
        return {
            // 遮罩层
            loading: false,
            // 总条数
            total: 0,
            // 设备历史记录表格数据
            historyList: [],
            // 查询参数
            queryParams: {
                pageNum: 1,
                pageSize: 5,
                ztGuid: this.$store.state.app.guid ? this.$store.state.app.guid : this.$route.query.guid,
            },
            dateRange: [],
            deviceLogList: [],
            config: {},
            defaultOption: {
                step: 2,
                limitMoveNum: 4,
                hoverStop: true,
                singleHeight: 280,
                openWatch: true,
                waitTime: 3000,
            },
        };
    },
    mounted() {
        this.getRealList();
        this.getList();
    },
    methods: {
        getRealList() {
            let queryParams = {
                ztGuid: this.$store.state.app.guid ? this.$store.state.app.guid : this.$route.query.guid,
            };
            let url = '/zutai/bDeviceRealData/list';
            request({
                url: url,
                method: 'get',
                params: queryParams,
            }).then((res) => {
                this.deviceLogList = res.rows;
                this.switper();
            });
        },
        //轮询
        switper() {
            if (this.timer) {
                return;
            }
            let looper = (a) => {
                this.getRealList();
            };
            this.timer = setInterval(looper, 60000);
        },
        /** 搜索按钮操作 */
        handleQuery() {
            this.queryParams.pageNum = 1;
            if (this.dateRange && this.dateRange.length == 2) {
                this.queryParams.beginTime = this.dateRange[0];
                this.queryParams.endTime = this.dateRange[1];
            } else {
                this.queryParams.beginTime = null;
                this.queryParams.endTime = null;
            }
            this.getList();
        },
        /** 查询设备历史记录列表 */
        getList() {
            this.loading = true;
            let url = '/zutai/bDeviceHistory/list';
            request({
                url: url,
                method: 'get',
                params: this.queryParams,
            }).then((res) => {
                this.historyList = res.rows;
                this.total = res.total;
                this.loading = false;
            });
        },
    },
};
</script>
<style scoped>
.tableClass {
    overflow-y: auto;
    overflow-x: hidden;
}

.el-input {
    background-color: brown !important;
    color: #fff !important;
}
</style>
