<template>
    <div style="padding: 6px">
        <el-card v-show="showSearch" style="margin-bottom: 5px">
            <el-form :model="queryParams" ref="queryForm" :inline="true" label-width="88px"
                style="margin-bottom: -20px">
                <el-form-item :label="$t('product.index.091251-2')" prop="categoryName">
                    <el-input v-model="queryParams.categoryName" :placeholder="$t('product.index.091251-3')" clearable
                        size="small" @keyup.enter.native="handleQuery" />
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" icon="el-icon-search" size="mini" @click="handleQuery">{{ $t('search')
                    }}</el-button>
                    <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">{{ $t('reset')
                        }}</el-button>
                    <el-checkbox v-model="queryParams.showSenior" style="margin: 0px 10px" @change="handleQuery">{{
                        $t('product.index.091251-8') }}</el-checkbox>
                    <el-tooltip :content="$t('product.index.091251-9')" placement="top"><i
                            class="el-icon-info"></i></el-tooltip>
                </el-form-item>
            </el-form>
        </el-card>

        <el-card class="main-card">
            <div class="card-toolbar mb8">
                <el-button type="primary" icon="el-icon-plus" size="mini" @click="handleAdd"
                    v-hasPermi="['iot:category:add']">{{ $t('add') }}</el-button>
            </div>
            <el-table class="base-table" v-loading="loading" :data="categoryList"
                @selection-change="handleSelectionChange" border>
                <el-table-column :label="$t('index.category.20250324-01')" align="center" prop="categoryName"
                    min-width="150" />
                <el-table-column :label="$t('index.category.20250324-02')" align="left" header-align="center"
                    prop="remark" min-width="150" />
                <el-table-column :label="$t('index.category.20250324-03')" align="center" prop="isSys" min-width="150">
                    <template slot-scope="scope">
                        <i style="color: #346cef; font-size: 20px" v-if="scope.row.isSys == 1"
                            class="el-icon el-icon-success"></i>
                        <i style="font-size: 20px" v-else class="el-icon el-icon-error"></i>
                    </template>
                </el-table-column>
                <el-table-column :label="$t('index.category.20250324-04')" align="center" prop="orderNum"
                    min-width="150" />
                <el-table-column :label="$t('creatTime')" align="center" prop="createTime" width="180">
                    <template slot-scope="scope">
                        <span>{{ parseTime(scope.row.createTime, '{y}-{m}-{d}') }}</span>
                    </template>
                </el-table-column>
                <el-table-column :label="$t('opation')" align="center" class-name="small-padding fixed-width"
                    width="200">
                    <template slot-scope="scope">
                        <el-button size="small" type="primary" plain style="padding: 5px" icon="el-icon-view"
                            @click="handleUpdate(scope.row)" v-hasPermi="['iot:category:query']"
                            v-if="scope.row.isSys == '0' ? true : !isTenant">
                            {{ $t('look') }}
                        </el-button>
                        <el-button size="small" type="danger" plain style="padding: 5px" icon="el-icon-delete"
                            @click="handleDelete(scope.row)" v-hasPermi="['iot:category:remove']"
                            v-if="scope.row.isSys == '0' ? true : !isTenant">
                            {{ $t('del') }}
                        </el-button>
                        <span style="font-size: 10px; color: #999" v-if="scope.row.isSys == '1' && isTenant">{{
                            $t('template.index.891112-21') }}</span>
                    </template>
                </el-table-column>
            </el-table>

            <pagination v-show="total > 0" :total="total" :page.sync="queryParams.pageNum"
                :limit.sync="queryParams.pageSize" @pagination="getList" />

            <!-- 添加或修改产品分类对话框 -->
            <el-dialog :title="this.$t('index.category.20250324-04')" :visible.sync="open" width="500px" append-to-body>
                <el-form ref="form" :model="form" :rules="rules" label-width="80px">
                    <el-form-item :label="this.$t('index.category.20250324-05')" prop="categoryName">
                        <el-input v-model="form.categoryName" :placeholder="this.$t('index.category.20250324-06')" />
                    </el-form-item>
                    <el-form-item :label="this.$t('index.category.20250324-07')" prop="orderNum">
                        <el-input-number controls-position="right" v-model="form.orderNum" type="number"
                            :placeholder="this.$t('index.category.20250324-08')" />
                    </el-form-item>
                    <el-form-item :label="this.$t('index.category.20250324-09')" prop="remark">
                        <el-input v-model="form.remark" type="textarea"
                            :placeholder="this.$t('index.category.20250324-10')" />
                    </el-form-item>
                </el-form>
                <div slot="footer" class="dialog-footer">
                    <el-button type="primary" @click="submitForm" v-hasPermi="['iot:category:edit']"
                        v-show="form.categoryId">{{
                            $t('update') }}</el-button>
                    <el-button type="primary" @click="submitForm" v-hasPermi="['iot:category:add']"
                        v-show="!form.categoryId">{{
                            $t('add') }}</el-button>
                    <el-button @click="cancel">{{ $t('del') }}</el-button>
                </div>
            </el-dialog>
        </el-card>
    </div>
</template>

<script>
import { addCategory, delCategory, getCategory, listCategory, updateCategory } from '@/api/iot/category';

export default {
    name: 'Category',
    dicts: ['iot_yes_no'],
    data() {
        return {
            // 是否为租户
            isTenant: false,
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
            // 产品分类表格数据
            categoryList: [],
            // 弹出层标题
            title: '',
            // 是否显示弹出层
            open: false,
            // 查询参数
            queryParams: {
                showSenior: false,
                pageNum: 1,
                pageSize: 20,
                categoryName: null,
                isSys: null,
            },
            // 表单参数
            form: {},
            // 表单校验
            rules: {
                categoryName: [
                    {
                        required: true,
                        message: this.$t('product.category.142342-4'),
                        trigger: 'blur',
                    },
                ],
                isSys: [
                    {
                        required: true,
                        message: this.$t('product.category.142342-5'),
                        trigger: 'blur',
                    },
                ],
            },
        };
    },
    created() {
        this.getList();
        this.init();
    },
    methods: {
        init() {
            if (this.$store.state.user.roles.indexOf('tenant') !== -1) {
                this.isTenant = true;
            }
        },
        /** 查询产品分类列表 */
        getList() {
            this.loading = true;
            listCategory(this.queryParams).then((response) => {
                this.categoryList = response.rows;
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
                categoryId: null,
                categoryName: null,
                tenantId: null,
                tenantName: null,
                isSys: null,
                parentId: null,
                orderNum: null,
                delFlag: null,
                createBy: null,
                createTime: null,
                updateBy: null,
                updateTime: null,
                remark: null,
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
            this.ids = selection.map((item) => item.categoryId);
            this.single = selection.length !== 1;
            this.multiple = !selection.length;
        },
        /** 新增按钮操作 */
        handleAdd() {
            this.reset();
            this.open = true;
            this.title = this.$t('product.category.142342-6');
        },
        /** 修改按钮操作 */
        handleUpdate(row) {
            this.reset();
            const categoryId = row.categoryId || this.ids;
            getCategory(categoryId).then((response) => {
                this.form = response.data;
                this.open = true;
                this.title = this.$t('product.category.142342-7');
            });
        },
        /** 提交按钮 */
        submitForm() {
            this.$refs['form'].validate((valid) => {
                if (valid) {
                    if (this.form.categoryId != null) {
                        updateCategory(this.form).then((response) => {
                            this.$modal.msgSuccess(this.$t('updateSuccess'));
                            this.open = false;
                            this.getList();
                        });
                    } else {
                        addCategory(this.form).then((response) => {
                            this.$modal.msgSuccess(this.$t('addSuccess'));
                            this.open = false;
                            this.getList();
                        });
                    }
                }
            });
        },
        /** 删除按钮操作 */
        handleDelete(row) {
            const categoryIds = row.categoryId || this.ids;
            let msg = '';
            this.$modal
                .confirm(this.$t('product.category.142342-8', [categoryIds]))
                .then(function () {
                    return delCategory(categoryIds).then((response) => {
                        msg = response.msg;
                    });
                })
                .then(() => {
                    this.getList();
                    this.$modal.msgSuccess(msg);
                })
                .catch(() => { });
        },
        /** 导出按钮操作 */
        handleExport() {
            this.download(
                'iot/category/export',
                {
                    ...this.queryParams,
                },
                `category_${new Date().getTime()}.xlsx`
            );
        },
    },
};
</script>
