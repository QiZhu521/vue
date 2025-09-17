<template>
    <div class="page-container">
        <el-card>
            <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch" label-width="100px">
                <el-form-item label="clientId" prop="clientId">
                    <el-input
                        v-model="queryParams.clientId"
                        placeholder="请输入clientId"
                        clearable
                        @keyup.enter.native="handleQuery"
                    />
                </el-form-item>
                <el-form-item label="clientSecret" prop="clientSecret">
                    <el-input
                        v-model="queryParams.clientSecret"
                        placeholder="请输入clientSecret"
                        clearable
                        @keyup.enter.native="handleQuery"
                    />
                </el-form-item>
                <el-form-item label="技能云" prop="thirdPartyCloud">
                    <el-select v-model="queryParams.thirdPartyCloud" placeholder="请选择技能云" @change="handleQuery">
                        <el-option v-for="dict in dict.type.ccapi_type" :key="dict.value" :label="dict.label" :value="dict.value" ></el-option>
                    </el-select>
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
                        v-hasPermi="['ccapi:thirdPartyClient:add']"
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
                        v-hasPermi="['ccapi:thirdPartyClient:edit']"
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
                        v-hasPermi="['ccapi:thirdPartyClient:remove']"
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
                        v-hasPermi="['ccapi:thirdPartyClient:export']"
                    >导出
                    </el-button>
                </el-col>
                <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
            </el-row>

            <el-table v-loading="loading" :data="thirdPartyClientList" @selection-change="handleSelectionChange">
                <el-table-column type="selection" width="55" align="center"/>
                <el-table-column label="clientId" align="center" prop="clientId"/>
                <el-table-column label="clientSecret" align="center" prop="clientSecret"/>
                <el-table-column label="主URL" align="center" prop="mainUrl"/>
                <el-table-column label="skill" align="center" prop="skillId"/>
                <el-table-column label="图标" align="center" prop="icon"/>
                <el-table-column label="回调URL" align="center" prop="redirectUri" show-overflow-tooltip/>
                <el-table-column label="上报url" align="center" prop="reportUrl" show-overflow-tooltip/>
                <el-table-column label="技能云" align="center" prop="thirdPartyCloud">
                    <template slot-scope="scope">
                        <dict-tag :options="dict.type.ccapi_type" :value="scope.row.thirdPartyCloud" />
                    </template>
                </el-table-column>
                <el-table-column label="附加信息" align="center" prop="additionalInformation"/>
<!--                <el-table-column label="第三方客户端id" align="center" prop="thirdClientId"/>-->
<!--                <el-table-column label="第三方客户端秘钥" align="center" prop="thirdClientSecret"/>-->
                <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
                    <template slot-scope="scope">
                        <el-button
                            size="mini"
                            type="text"
                            icon="el-icon-edit"
                            @click="handleUpdate(scope.row)"
                            v-hasPermi="['ccapi:thirdPartyClient:edit']"
                        >修改
                        </el-button>
                        <el-button
                            size="mini"
                            type="text"
                            icon="el-icon-delete"
                            @click="handleDelete(scope.row)"
                            v-hasPermi="['ccapi:thirdPartyClient:remove']"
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

        <!-- 添加或修改云云对接客户端对话框 -->
        <el-dialog :title="title" :visible.sync="open" width="600px" append-to-body>
            <el-form ref="form" :model="form" :rules="rules" label-width="110px">
                <el-form-item label="clientId" prop="clientId">
                    <el-input v-model="form.clientId" placeholder="请输入clientId"/>
                </el-form-item>
                <el-form-item label="clientSecret" prop="clientSecret">
                    <el-input v-model="form.clientSecret" placeholder="请输入clientSecret"/>
                </el-form-item>
                <el-form-item label="技能云" prop="thirdPartyCloud">
                    <el-select v-model="form.thirdPartyCloud" placeholder="请选择技能云">
                        <el-option v-for="dict in dict.type.ccapi_type" :key="dict.value" :label="dict.label" :value="dict.value" ></el-option>
                    </el-select>
                </el-form-item>
                <el-form-item label="主URL" prop="mainUrl">
                    <el-input v-model="form.mainUrl" placeholder="请输入主URL"/>
                </el-form-item>
                <el-form-item label="skill" prop="skillId">
                    <el-input v-model="form.skillId" placeholder="请输入skill"/>
                </el-form-item>
                <el-form-item label="图标" prop="icon">
                    <el-input v-model="form.icon" placeholder="请输入图标"/>
                </el-form-item>
                <el-form-item label="附加信息" prop="additionalInformation">
                    <el-input v-model="form.additionalInformation" type="textarea" placeholder="请输入内容"/>
                </el-form-item>
                <el-form-item label="回调URL" prop="redirectUri">
                    <el-input v-model="form.redirectUri" placeholder="请输入回调URL"/>
                </el-form-item>
                <el-form-item label="上报url" prop="reportUrl">
                    <el-input v-model="form.reportUrl" placeholder="请输入上报url"/>
                </el-form-item>
            </el-form>
            <div slot="footer" class="dialog-footer">
                <el-button type="primary" @click="submitForm">确 定</el-button>
                <el-button @click="cancel">取 消</el-button>
            </div>
        </el-dialog>
    </div>
</template>

<script>
import {
    listThirdPartyClient,
    getThirdPartyClient,
    delThirdPartyClient,
    addThirdPartyClient,
    updateThirdPartyClient,
} from '../api/thirdPartyClient';

export default {
    name: 'ThirdPartyClient',
    dicts: ['ccapi_type'],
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
            // 云云对接客户端表格数据
            thirdPartyClientList: [],
            // 弹出层标题
            title: '',
            // 是否显示弹出层
            open: false,
            // 查询参数
            queryParams: {
                pageNum: 1,
                pageSize: 10,
                clientSecret: null,
                mainUrl: null,
                skillId: null,
                icon: null,
                additionalInformation: null,
                redirectUri: null,
                reportUrl: null,
                thirdPartyCloud: null,
                thirdClientId: null,
                thirdClientSecret: null,
            },
            // 表单参数
            form: {},
            // 表单校验
            rules: {
                clientSecret: [
                    { required: true, message: 'clientSecret不能为空', trigger: 'blur' },
                ],
                mainUrl: [
                    { required: true, message: '主URL不能为空', trigger: 'blur' },
                ],
                thirdPartyCloud: [
                    { required: true, message: '技能云平台不能为空', trigger: 'blur' },
                ],
            },
        };
    },
    created() {
        this.getList();
    },
    methods: {
        /** 查询云云对接客户端列表 */
        getList() {
            this.loading = true;
            listThirdPartyClient(this.queryParams).then(response => {
                this.thirdPartyClientList = response.rows;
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
                clientId: null,
                clientSecret: null,
                mainUrl: null,
                skillId: null,
                icon: null,
                additionalInformation: null,
                redirectUri: null,
                reportUrl: null,
                thirdPartyCloud: null,
                createTime: null,
                updateTime: null,
                thirdClientId: null,
                thirdClientSecret: null,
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
            this.ids = selection.map(item => item.clientId);
            this.single = selection.length !== 1;
            this.multiple = !selection.length;
        },
        /** 新增按钮操作 */
        handleAdd() {
            this.reset();
            this.open = true;
            this.title = '添加云云对接客户端';
        },
        /** 修改按钮操作 */
        handleUpdate(row) {
            this.reset();
            const clientId = row.clientId || this.ids;
            getThirdPartyClient(clientId).then(response => {
                this.form = response.data;
                this.open = true;
                this.title = '修改云云对接客户端';
            });
        },
        /** 提交按钮 */
        submitForm() {
            this.$refs['form'].validate(valid => {
                if (valid) {
                    if (this.form.clientId != null) {
                        updateThirdPartyClient(this.form).then(response => {
                            this.$modal.msgSuccess('修改成功');
                            this.open = false;
                            this.getList();
                        });
                    } else {
                        addThirdPartyClient(this.form).then(response => {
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
            const clientIds = row.clientId || this.ids;
            this.$modal.confirm('是否确认删除云云对接客户端编号为"' + clientIds + '"的数据项？').then(function () {
                return delThirdPartyClient(clientIds);
            }).then(() => {
                this.getList();
                this.$modal.msgSuccess('删除成功');
            }).catch(() => {
            });
        },
        /** 导出按钮操作 */
        handleExport() {
            this.download('ccapi/thirdPartyClient/export', {
                ...this.queryParams,
            }, `thirdPartyClient_${new Date().getTime()}.xlsx`);
        },
    },
};
</script>
