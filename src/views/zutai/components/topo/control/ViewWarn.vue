<template>
    <div
        :key="key"
        :style="{
            border:detail.style.outBorderWidth+'px ' +detail.style.outBorderStyle+' '+detail.style.outBorderColor
        }"
    >
        <el-table
            :border="false"
            v-loading="loading"
            :data="warnList"
            :header-row-style="{
                background: detail.style.headerBGC,
                color: detail.style.foreColor,
                height: detail.style.headerHeight+'px',
            }"
            :header-cell-style="{
                background: detail.style.headerBGC,
                color: detail.style.foreColor,
                borderTop:detail.style.innerBorderWidth+'px ' +detail.style.innerBorderStyle+' '+detail.style.innerBorderColor,
                borderRight:detail.style.innerBorderWidth+'px ' +detail.style.innerBorderStyle+' '+detail.style.innerBorderColor,
                borderBottom:detail.style.innerBorderWidth+'px ' +detail.style.innerBorderStyle+' '+detail.style.innerBorderColor
            }"
            :row-style="tableRowStyle"
            :cell-style="{
                background: detail.style.backColor,
                color: detail.style.foreColor,
                borderTop:detail.style.innerBorderWidth+'px ' +detail.style.innerBorderStyle+' '+detail.style.innerBorderColor,
                borderRight:detail.style.innerBorderWidth+'px ' +detail.style.innerBorderStyle+' '+detail.style.innerBorderColor,
                borderBottom:detail.style.innerBorderWidth+'px ' +detail.style.innerBorderStyle+' '+detail.style.innerBorderColor
            }"
            :style="{
                    width: detail.style.position.w + 'px',
                    height: detail.style.position.h + 'px',
                    color: detail.style.foreColor,
                    background: detail.style.backColor
            }"
        >
            <el-table-column v-if="detail.style.index" align="center" label="序号" type="index" />
            <el-table-column align="center" label="设备编号" prop="serialNumber" />
            <el-table-column align="center" label="通知名称" prop="alertName" />
            <el-table-column label="通知级别" align="center" prop="alertLevel" width="120">
                <template slot-scope="scope">
                    <dict-tag :options="dict.type.iot_alert_level" :value="scope.row.alertLevel" />
                </template>
            </el-table-column>
            <el-table-column align="center" label="设备名称" prop="deviceName" />
            <el-table-column align="center" label="通知时间" prop="createTime" />
        </el-table>
        <Pagination
            v-show="false"
            :limit.sync="queryParams.pageSize"
            :page-size="10"
            :page-sizes="[5, 10, 15]"
            :page.sync="queryParams.pageNum"
            :style="{ background: detail.style.backColor, color: detail.style.foreColor }"
            :total="total"
            @pagination="getList"
        />
    </div>
</template>

<script>
import BaseView from './View';
import moment from 'moment';
import request from '@/utils/request';

export default {
    name: 'view-warn',
    extends: BaseView,
    dicts: ['iot_alert_level'],
    computed: {},
    data() {
        return {
            warnList: [
                {
                    serialNumber: '123456789',
                    alertName: '设备异常',
                    alertLevel: '1',
                    deviceName: '设备1',
                    createTime: moment(new Date()).format('YYYY-MM-DD HH:mm:ss'),
                },
                {
                    serialNumber: '123456789',
                    alertName: '设备异常',
                    alertLevel: '1',
                    deviceName: '设备2',
                    createTime: moment(new Date()).format('YYYY-MM-DD HH:mm:ss'),
                },
                {
                    serialNumber: '123456789',
                    alertName: '设备异常',
                    alertLevel: '1',
                    deviceName: '设备3',
                    createTime: moment(new Date()).format('YYYY-MM-DD HH:mm:ss'),
                },
                {
                    serialNumber: '123456789',
                    alertName: '设备异常',
                    alertLevel: '1',
                    deviceName: '设备4',
                    createTime: moment(new Date()).format('YYYY-MM-DD HH:mm:ss'),
                },
                {
                    serialNumber: '123456789',
                    alertName: '设备异常',
                    alertLevel: '1',
                    deviceName: '设备5',
                    createTime: moment(new Date()).format('YYYY-MM-DD HH:mm:ss'),
                },

            ],
            loading: false,
            total: 0,
            queryParams: {
                pageNum: 1,
                pageSize: 10,
                ztGuid: this.$store.state.app.guid ? this.$store.state.app.guid : this.$route.query.guid,
                orderByColumn: 'createTime',
                isAsc: 'desc',
            },

            classStyle: null,
            config: {
                header: [], //表头数据
                data: [], //表数据
                rowNum: 10, //表行数
                headerBGC: '#00BAFF', //表头背景色
                oddRowBGC: '#003B51', //奇数行背景色
                evenRowBGC: '#0A2732', //偶数行背景色
                waitTime: 2000, //轮播时间间隔
                headerHeight: 35, //表头高度
                columnWidth: [], //列宽度
                align: ['center'], //对齐方式
                index: true, //行号
                indexHeader: '序号', //行号表头
                carousel: 'single', //轮播方式'single'|'page'
                hoverPause: true, //悬停停止轮播
            },
            header: ['时间', '设备名称', '设备地址', '报警信息'],
            timer: null,
            key: 0,
        };
    },
    mounted() {
        this.getList();
        this.timer = setInterval(() => {
            this.getList();
        }, 1000 * 5);
    },
    methods: {
        //格式化时间
        leaveTime(value) {
            return value;
        },
        getList() {
            let url = '/iot/alertLog/list';
            request({
                url: url,
                method: 'get',
                params: this.queryParams,
            }).then((res) => {
                this.warnList = res.rows;
                this.total = res.total;
                this.loading = false;
            });
        },
        tableRowStyle({ row, rowIndex }) {
            let background;
            if (rowIndex % 2 == 0) {
                background = this.detail.style.oddRowBGC;
            } else {
                background = this.detail.style.evenRowBGC;
            }
            return {
                background: background || this.detail.style.backColor,
                color: this.detail.style.foreColor,
            }
        },
    },
    beforeDestroy() {
        clearInterval(this.timer);
        this.timer = null;
    },
};
</script>

<style lang="scss" scoped></style>
