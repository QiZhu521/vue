<template>
    <div class="page-container">
        <el-card>
            <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch"
                     label-width="68px"
            >
                <el-form-item label="技能标识" prop="thirdSignCode">
                    <el-input
                        v-model="queryParams.thirdSignCode"
                        placeholder="请输入第三方功能标识"
                        clearable
                        @keyup.enter.native="handleQuery"
                    />
                </el-form-item>
                <el-form-item label="产品" prop="productName">
                    <el-input
                        v-model="queryParams.productName"
                        placeholder="请输入选择产品"
                        clearable
                        @click.native="selectProduct('query')"
                        readonly
                    />
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" icon="el-icon-search" size="mini" @click="handleQuery">搜索</el-button>
                    <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
                </el-form-item>
            </el-form>

        </el-card>
        <el-card>

            <el-row :gutter="10" class="mb8">
                <el-col :span="1.5">
                    <el-button
                        type="primary"
                        plain
                        icon="el-icon-plus"
                        size="mini"
                        @click="handleAdd"
                        v-hasPermi="['ccapi:customMapping:add']"
                    >新增
                    </el-button>
                </el-col>
                <el-col :span="1.5">
                    <el-button
                        type="success"
                        plain
                        icon="el-icon-edit"
                        size="mini"
                        :disabled="single"
                        @click="handleUpdate"
                        v-hasPermi="['ccapi:customMapping:edit']"
                    >修改
                    </el-button>
                </el-col>
                <el-col :span="1.5">
                    <el-button
                        type="danger"
                        plain
                        icon="el-icon-delete"
                        size="mini"
                        :disabled="multiple"
                        @click="handleDelete"
                        v-hasPermi="['ccapi:customMapping:remove']"
                    >删除
                    </el-button>
                </el-col>
                <el-col :span="1.5">
                    <el-button
                        type="warning"
                        plain
                        icon="el-icon-download"
                        size="mini"
                        @click="handleExport"
                        v-hasPermi="['ccapi:customMapping:export']"
                    >导出
                    </el-button>
                </el-col>
                <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
            </el-row>

            <el-table v-loading="loading" :data="customMappingList" @selection-change="handleSelectionChange">
                <el-table-column type="selection" width="55" align="center"/>
                <el-table-column label="主键" width="80" align="center" prop="id"/>
                <!--      <el-table-column label="产品id" align="center" prop="productId" />-->
                <el-table-column label="产品" align="center" prop="productName" show-overflow-tooltip/>
                <el-table-column label="技能标识" align="center" prop="thirdSignCode" show-overflow-tooltip/>
                <el-table-column label="映射模板" align="center" prop="mappingTemplate" show-overflow-tooltip/>
                <el-table-column label="备注" align="center" prop="remark" show-overflow-tooltip/>
                <el-table-column label="技能云" align="center" prop="thirdPartyCloud">
                    <template slot-scope="scope">
                        <dict-tag :options="dict.type.ccapi_type" :value="scope.row.thirdPartyCloud" />
                    </template>
                </el-table-column>
                <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
                    <template slot-scope="scope">
                        <el-button
                            size="mini"
                            type="text"
                            icon="el-icon-edit"
                            @click="handleUpdate(scope.row)"
                            v-hasPermi="['ccapi:customMapping:edit']"
                        >修改
                        </el-button>
                        <el-button
                            size="mini"
                            type="text"
                            icon="el-icon-delete"
                            @click="handleDelete(scope.row)"
                            v-hasPermi="['ccapi:customMapping:remove']"
                        >删除
                        </el-button>
                    </template>
                </el-table-column>
            </el-table>

            <pagination
                v-show="total>0"
                :total="total"
                :page.sync="queryParams.pageNum"
                :limit.sync="queryParams.pageSize"
                @pagination="getList"
            />
        </el-card>

        <!-- 添加或修改自定义映射模板对话框 -->
        <el-dialog :title="title" :visible.sync="open" width="500px" append-to-body>
            <el-form ref="form" :model="form" :rules="rules" label-width="100px">
                <el-form-item label="选择云产品" prop="productName">
                    <el-input v-model="form.productName" placeholder="请选择云产品" @click.native="selectProduct('form')"
                              suffix-icon="el-icon-search" readonly
                    />
                </el-form-item>
                <el-form-item label="技能云平台" prop="thirdPartyCloud">
                    <el-input v-model="form.thirdPartyCloud" placeholder="请选择云产品" readonly/>
                </el-form-item>
                <el-form-item label="技能标识" prop="thirdSignCode">
                    <el-input v-model="form.thirdSignCode" placeholder="请输入技能标识"/>
                </el-form-item>
                <el-form-item label="映射模板" prop="mappingTemplate">
                    <el-input v-model="form.mappingTemplate" type="textarea" placeholder="请输入映射模板"/>
                </el-form-item>
                <el-form-item label="备注" prop="remark">
                    <el-input v-model="form.remark" placeholder="请输入备注"/>
                </el-form-item>
            </el-form>
            <div slot="footer" class="dialog-footer">
                <el-button type="primary" @click="submitForm">确 定</el-button>
                <el-button @click="cancel">取 消</el-button>
            </div>
        </el-dialog>
        <CloudProductList ref="cloudProductList" :productId="form.productId" @productEvent="getProductData($event)"></CloudProductList>
    </div>
</template>

<script>
import {
    listCustomMapping,
    getCustomMapping,
    delCustomMapping,
    addCustomMapping,
    updateCustomMapping,
} from '../api/customMapping';
import CloudProductList from '@/views/ccapi/components/CloudProductList.vue';

export default {
    name: 'CustomMapping',
    dicts: ['ccapi_type'],
    components: { CloudProductList },
    data() {
        return {
            // 遮罩层
            loading: true,
            // 选中数组
            ids: [],
            // 非单个禁用
            single: true,
            // 非多个禁用
            multiple: true,
            // 显示搜索条件
            showSearch: true,
            // 总条数
            total: 0,
            // 自定义映射模板表格数据
            customMappingList: [],
            // 弹出层标题
            title: '',
            // 是否显示弹出层
            open: false,
            // 查询参数
            queryParams: {
                pageNum: 1,
                pageSize: 10,
                productId: null,
                productName: null,
                mappingTemplate: null,
                thirdSignCode: null,
                thirdPartyCloud: null,
            },
            // 表单参数
            form: {},
            // 表单校验
            rules: {},
            selectProductType: ''
        };
    },
    created() {
        this.getList();
    },
    methods: {
        /** 查询自定义映射模板列表 */
        getList() {
            this.loading = true;
            listCustomMapping(this.queryParams).then(response => {
                this.customMappingList = response.rows;
                this.total = response.total;
                this.loading = false;
            });
        },
        // 取消按钮
        cancel() {
            this.open = false;
            this.reset();
        },
        // 表单重置
        reset() {
            this.form = {
                id: null,
                mappingTemplate: null,
                thirdSignCode: null,
                productId: null,
                productName: null,
                remark: null,
                thirdPartyCloud: null,
            };
            this.resetForm('form');
        },
        /** 搜索按钮操作 */
        handleQuery() {
            this.queryParams.pageNum = 1;
            this.getList();
        },
        /** 重置按钮操作 */
        resetQuery() {
            this.queryParams.productId = null;
            this.resetForm('queryForm');
            this.handleQuery();
        },
        // 多选框选中数据
        handleSelectionChange(selection) {
            this.ids = selection.map(item => item.id);
            this.single = selection.length !== 1;
            this.multiple = !selection.length;
        },
        /** 新增按钮操作 */
        handleAdd() {
            this.reset();
            this.open = true;
            this.title = '添加自定义映射模板';
        },
        /** 修改按钮操作 */
        handleUpdate(row) {
            this.reset();
            const id = row.id || this.ids;
            getCustomMapping(id).then(response => {
                this.form = response.data;
                this.open = true;
                this.title = '修改自定义映射模板';
            });
        },
        /** 提交按钮 */
        submitForm() {
            this.$refs['form'].validate(valid => {
                if (valid) {
                    if (this.form.id != null) {
                        updateCustomMapping(this.form).then(response => {
                            this.$modal.msgSuccess('修改成功');
                            this.open = false;
                            this.getList();
                        });
                    } else {
                        addCustomMapping(this.form).then(response => {
                            this.$modal.msgSuccess('新增成功');
                            this.open = false;
                            this.getList();
                        });
                    }
                }
            });
        },
        /** 删除按钮操作 */
        handleDelete(row) {
            const ids = row.id || this.ids;
            this.$modal.confirm('是否确认删除自定义映射模板编号为"' + ids + '"的数据项？').then(function () {
                return delCustomMapping(ids);
            }).then(() => {
                this.getList();
                this.$modal.msgSuccess('删除成功');
            }).catch(() => {
            });
        },
        /** 导出按钮操作 */
        handleExport() {
            this.download('ccapi/customMapping/export', {
                ...this.queryParams,
            }, `customMapping_${new Date().getTime()}.xlsx`);
        },

        /**选择产品 */
        selectProduct(type) {
            this.selectProductType = type;
            this.$refs.cloudProductList.open = true;
            this.$refs.cloudProductList.getList();
        },
        /**获取选中的产品 */
        getProductData(product) {
            if (this.selectProductType === 'form') {
                this.form.productId = product.productId;
                this.form.productName = product.productName;
                this.form.thirdPartyCloud = product.thirdPartyCloud;
            } else if (this.selectProductType === 'query') {
                this.queryParams.productId = product.productId;
                this.queryParams.productName = product.productName;
                this.handleQuery()
            }
        },
    },
};
</script>
