<template>
    <div class="page-container">
        <el-card>
            <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch"
                     label-width="68px"
            >
                <el-form-item label="技能云" prop="thirdPartyCloud">
                    <el-select v-model="queryParams.thirdPartyCloud" placeholder="请选择技能云" @change="handleQuery">
                        <el-option v-for="dict in dict.type.ccapi_type" :key="dict.value" :label="dict.label" :value="dict.value" ></el-option>
                    </el-select>
                </el-form-item>
                <el-form-item label="产品编码" prop="thirdProductId">
                    <el-input
                        v-model="queryParams.thirdProductId"
                        placeholder="请输入产品编码"
                        clearable
                        @keyup.enter.native="handleQuery"
                    />
                </el-form-item>
                <el-form-item label="品牌" prop="thirdBrand">
                    <el-input
                        v-model="queryParams.thirdBrand"
                        placeholder="请输入品牌"
                        clearable
                        @keyup.enter.native="handleQuery"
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
                        v-hasPermi="['ccapi:productTypeMapping:add']"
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
                        v-hasPermi="['ccapi:productTypeMapping:edit']"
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
                        v-hasPermi="['ccapi:productTypeMapping:remove']"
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
                        v-hasPermi="['ccapi:productTypeMapping:export']"
                    >导出
                    </el-button>
                </el-col>
                <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
            </el-row>

            <el-table v-loading="loading" :data="productTypeMappingList" @selection-change="handleSelectionChange">
                <el-table-column type="selection" width="55" align="center"/>
                <el-table-column label="主键" align="center" prop="id"/>
                <el-table-column label="产品id" align="center" prop="productId"/>
                <el-table-column label="产品名" align="center" prop="productName"/>
<!--            <el-table-column label="产品名 - 第二形式" align="center" prop="thirdProduct2" />-->
<!--            <el-table-column label="产品编码" align="center" prop="thirdProductId"/>-->
                <el-table-column label="产品编码" align="center" prop="thirdProductId">
                    <template slot-scope="scope">
                        <template v-if="scope.row.thirdPartyCloud === 'BAIDU'">
                            <dict-tag :options="dict.type.ccapi_baidu_product_type" :value="scope.row.thirdProductId" />
                        </template>
                        <template v-if="scope.row.thirdPartyCloud === 'XIAOMI'">
                            <dict-tag :options="dict.type.ccapi_xiaomi_product_type" :value="scope.row.thirdProductId" />
                        </template>
                        <template v-if="scope.row.thirdPartyCloud === 'ALEXA'">
                            <dict-tag :options="dict.type.ccapi_alexa_product_type" :value="scope.row.thirdProductId" />
                        </template>
                        <template v-if="scope.row.thirdPartyCloud === 'GOOGLE'">
                            <dict-tag :options="dict.type.ccapi_google_product_type" :value="scope.row.thirdProductId" />
                        </template>
                    </template>
                </el-table-column>
                <el-table-column label="品牌" align="center" prop="thirdBrand"/>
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
                            v-hasPermi="['ccapi:productTypeMapping:edit']"
                        >修改
                        </el-button>
                        <el-button
                            size="mini"
                            type="text"
                            icon="el-icon-delete"
                            @click="handleDelete(scope.row)"
                            v-hasPermi="['ccapi:productTypeMapping:remove']"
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

        <!-- 添加或修改产品类型映射关系对话框 -->
        <el-dialog :title="title" :visible.sync="open" width="700px" append-to-body>
            <el-form ref="form" :model="form" :rules="rules" label-width="80px">
                <el-row>
                    <el-col :span="12">
                        <el-form-item label="产品" prop="productName">
                            <el-input v-model="form.productName" placeholder="请选择产品" @click.native="selectProduct" suffix-icon="el-icon-search" readonly/>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="技能云" prop="thirdPartyCloud">
                            <el-select v-model="form.thirdPartyCloud" placeholder="请选择技能云">
                                <el-option v-for="dict in dict.type.ccapi_type" :key="dict.value" :label="dict.label" :value="dict.value" ></el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="12">
                        <el-form-item label="品牌" prop="thirdBrand">
                            <el-input v-model="form.thirdBrand" placeholder="请输入品牌"/>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="产品类型" prop="thirdProductId">
                            <el-select v-model="form.thirdProductId" placeholder="请选择技能云" filterable>
                                <template v-if="form.thirdPartyCloud === 'BAIDU'">
                                    <el-option v-for="dict in dict.type.ccapi_baidu_product_type" :key="dict.value" :label="dict.label" :value="dict.value" style="height: auto;">
                                        <el-popover :disabled="!dict.raw.remark" placement="right" trigger="hover" :content="dict.raw.remark">
                                            <span slot="reference">{{ dict.label }} {{ dict.value }} </span>
                                        </el-popover>
                                    </el-option>
                                </template>
                                <template v-if="form.thirdPartyCloud === 'XIAOMI'">
                                    <el-option v-for="dict in dict.type.ccapi_xiaomi_product_type" :key="dict.value" :label="dict.label" :value="dict.value" style="height: auto;">
                                        <el-popover :disabled="!dict.raw.remark" placement="right" trigger="hover" :content="dict.raw.remark">
                                            <span slot="reference">{{ dict.label }} {{ dict.value }} </span>
                                        </el-popover>
                                    </el-option>
                                </template>
                                <template v-if="form.thirdPartyCloud === 'ALEXA'">
                                    <el-option v-for="dict in dict.type.ccapi_alexa_product_type" :key="dict.value" :label="dict.label" :value="dict.value" style="height: auto;">
                                        <el-popover :disabled="!dict.raw.remark" placement="right" trigger="hover" :content="dict.raw.remark">
                                            <span slot="reference">{{ dict.label }} {{ dict.value }} </span>
                                        </el-popover>
                                    </el-option>
                                </template>
                                <template v-if="form.thirdPartyCloud === 'GOOGLE'">
                                    <el-option v-for="dict in dict.type.ccapi_google_product_type" :key="dict.value" :label="dict.label" :value="dict.value" style="height: auto;">
                                        <el-popover :disabled="!dict.raw.remark" placement="right" trigger="hover" :content="dict.raw.remark">
                                            <span slot="reference">{{ dict.label }} {{ dict.value }} </span>
                                        </el-popover>
                                    </el-option>
                                </template>
                            </el-select>
                        </el-form-item>
                    </el-col>
                </el-row>
            </el-form>
            <div slot="footer" class="dialog-footer">
                <el-button type="primary" @click="submitForm">确 定</el-button>
                <el-button @click="cancel">取 消</el-button>
            </div>
        </el-dialog>

        <!-- 选择产品 -->
        <product-list ref="productList" :productId="form.productId" @productEvent="getProductData($event)" />
    </div>
</template>

<script>
import {
    addProductTypeMapping,
    delProductTypeMapping,
    getProductTypeMapping,
    listProductTypeMapping,
    updateProductTypeMapping,
} from '../api/productTypeMapping';
import productList from '@/views/iot/device/product-list.vue';
import { addProduct } from '@/api/iot/product';

export default {
    name: 'ProductTypeMapping',
    components: {  productList },
    dicts: ['ccapi_type', 'ccapi_baidu_product_type', 'ccapi_xiaomi_product_type', 'ccapi_alexa_product_type', 'ccapi_google_product_type'],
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
            // 产品类型映射关系表格数据
            productTypeMappingList: [],
            // 弹出层标题
            title: '',
            // 是否显示弹出层
            open: false,
            // 查询参数
            queryParams: {
                pageNum: 1,
                pageSize: 10,
                productId: null,
                thirdProduct: null,
                thirdProduct2: null,
                thirdProductId: null,
                thirdBrand: null,
                thirdPartyCloud: null,
            },
            // 表单参数
            form: {},
            // 表单校验
            rules: {},
        };
    },
    created() {
        this.getList();
    },
    methods: {
        addProduct,
        /** 查询产品类型映射关系列表 */
        getList() {
            this.loading = true;
            listProductTypeMapping(this.queryParams).then(response => {
                this.productTypeMappingList = response.rows;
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
                productId: null,
                productName: null,
                thirdProduct: null,
                thirdProduct2: null,
                thirdProductId: null,
                thirdBrand: null,
                thirdPartyCloud: null,
                updateTime: null,
                models: [],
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
            this.title = '添加产品类型映射关系';
        },
        /** 修改按钮操作 */
        handleUpdate(row) {
            this.reset();
            const id = row.id || this.ids;
            getProductTypeMapping(id).then(response => {
                const data = response.data;
                this.form = data;
                this.open = true;
                this.title = '修改产品类型映射关系';
            });
        },
        /** 提交按钮 */
        submitForm() {
            this.$refs['form'].validate(valid => {
                if (valid) {
                    if (this.form.id != null) {
                        updateProductTypeMapping(this.form).then(response => {
                            this.$modal.msgSuccess('修改成功');
                            this.open = false;
                            this.getList();
                        });
                    } else {
                        addProductTypeMapping(this.form).then(response => {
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
            this.$modal.confirm('是否确认删除产品类型映射关系编号为"' + ids + '"的数据项？').then(function () {
                return delProductTypeMapping(ids);
            }).then(() => {
                this.getList();
                this.$modal.msgSuccess('删除成功');
            }).catch(() => {
            });
        },
        /** 导出按钮操作 */
        handleExport() {
            this.download('ccapi/productTypeMapping/export', {
                ...this.queryParams,
            }, `productTypeMapping_${new Date().getTime()}.xlsx`);
        },
        /**选择产品 */
        selectProduct() {
            this.$refs.productList.open = true;
            this.$refs.productList.getList();
        },

        /**获取选中的产品 */
        getProductData(product) {
            this.form.productId = product.productId;
            this.form.productName = product.productName;
        },
    },
};
</script>
<style lang="scss" scoped>

.model-mapping {

    background-color: rgba(37, 122, 240, 0.2);
    border-radius: 10px;
    padding: 20px;
    margin-top: 10px;

    .model-mapping-item {
        display: flex;
        margin-bottom: 5px;

        .model-mapping-item-title {
            width: 80px;
            text-align: right;
            padding-right: 10px;
        }

        .model-mapping-item-input {
            width: auto;
        }
    }
}
</style>
