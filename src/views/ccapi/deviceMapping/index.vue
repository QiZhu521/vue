<template>
    <div class="app-container">
        <el-card>
            <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch" label-width="68px">
                <el-form-item label="用于设备上报数据" prop="thirdId">
                    <el-input
                        v-model="queryParams.thirdId"
                        placeholder="请输入用于设备上报数据"
                        clearable
                        @keyup.enter.native="handleQuery"
                    />
                </el-form-item>
                <el-form-item label="设备ID" prop="deviceId">
                    <el-input
                        v-model="queryParams.deviceId"
                        placeholder="请输入设备ID"
                        clearable
                        @keyup.enter.native="handleQuery"
                    />
                </el-form-item>
                <el-form-item label="用户ID" prop="userId">
                    <el-input
                        v-model="queryParams.userId"
                        placeholder="请输入用户ID"
                        clearable
                        @keyup.enter.native="handleQuery"
                    />
                </el-form-item>
                <el-form-item label="clientId" prop="clientId">
                    <el-input
                        v-model="queryParams.clientId"
                        placeholder="请输入clientId"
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
                        v-hasPermi="['ccapi:deviceMapping:add']"
                    >新增</el-button>
                </el-col>
                <el-col :span="1.5">
                    <el-button
                        type="success"
                        plain
                        icon="el-icon-edit"
                        size="mini"
                        :disabled="single"
                        @click="handleUpdate"
                        v-hasPermi="['ccapi:deviceMapping:edit']"
                    >修改</el-button>
                </el-col>
                <el-col :span="1.5">
                    <el-button
                        type="danger"
                        plain
                        icon="el-icon-delete"
                        size="mini"
                        :disabled="multiple"
                        @click="handleDelete"
                        v-hasPermi="['ccapi:deviceMapping:remove']"
                    >删除</el-button>
                </el-col>
                <el-col :span="1.5">
                    <el-button
                        type="warning"
                        plain
                        icon="el-icon-download"
                        size="mini"
                        @click="handleExport"
                        v-hasPermi="['ccapi:deviceMapping:export']"
                    >导出</el-button>
                </el-col>
                <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
            </el-row>

            <el-table v-loading="loading" :data="deviceMappingList" @selection-change="handleSelectionChange">
                <el-table-column type="selection" width="55" align="center" />
                <el-table-column type="index" align="center" label="索引" />
                <el-table-column label="技能云设备ID" align="center" prop="thirdId" show-overflow-tooltip/>
<!--                <el-table-column label="设备ID" align="center" prop="deviceId" show-overflow-tooltip/>-->
                <el-table-column label="设备名称" align="center" prop="deviceName" show-overflow-tooltip/>
<!--                <el-table-column label="用户ID" align="center" prop="userId" show-overflow-tooltip/>-->
                <el-table-column label="用户" align="center" prop="userName" show-overflow-tooltip/>
                <el-table-column label="clientId" align="center" prop="clientId" />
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
                            v-hasPermi="['ccapi:deviceMapping:edit']"
                        >修改</el-button>
                        <el-button
                            size="mini"
                            type="text"
                            icon="el-icon-delete"
                            @click="handleDelete(scope.row)"
                            v-hasPermi="['ccapi:deviceMapping:remove']"
                        >删除</el-button>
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

        <!-- 添加或修改云云对接设备映射对话框 -->
        <el-dialog :title="title" :visible.sync="open" width="500px" append-to-body>
            <el-form ref="form" :model="form" :rules="rules" label-width="80px">
                <el-form-item label="用于设备上报数据" prop="thirdId">
                    <el-input v-model="form.thirdId" placeholder="请输入用于设备上报数据" />
                </el-form-item>
                <el-form-item label="设备ID" prop="deviceId">
                    <el-input v-model="form.deviceId" placeholder="请输入设备ID" />
                </el-form-item>
                <el-form-item label="用户ID" prop="userId">
                    <el-input v-model="form.userId" placeholder="请输入用户ID" />
                </el-form-item>
                <el-form-item label="clientId" prop="clientId">
                    <el-input v-model="form.clientId" placeholder="请输入clientId" />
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
import { listDeviceMapping, getDeviceMapping, delDeviceMapping, addDeviceMapping, updateDeviceMapping } from "../api/deviceMapping";

export default {
    name: "DeviceMapping",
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
            // 云云对接设备映射表格数据
            deviceMappingList: [],
            // 弹出层标题
            title: "",
            // 是否显示弹出层
            open: false,
            // 查询参数
            queryParams: {
                pageNum: 1,
                pageSize: 10,
                thirdId: null,
                deviceId: null,
                userId: null,
                thirdPartyCloud: null,
                clientId: null,
            },
            // 表单参数
            form: {},
            // 表单校验
            rules: {
                deviceId: [
                    { required: true, message: "设备ID不能为空", trigger: "blur" }
                ],
                userId: [
                    { required: true, message: "用户ID不能为空", trigger: "blur" }
                ],
                thirdPartyCloud: [
                    { required: true, message: "技能云平台不能为空", trigger: "blur" }
                ],
                clientId: [
                    { required: true, message: "clientId不能为空", trigger: "blur" }
                ],
            }
        };
    },
    created() {
        this.getList();
    },
    methods: {
        /** 查询云云对接设备映射列表 */
        getList() {
            this.loading = true;
            listDeviceMapping(this.queryParams).then(response => {
                this.deviceMappingList = response.rows;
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
                thirdId: null,
                deviceId: null,
                userId: null,
                thirdPartyCloud: null,
                clientId: null,
                createTime: null,
                updateTime: null
            };
            this.resetForm("form");
        },
        /** 搜索按钮操作 */
        handleQuery() {
            this.queryParams.pageNum = 1;
            this.getList();
        },
        /** 重置按钮操作 */
        resetQuery() {
            this.resetForm("queryForm");
            this.handleQuery();
        },
        // 多选框选中数据
        handleSelectionChange(selection) {
            this.ids = selection.map(item => item.id)
            this.single = selection.length!==1
            this.multiple = !selection.length
        },
        /** 新增按钮操作 */
        handleAdd() {
            this.reset();
            this.open = true;
            this.title = "添加云云对接设备映射";
        },
        /** 修改按钮操作 */
        handleUpdate(row) {
            this.reset();
            const id = row.id || this.ids
            getDeviceMapping(id).then(response => {
                this.form = response.data;
                this.open = true;
                this.title = "修改云云对接设备映射";
            });
        },
        /** 提交按钮 */
        submitForm() {
            this.$refs["form"].validate(valid => {
                if (valid) {
                    if (this.form.id != null) {
                        updateDeviceMapping(this.form).then(response => {
                            this.$modal.msgSuccess("修改成功");
                            this.open = false;
                            this.getList();
                        });
                    } else {
                        addDeviceMapping(this.form).then(response => {
                            this.$modal.msgSuccess("新增成功");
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
            this.$modal.confirm('是否确认删除云云对接设备映射编号为"' + ids + '"的数据项？').then(function() {
                return delDeviceMapping(ids);
            }).then(() => {
                this.getList();
                this.$modal.msgSuccess("删除成功");
            }).catch(() => {});
        },
        /** 导出按钮操作 */
        handleExport() {
            this.download('ccapi/deviceMapping/export', {
                ...this.queryParams
            }, `deviceMapping_${new Date().getTime()}.xlsx`)
        }
    }
};
</script>
