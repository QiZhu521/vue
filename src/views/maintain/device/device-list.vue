<template>
    <el-dialog :visible.sync="openDeviceList" append-to-body title="选择设备" width="900px">
        <el-form ref="queryForm" :inline="true" :model="queryParams" label-width="68px">
            <el-form-item label="设备名称" prop="deviceName">
                <el-input v-model="queryParams.deviceName" clearable placeholder="请输入设备名称" size="small"
                    @keyup.enter.native="handleQuery" />
            </el-form-item>
            <el-form-item label="设备编号" prop="serialNumber">
                <el-input v-model="queryParams.serialNumber" clearable placeholder="请输入设备编号" size="small"
                    @keyup.enter.native="handleQuery" />
            </el-form-item>
            <el-form-item>
                <el-button icon="el-icon-search" size="mini" type="primary" @click="handleQuery">{{ $t('search')
                }}</el-button>
                <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">{{ $t('reset') }}</el-button>
            </el-form-item>
        </el-form>

        <el-table :border="false" ref="multipleTable" v-loading="loading" :data="deviceList" row-key="serialNumber"
            size="mini" @select="handleSelectionChange">
            <el-table-column align="center" type="selection" width="55" />
            <el-table-column align="center" label="设备名称" prop="deviceName" />
            <el-table-column align="center" label="设备编号" prop="serialNumber" />
            <el-table-column align="center" label="产品名称" prop="productName" />
            <el-table-column align="center" label="设备类型" width="75">
                <template slot-scope="scope">
                    <el-tag v-if="scope.row.isOwner == 0" type="success">分享</el-tag>
                    <el-tag v-else type="primary">拥有</el-tag>
                </template>
            </el-table-column>
            <el-table-column align="center" label="定位方式" prop="locationWay" width="100">
                <template slot-scope="scope">
                    <dict-tag :options="dict.type.iot_location_way" :value="scope.row.locationWay" />
                </template>
            </el-table-column>
            <el-table-column align="center" label="设备状态" prop="status" width="80">
                <template slot-scope="scope">
                    <dict-tag :options="dict.type.iot_device_status" :value="scope.row.status" />
                </template>
            </el-table-column>
        </el-table>
        <pagination v-show="total > 0" :limit.sync="queryParams.pageSize" :page.sync="queryParams.pageNum"
            :total="total" @pagination="getList(null)" />

        <div slot="footer" class="dialog-footer">
            <el-button type="primary" @click="confirmSelectDevice">确 定</el-button>
            <el-button @click="closeSelectDeviceList">取 消</el-button>
        </div>
    </el-dialog>
</template>

<script>
import { listDeviceShort } from '@/api/iot/device';

export default {
    name: 'device-list',
    dicts: ['iot_device_status', 'iot_location_way'],
    props: {
        singleSelected: {
            type: Boolean,
            default: false,
        },
    },
    data() {
        return {
            // 遮罩层
            loading: true,
            // 选中设备
            ids: [],
            selectedDeviceList: [],
            productId: 0,
            productName: '',
            // 是否显示设备列表
            openDeviceList: false,
            // 总条数
            total: 0,
            // 设备表格数据
            deviceList: [],
            // 查询参数
            queryParams: {
                pageNum: 1,
                pageSize: 10,
                deviceName: null,
                productId: null,
                productName: null,
                serialNumber: null,
                status: null,
            },
        };
    },
    created() { },
    methods: {
        // 获取设备列表
        getList() {
            this.deviceList = [];
            // 初始化
            this.ids = [];
            this.selectedDeviceList = [];
            this.loading = true;
            this.queryParams.productId = this.queryParams.productId == 0 ? null : this.queryParams.productId;
            listDeviceShort(this.queryParams).then((response) => {
                this.deviceList = response.rows;
                this.total = response.total;
                this.loading = false;
                // 设置选中
                if (this.ids) {
                    this.deviceList.forEach((row) => {
                        this.$nextTick(() => {
                            if (this.ids.some((x) => x === row.serialNumber)) {
                                this.$refs.multipleTable.toggleRowSelection(row, true);
                            }
                        });
                    });
                }
            });
        },
        /** 搜索按钮操作 */
        handleQuery() {
            this.queryParams.pageNum = 1;
            this.getList(null);
        },
        /** 重置按钮操作 */
        resetQuery() {
            this.resetForm('queryForm');
            this.handleQuery();
        },
        /** 多选框选中数据 */
        handleSelectionChange(selection, row) {
            // 设备ID是否存在于原始设备ID数组中
            let index = this.ids.indexOf(row.deviceId);
            // 是否选中
            let value = selection.indexOf(row);
            if (index == -1 && value != -1) {
                // 不存在且选中
                this.ids.push(row.deviceId);
                this.selectedDeviceList.push(row);
            } else if (index != -1 && value == -1) {
                // 存在且取消选中
                this.ids.splice(index, 1);
                this.selectedDeviceList.splice(index, 1);
            }
        },
        // 全选事件处理
        handleSelectionAll(selection) {
            for (let i = 0; i < this.deviceList.length; i++) {
                // 设备ID是否存在于原始设备ID数组中
                let index = this.ids.indexOf(this.deviceList[i].deviceId);
                // 是否选中
                let value = selection.indexOf(this.deviceList[i]);
                if (index == -1 && value != -1) {
                    // 不存在且选中
                    this.ids.push(this.deviceList[i].deviceId);
                } else if (index != -1 && value == -1) {
                    // 存在且取消选中
                    this.ids.splice(index, 1);
                }
            }
        },
        // 关闭选择设备列表
        closeSelectDeviceList() {
            this.openDeviceList = false;
        },
        /**确定选择设备，设备传递给父组件 */
        confirmSelectDevice() {
            if (this.ids.length > 0) {
                var data = {
                    productId: this.productId,
                    productName: this.productName,
                    deviceNums: this.ids,
                    selectedDeviceList: this.selectedDeviceList,
                };
                this.$emit('deviceEvent', data);
            }
            this.openDeviceList = false;
        },
    },
};
</script>

<style lang="scss" scoped>
/***隐藏全选，避免选中不同产品的设备**/
::v-deep .el-table__header-wrapper .el-checkbox {
    display: none;
}
</style>
