<template>
    <div>
        <el-card style="margin-bottom: 6px;text-align: center">
            <!-- 修正ype为type，flex布局保持不变 -->
            <el-row type="flex" :gutter="30" style="flex-wrap: wrap">
                <!-- 照明设备总数 -->
                <el-col :span="8">
                    <el-card shadow="hover" class="stat-card">
                        <!--                        <el-icon name="sunny" class="stat-icon"></el-icon>-->
                        <div class="stat-label">配电设备总数</div>
                        <!-- 动态绑定总数，空值兜底显示0 -->
                        <div class="device-num">{{ deviceNum.deviceNum || 0 }}</div>
                    </el-card>
                </el-col>
                <!-- 在线数 -->
                <el-col :span="8">
                    <el-card shadow="hover" class="stat-card">
                        <!--                        <el-icon name="connection" class="stat-icon online-icon"></el-icon>-->
                        <div class="stat-label">在线数</div>
                        <!-- 动态绑定在线数，空值兜底显示0 -->
                        <div class="device-onlineNum">{{ deviceNum.onlineNum || 0 }}</div>
                    </el-card>
                </el-col>
                <!-- 离线数 -->
                <el-col :span="8">
                    <el-card shadow="hover" class="stat-card">
                        <!--                        <el-icon name="disconnect" class="stat-icon offline-icon"></el-icon>-->
                        <div class="stat-label">离线数</div>
                        <!-- 动态绑定离线数，空值兜底显示0 -->
                        <div class="device-underlineNum">{{ deviceNum.underlineNum || 0 }}</div>
                    </el-card>
                </el-col>
            </el-row>
        </el-card>
        <el-card style="margin-bottom: 6px">
            <el-collapse v-model="activeNames" @change="handleChange" accordion="ture">
                <el-collapse-item v-for="item in list" :key="item" :title="item.groupName" :name="item.id">
                    <el-table class="base-table" v-loading="loading" :data="deviceList" :border="false">
                        <el-table-column label="设备名称" prop="deviceName" min-width="200"/>
                        <el-table-column label="设备编号" align="center" prop="serialNumber"
                                         min-width="150"/>
                        <el-table-column label="所属产品" align="center" prop="productName"
                                         min-width="160"/>
                        <el-table-column label="功能" align="center" min-width="300">
                            <template slot-scope="scope">
                                <el-descriptions :column="1" style="min-width: 300px ">
                                    <el-descriptions-item v-for="(item, index) in scope.row.thingsModels" :key="index">
                                        <template slot="label">
                                            <i class="el-icon-open"></i>
                                            {{ item.name }}
                                        </template>
                                        <div v-if="item.datatype.type == 'bool'">
                                            <el-switch
                                                v-model="item.shadow"
                                                active-text=""
                                                inactive-text=""
                                                :active-value="1"
                                                :inactive-value="0"
                                                style="min-width: 100px"
                                                @change="mqttPublish(scope.row, item)"
                                            />
                                        </div>
                                        <div v-if="item.datatype.type == 'integer'">
                                            <div style="width: 80%; float: left">
                                                <el-slider
                                                    v-model="item.shadow"
                                                    :min="item.datatype.min"
                                                    :max="item.datatype.max"
                                                    :format-tooltip="(x) => x + ' ' + item.datatype.unit"
                                                    :step="item.datatype.step"
                                                    style="width: 175px;"
                                                ></el-slider>
                                            </div>
                                            <div style="width: 20%; float: left">
                                                <el-button
                                                    icon="el-icon-s-promotion"
                                                    type="info"
                                                    :title="$t('device.running-status.866086-6')"
                                                    style="font-size: 16px; padding: 1px 8px; margin: 4px 0 0 10px; border-radius: 3px; background: #1890ff;"
                                                    @click="mqttPublish(scope.row, item)"
                                                ></el-button>
                                            </div>
                                        </div>
                                    </el-descriptions-item>
                                </el-descriptions>
                            </template>
                        </el-table-column>
                        <el-table-column label="状态" align="center" prop="status" width="80">
                            <template slot-scope="scope">
                                <dict-tag :options="dict.type.iot_device_status" :value="scope.row.status"
                                          size="small"/>
                            </template>
                        </el-table-column>
                        <el-table-column :label="$t('device.device-sub.299018-11')" align="center" prop="createTime"
                                         width="100">
                            <template slot-scope="scope">
                                <span>{{ parseTime(scope.row.createTime, '{y}-{m}-{d}') }}</span>
                            </template>
                        </el-table-column>
                    </el-table>
                </el-collapse-item>
            </el-collapse>

        </el-card>
    </div>
</template>
<script>

import { getDeviceNumber } from '@/api/iot/lightGroup';
import {  getPowerGroupList, getViewList } from '@/api/iot/powerGroup';
import { serviceInvoke } from '@/api/iot/runstatus';

export default {
    dicts: ['iot_device_status', 'iot_is_enable', 'iot_location_way', 'iot_transport_type'],
    data() {
        return {
            activeNames: null,
            deviceNum: {
                deviceNum: 0,
                onlineNum: 0,
                underlineNum: 0
            },
            list: [],
            deviceList: [],
            loading : false
        };
    },


    methods: {
        handleChange(val) {
            console.log(val);
            if (val !== ''){
                this.getDeviceList(val);
                this.getDeviceNumber(val);
            }else {
                this.getDeviceNumber();
            }
        },
        // 查询配电组列表
        getDeviceNumber(val) {
            const data = {
                id: 4,
                lightGroupId: val,
            };
            getDeviceNumber(data).then(response => {
                this.deviceNum = response.data;
            })
        },
        // 查询配电组列表
        getGroupList() {
            getPowerGroupList(this.queryParams).then(response => {
                this.list = response.rows;
                this.activeNames = this.list[0].id;
                this.getDeviceList(this.activeNames);
                this.getDeviceNumber(this.activeNames);
            })
        },
        getDeviceList(groupId) {
            this.loading = true;
            getViewList(groupId).then(response => {
                this.deviceList = response.rows.map(row => {
                    const updatedModels = row.thingsModels.map(model => {
                        // 打印当前model的value值（关键新增代码）
                        return ({
                            ...model,
                            shadow: parseInt(model.value, 10)
                        });
                    });
                    console.log("updatedModels:  ",updatedModels)
                    const newRow = {
                        ...row,
                        thingsModels: updatedModels
                    };
                    // 打印新行的 thingsModels，确认此时值正确
                    console.log("新行的thingsModels: ", newRow.thingsModels);
                    return newRow;
                });
                this.loading = false;
            })
        },
        mqttPublish(device, model) {
            const command = {};
            console.log(device)
            command[model.id] = model.shadow;
            const data = {
                serialNumber: device.serialNumber,
                strings: this.strings,
                productId: device.productId,
                remoteCommand: command,
                identifier: model.id,
                modelName: model.name,
                isShadow: device.status != 3,
                type: model.type,
            };
            serviceInvoke(data).then((response) => {
                if (response.code === 200) {
                    this.$message({
                        type: 'success',
                        message: this.$t('device.running-status.866086-25'),
                    });
                }
            });
        },
    },
    mounted() {
        this.getGroupList();
    }
}
</script>
<style scoped lang="scss">
.device-num{
    font-size: 35px;
    color: #0782D8;
}

.device-onlineNum{
    font-size: 35px;
    color: #03DB6C;
}
.device-underlineNum{
    font-size: 35px;
    color: red;
}
</style>
