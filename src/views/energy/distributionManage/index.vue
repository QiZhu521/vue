<template>
    <div class="common_page">
        <el-card class="main-card" shadow="never">
            <div class="energy_medium">
                <div class="energy_medium_left">
                    <el-input v-model="searchData.deviceName" style="margin-bottom: 5px"
                        :placeholder="$t('index.category.20250324-10')"></el-input>
                    <div class="search_content">
                        <el-tree ref="leftTree" :data="leftTreeData" node-key="id" :props="leftProps" highlight-current
                            :filter-node-method="filterNode" @node-click="leftClick"></el-tree>
                    </div>
                </div>
                <div class="energy_medium_center">
                    <sysTable :data="centerTableData" :columns="centerColumns" :total-page="centerTableData.length"
                        :show-pagination="false">
                        <template #percentage="scope">
                            <div v-if="!scope.scope.row.nowType">{{ scope.scope.row.percentage }}</div>
                            <el-input v-if="scope.scope.row.nowType" v-model="scope.scope.row.percentage"
                                :placeholder="$t('index.category.20250324-10')"></el-input>
                        </template>
                        <template #operation="scope">
                            <el-button v-if="!scope.scope.row.nowType" v-hasPermi="['energy:distributionManage:edit']"
                                size="small" type="primary" plain style="padding: 5px" icon="el-icon-edit"
                                @click="editDatas(scope.scope)">
                                {{ $t('edit') }}
                            </el-button>
                            <el-button v-if="scope.scope.row.nowType" v-hasPermi="['energy:energyProcureManage:edit']"
                                size="small" type="primary" plain style="padding: 5px" icon="el-icon-check"
                                @click="editData(scope.scope.row, centerTableData)">
                                {{ $t('scada.topo.components.chart.view-chart.073848-4') }}
                            </el-button>
                            <el-button v-if="!scope.scope.row.nowType" v-hasPermi="['energy:distributionManage:remove']"
                                size="small" type="danger" plain style="padding: 5px" icon="el-icon-delete"
                                @click="delOne(scope.scope.row)">
                                {{ $t('del') }}
                            </el-button>
                        </template>
                    </sysTable>
                </div>
                <div class="energy_medium_right">
                    <el-button type="primary" plain icon="el-icon-plus" v-hasPermi="['energy:distributionManage:add']"
                        style="margin-bottom: 5px; width: 100%" size="mini" :disabled="!nowClick" @click="addOne">
                        {{ $t('add') }}
                    </el-button>
                    <div class="search_content">
                        <el-tree ref="rightTree" :data="rightTreeData" show-checkbox node-key="id" :props="defaultProps"
                            @check-change="rightCheck"></el-tree>
                    </div>
                </div>
            </div>
        </el-card>
    </div>
</template>

<script>
import Ntitle from '../components/Title';
import sysTable from '../components/SysTable';
import { getDistributionList, getDistributionLeft, addDistribution, getDistributionRight, delDistribution, editDistribution } from '../api/energy/distributionManage';
import { getEnergyynlx } from "@/views/energy/api/energy/energyMonitoring";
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
            centerColumns: [
                {
                    label: this.$t('index.energy.20250324-9'),
                    prop: 'deviceName',
                    minWidth: '120',
                    align: 'center',
                    fixed: 'left',
                    showOverflowTooltip: true,
                },
                {
                    label: this.$t('index.energy.20250324-48'),
                    prop: 'buildName',
                    width: '180',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: this.$t('index.energy.20250324-49'),
                    prop: 'shopName',
                    width: '180',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: this.$t('index.energy.20250324-50'),
                    prop: 'percentage',
                    width: '140',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: this.$t('opation'),
                    prop: 'operation',
                    width: '220',
                    fixed: 'right',
                    align: 'center',
                },
            ],
            leftProps: {
                children: 'deviceShortOutputs',
                label: 'deviceName',
            },
            defaultProps: {
                children: 'workshops',
                label: 'label',
            },
            centerTableData: [],
            delData: '',
            addData: {},
            nowClick: null,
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
        this.getTableList();
    },
    methods: {
        getList() {
            getEnergyynlx().then(rp => {
                this.DataList = rp.data;
                this.getlinks(rp.data);
            })
        },
        /* DataList:[],
         linksList:[],*/
        getlinks(data) {
            let links = [];
            let entityMap = new Map();

            // 创建实体映射
            data.forEach(entity => {
                entityMap.set(entity.id, entity);
            });

            // 构建links
            data.forEach(entity => {
                if (entity.fjid !== null) {
                    let parent = entityMap.get(entity.fjid);
                    if (parent) {
                        links.push({
                            source: parent.name,
                            target: entity.name,
                            value: 4, // 假设值
                            lineStyle: {
                                color: 'source',
                                opacity: 0.6
                            }
                        });
                    }
                }
            });
            this.linksList = links;
            console.log(this.DataList);
            console.log("links:" + this.linksList);
            this.initLineAndBarEquipment();
        },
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
                console.log(res, '左侧菜单');
                this.leftTreeData = res.data;
            });
        },
        getRightList() {
            getDistributionRight().then((res) => {
                console.log(res, '右侧菜单');
                res.data.map((item) => {
                    item.label = item.name;
                    item.workshops.map((ite) => {
                        ite.label = ite.shopName;
                    });
                });
                this.rightTreeData = res.data;
            });
        },
        delOne(val) {
            this.$confirm('此操作将永久删除, 是否继续?', '提示', {
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                type: 'warning',
            })
                .then(() => {
                    this.delData = val.id;
                    const obj = {
                        id: this.delData,
                    };
                    delDistribution(obj).then((res) => {
                        console.log(res, '删除数据');
                        if (res.code === 200) {
                            this.$message({
                                type: 'success',
                                message: '删除成功!',
                            });
                            this.getTableList(this.nowClick);
                        } else {
                            this.$message({
                                type: 'error',
                                message: '删除失败!',
                            });
                        }
                    });
                })
                .catch(() => {
                    this.$message({
                        type: 'info',
                        message: '已取消删除',
                    });
                });
            console.log(val, '3333333');
        },
        editData(val) {
            console.log('val', val);

            var num = 0;
            this.centerTableData.map((item) => {
                num = item.percentage - 0 + num;
            });
            if (num > 100) {
                this.$message({
                    type: 'error',
                    message: '总占比不能大于100',
                });
                return false;
            }
            editDistribution(val).then((res) => {
                if (res.code === 200) {
                    this.getTableList(this.nowClick);
                } else {
                    this.$message({
                        type: 'error',
                        message: '编辑失败',
                    });
                }
            });
            // const obj = JSON.parse(JSON.stringify(val))
            // obj.percentage = obj.percentage - 0
        },
        editDatas(val) {
            console.log(val, '33');
            const arrList = JSON.parse(JSON.stringify(this.centerTableData));
            arrList.map((item) => {
                item.nowType = true;
            });
            this.centerTableData = arrList;
        },
        addOne() {
            const arr = this.$refs.rightTree.getCheckedNodes();
            console.log(arr);
            this.addData = this.centerTableData[0] || {};
            this.addData.deviceId = this.nowClick[0];
            this.addData.workshopIds = [];
            arr.map((item) => {
                if (!item.workshops) {
                    this.addData.workshopIds.push(item.id);
                }
            });
            this.centerTableData.map((item) => {
                this.addData.workshopIds.push(item.workshopId);
            });
            addDistribution(this.addData).then((res) => {
                if (res.code === 200) {
                    this.getTableList(this.nowClick);
                    this.$refs.rightTree.setCheckedKeys([]);
                } else {
                    this.$message({
                        type: 'error',
                        message: '新增失败',
                    });
                }
            });
        },
        leftClick(val) {
            if (val.title) {
                return;
            }
            const arr = (val.deviceId && [val.deviceId]) || [];
            this.nowClick = arr;
            this.getTableList(arr);
        },
        rightCheck(val) { },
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

    /* background: #fff; */
    /* padding: 20px; */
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
