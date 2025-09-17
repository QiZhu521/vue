<template>
    <div class="role-wrap" style="padding: 6px">
        <el-card class="main-card">
            <el-form :model="searchData" ref="queryForm" :inline="true" label-width="68px" style="margin-bottom: -20px">
                <el-form-item label="模板编号" prop="templateNumber">
                    <el-input placeholder="请输入内容" v-model="searchData.number"></el-input>
                </el-form-item>
                <el-form-item label="模板名称" prop="templateNumber">
                    <el-input placeholder="请输入内容" v-model="searchData.name"></el-input>
                </el-form-item>
                <el-form-item label="" prop="templateNumber">
                    <el-button v-hasPermi="['energy:energyEfficiencyTemplate:query']" type="primary"
                        icon="el-icon-search" size="mini" @click="getUnitPriceSetRecord">{{ $t('search')
                        }}</el-button>
                </el-form-item>
            </el-form>
        </el-card>
        <el-card class="main-card">
            <div class="card-toolbar mb20" style="margin-top: 20px">
                <el-button v-hasPermi="['energy:energyEfficiencyTemplate:add']" type="primary" icon="el-icon-plus"
                    @click="addDialog" size="mini">{{ $t('add') }}</el-button>
                <el-tooltip class="item" effect="dark" content="重置" placement="top">
                    <el-button size="mini" circle icon="el-icon-refresh"
                        v-hasPermi="['energy:energyEfficiencyTemplate:query']" @click="resetQuery" />
                </el-tooltip>
            </div>
            <div class="main_content_bottom">
                <sysTable :data="tableData" :columns="tableColumns" :curr-page="searchData.currPage"
                    :total-page="dataTotal" :page-size="searchData.pageSize" @sizeChange="sizeChange"
                    @currentChange="currentChange">
                    <template #equipmentList="scope">
                        <div @click="toOther(scope.scope.row)">列表</div>
                    </template>
                    <template #operation="scope">
                        <el-button v-hasPermi="['energy:energyEfficiencyTemplate:edit']" size="small" type="primary"
                            plain style="padding: 5px" icon="el-icon-edit"
                            @click="editDialog(scope.scope.row)">编辑</el-button>
                        <el-button v-hasPermi="['energy:energyEfficiencyTemplate:remove']" size="small" type="danger"
                            plain style="padding: 5px" icon="el-icon-delete"
                            @click="delOne(scope.scope.row)">删除</el-button>
                    </template>
                </sysTable>
            </div>
        </el-card>

        <!-- 添加或修改采购数据对话框 -->
        <el-dialog :title="title" :visible.sync="open" @close="cancel" width="800px" append-to-body>
            <el-form ref="ruleForm" :model="formData" :rules="forDataRule" label-width="100px">
                <el-row>
                    <el-col :span="12">
                        <el-form-item label="模板名称" prop="templateName">
                            <el-input v-model="formData.templateName" placeholder="请输入模板名称" style="width: 265px" />
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="12">
                        <el-form-item label="模板公式" prop="formula">
                            <el-input v-model="formData.formula" :autosize="{ minRows: 2, maxRows: 4 }" type="textarea"
                                placeholder="请输入模板公式" style="width: 265px" />
                        </el-form-item>
                    </el-col>
                </el-row>
            </el-form>

            <div slot="footer" class="dialog-footer">
                <el-button type="primary" @click="submitForm">确 定</el-button>
                <el-button @click="cancel">取 消</el-button>
            </div>
        </el-dialog>
    </div>
</template>

<script>
import sysTable from '../components/SysTable';
import { findEnergyTemplate, updateEnergyTemplate, delEnergyTemplate, addEnergyTemplate } from '../api/energy/energyEfficiencyTemplate';
export default {
    name: 'energyCostsSet',
    components: {
        sysTable,
    },
    data() {
        return {
            searchData: {
                currPage: 1,
                pageSize: 10,
                number: '',
                name: '',
            },
            tableData: [],
            dataTotal: 0,
            tableColumns: [
                {
                    label: '模板编号',
                    prop: 'templateNumber',
                    minWidth: '120',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: '模板名称',
                    prop: 'templateName',
                    minWidth: '180',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: '公式',
                    prop: 'formula',
                    minWidth: '180',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: '设备列表',
                    prop: 'equipmentList',
                    minWidth: '80',
                    align: 'center',
                    showOverflowTooltip: true,
                },
                {
                    label: '操作',
                    prop: 'operation',
                    minWidth: '90',
                    fixed: 'right',
                    align: 'center',
                },
            ],
            falling: require('../images/falling.png'),
            rising: require('../images/rising.png'),
            title: '新增',
            open: false,
            formData: {
                formula: '',
                templateName: '',
                typeName: '',
                typeGrade: '',
                type: '',
                settingDate: '',
                lastModifiedDate: '',
                id: '',
                createdDate: '',
                createdBy: '',
            },
            forDataRule: {
                templateName: [{ required: true, message: '请输入模板名称', trigger: 'blur' }],
                formula: [{ required: true, message: '请输入模板公式', trigger: 'blur' }],
            },
        };
    },
    mounted() {
        this.getUnitPriceSetRecord();
    },
    methods: {
        resetQuery() {
            this.searchData = {
                currPage: 1,
                pageSize: 10,
                number: '',
                name: '',
            };
            this.getUnitPriceSetRecord();
        },
        getUnitPriceSetRecord() {
            findEnergyTemplate(this.searchData).then((response) => {
                const res = response.data;
                console.log(res, '3333');
                this.tableData = res.list || [];
                this.dataTotal = res.total;
            });
        },
        submitForm() {
            this.$refs['ruleForm'].validate((valid) => {
                if (valid) {
                    if (this.title === '新增') {
                        addEnergyTemplate(this.formData).then((res) => {
                            if (res.code === 200) {
                                this.$message.success('新增成功');
                                this.getUnitPriceSetRecord();
                                this.cancel();
                            } else {
                                this.$message.error(res.msg);
                            }
                        });
                    } else {
                        updateEnergyTemplate(this.formData).then((res) => {
                            console.log(res, '编辑结果');
                            if (res.code === 200) {
                                this.$message.success('编辑成功');
                                this.getUnitPriceSetRecord();
                                this.cancel();
                            } else {
                                this.$message.error(res.msg);
                            }
                        });
                    }
                }
            });
        },
        cancel() {
            this.open = false;
            this.formData = {
                formula: '',
                templateName: '',
                typeName: '',
                typeGrade: '',
                type: '',
                settingDate: '',
                lastModifiedDate: '',
                id: '',
                createdDate: '',
                createdBy: '',
            };
        },
        delOne(val) {
            this.$confirm('此操作将永久删除该条数据, 是否继续?', '提示', {
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                type: 'warning',
            })
                .then(() => {
                    const obj = {
                        templateId: val.id,
                    };
                    delEnergyTemplate(obj).then((res) => {
                        if (res.code == 200) {
                            this.$message.success('删除成功');
                            this.getUnitPriceSetRecord();
                        } else {
                            this.$message.error('删除失败');
                        }
                    });
                })
                .catch(() => {
                    this.$message({
                        type: 'info',
                        message: '已取消删除',
                    });
                });
        },
        addDialog() {
            this.title = '新增';
            this.open = true;
        },
        editDialog(val) {
            console.log(val, '33333');
            this.title = '编辑';
            this.formData = val;
            this.open = true;
        },
        toOther() { },
        sizeChange(val) {
            this.searchData.pageSize = val;
            this.getUnitPriceSetRecord();
        },
        currentChange(val) {
            this.searchData.currPage = val;
            this.getUnitPriceSetRecord();
        },
    },
};
</script>

<style lang="scss" scoped>
.main_content {
    width: 100%;
    height: 100%;
    background: #fff;
    padding: 20px;

    .main_content_head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 20px;
    }
}

.single_blokc {
    height: 88px;
    width: 210px;
    border-radius: 12px;
    background: #84d3f7;
    padding: 10px 10px;

    .single_block_title {
        font-size: 14px;
        color: #333;
        margin-bottom: 8px;
    }

    .single_block_bottom {
        display: flex;
        align-items: center;
        font-size: 32px;
        color: #000;

        .single_block_data {
            margin: 0 5px;
        }
    }
}
</style>
