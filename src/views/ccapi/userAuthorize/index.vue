<template>
    <div class="page-container">
        <el-card>
            <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch"
                     label-width="100px"
            >
                <el-form-item label="用户ID" prop="userId">
                    <el-input
                        v-model="queryParams.userId"
                        placeholder="请输入用户ID"
                        clearable
                        @keyup.enter.native="handleQuery"
                    />
                </el-form-item>
                <el-form-item label="客户端ID" prop="clientId">
                    <el-input
                        v-model="queryParams.clientId"
                        placeholder="请输入客户端ID"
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
                        @click="handleAssoUser"
                        v-hasPermi="['ccapi:userAuthorize:edit']"
                        disabled
                        title="平台授权成功后自动同步过来的，直接修改即可"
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
                        v-hasPermi="['ccapi:userAuthorize:edit']"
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
                        v-hasPermi="['ccapi:userAuthorize:remove']"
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
                        v-hasPermi="['ccapi:userAuthorize:export']"
                    >导出
                    </el-button>
                </el-col>
                <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
            </el-row>

            <el-table v-loading="loading" :data="userAuthorizeList" @selection-change="handleSelectionChange">
                <el-table-column type="selection" width="55" align="center"/>
                <el-table-column type="index" width="55" label="序号" align="center" />
<!--                <el-table-column label="ID" align="center" prop="id" width="50"/>-->
                <el-table-column label="用户ID" align="center" prop="userId" show-overflow-tooltip/>
<!--              <el-table-column label="系统用户ID" align="center" prop="sysUserId" />-->
                <el-table-column label="系统用户" align="center" prop="sysUserName" show-overflow-tooltip/>
                <el-table-column label="客户端ID" align="center" prop="clientId" show-overflow-tooltip/>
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
                            @click="handleAssoUser(scope.row)"
                            v-hasPermi="['ccapi:userAuthorize:edit']"
                        >关联
                        </el-button>
                        <el-button
                            size="mini"
                            type="text"
                            icon="el-icon-edit"
                            @click="handleUpdate(scope.row)"
                            v-hasPermi="['ccapi:userAuthorize:edit']"
                        >修改
                        </el-button>
                        <el-button
                            size="mini"
                            type="text"
                            icon="el-icon-delete"
                            @click="handleDelete(scope.row)"
                            v-hasPermi="['ccapi:userAuthorize:remove']"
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

        <!-- 添加或修改云云对接用户授权对话框 -->
        <el-dialog :title="title" :visible.sync="open" width="500px" append-to-body>
            <el-form ref="form" :model="form" :rules="rules" label-width="80px">
                <el-form-item label="用户ID" prop="thirdUserId">
                    <el-input v-model="form.userId" placeholder="请输入用户ID"/>
                </el-form-item>
                <el-form-item label="系统用户ID" prop="sysUserId">
                    <el-input v-model="form.sysUserId" placeholder="请输入系统用户ID"/>
                </el-form-item>
                <el-form-item label="客户端ID" prop="clientId">
                    <el-input v-model="form.clientId" placeholder="请输入客户端ID"/>
                </el-form-item>
                <el-form-item label="信息" prop="thirdInfo">
                    <el-input v-model="form.thirdInfo" placeholder="请输入信息"/>
                </el-form-item>
                <el-form-item label="技能云" prop="thirdPartyCloud">
                    <el-input v-model="form.thirdPartyCloud" placeholder="请输入技能云"/>
                </el-form-item>
            </el-form>
            <div slot="footer" class="dialog-footer">
                <el-button type="primary" @click="submitForm">确 定</el-button>
                <el-button @click="cancel">取 消</el-button>
            </div>
        </el-dialog>

        <!-- 选择用户 -->
        <user-list ref="userStaffList" @userEvent="getUserStaffData($event)"/>
    </div>
</template>

<script>
import {
    listUserAuthorize,
    getUserAuthorize,
    delUserAuthorize,
    addUserAuthorize,
    updateUserAuthorize,
} from '../api/userAuthorize';
import userList from '../components/UserList.vue';

export default {
    name: 'UserAuthorize',
    components: { userList },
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
            // 云云对接用户授权表格数据
            userAuthorizeList: [],
            // 弹出层标题
            title: '',
            // 是否显示弹出层
            open: false,
            // 查询参数
            queryParams: {
                pageNum: 1,
                pageSize: 10,
                userId: null,
                sysUserId: null,
                clientId: null,
                thirdInfo: null,
                thirdPartyCloud: null,
            },
            // 表单参数
            form: {},
            // 表单校验
            rules: {
                userId: [
                    { required: true, message: '用户ID不能为空', trigger: 'blur' },
                ],
            },
            currRow: {}
        };
    },
    created() {
        this.getList();
    },
    methods: {
        /** 查询云云对接用户授权列表 */
        getList() {
            this.loading = true;
            listUserAuthorize(this.queryParams).then(response => {
                this.userAuthorizeList = response.rows;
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
                thirdUserId: null,
                sysUserId: null,
                clientId: null,
                thirdInfo: null,
                thirdPartyCloud: null,
                createTime: null,
                updateTime: null,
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
        /** 关联用户操作 */
        handleAssoUser(row) {
            this.$refs.userStaffList.open = true;
            this.$refs.userStaffList.getList();
            this.currRow = row;
        },
        /** 新增按钮操作 */
        handleAdd() {
            this.reset();
            this.open = true;
            this.title = '添加云云对接用户授权';
        },
        /** 修改按钮操作 */
        handleUpdate(row) {
            this.reset();
            const id = row.id || this.ids;
            getUserAuthorize(id).then(response => {
                this.form = response.data;
                this.open = true;
                this.title = '修改云云对接用户授权';
            });
        },
        /** 提交按钮 */
        submitForm() {
            this.$refs['form'].validate(valid => {
                if (valid) {
                    if (this.form.id != null) {
                        updateUserAuthorize(this.form).then(response => {
                            this.$modal.msgSuccess('修改成功');
                            this.open = false;
                            this.getList();
                        });
                    } else {
                        addUserAuthorize(this.form).then(response => {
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
            this.$modal.confirm('是否确认删除云云对接用户授权编号为"' + ids + '"的数据项？').then(function () {
                return delUserAuthorize(ids);
            }).then(() => {
                this.getList();
                this.$modal.msgSuccess('删除成功');
            }).catch(() => {
            });
        },
        /** 导出按钮操作 */
        handleExport() {
            this.download('ccapi/userAuthorize/export', {
                ...this.queryParams,
            }, `userAuthorize_${new Date().getTime()}.xlsx`);
        },

        getUserStaffData(user) {
            if (user) {
                updateUserAuthorize({
                    id: this.currRow.id,
                    sysUserId: user.userId
                }).then(response => {
                    this.$modal.msgSuccess('关联成功');
                    this.getList();
                });

            }
        },
    },
};
</script>
