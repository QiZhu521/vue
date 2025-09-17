<template>
    <div class="page-container">
        <el-card>

            <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch"
                     label-width="68px"
            >
                <el-form-item label="云产品" prop="productName">
                    <el-input
                        v-model="queryParams.productName"
                        placeholder="请选择产品"
                        clearable
                        readonly
                        suffix-icon="el-icon-search"
                        @click.native="selectProduct('query')"
                    />
                </el-form-item>
                <el-form-item label="功能标识" prop="signCode">
                    <el-input
                        v-model="queryParams.signCode"
                        placeholder="请输入功能标识"
                        clearable
                        @keyup.enter.native="handleQuery"
                    />
                </el-form-item>
                <el-form-item label="语音技能" prop="thirdSignCode">
                    <el-input
                        v-model="queryParams.thirdSignCode"
                        placeholder="请输入语音技能枚举 详细请见代码"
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
                        v-hasPermi="['ccapi:functionMapping:add']"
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
                        v-hasPermi="['ccapi:functionMapping:edit']"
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
                        v-hasPermi="['ccapi:functionMapping:remove']"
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
                        v-hasPermi="['ccapi:functionMapping:export']"
                    >导出
                    </el-button>
                </el-col>
                <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
            </el-row>

            <el-table v-loading="loading" :data="functionMappingList" @selection-change="handleSelectionChange">
                <el-table-column type="selection" width="55" align="center"/>
                <el-table-column label="主键" align="center" prop="id"/>
                <!--      <el-table-column label="产品id" align="center" prop="productId" />-->
                <el-table-column label="产品" align="center" prop="productName" show-overflow-tooltip/>
                <el-table-column label="功能标识" align="center" prop="signCode"  show-overflow-tooltip/>
                <!--      <el-table-column label="功能id" align="center" prop="functionId" />-->
                <el-table-column label="语音技能" align="center" prop="thirdSignCode"  show-overflow-tooltip/>
                <!--      <el-table-column label="操作编码" align="center" prop="thirdActionCode" />-->
                <el-table-column label="是否转换值" align="center" prop="valueof" >
                    <template slot-scope="scope">
                        <el-tag v-if="scope.row.valueof" type="primary">转换</el-tag>
                        <el-tag v-else type="success">透传</el-tag>
                    </template>
                </el-table-column>
                <el-table-column label="值映射" align="center" prop="valueMapping" show-overflow-tooltip/>
                <!--      <el-table-column label="转换函数" align="center" prop="convertFunction" />-->
                <!--      <el-table-column label="能力配置id，可配多个 逗号分隔" align="center" prop="capabilityConfigId" />-->
                <el-table-column label="描述" align="center" prop="remark" show-overflow-tooltip/>
                <!--      <el-table-column label="取值范围" align="center" prop="legalValue" />-->
                <el-table-column label="技能云" align="center" prop="thirdPartyCloud">
                    <template slot-scope="scope">
                        <dict-tag :options="dict.type.ccapi_type" :value="scope.row.thirdPartyCloud" />
                    </template>
                </el-table-column>
                <el-table-column label="操作" align="center" class-name="small-padding fixed-width" width="120">
                    <template slot-scope="scope">
                        <el-button
                            size="mini"
                            type="text"
                            icon="el-icon-edit"
                            @click="handleUpdate(scope.row)"
                            v-hasPermi="['ccapi:functionMapping:edit']"
                        >修改
                        </el-button>
                        <el-button
                            size="mini"
                            type="text"
                            icon="el-icon-delete"
                            @click="handleDelete(scope.row)"
                            v-hasPermi="['ccapi:functionMapping:remove']"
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


        <!-- 添加或修改产品功能属性映射对话框 -->
        <el-dialog :title="title" :visible.sync="open" width="600px" append-to-body>
            <el-form ref="form" :model="form" :rules="rules" label-width="120px">
                <el-form-item label="选择云产品" prop="productName">
                    <el-input v-model="form.productName" placeholder="请选择云产品" @click.native="selectProduct('form')"
                              suffix-icon="el-icon-search" readonly
                    />
                </el-form-item>

                <el-form-item label="功能标识" prop="signCode">
                    <el-select class="model-mapping-item-input" v-model="form.signCode" placeholder="请选择物模型"  clearable>
                        <el-option v-for="item in thingsModels" :key="item.id" :label="item.name" :value="item.id"></el-option>
                    </el-select>
                </el-form-item>
                  <el-form-item label="技能云平台" prop="thirdPartyCloud">
                      <el-input v-model="form.thirdPartyCloud" placeholder="请选择云产品" readonly/>
                  </el-form-item>
                <el-form-item label="语音技能" prop="thirdSignCode">
                    <el-input v-model="form.thirdSignCode" placeholder="请输入语音技能枚举 详细请见代码"/>
                </el-form-item>
                <el-form-item label="是否转换值" prop="valueof">
                    <el-radio-group v-model="form.valueof" >
                        <el-radio :label="false">透传</el-radio>
                        <el-radio :label="true">转换值</el-radio>
                    </el-radio-group>
                </el-form-item>
                <el-form-item label="值映射" prop="valueMapping">
                    <el-input type="textarea" v-model="form.valueMapping" placeholder="请输入值映射"/>
                </el-form-item>
                <!--              <el-form-item label="操作编码" prop="thirdActionCode">-->
                <!--                  <el-input v-model="form.thirdActionCode" placeholder="请输入操作编码" />-->
                <!--              </el-form-item>-->
                <!--              <el-form-item label="0：透传 1：需要转换" prop="valueof">-->
                <!--                  <el-input v-model="form.valueof" placeholder="请输入0：透传 1：需要转换" />-->
                <!--              </el-form-item>-->
                <!--              <el-form-item label="能力配置id，可配多个 逗号分隔" prop="capabilityConfigId">-->
                <!--                  <el-input v-model="form.capabilityConfigId" placeholder="请输入能力配置id，可配多个 逗号分隔" />-->
                <!--              </el-form-item>-->
                <el-form-item label="描述" prop="remark">
                    <el-input v-model="form.remark" placeholder="请输入描述"/>
                </el-form-item>
                <!--              <el-form-item label="取值范围" prop="legalValue">-->
                <!--                  <el-input v-model="form.legalValue" placeholder="请输入取值范围" />-->
                <!--              </el-form-item>-->
            </el-form>
            <div slot="footer" class="dialog-footer">
                <el-button type="primary" @click="submitForm">确 定</el-button>
                <el-button @click="cancel">取 消</el-button>
            </div>
        </el-dialog>

        <CloudProductList ref="cloudProductList"  :productId="form.productId" @productEvent="getProductData($event)" ></CloudProductList>
    </div>
</template>

<script>
import {
    listFunctionMapping,
    getFunctionMapping,
    delFunctionMapping,
    addFunctionMapping,
    updateFunctionMapping,
} from '../api/functionMapping';
import CloudProductList from '../components/CloudProductList.vue';
import productList from '@/views/iot/device/product-list.vue';
import deviceList from '../components/device-list.vue';
import { cacheJsonThingsModel } from '@/api/iot/model';

export default {
    name: 'FunctionMapping',
    dicts: ['ccapi_type'],
    components: {
        productList,
        CloudProductList,
        deviceList,
    },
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
            // 产品功能属性映射表格数据
            functionMappingList: [],
            // 弹出层标题
            title: '',
            // 是否显示弹出层
            open: false,
            // 查询参数
            queryParams: {
                pageNum: 1,
                pageSize: 10,
                productId: null,
                signCode: null,
                functionId: null,
                thirdSignCode: null,
                thirdActionCode: null,
                thirdPartyCloud: null,
                valueof: null,
                valueMapping: null,
                convertFunction: null,
                capabilityConfigId: null,
                legalValue: null,
            },
            // 表单参数
            form: {},
            // 表单校验
            rules: {},
            thingsModels: [],
            group: {},
        };
    },
    created() {
        this.getList();
    },
    methods: {
        /** 查询产品功能属性映射列表 */
        getList() {
            this.loading = true;
            listFunctionMapping(this.queryParams).then(response => {
                this.functionMappingList = response.rows;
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
                signCode: null,
                functionId: null,
                thirdSignCode: null,
                thirdActionCode: null,
                thirdPartyCloud: null,
                valueof: null,
                valueMapping: null,
                convertFunction: null,
                capabilityConfigId: null,
                remark: null,
                legalValue: null,
                updateTime: null,
                createTime: null,
            };
            this.thingsModels = [];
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
            this.title = '添加产品功能属性映射';
        },
        /** 修改按钮操作 */
        handleUpdate(row) {
            this.reset();
            const id = row.id || this.ids;
            getFunctionMapping(id).then(response => {
                this.form = response.data;
                this.open = true;
                this.title = '修改产品功能属性映射';
            });
            this.getThingsModel(row.productId);

        },
        /** 提交按钮 */
        submitForm() {
            this.$refs['form'].validate(valid => {
                if (valid) {
                    if (this.form.id != null) {
                        updateFunctionMapping(this.form).then(response => {
                            this.$modal.msgSuccess('修改成功');
                            this.open = false;
                            this.getList();
                        });
                    } else {
                        addFunctionMapping(this.form).then(response => {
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
            this.$modal.confirm('是否确认删除产品功能属性映射编号为"' + ids + '"的数据项？').then(function () {
                return delFunctionMapping(ids);
            }).then(() => {
                this.getList();
                this.$modal.msgSuccess('删除成功');
            }).catch(() => {
            });
        },
        /** 导出按钮操作 */
        handleExport() {
            this.download('ccapi/functionMapping/export', {
                ...this.queryParams,
            }, `functionMapping_${new Date().getTime()}.xlsx`);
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
                this.getThingsModel(product.productId)
            } else if (this.selectProductType === 'query') {
                this.queryParams.productId = product.productId;
                this.queryParams.productName = product.productName;
                this.handleQuery()
            }
        },
        /**获取选中的产品 */
        getThingsModel(productId) {
            cacheJsonThingsModel(productId).then(resp => {
                this.thingsModels = JSON.parse(resp.data).functions;
            });
        },
    },
};
</script>
