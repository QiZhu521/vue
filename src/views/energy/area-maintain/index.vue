<template>
    <div class="app-container">
        <el-card class="main-card" shadow="never">
            <el-form :model="queryParams" ref="queryForm" :inline="true" label-width="80px">
                <el-form-item :label="$t('name')">
                    <el-input v-model="queryParams.name" :placeholder="$t('scada.center.indeieScada.373453-7')"
                        clearable size="small" @keyup.enter.native="handleQuery" />
                </el-form-item>
                <el-form-item :label="$t('status')">
                    <el-select clearable v-model="queryParams.status" :placeholder="$t('scada.model.649850-6')"
                        style="width: 100%">
                        <el-option v-for="item in typeList" :key="item.id" :value="item.id" :label="item.name">{{
                            item.name }}</el-option>
                    </el-select>
                </el-form-item>
                <el-form-item label="">
                    <el-button type="primary" style="margin-left: 10px" icon="el-icon-search" size="mini"
                        @click="getList">{{ $t('query') }}</el-button>
                </el-form-item>
            </el-form>
        </el-card>
        <el-card class="main-card" shadow="never">
            <el-row :gutter="20">
                <div class="card-toolbar mb20" style="margin-top: 20px; margin-left: 10px">
                    <el-button type="primary" icon="el-icon-plus" size="mini" @click="handleAdd(1)"
                        v-hasPermi="['iot:area-maintenance:add']">{{ $t('add') }}</el-button>
                </div>
                <el-col :span="24" :xs="24">
                    <el-table :border="false" class="base-table" v-loading="loading" :data="userList" row-key="id"
                        :tree-props="{ children: 'children', hasChildren: 'hasChildren' }">
                        <el-table-column key="name" :label="$t('name')" align="left" prop="name" />
                        <el-table-column :label="$t('index.energy.20250324-63')" key="typeName" align="center"
                            prop="typeName" />
                        <el-table-column :label="$t('index.energy.20250324-64')" align="center" key="area"
                            prop="area" />
                        <el-table-column :label="$t('index.energy.20250324-35')" align="center" key="principalName"
                            prop="principalName" :show-overflow-tooltip="true" />
                        <el-table-column :label="$t('system.dept.780956-21')" align="center" key="phone" prop="phone"
                            :show-overflow-tooltip="true" />
                        <el-table-column :label="$t('status')" align="center" key="statusName" prop="statusName"
                            :show-overflow-tooltip="true" />
                        <el-table-column :label="$t('opation')" align="center" class-name="small-padding fixed-width"
                            width="300">
                            <template slot-scope="scope">
                                <el-button size="small" type="primary" plain style="padding: 5px" icon="el-icon-edit"
                                    @click="handleUpdate(scope.row, scope)"
                                    v-hasPermi="['iot:area-maintenance:edit']">{{ $t('update') }}</el-button>
                                <el-button size="small" type="danger" plain style="padding: 5px" icon="el-icon-delete"
                                    @click="handleDelete(scope.row)" v-hasPermi="['iot:area-maintenance:remove']">{{
                                        $t('del') }}</el-button>
                                <el-button size="small" type="primary" plain
                                    style="padding: 5px; margin-left: 0; margin-right: 20px" icon="el-icon-plus"
                                    @click="handleAdd(2, scope.row)" v-hasPermi="['iot:area-maintenance:add']"
                                    v-if="scope.row.type !== 4">
                                    {{ $t('index.energy.20250324-65') }}
                                </el-button>
                            </template>
                        </el-table-column>
                    </el-table>
                </el-col>
            </el-row>
            <el-dialog :title="upload.title" :visible.sync="upload.open" width="400px" append-to-body>
                <el-form :model="upload" :rules="rules" ref="form" label-width="120px">
                    <el-form-item v-if="this.upload.type == 1" :label="$t('index.energy.20250324-66')" prop="name">
                        <el-input :placeholder="$t('index.energy.20250324-67')" v-model="upload.name"></el-input>
                    </el-form-item>
                    <el-form-item v-if="this.upload.type == 1 && this.upload.title == '新增'"
                        :label="$t('index.energy.20250324-68')" prop="buildName">
                        <el-input :placeholder="$t('index.energy.20250324-69')" v-model="upload.buildName"></el-input>
                    </el-form-item>
                    <el-form-item v-if="this.upload.type == 2" prop="parentName"
                        :label="$t('index.energy.20250324-70')">
                        <el-input :placeholder="$t('index.energy.20250324-71')" v-model="upload.parentName"
                            disabled></el-input>
                    </el-form-item>
                    <el-form-item v-if="this.upload.type == 2" prop="name" :label="$t('name')">
                        <el-input :placeholder="$t('scada.center.indeieScada.373453-7')"
                            v-model="upload.name"></el-input>
                    </el-form-item>
                    <el-form-item
                        :label="this.upload.type == 1 ? $t('index.energy.20250324-72') : $t('index.energy.20250324-73')">
                        <el-input
                            :placeholder="this.upload.type == 1 ? $t('index.energy.20250324-74') : $t('index.energy.20250324-75')"
                            v-model="upload.principalName"></el-input>
                    </el-form-item>
                    <el-form-item
                        :label="this.upload.type == 1 ? $t('index.energy.20250324-76') : $t('index.energy.20250324-77')">
                        <el-input
                            :placeholder="this.upload.type == 1 ? $t('index.energy.20250324-78') : $t('system.dept.780956-22')"
                            v-model="upload.phone"></el-input>
                    </el-form-item>
                    <el-form-item v-if="this.upload.type == 2 || (this.upload.type == 1 && this.upload.title == '新增')"
                        :label="$t('index.energy.20250324-79')" prop="area">
                        <el-input :placeholder="$t('index.energy.20250324-80')" v-model="upload.area"></el-input>
                    </el-form-item>
                    <el-form-item :label="$t('status')" prop="status">
                        <el-radio-group v-model="upload.status">
                            <el-radio :label="$t('device.device-timer.433369-12')"></el-radio>
                            <el-radio :label="$t('device.device-timer.433369-64')"></el-radio>
                        </el-radio-group>
                    </el-form-item>
                </el-form>
                <div slot="footer" class="dialog-footer">
                    <el-button type="primary" @click="submitFileForm('form')">{{ $t('confirm') }}</el-button>
                    <el-button @click="upload.open = false">{{ $t('cancel') }}</el-button>
                </div>
            </el-dialog>
        </el-card>
    </div>
</template>

<script>
import { listUser, delUser, addData, updateUser, deptTreeSelect, userList, export1 } from '../api/energy/areaMaintenance';
import Treeselect from '@riophae/vue-treeselect';
import '@riophae/vue-treeselect/dist/vue-treeselect.css';
import { Loading, Message, MessageBox, Notification } from 'element-ui';

export default {
    name: 'AreaMaintenance',
    components: { Treeselect },
    data() {
        return {
            // 遮罩层
            loading: true,
            // 用户表格数据
            userList: [],
            // 弹出层标题
            title: '',
            // 是否显示弹出层
            open: false,
            // 用户导入参数
            upload: {
                open: false,
                title: '',
                name: '',
                buildName: '',
                principalName: '',
                phone: '',
                area: '',
                status: '启用',
                type: 1,
                parentName: '',
                parentId: '',
                name: '',
                principalId: '',
                nickName: '',
            },
            upload1: {
                open: false,
                title: '',
                name: '',
                buildName: '',
                principalName: '',
                phone: '',
                area: '',
                status: '启用',
                type: 1,
                parentName: '',
                parentId: '',
                name: '',
                principalId: '',
                nickName: '',
            },
            rules: {
                name: [{ required: true, message: this.$t('index.category.20250324-10'), trigger: 'blur' }],
                buildName: [{ required: true, message: this.$t('index.category.20250324-10'), trigger: 'blur' }],
                area: [{ required: true, message: this.$t('index.category.20250324-10'), trigger: 'blur' }],
                status: [{ required: true, message: this.$t('index.category.20250324-10'), trigger: 'blur' }],
                parentName: [{ required: true, message: this.$t('index.category.20250324-10'), trigger: 'blur' }],
                nickName: [{ required: true, message: this.$t('index.category.20250324-10'), trigger: 'blur' }],
            },
            principalNameList: [],
            suoshuName: '所属公司',
            comValue: '',
            comId: '',
            buildValue: '',
            buildId: '',
            suoshuList: [],
            row: {},
            typeList: [
                {
                    id: 1,
                    name: this.$t('device.device-timer.433369-12'),
                },
                {
                    id: 0,
                    name: this.$t('device.device-timer.433369-64'),
                },
                // {
                //   id: 1,
                //   name: "公司",
                // },
                // {
                //   id: 2,
                //   name: "楼栋",
                // },
                // {
                //   id: 3,
                //   name: "楼层",
                // },
                // {
                //   id: 4,
                //   name: "区域",
                // },
            ],
            // 查询参数
            queryParams: {
                // pageNum: 1,
                // pageSize: 10,
                status: '',
                name: '',
            },
            queryParams1: {
                // pageNum: 1,
                // pageSize: 10,
                status: '',
                name: 1,
            },
            floorValue: '',
            types: 1,
            types1: true,
        };
    },
    watch: {},
    created() {
        this.getList();
        this.usersList();
    },
    methods: {
        usersList() {
            this.loading = true;
            userList().then((res) => {
                this.principalNameList = res.rows || [];
            });
        },
        /** 查询用户列表 */
        getList() {
            this.loading = true;
            listUser(this.queryParams).then((response) => {
                this.userList = response.data;
                this.loading = false;
                if (this.userList.length > 0) {
                    this.statusName(this.userList);
                    this.typeName(this.userList);
                }
            });
        },
        statusName(list) {
            list.forEach((item) => {
                item.statusName = this.statusName1(item.status);
                if (item.children.length > 0) {
                    this.statusName(item.children);
                }
            });
        },
        statusName1(id) {
            if (id == 1) {
                return '启用';
            } else if (id == 0) {
                return '停用';
            } else {
                return '-';
            }
        },
        typeName(list) {
            list.forEach((item) => {
                item.typeName = this.typeName1(item.type);
                if (item.children.length > 0) {
                    this.typeName(item.children);
                }
            });
        },
        typeName1(id) {
            if (id == 1) {
                return '公司';
            } else if (id == 2) {
                return '楼栋';
            } else if (id == 3) {
                return '楼层';
            } else if (id == 4) {
                return '区域';
            } else {
                return '-';
            }
        },
        // 取消按钮
        cancel() {
            this.open = false;
            this.reset();
        },
        /** 新增按钮操作 */
        handleAdd(val, row) {
            this.upload = { ...this.upload1 };
            this.upload.open = true;
            this.upload.title = '新增';
            this.upload.type = val;
            if(val==2){
                this.types = row.type;
            }
            if (row) {
                this.upload.parentName = row.name;
                this.upload.parentId = row.id;
            }
            if (val == 1) {
                this.types1 = true;
            } else {
                this.types1 = false;
            }
        },
        submitFileForm(formName) {
            if (this.upload.title == '新增') {
                this.$refs[formName].validate((valid) => {
                    if (valid) {
                        let obj = { ...this.upload };
                        obj.status = this.upload.status == '启用' ? 1 : 0;
                        if (!this.types1) obj.type = this.types + 1;
                        addData(obj).then((res) => {
                            if (res.code == 200) {
                                this.$modal.msgSuccess('新增成功');
                                this.upload.open = false;
                                this.getList();
                            } else if (res.code == 502) {
                                this.$modal.msgSuccess('添加失败，请联系管理员');
                            }
                        });
                    } else {
                        console.log('error submit!!');
                        return;
                    }
                });
            } else {
                this.$refs[formName].validate((valid) => {
                    if (valid) {
                        let obj = { ...this.upload };
                        obj.status = this.upload.status == '启用' ? 1 : 0;
                        obj.type = this.types;
                        updateUser(obj).then((res) => {
                            if (res.code == 200) {
                                this.$modal.msgSuccess('修改成功');
                                this.upload.open = false;
                                this.getList();
                            }
                        });
                    } else {
                        console.log('error submit!!');
                        return;
                    }
                });
            }
        },
        handleUpdate(row, val) {
            // console.log(row, val);
            this.upload.open = true;
            this.upload.title = '编辑';
            this.types = row.type;
            if (row.type == 1) {
                this.upload.type = 1;
                this.upload.name = row.name;
                this.upload.buildName = row.buildName;
            } else {
                this.upload.type = 2;
                this.upload.parentName = row.parentName;
                this.upload.name = row.name;
                let prow = {};
                this.userList.forEach((item) => {
                    prow = this.getTreeTableParentRow(item, row);
                    if (prow) {
                        return;
                    }
                });
            }
            this.upload.principalId = Number(row.principalId);
            this.upload.principalName = row.principalName;
            this.upload.phone = row.phone;
            this.upload.area = row.area;
            this.upload.status = row.status == 1 ? '启用' : '停用';
            this.upload.id = row.id;
        },
        getTreeTableParentRow(baseRow, row) {
            let prow = null;
            let children = baseRow.children;
            if (children && children.length > 0) {
                children.forEach((item) => {
                    if (row.id == item.id) {
                        prow = baseRow;
                        this.upload.parentName = prow.name;
                        this.upload.parentId = prow.id;
                        return baseRow;
                    } else {
                        prow = this.getTreeTableParentRow(item, row);
                    }
                });
            }
            return prow;
        },
        /** 删除按钮操作 */
        handleDelete(row) {
            MessageBox.confirm('确定要删除此条信息？删除当前会导致子集内容的消失！', '', {
                confirmButtonText: '确认',
                cancelButtonText: '取消',
                type: 'warning',
            })
                .then(() => {
                    let obj = {
                        id: row.id,
                        type: row.type,
                    };
                    delUser(obj).then((res) => {
                        if (res.code == 200) {
                            this.$modal.msgSuccess('删除成功');
                            this.getList();
                        }
                    });
                })
                .catch(() => { });
        },
        deriveExcel() {
            // let obj = {
            //   name: this.queryParams.name,
            //   status: this.queryParams.status,
            // };
            let a = `${process.env.VUE_APP_BASE_API}/energyBuild/export`;
            a = a + `?name=${this.queryParams.name}`;
            a = a + `&status=${this.queryParams.status}`;
            // let a = `http://47.102.142.152:8080/energyBuild/export`;
            this.download(a);
        },
        download(url, filename) {
            const elelink = document.createElement('a');
            elelink.style.display = 'none';
            elelink.target = '_blank';
            elelink.href = url;
            // elelink.download = filename;
            document.body.appendChild(elelink);
            elelink.click();
            document.body.removeChild(elelink);
        },
    },
};
</script>
