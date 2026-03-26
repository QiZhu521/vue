<template>
    <div>
        <el-card style="margin-bottom: 6px">
            <el-form :model="queryParams" ref="queryForm" :inline="true" label-width="100px"
                     style="margin-bottom: -20px"
            >
                <el-form-item label="网关名称" prop="logName">
                    <el-input v-model="queryParams.gatewayName" placeholder="请输入网关名称" clearable size="small"
                              @keyup.enter.native="handleQuery"
                    />
                </el-form-item>
                <el-form-item label="网关编号" prop="logName">
                    <el-input v-model="queryParams.gatewayCode" placeholder="请输入网关编号" clearable size="small"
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
                               v-hasPermi="['iot:gateway:add']"
                    >{{ $t('add') }}
                    </el-button>
                </el-col>
            </el-row>
            <el-table :border="false" v-loading="loading" :data="gatewayList" border>
<!--                <el-table-column label="ID" align="center" prop="id"/>-->
                <el-table-column type="index" label="序号" />
                <el-table-column label="网关编号" align="center" prop="gatewayCode"/>
                <el-table-column label="网关名称" align="center" prop="gatewayName"/>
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
                                   @click="handelUpdate(scope.row)" v-hasPermi="['iot:gateway:edit']"
                        >编辑网关
                        </el-button>
                        <el-button size="small" type="success" style="padding: 5px" icon="el-icon-plus"
                                   @click="handelSelect(scope.row)" v-hasPermi="['iot:gateway:edit']"
                        >绑定设备
                        </el-button>
                        <el-button size="small" type="primary" style="padding: 5px" icon="el-icon-view"
                                   @click="handelView(scope.row)" v-hasPermi="['iot:gateway:edit']"
                        >查看设备
                        </el-button>
                        <el-button size="small" type="danger" style="padding: 5px" icon="el-icon-delete"
                                   @click="handelDelete(scope.row)" v-hasPermi="['iot:gateway:edit']"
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
                    <el-form-item label="网关名称" prop="gatewayName">
                        <el-input v-model="form.gatewayName" placeholder="请输入网关名称"/>
                    </el-form-item>
                    <el-form-item label="网关编号" prop="gatewayCode">
                        <el-input v-model="form.gatewayCode" placeholder="请输入网关编号"/>
                    </el-form-item>
                    <el-form-item label="备注" prop="remark">
                        <el-input v-model="form.remark" placeholder="请输入备注信息"/>
                    </el-form-item>
                    <el-form-item label="排序" prop="sort">
                        <el-input-number :min="0" v-model="form.sort" placeholder="请输入排序"/>
                    </el-form-item>
                </el-form>
                <div slot="footer" class="dialog-footer">
                    <el-button type="primary" @click="submitForm">确 定</el-button>
                    <el-button @click="cancel">取 消</el-button>
                </div>
            </el-dialog>
            <el-dialog :title="groupTitle" :visible.sync="groupOpen" width="700px" append-to-body>
                <!-- 查询条件区域 -->
                <div style="padding: 10px 20px; border-bottom: 1px solid #eee; display: flex; align-items: center; gap: 10px;">
                    <el-input
                        v-model="deviceName"
                        placeholder="请输入设备名称"
                        clearable
                        style="width: 250px;"
                        @keyup.enter.native="gatewayDeviceSelect(false,deviceName)"
                    />
                    <el-button
                        type="primary"
                        icon="el-icon-search"
                        @click="gatewayDeviceSelect(false,deviceName)"
                    >
                        查询
                    </el-button>
                </div>

                <el-table :border="false" v-loading="groupLoading" :data="deviceList" height="400">
                    <el-table-column label="设备名称" align="center" prop="deviceName"/>
                    <el-table-column label="设备编号" align="center" prop="serialNumber"/>
                    <el-table-column label="操作" align="center" class-name="small-padding fixed-width" width="250">
                        <template slot-scope="scope">
                            <el-button
                                size="small"
                                type="success"
                                style="padding: 5px"
                                icon="el-icon-plus"
                                @click="addDevice(scope.row)"
                                v-hasPermi="['iot:gateway:edit']"
                            >
                                添加
                            </el-button>
                        </template>
                    </el-table-column>
                </el-table>
            </el-dialog>
            <el-dialog :title="viewTitle" :visible.sync="viewOpen" width="700px" append-to-body>
                <div style="padding: 10px 20px; border-bottom: 1px solid #eee; display: flex; align-items: center; gap: 10px;">
                    <el-input
                        v-model="deviceName"
                        placeholder="请输入设备名称"
                        clearable
                        style="width: 250px;"
                        @keyup.enter.native="gatewayDeviceSelect(true,deviceName)"
                    />
                    <el-button
                        type="primary"
                        icon="el-icon-search"
                        @click="gatewayDeviceSelect(true,deviceName)"
                    >
                        查询
                    </el-button>
                </div>

                <el-table :border="false" v-loading="viewLoading" :data="viewList" height="400">
                    <el-table-column label="设备名称" align="center" prop="deviceName"/>
                    <el-table-column label="设备编号" align="center" prop="serialNumber"/>
                    <el-table-column label="操作" align="center" class-name="small-padding fixed-width" width="250">
                        <template slot-scope="scope">
                            <el-button size="small" type="danger" style="padding: 5px" icon="el-icon-delete"
                                       @click="deleteDevice(scope.row)" v-hasPermi="['iot:gateway:edit']"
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
    addGatewayDevice,
    addIotGateway,
    deleteDeviceInGateway,
    deleteGateway,
    getDeviceList,
    getGatewayList,
    getGatewayDeviceList,
    updateIotGateway,
} from '@/api/iot/gateway';
import { parseTime } from '../../../utils/yanfan';

export default {
    data() {
        return {
            queryParams: {
                pageNum: 1,
                pageSize: 10,
                gatewayName: null,
                gatewayCode: null,
            },
            loading: false,
            gatewayList: [],
            total: 0,
            open: false,
            title: null,
            form: {
                id: null,
                gatewayName: null,
                gatewayCode: null,
                sort: null,
            },
            rules: {
                gatewayName: [
                    {
                        required: true,
                        message: '网关名称不能为空',
                        trigger: 'blur',
                    },
                ],
                gatewayCode: [
                    {
                        required: true,
                        message: '网关编号不能为空',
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
            deviceName: null,
        };
    },
    methods: {
        parseTime,
        handleQuery() {
            this.loading = true;
            getGatewayList(this.queryParams).then(response => {
                console.log(response.rows);
                this.gatewayList = response.rows;
                this.total = response.total;
                this.loading = false;
            });
        },
        resetQuery() {
            this.resetForm('queryForm');
            this.queryParams.pageNum=1;
            this.queryParams.pageSize=1;
            this.queryParams.gatewayName= null;
            this.queryParams.gatewayCode=null;
            this.handleQuery();
        },
        handleAdd() {
            this.open = true;
            this.title = '新增网关';
        },
        handelUpdate(row) {
            this.open = true;
            this.title = '修改网关';
            this.form = row;

        },
        submitForm() {
            this.$refs['form'].validate((valid) => {
                if (valid) {
                    if (this.form.id != null) {
                        updateIotGateway(this.form).then(response => {
                            this.$modal.msgSuccess('修改成功');
                            this.open = false;
                            this.getList();
                        });
                    } else {
                        addIotGateway(this.form).then((response) => {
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
                gatewayName: null,
                gatewayCode: null,
                sort: null,
            };
            this.resetForm('form');
        },
        handelSelect(row) {
            this.groupOpen = true;
            this.groupTitle = '绑定设备';
            this.groupLoading = true;
            this.currentGroupId = row.id;
            getDeviceList().then(response => {
                this.deviceList = response.data;
                this.groupLoading = false;
            });
        },
        gatewayDeviceSelect(isSelect,val) {
            this.groupLoading = true; // 开启加载
            if (isSelect){
                getGatewayDeviceList({
                    gatewayId: this .currentGroupId,
                    deviceName: val
                }).then(response => {
                    this.viewList = response.data;
                });
            }else {
                getDeviceList({
                    deviceName: val
                }).then(response => {
                    this.deviceList = response.data;
                }).finally(() => {
                    this.groupLoading = false;
                });
            }

        },
        handelView(row) {
            this.viewOpen = true;
            this.viewTitle = '网关设备';
            this.currentGroupId = row.id;
            this.deviceName =null;
            getGatewayDeviceList({
                gatewayId: row.id
            }).then(response => {
                this.viewList = response.data;
            });
        },
        handelDelete(row) {
            deleteGateway(row.id).then(response => {
                this.getList();
            });
        },
        addDevice(row) {
            this.groupLoading = true;
            addGatewayDevice({ gatewayId: this.currentGroupId, deviceId: row.deviceId }).then(response => {
                getDeviceList({deviceName: this.deviceName}).then(response => {
                    this.deviceList = response.data;
                    this.groupLoading = false;
                });
            });
        },
        deleteDevice(row) {
            this.viewLoading = true;
            console.log(row)
            deleteDeviceInGateway(row.deviceId).then(response => {
                getGatewayDeviceList({gatewayId:this.currentGroupId}).then(response => {
                    this.viewList = response.data;
                    this.viewLoading = false;
                });
            });
        },
        getList() {
            this.loading = true;
            getGatewayList(this.queryParams).then(response => {
                console.log(response.rows);
                this.gatewayList = response.rows;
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
