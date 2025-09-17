<template>
    <el-dialog :visible.sync="openPartsList" append-to-body title="选择备件" width="900px">
        <el-form ref="queryForm" :inline="true" :model="queryParams" label-width="68px">
            <el-form-item label="备件名称" prop="partsName">
                <el-input v-model="queryParams.partsName" clearable placeholder="请输入备件名称" size="small"
                    @keyup.enter.native="handleQuery" />
            </el-form-item>
            <el-form-item label="备件编号" prop="serialNumber">
                <el-input v-model="queryParams.serialNumber" clearable placeholder="请输入备件编号" size="small"
                    @keyup.enter.native="handleQuery" />
            </el-form-item>
            <el-form-item>
                <el-button icon="el-icon-search" size="mini" type="primary" @click="handleQuery">{{ $t('search')
                }}</el-button>
                <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">{{ $t('reset') }}</el-button>
            </el-form-item>
        </el-form>

        <el-table :border="false" ref="multipleTable" v-loading="loading" :data="partsList" row-key="serialNumber"
            size="mini" @select="handleSelectionChange">
            <el-table-column align="center" type="selection" width="55" />
            <el-table-column align="center" label="备件名称" prop="partName" />
            <el-table-column align="center" label="备件编号" prop="partNumber" />
            <el-table-column align="center" label="规格型号" prop="model" />
            <el-table-column align="center" label="库存" prop="stockQuantity" />
            <el-table-column align="center" label="领用备件" prop="quantity">
                <template slot-scope="scope">
                    <el-input v-model="scope.row.quantity" :max="scope.row.stockQuantity" type="number"></el-input>
                </template>
            </el-table-column>
        </el-table>
        <pagination v-show="total > 0" :limit.sync="queryParams.pageSize" :page.sync="queryParams.pageNum"
            :total="total" @pagination="getList(null)" />

        <div slot="footer" class="dialog-footer">
            <el-button type="primary" @click="confirmSelectParts">确 定</el-button>
            <el-button @click="closeSelectPartsList">取 消</el-button>
        </div>
    </el-dialog>
</template>

<script>
import { getSparePartsList } from '@/views/maintain/api/maintain/spareParts';

export default {
    name: 'parts-list',
    data() {
        return {
            // 遮罩层
            loading: true,
            // 选中备件
            ids: [],
            selectedPartsList: [],
            // 是否显示备件列表
            openPartsList: false,
            // 总条数
            total: 0,
            // 备件表格数据
            partsList: [],
            // 查询参数
            queryParams: {
                pageNum: 1,
                pageSize: 10,
                partsName: null,
                partsNumber: null,
                status: null,
            },
        };
    },
    created() { },
    methods: {
        // 获取备件列表
        getList() {
            this.partsList = [];
            // 初始化
            this.ids = [];
            this.selectedPartsList = [];
            this.loading = true;
            getSparePartsList(this.queryParams).then((response) => {
                this.partsList = response.data.list;
                this.total = response.data.total;
                this.loading = false;
                // 设置选中
                if (this.ids) {
                    this.partsList.forEach((row) => {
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
            // 备件ID是否存在于原始备件ID数组中
            let index = this.ids.indexOf(row.id);
            // 是否选中
            let value = selection.indexOf(row);
            if (index == -1 && value != -1) {
                // 不存在且选中
                this.ids.push(row.id);
                this.selectedPartsList.push(row);
            } else if (index != -1 && value == -1) {
                // 存在且取消选中
                this.ids.splice(index, 1);
                this.selectedPartsList.splice(index, 1);
            }
        },
        // 全选事件处理
        handleSelectionAll(selection) {
            for (let i = 0; i < this.partsList.length; i++) {
                // 备件ID是否存在于原始备件ID数组中
                let index = this.ids.indexOf(this.partsList[i].id);
                // 是否选中
                let value = selection.indexOf(this.partsList[i]);
                if (index == -1 && value != -1) {
                    // 不存在且选中
                    this.ids.push(this.partsList[i].id);
                } else if (index != -1 && value == -1) {
                    // 存在且取消选中
                    this.ids.splice(index, 1);
                }
            }
        },
        // 关闭选择备件列表
        closeSelectPartsList() {
            this.openPartsList = false;
        },
        /**确定选择备件，备件传递给父组件 */
        confirmSelectParts() {
            if (this.ids.length > 0) {
                if (this.selectedPartsList.some((part) => !part.quantity)) {
                    this.$modal.msgError('请填写领用备件数量！');
                    return false;
                }
                var data = {
                    partsNums: this.ids,
                    selectedPartsList: this.selectedPartsList,
                };

                this.$emit('partsEvent', data);
            }
            this.openPartsList = false;
        },
    },
};
</script>

<style lang="scss" scoped>
/***隐藏全选，避免选中不同产品的备件**/
::v-deep .el-table__header-wrapper .el-checkbox {
    display: none;
}
</style>
