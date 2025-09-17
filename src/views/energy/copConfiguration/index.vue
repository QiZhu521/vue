<template>
    <div style="padding: 6px">
        <el-card v-show="showSearch" style="margin-bottom: 5px">
            <el-form :model="queryParams" ref="queryForm" :inline="true" label-width="68px"
                style="margin-bottom: -20px">
                <el-form-item label="状态" prop="type">
                    <el-select v-model="queryParams.type" placeholder="请选择cop状态" clearable size="small">
                        <el-option v-for="dict in statusOptions" :key="dict.value" :label="dict.label"
                            :value="dict.value" />
                    </el-select>
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" icon="el-icon-search" size="mini">{{ $t('search')
                        }}</el-button>
                    <el-button icon="el-icon-refresh" size="mini">{{ $t('reset')
                    }}</el-button>
                </el-form-item>
                <el-form-item style="float: right"></el-form-item>
            </el-form>
        </el-card>
        <el-card class="main-card">
            <div class="card-toolbar mb8">
                <div>
                    <el-button type="primary" icon="el-icon-plus" size="mini" v-hasPermi="['iot:template:add']"
                        @click="handleAdd()">{{
                            $t('add') }}</el-button>
                </div>
            </div>
            <el-table class="base-table" :data="DeviceList" :border="false">
                <el-table-column label="编号" align="center" prop="copId" />
                <el-table-column label="设备名称" align="center" prop="deviceName1" />
                <el-table-column label="冷热量" align="center" prop="thingsValue1" />
                <el-table-column label="设备名称" align="center" prop="deviceName2" />
                <el-table-column label="用电量" align="center" prop="thingsValue2" />
                <el-table-column label="状态" align="center" prop="type">
                    <template slot-scope="scope">
                        <el-tag type="success" v-if="scope.row.type === '1'">启用</el-tag>
                        <el-tag type="info" v-if="scope.row.type === '0'">停用</el-tag>
                    </template>
                </el-table-column>
                <el-table-column label="创建时间" align="center" prop="createTime">
                    <template slot-scope="scope">
                        <span>{{ parseTime(scope.row.createTime, '{y}-{m}-{d}') }}</span>
                    </template>
                </el-table-column>
                <el-table-column label="操作" align="center">
                    <template slot-scope="scope">
                        <el-button size="small" type="primary" plain style="padding: 5px" icon="el-icon-view"
                            v-hasPermi="['energy:cop:query']" @click="handleUpdate(scope.row)">
                            {{ $t('look') }}
                        </el-button>
                        <el-button size="small" type="danger" plain style="padding: 5px" icon="el-icon-delete"
                            v-hasPermi="['energy:cop:remove']" @click="handleDelete(scope.row)">
                            {{ $t('del') }}
                        </el-button>
                    </template>
                </el-table-column>
            </el-table>
            <pagination v-show="total > 0" :total="total" :page.sync="queryParams.pageNum"
                :limit.sync="queryParams.pageSize" @pagination="" />

            <!-- 添加或修改通用物模型对话框 -->
            <el-dialog :title="title" :visible.sync="open" width="600px" append-to-body>
                <el-form ref="form" :model="form" label-width="100px">
                    <el-form-item label="1号设备名称">
                        <el-select v-model="form.serialNumber1" placeholder="请选择设备" clearable size="small"
                            style="width: 385px" @change="changeSourceEnergy1" filterable>
                            <el-option v-for="item in deviceNameOptions" :key="item.serialNumber"
                                :value="item.serialNumber" :label="item.number">{{
                                    item.number }}</el-option>
                        </el-select>
                    </el-form-item>
                    <el-form-item label="冷热量">
                        <el-select v-model="form.iotThings1" placeholder="请选择冷热量" clearable size="small"
                            style="width: 385px" @change="changeThingsValue1" filterable>
                            <el-option v-for="item in thingsValueOptions1" :key="item.id" :value="item.id"
                                :label="item.number"></el-option>
                        </el-select>
                    </el-form-item>
                    <el-form-item label="2号设备名称">
                        <el-select v-model="form.serialNumber2" placeholder="请选择设备" clearable size="small"
                            style="width: 385px" @change="changeSourceEnergy2" filterable>
                            <el-option v-for="item in deviceNameOptions" :key="item.serialNumber"
                                :value="item.serialNumber" :label="item.number">{{
                                    item.number }}</el-option>
                        </el-select>
                    </el-form-item>
                    <el-form-item label="用电量">
                        <el-select v-model="form.iotThings2" placeholder="请选择用电量" clearable size="small"
                            style="width: 385px" @change="changeThingsValue2" filterable>
                            <el-option v-for="item in thingsValueOptions2" :key="item.id" :value="item.id"
                                :label="item.number"></el-option>
                        </el-select>
                    </el-form-item>
                    <el-form-item label="cop配置状态" style="width: 385px">
                        <el-radio-group v-model="form.type">
                            <el-radio label="1">启用</el-radio>
                            <el-radio label="2">停用</el-radio>
                        </el-radio-group>
                    </el-form-item>
                    <el-form-item>
                        <el-button type="primary" @click="submitForm">新增</el-button>
                        <el-button @click="open = false">取消</el-button>
                    </el-form-item>
                </el-form>
            </el-dialog>
        </el-card>
    </div>
</template>

<style>
.specsColor {
    background-color: #fcfcfc;
}
</style>

<script>
import { addCop, listCop, updateCop, delCop, getCop } from './api/api.js'
import { listsByDeviceComboBoxCop, findIotThingsByDeviceIdCop } from '../api/energy/deviceAreaBinding.js'
export default {
    name: 'copConfiguration',
    data() {
        return {
            showSearch: true,
            queryParams: {
                pageNum: 1,
                pageSize: 10,
                type: null,
            },
            statusOptions: [
                {
                    value: '0',
                    label: '停用'
                }, {
                    value: '1',
                    label: '启用'
                }
            ],
            DeviceList: [],
            total: 0,
            title: null,
            open: false,
            form: {},
            deviceNameOptions: [],
            thingsValueOptions1: [],
            thingsValueOptions2: [],
        };
    },
    created() {
        this.getList();
        this.getlistsByDeviceComboBoxCop();
    },
    methods: {
        handleAdd() {
            this.form = {};
            this.title = 'COP配置新增';
            this.open = true;
        },

        getlistsByDeviceComboBoxCop() {
            //获取设备信息
            listsByDeviceComboBoxCop().then(response => {
                this.deviceNameOptions = response.data;
            });
        },

        changeSourceEnergy1(id) {
            let obj = this.deviceNameOptions.find((item) => {
                return item.serialNumber == id;
            });
            this.form.deviceName1 = obj.number;
            findIotThingsByDeviceIdCop({ serialNumber: id }).then((res) => {
                this.thingsValueOptions1 = res.data || [];
            });
        },

        changeSourceEnergy2(id) {
            let obj = this.deviceNameOptions.find((item) => {
                return item.serialNumber == id;
            });
            this.form.deviceName2 = obj.number;
            findIotThingsByDeviceIdCop({ serialNumber: id }).then((res) => {
                this.thingsValueOptions2 = res.data || [];
            });
        },

        changeThingsValue1(id) {
            let obj = this.thingsValueOptions1.find((item) => {
                return item.id == id;
            });
            this.form.thingsValue1 = obj.number;
        },

        changeThingsValue2(id) {
            let obj = this.thingsValueOptions2.find((item) => {
                return item.id == id;
            });
            this.form.thingsValue2 = obj.number;
        },

        getList() {
            this.loading = true;
            listCop(this.queryParams).then(response => {
                this.DeviceList = response.rows;
                this.total = response.total;
                this.loading = false;
            });
        },
        /** 提交按钮 */
        submitForm() {
            this.$refs["form"].validate(valid => {
                if (valid) {
                    if (this.form.copId != null) {
                        updateCop(this.form).then(response => {
                            this.$modal.msgSuccess("修改成功");
                            this.open = false;
                            this.getList();
                        });
                    } else {
                        addCop(this.form).then(response => {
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
            const copIds = row.copId;
            this.$modal.confirm('是否确认删除cop配置编号为"' + copIds + '"的数据项？').then(function () {
                return delCop(copIds);
            }).then(() => {
                this.getList();
                this.$modal.msgSuccess("删除成功");
            }).catch(() => { });
        },

        /** 修改按钮操作 */
        handleUpdate(row) {
            this.form = {};
            const copId = row.copId
            getCop(copId).then(response => {
                this.form = response.data;
                //
                this.open = true;
                this.title = "修改cop配置";
            });
        },
    },
};
</script>
