
<template>
    <div class="role-wrap" style="padding: 6px">
        <el-card class="main-card">
            <div class="energy_medium">
                <div class="energy_medium_left">
                    <el-input v-model="searchData.deviceName" style="margin-bottom: 5px" placeholder="请输入内容"></el-input>
                    <el-button type="primary" plain icon="el-icon-search" style="margin-bottom: 5px; width: 100%" :loading="buttonLoading" @click="searchTemplete" size="mini">查询</el-button>
                    <div class="search_content">
                        <el-tree ref="leftTree" :data="leftTreeData" node-key="id" :props="leftProps" show-checkbox highlight-current :filter-node-method="filterNode"></el-tree>
                    </div>
                </div>
                <div class="energy_medium_center">
                    <sysTable
                        :data="centerTableData"
                        :columns="centerColumns"
                        :show-pagination="true"
                        :total-page="dataTotal"
                        :page-size="searchTemData.pageSize"
                        @sizeChange="sizeChange"
                        @currentChange="currentChange"
                        @selection-change="selectChange"
                    >
                        <template #percentage="scope">
                            <div v-if="!scope.scope.row.nowType">{{ scope.scope.row.percentage }}</div>
                            <el-input v-if="scope.scope.row.nowType" v-model="scope.scope.row.percentage" placeholder="请输入内容"></el-input>
                        </template>
                        <template #operation="scope">
                            <el-button v-if="!scope.scope.row.nowType" type="text" class="ope_btn" @click="editDatas(scope.scope)">编辑</el-button>
                            <el-button v-if="scope.scope.row.nowType" type="text" class="ope_btn" @click="editData(scope.scope.row)">确认</el-button>
                            <el-button v-if="!scope.scope.row.nowType" type="text" class="ope_btn" @click="delOne(scope.scope.row)">删除</el-button>
                        </template>
                    </sysTable>
                </div>
                <div class="energy_medium_right">
                    <el-button type="primary" plain icon="el-icon-plus" style="margin-bottom: 5px; width: 100%" size="mini" :loading="buttonLoading" @click="applicationTemplate">应用</el-button>
                    <el-button type="primary" plain icon="el-icon-search" style="margin-bottom: 5px; width: 100%; margin-left: 0px" :loading="buttonLoading" size="mini" @click="searchEquipment">查询</el-button>
                    <div class="search_content">
                        <el-tree ref="rightTree" :data="rightTreeData" show-checkbox node-key="id" :props="defaultProps"></el-tree>
                    </div>
                </div>
            </div>
        </el-card>
    </div>
</template>

<script>
import Ntitle from '../components/Title';
import sysTable from '../components/SysTable';
import { getDistributionList, getDistributionLeft, addDistribution, getDistributionRight } from '../api/energy/distributionManage';
import { configurationSelect, getTemplateById, getEquipmentById, applicatConfiguration } from '../api/energy/equipmentEfficiency';
import { kMaxLength } from 'buffer';
export default {
    name: 'energyReport',
    components: {
        Ntitle,
        sysTable,
    },
    data() {
        return {
            searchData: {
                deviceName: '',
            },
            leftTreeData: [],
            rightTreeData: [],
            searchTemData: {
                pageSize: 10,
                currPage: 1,
                tempId: [],
            },
            centerColumns: [
                {
                    label: '',
                    prop: 'checkbox',
                    align: 'center',
                    type: 'selection',
                    width: 60,
                },
                {
                    label: '设备编号',
                    prop: 'serialNumber',
                    minWidth: '220',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: '设备名称',
                    prop: 'deviceName',
                    width: '180',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: '所在楼栋',
                    prop: 'buildName',
                    width: '180',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: '所属区域',
                    prop: 'workshopName',
                    width: '180',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: '能效模板',
                    prop: 'templateName',
                    width: '180',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: '修改时间',
                    prop: 'updateTime',
                    width: '180',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: '修改人',
                    prop: 'updateBy',
                    width: '180',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: '设备负责人',
                    prop: 'userName',
                    width: '110',
                    fixed: 'right',
                    align: 'center',
                },
            ],
            dataTotal: 0,
            leftProps: {
                children: 'deviceShortOutputs',
                label: 'deviceName',
            },
            defaultProps: {
                children: 'workshops',
                label: 'templateName',
            },
            centerTableData: [],
            centerCheckData: [],
            delData: '',
            addData: {},
            nowClick: null,
            checkRight: [],

            buttonLoading: false,
        };
    },
    watch: {
        searchData: {
            handler: function (val) {
                console.log(val, '33333');
                this.$refs.leftTree.filter(val.deviceName);
            },
            deep: true,
        },
    },
    mounted() {
        this.getLeftList();
        this.getRightList();
        // this.getTableList()
    },
    methods: {
        filterNode(value, data) {
            if (!value) return true;
            return data.deviceName.indexOf(value) !== -1;
        },
        getTableList(val) {
            const obj = val || [];
            getDistributionList(obj).then((res) => {
                this.centerTableData = res.data || [];
                this.centerTableData.map((item) => {
                    item.nowType = false;
                });
                console.log(this.centerTableData, '3333333222');
            });
        },
        getLeftList() {
            getDistributionLeft(this.searchData).then((res) => {
                this.leftTreeData = res.data;
            });
        },
        getRightList() {
            configurationSelect().then((res) => {
                res.data.map((item) => {
                    item.workshops = null;
                });
                this.rightTreeData = res.data;
            });
        },
        editDatas(val) {
            val.row.nowType = true;
            this.$set(this.centerTableData, val.$index, val.row);
        },
        searchTemplete() {
            const arr = this.$refs.leftTree.getCheckedNodes();
            if (arr.length == 0) {
                this.$message.warning(`请选择至少一个设备`);
                return;
            }
            this.$refs.rightTree.setCheckedNodes([]);
            var temId = [];
            arr.map((item, index) => {
                if (item.deviceShortOutputs) {
                    arr.splice(index, 1);
                }
            });
            arr.map((item) => {
                temId.push(item.deviceId);
            });
            this.searchTemData.currPage = 1;
            this.searchTemData.tempId = temId;
            this.getTemplateById(this.searchTemData);
        },
        getTemplateById(val) {
            getTemplateById(val).then((res) => {
                this.centerTableData = res.data.list || [];
                this.dataTotal = res.data.total;
            });
        },
        searchEquipment() {
            const arr = this.$refs.rightTree.getCheckedNodes();
            if (arr.length == 0) {
                this.$message.warning(`请选择至少一个模板`);
                return;
            }
            this.$refs.leftTree.setCheckedNodes([]);
            console.log(arr, '3333');
            var temId = [];
            arr.map((item) => {
                temId.push(item.id);
            });
            this.searchTemData.currPage = 1;
            this.searchTemData.tempId = temId;
            this.getEquipmentById(this.searchTemData);
        },
        getEquipmentById(val) {
            getEquipmentById(val).then((res) => {
                this.centerTableData = res.data.list || [];
                this.dataTotal = res.data.total;
            });
        },
        applicationTemplate() {
            const arrList = this.$refs.rightTree.getCheckedNodes();
            if (this.centerCheckData.length == 0) {
                this.$message.warning(`请选择至少选择表格中的一条数据`);
                return;
            } else if (arrList.length != 1) {
                this.$message.warning(`应用时最多选择一个模板`);
                return;
            }
            const obj = {
                tempId: '',
                deviceId: [],
            };
            const arr = this.$refs.rightTree.getCheckedNodes();
            arr.map((item) => {
                obj.tempId = item.id;
            });
            this.centerCheckData.map((item) => {
                obj.deviceId.push(item.deviceId);
            });
            applicatConfiguration(obj).then((res) => {
                this.searchTemplete();
            });
        },
        selectChange(val) {
            this.centerCheckData = val;
        },
        sizeChange(val) {
            this.searchTemData.pageSize = val;
            this.getTemplateById(this.searchTemData);
        },
        currentChange(val) {
            this.searchTemData.currPage = val;
            this.getTemplateById(this.searchTemData);
        },
    },
};
</script>

<style lang="scss" scoped>
.common_page {
    height: 100%;
    width: 100%;
}
.main_content {
    width: 100%;
    height: 100%;
    background: #fff;
    padding: 20px;
    .main_content_head {
        margin-bottom: 30px;
    }
}
.energy_medium {
    width: 100%;
    height: 100%;
    display: flex;
    .energy_medium_left {
        // width: 300px;
        width: 17%;
        height: 100%;
        .search_content {
            width: 100%;
            height: calc(100% - 41px);
            border: 1px solid rgba(217, 217, 217, 1);
            border-radius: 4px;
            color: #000;
            font-size: 12px;
            box-shadow: 0px 0px 4px rgba(217, 217, 217, 1);
            padding: 10px;
            overflow: auto;
            padding-bottom: 20px;
        }
    }
    .energy_medium_center {
        // width: calc(100% - 550px);
        width: 67%;
        margin: 0px 10px;
    }
    .energy_medium_right {
        // width: 250px;
        width: 14.5%;
        height: 100%;
        .search_content {
            width: 100%;
            height: calc(100% - 33px);
            // height: 100%;
            border: 1px solid rgba(217, 217, 217, 1);
            border-radius: 4px;
            color: #000;
            font-size: 12px;
            box-shadow: 0px 0px 4px rgba(217, 217, 217, 1);
        }
    }
}
</style>
