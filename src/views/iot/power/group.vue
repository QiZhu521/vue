<template>
    <div>
        <el-card style="margin-bottom: 6px">
            <el-form :model="queryParams" ref="queryForm" :inline="true" label-width="100px"
                     style="margin-bottom: -20px"
            >
                <el-form-item label="照明组名称" prop="logName">
                    <el-input v-model="queryParams.groupName" placeholder="请输入照明组名称" clearable size="small"
                              @keyup.enter.native="handleQuery"
                    />
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" icon="el-icon-search" size="mini" @click="handleQuery">{{
                            $t('search')
                        }}
                    </el-button>
                    <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">{{
                            $t('reset')
                        }}
                    </el-button>
                </el-form-item>
            </el-form>
        </el-card>
        <el-card style="margin-bottom: 6px">
            <el-row :gutter="10" class="mb8">
                <el-col :span="1.5">
                    <el-button type="primary" plain icon="el-icon-plus" size="mini" @click="handleAdd"
                               v-hasPermi="['iot:log:add']"
                    >{{ $t('add') }}
                    </el-button>
                </el-col>
            </el-row>
            <el-table :border="false" v-loading="loading" :data="powerGroupList" border>
                <el-table-column label="ID" align="center" prop="id"/>
                <el-table-column label="照明组名称" align="center" prop="groupName"/>
                <el-table-column label="排序" align="center" prop="sort"/>
                <el-table-column label="创建时间" align="center" prop="createTime" width="180">
                    <template slot-scope="scope">
                        <span>{{ parseTime(scope.row.createTime, '{y}-{m}-{d}') }}</span>
                    </template>
                </el-table-column>
                <el-table-column label="备注" align="center" prop="remark"/>
                <el-table-column label="操作" align="center" class-name="small-padding fixed-width" width="470">
                    <template slot-scope="scope">
                        <el-button size="small" type="info" style="padding: 5px" icon="el-icon-edit"
                                   @click="handelUpdate(scope.row)" v-hasPermi="['iot:log:edit']"
                        >编辑配电组
                        </el-button>
                        <el-button size="small" type="success" style="padding: 5px" icon="el-icon-plus"
                                   @click="handelSelect(scope.row)" v-hasPermi="['iot:log:edit']"
                        >添加配电设备
                        </el-button>
                        <el-button size="small" type="primary" style="padding: 5px" icon="el-icon-view"
                                   @click="handelView(scope.row)" v-hasPermi="['iot:log:edit']"
                        >查看组设备
                        </el-button>
                        <el-button size="small" type="warning" style="padding: 5px" icon="el-icon-set-up"
                                   @click="handelLine(scope.row)" v-hasPermi="['iot:log:edit']"
                        >查看线路图
                        </el-button>
                        <el-button size="small" type="danger" style="padding: 5px" icon="el-icon-delete"
                                   @click="handelDelete(scope.row)" v-hasPermi="['iot:log:edit']"
                        >删除
                        </el-button>
                    </template>
                </el-table-column>
            </el-table>
            <pagination v-show="total > 0" :total="total" :page.sync="queryParams.pageNum"
                        :limit.sync="queryParams.pageSize" @pagination="getList"
            />
            <el-dialog :title="title" :visible.sync="open" width="500px" append-to-body>
                <el-form ref="form" :model="form" :rules="rules" label-width="100px">
                    <el-form-item label="照明组名称" prop="groupName">
                        <el-input v-model="form.groupName" placeholder="请输入照明组名称"/>
                    </el-form-item>
                    <el-form-item label="排序" prop="sort">
                        <el-input-number :min="0" v-model="form.sort" placeholder="请输入排序"/>
                    </el-form-item>
                    <el-form-item label="备注" prop="remark">
                        <el-input v-model="form.remark" placeholder="请输入照明组名称"/>
                    </el-form-item>
                </el-form>
                <div slot="footer" class="dialog-footer">
                    <el-button type="primary" @click="submitForm">确 定</el-button>
                    <el-button @click="cancel">取 消</el-button>
                </div>
            </el-dialog>
            <el-dialog :title="groupTitle" :visible.sync="groupOpen" width="700px" append-to-body>
                <el-table :border="false" v-loading="groupLoading" :data="deviceList" height="400">
                    <el-table-column label="设备名称" align="center" prop="deviceName"/>
                    <el-table-column label="设备编号" align="center" prop="serialNumber"/>
                    <el-table-column label="操作" align="center" class-name="small-padding fixed-width" width="250">
                        <template slot-scope="scope">
                            <el-button size="small" type="success" style="padding: 5px" icon="el-icon-plus"
                                       @click="addDevice(scope.row)" v-hasPermi="['iot:log:edit']"
                            >添加
                            </el-button>
                        </template>
                    </el-table-column>
                </el-table>
            </el-dialog>
            <el-dialog :title="viewTitle" :visible.sync="viewOpen" width="700px" append-to-body>
                <el-table :border="false" v-loading="viewLoading" :data="viewList" height="400">
                    <el-table-column label="设备名称" align="center" prop="deviceName"/>
                    <el-table-column label="设备编号" align="center" prop="serialNumber"/>
                    <el-table-column label="操作" align="center" class-name="small-padding fixed-width" width="250">
                        <template slot-scope="scope">
                            <el-button size="small" type="danger" style="padding: 5px" icon="el-icon-delete"
                                       @click="updateDevice(scope.row)" v-hasPermi="['iot:log:view']"
                                       v-if="scope.row.isMaster !== 1"
                            >设为总开
                            </el-button>
                            <el-button size="small" type="danger" style="padding: 5px" icon="el-icon-delete"
                                       @click="deleteDevice(scope.row)" v-hasPermi="['iot:log:edit']"
                            >删除
                            </el-button>
                        </template>
                    </el-table-column>
                </el-table>
            </el-dialog>
        </el-card>
    </div>
</template>
<script>
import {
    addDeviceInGroup,
    addPowerGroup,
    deleteDeviceInGroup,
    deletePowerGroup,
    getDeviceList,
    getPowerGroupList,
    getViewList,
    updatePowerGroup,
    updateDeviceInGroupMaster
} from '@/api/iot/powerGroup';
import { parseTime } from '../../../utils/yanfan';

export default {
    data() {
        return {
            queryParams: {
                pageNum: 1,
                pageSize: 10,
                groupName: null,
            },
            loading: false,
            powerGroupList: [],
            total: 0,
            open: false,
            title: null,
            form: {
                id: null,
                groupName: null,
                sort: null,
            },
            rules: {
                groupName: [
                    {
                        required: true,
                        message: '组名称不能为空',
                        trigger: 'blur',
                    },
                ],
                sort: [
                    {
                        required: true,
                        message: '排序不能为空',
                        trigger: 'blur',
                    },
                ],
            },
            groupTitle: null,
            viewTitle: null,
            groupOpen: false,
            viewOpen: false,
            groupLoading: false,
            viewLoading: false,
            deviceList: [],
            viewList: [],
            currentGroupId: null,
        };
    },
    methods: {
        parseTime,
        handleQuery() {
            this.loading = true;
            getPowerGroupList().then(response => {
                console.log(response.rows);
                this.powerGroupList = response.rows;
                this.total = response.total;
                this.loading = false;
            });
        },
        resetQuery() {
            this.resetForm('queryForm');
            this.handleQuery();
        },
        handleAdd() {
            this.open = true;
            this.title = '新增配电组';
        },
        handelUpdate(row) {
            this.open = true;
            this.title = '修改配电组';
            this.form = row;

        },
        submitForm() {
            this.$refs['form'].validate((valid) => {
                if (valid) {
                    if (this.form.id != null) {
                        updatePowerGroup(this.form).then(response => {
                            this.$modal.msgSuccess('修改成功');
                            this.open = false;
                            this.getList();
                        });
                    } else {
                        addPowerGroup(this.form).then((response) => {
                            this.$modal.msgSuccess('新增成功');
                            this.open = false;
                            this.getList();
                        });
                    }
                }
            });
            this.reset();
        },
        cancel() {
            this.open = false;
            this.reset();
        },
        reset() {
            this.form = {
                id: null,
                groupName: null,
                sort: null,
            };
            this.resetForm('form');
        },
        handelSelect(row) {
            this.groupOpen = true;
            this.groupTitle = '分配设备';
            this.groupLoading = true;
            this.currentGroupId = row.id;
            getDeviceList(row.id).then(response => {
                this.deviceList = response.rows;
                this.groupLoading = false;
            });
        },
        handelView(row) {
            this.viewOpen = true;
            this.viewTitle = '配电设备';
            this.currentGroupId = row.id;
            getViewList(row.id).then(response => {
                this.viewList = response;
            });
        },
        handelLine(row) {
            let groupId = 0;
            if (row != null) {
                groupId = row.id;
            }
            this.$router.push({
                path: '/iotdev/power/powerLine',
                query: {
                    groupId: groupId,
                },
            });
        },
        handelDelete(row) {
            deletePowerGroup(row.id).then(response => {
                this.getList();
            });
        },
        addDevice(row) {
            this.groupLoading = true;
            addDeviceInGroup({ groupId: this.currentGroupId, deviceId: row.deviceId }).then(response => {
                getDeviceList(this.currentGroupId).then(response => {
                    this.deviceList = response.rows;
                    this.groupLoading = false;
                });
            });
        },
        updateDevice(row) {
            this.viewLoading = true;
            updateDeviceInGroupMaster({ groupId: this.currentGroupId, deviceId: row.deviceId }).then(response => {
                this.viewLoading = false;
                this.viewOpen = false;
            });
        },
        deleteDevice(row) {
            this.viewLoading = true;
            deleteDeviceInGroup({ id: row.id, groupId: this.currentGroupId, deviceId: row.deviceId }).then(response => {
                getViewList(this.currentGroupId).then(response => {
                    this.viewList = response.rows;
                    this.viewLoading = false;
                });
            });
        },
        getList() {
            this.loading = true;
            getPowerGroupList().then(response => {
                console.log(response.rows);
                this.powerGroupList = response.rows;
                this.total = response.total;
                this.loading = false;
            });
        },
    },
    mounted() {
        this.getList();
    },
};
</script>

