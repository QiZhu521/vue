<template>
    <div class="app-container">
        <el-card class="main-card" shadow="never">
            <el-row :gutter="20">
                <!--部门数据-->
                <el-col :span="4" :xs="24">
                    <div class="head-container">
                        <el-input v-model="deptName" :placeholder="$t('index.energy.20250324-51')" clearable
                            size="small" prefix-icon="el-icon-search" style="margin-bottom: 20px" />
                    </div>
                    <div class="head-container">
                        <el-tree :data="deptOptions" :props="defaultProps" :expand-on-click-node="false"
                            :filter-node-method="filterNode" ref="tree" node-key="id" :default-expand-all="false"
                            highlight-current @node-click="handleNodeClick" />
                        <!-- :current-node-key="currentKey" -->
                        <!-- :default-expand-all="false" -->
                    </div>
                </el-col>
                <!--用户数据-->
                <el-col :span="20" :xs="24">
                    <el-row :gutter="20" class="mb8">
                        <el-col :span="2" style="line-height: 30px">{{ $t('index.energy.20250324-9') }}</el-col>
                        <el-col :span="6">
                            <el-input v-model="queryParams.deviceName" :placeholder="$t('plzInput')" clearable
                                size="small" />
                        </el-col>
                        <el-col :span="3" style="line-height: 30px">
                            <el-button style="margin-left: 20px" type="primary" icon="el-icon-search" size="mini"
                                @click="getList">{{ $t('select') }}</el-button>
                        </el-col>
                    </el-row>
                    <div style="margin-top: 20px;display: flex;gap: 20px">
                        <div class="card-toolbar mb8" >
                            <el-button type="primary" icon="el-icon-plus" size="mini" @click="handleAdd"
                                       v-hasPermi="['iot:device-area-binding:add']">{{ $t('add') }}</el-button>
                        </div>
                        <div class="card-toolbar mb8">
                            <el-button
                                type="info"
                                plain
                                size="mini"
                                @click="handleImport"
                            >导入
                            </el-button>
                        </div>
                    </div>

                    <el-table class="base-table" v-loading="loading" :data="userList">
                        <el-table-column key="deviceNum" :label="$t('alert.log.491272-8')" align="center"
                            prop="deviceNum" />
                        <el-table-column :label="$t('alert.log.491272-9')" key="deviceName" align="center"
                            prop="deviceName" />
                        <el-table-column :label="$t('index.energy.20250324-52')" align="center" key="location"
                            prop="location" />
                        <el-table-column :label="$t('index.energy.20250324-49')" align="center" key="district"
                            prop="district" :show-overflow-tooltip="true" />
                        <el-table-column :label="$t('index.energy.20250324-53')" align="center" key="energyTypeName"
                            prop="energyTypeName" :show-overflow-tooltip="true" />
                        <el-table-column :label="$t('index.energy.20250324-54')" align="center" key="thingsName"
                            prop="thingsName" />
                        <el-table-column :label="$t('opation')" align="center" class-name="small-padding fixed-width">
                            <template slot-scope="scope" v-if="scope.row.userId !== 1">
                                <el-button size="small" type="primary" plain style="padding: 5px" icon="el-icon-edit"
                                    @click="handleUpdate(scope.row)" v-hasPermi="['iot:device-area-binding:edit']">{{
                                        $t('update') }}</el-button>
                                <el-button size="small" type="danger" plain style="padding: 5px" icon="el-icon-delete"
                                    @click="handleDelete(scope.row)" v-hasPermi="['iot:device-area-binding:remove']">{{
                                        $t('del') }}</el-button>
                            </template>
                        </el-table-column>
                    </el-table>
                    <pagination v-show="total > 0" :total="total" :page.sync="queryParams.pageNum"
                        :limit.sync="queryParams.pageSize" @pagination="getList" />
                </el-col>
            </el-row>
            <el-dialog :title="title" :visible.sync="open" width="500px" append-to-body @close="cancel">
                <el-form ref="form" :model="upload" :rules="rules" label-width="120px">
                    <el-form-item :label="$t('index.editor.20250324-104')" prop="deviceId">
                        <el-select clearable filterable v-model="upload.deviceId"
                            :placeholder="$t('index.energy.20250324-55')" style="width: 100%"
                            @change="changeSourceEnergy">
                            <el-option v-for="item in equipmentList" :key="item.id" :value="item.id"
                                :label="item.number">{{
                                    item.number }}</el-option>
                        </el-select>
                    </el-form-item>
                    <el-form-item :label="$t('index.energy.20250324-52')" prop="location">
                        <el-input :placeholder="$t('index.energy.20250324-56')" v-model="upload.location"></el-input>
                    </el-form-item>
<!--                    <el-form-item :label="$t('index.energy.20250324-49')" prop="district">-->
<!--                        <el-input :placeholder="$t('index.energy.20250324-57')" v-model="upload.district"></el-input>-->
                        <!-- <el-select
            clearable
            filterable
            v-model="upload.district"
            placeholder="请选择所属区域"
            style="width: 100%"
          >
            <el-option
              v-for="item in districtList"
              :key="item.id"
              :value="item.id"
              :label="item.number"
              >{{ item.number }}</el-option
            >
          </el-select> -->
<!--                    </el-form-item>-->
                    <el-form-item :label="$t('index.energy.20250324-53')" prop="energyType">
                        <el-select clearable filterable v-model="upload.energyType"
                            :placeholder="$t('index.energy.20250324-58')" style="width: 100%">
                            <el-option v-for="item in dict.type.energy_type" :key="item.value"
                                :value="Number(item.value)" :label="item.label"></el-option>
                        </el-select>
                    </el-form-item>
                    <!-- <el-form-item :label="$t('index.energy.20250324-59')">
                        <el-switch v-model="enertypes" :active-text="$t('index.energy.20250324-60')"
                            :inactive-text="$t('index.energy.20250324-61')">
                        </el-switch>
                    </el-form-item> -->

                    <el-form-item label="价格方案" prop="priceSchemeId">
                        <el-select clearable filterable v-model="upload.priceSchemeId"
                            :placeholder="$t('index.energy.20250324-62')" style="width: 100%">
                            <el-option v-for="item in priceSchemeList" :key="item.id" :value="item.id"
                                :label="item.name"></el-option>
                        </el-select>
                    </el-form-item>

                    <el-form-item :label="$t('index.energy.20250324-54')" prop="thingsModelId">
                        <el-select clearable filterable v-model="upload.thingsModelId"
                            :placeholder="$t('index.energy.20250324-62')" style="width: 100%">
                            <el-option v-for="item in deviceList" :key="item.id" :value="item.id"
                                :label="item.number"></el-option>
                        </el-select>
                    </el-form-item>
                    <el-form-item>
                        <el-button type="primary" @click="submitFileForm('form')">{{ $t('confirm') }}</el-button>
                        <el-button @click="cancel">{{ $t('cancel') }}</el-button>
                    </el-form-item>
                </el-form>
                <!-- <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="submitFileForm('upload')"
          >确 定</el-button
        >
        <el-button @click="open = false">取 消</el-button>
      </div> -->
            </el-dialog>
        </el-card>

        <!-- 导入对话框 -->
        <el-dialog
            :title="upload1.title"
            :visible.sync="upload1.open"
            width="500px"
            append-to-body
            :close-on-click-modal="false"
        >
            <el-upload
                ref="upload1"
                :limit="1"
                accept=".xlsx, .xls"
                :headers="upload1.headers"
                :action="upload1.url"
                :disabled="upload1.isUploading"
                :before-upload="beforeUpload"
                :on-progress="handleFileUploadProgress"
                :on-success="handleFileSuccess"
                :auto-upload="false"
                drag
            >
                <i class="el-icon-upload"></i>
                <div class="el-upload__text">将文件拖到此处，或<em>点击上传</em></div>
                <div slot="tip" class="el-upload__tip">
                    <div style="margin-top: 10px;">
                        <span>仅允许导入xls、xlsx格式文件。</span>
                        <el-link
                            type="primary"
                            :underline="false"
                            style="font-size:12px;vertical-align: baseline;"
                            @click="importTemplate"
                        >下载模板
                        </el-link>
                    </div>
                </div>
            </el-upload>
            <div slot="footer" class="dialog-footer">
                <el-button type="primary" @click="submitFileForm1">确 定</el-button>
                <el-button @click="open = false">取 消</el-button>
            </div>
        </el-dialog>
    </div>
</template>

<script>
import { listDevice, delUser, addData, updateUser, findIotThingsByDeviceId,getData } from '../api/energy/deviceAreaBinding';
import { listSchemeAll } from '../api/energy/energyScheme';
import { buildingTree } from '../../community/api/communityBuilding';
import { listDeviceShort } from '../../../api/iot/device';
import Treeselect from '@riophae/vue-treeselect';
import '@riophae/vue-treeselect/dist/vue-treeselect.css';
import { Loading, Message, MessageBox, Notification } from 'element-ui';
import { getToken } from '@/utils/auth';

export default {
    name: 'DeviceAreaBinding',
    dicts: ['energy_type'],
    components: { Treeselect },
    data() {
        return {
            loading: false,
            equipment: '',
            currentKey: 0,
            rules: {
                deviceId: [{ required: true, message: this.$t('index.energy.20250324-55'), trigger: 'change' }],
                location: [{ required: true, message: this.$t('index.energy.20250324-56'), trigger: 'blur' }],
                district: [{ required: true, message: this.$t('index.energy.20250324-57'), trigger: 'blur' }],
                energyType: [{ required: true, message: this.$t('index.energy.20250324-58'), trigger: 'change' }],
                thingsModelId: [{ required: true, message: this.$t('index.energy.20250324-62'), trigger: 'change' }],
                priceSchemeId: [{ required: true, message: '请选择价格方案', trigger: 'change' }],
            },
            total: 0,
            userList: [],
            // 部门树选项
            deptOptions: undefined,
            // 部门名称
            deptName: undefined,
            // 表单参数
            form: {},
            defaultProps: {
                children: 'children',
                label: 'label',
            },
            open: false,
            title: this.$t('add'),
            // 用户导入参数
            upload: {
                deviceId: '',
                location: '',
                district: '',
                energyType: '',
                thingsModelId: '',
                type: '',
                enertype: '',
            },
            // 导入参数
            upload1: {
                // 是否显示弹出层（用户导入）
                open: false,
                // 弹出层标题（用户导入）
                title: '',
                // 是否禁用上传
                isUploading: false,
                // 是否更新已经存在的用户数据
                updateSupport: 0,
                // 设置上传的请求头部
                headers: { Authorization: 'Bearer ' + getToken() },
                // 上传的地址
                url: process.env.VUE_APP_BASE_API + '/recordImport/import',
            },
            enertypes: false,
            id1: '',
            type: '',
            suoshuName: '所属公司',
            comValue: '',
            comId: '',
            buildValue: '',
            buildId: '',
            suoshuList: [],
            input: '',
            row: {},
            modelTrue: false,
            // 查询参数
            queryParams: {
                pageNum: 1,
                pageSize: 10,
                id: '',
                deviceName: '',
                type: 1,
            },
            queryParams1: {
                pageNum: 1,
                pageSize: 10,
                id: '',
                deviceName: '',
            },
            equipmentList: [],
            deviceList: [],
            priceSchemeList: [],
            districtList: [],
            floorValue: '',
            address: '',
            region: '',
            level: 1,
        };
    },
    watch: {
        // 根据名称筛选部门树
        deptName(val) {
            this.$refs.tree.filter(val);
        },
    },
    created() {
        this.getDeptTree();
        this.getPriceScheme();
        this.selectList();
    },
    methods: {
        /** 导入按钮操作 */
        handleImport() {
            this.upload1.title = '数据导入';
            this.upload1.open = true;
        },
        /** 下载模板操作 */
        importTemplate() {
            this.download('recordImport/importTemplate', {}, `导入数据模板.xlsx`);
        },
        // 文件上传中处理
        handleFileUploadProgress(event, file, fileList) {
            this.upload1.isUploading = true;
        },
        beforeUpload() {
        },
        // 文件上传成功处理
        handleFileSuccess(response, file, fileList) {
            this.upload1.open = false;
            this.upload1.isUploading = false;
            this.$refs.upload1.clearFiles();
            this.$alert("<div style='overflow: auto;overflow-x: hidden;max-height: 70vh;padding: 10px 20px 0;'>" + response.msg + '</div>', '导入结果', { dangerouslyUseHTMLString: true });
            this.getList();
        },
        // 提交上传文件
        submitFileForm1() {
            this.$refs.upload1.submit();
        },
        getPriceScheme() {
            listSchemeAll().then(res => {
                this.priceSchemeList = res.data
                console.log("res", res)
            })
        },
        selectList() {
            listDeviceShort({ pageSize: 9999999, pageNum: 1 }).then((res) => {
                this.equipmentList = res.rows.map(item => {
                    return {
                        id: item.deviceId,
                        number: item.deviceName,
                    }
                });
            });
        },
        /** 查询用户列表 */
        getList() {
            if (!this.queryParams.id) {
                Message.warning('请选选择区域');
                return;
            }
            this.loading = true;
            listDevice(this.queryParams).then((response) => {
                this.userList = response.data.list;
                this.total = response.data.total;
                this.loading = false;
            });
        },
        /** 查询部门下拉树结构 */
        getDeptTree() {
            let _this = this;
            buildingTree().then((response) => {
                _this.deptOptions = response.data || [];
            });
        },
        // 筛选节点
        filterNode(value, data) {
            if (!value) return true;
            return data.label.indexOf(value) !== -1;
        },
        // 节点单击事件
        handleNodeClick(data, v, n) {
            this.queryParams = { ...this.queryParams1 };
            this.queryParams.id = data.id;
            this.id1 = data.id;
            this.type = v.level;
            if (v.level == 1) {
                this.address = data.label;
                this.region = data.label;
            } else if (v.level == 2) {
                this.address = `${v.parent.data.label}-${data.label}`;
                this.region = `${v.parent.data.label}-${data.label}`;
            } else if (v.level == 3) {
                this.address = `${v.parent.parent.data.label}-${v.parent.data.label}-${data.label}`;
                this.region = `${v.parent.data.label}-${data.label}`;
            } else if (v.level == 4) {
                this.address = `${v.parent.parent.parent.data.label}-${v.parent.parent.data.label}-${v.parent.data.label}-${data.label}`;
                this.region = `${v.parent.data.label}-${data.label}`;
            }
            this.level = v.level;
            this.getList();

        },
        // 取消按钮
        cancel() {
            this.open = false;
            this.reset();
        },
        /** 新增按钮操作 */
        handleAdd() {
            this.reset();
            if (!this.queryParams.id) {
                Message.warning('请选选择区域');
                return;
            }
            this.open = true;
            this.upload.location = this.address;
            this.upload.district = this.region;
            this.title = this.$t('add');
        },
        changeSourceEnergy(id, boo) {
            findIotThingsByDeviceId({ deviceId: id }).then((res) => {
                if (!boo) this.upload.thingsModelId = '';
                this.deviceList = res.data || [];
            });
        },
        submitFileForm(formName) {
            console.log("this.$t('add')", this.$t('add'))
            console.log("this.title", this.title)
            if (this.title == this.$t('add')) {
                this.$refs[formName].validate((valid) => {
                    if (valid) {
                        let obj = { ...this.upload };
                        obj.workshopId = this.id1;
                        if (this.enertypes) {
                            obj.enertype = 1;
                        }
                        else {
                            obj.enertype = 0;
                        }
                        addData(obj).then((res) => {
                            if (res.code == 200) {
                                this.$modal.msgSuccess('新增成功');
                                this.open = false;
                                this.getList();
                            }
                            this.reset();
                        });
                    } else {
                        console.log('error submit!!');
                        return false;
                    }
                });
            } else {
                this.$refs[formName].validate((valid) => {
                    if (valid) {
                        let obj = { ...this.upload };
                        obj.workshopId = this.id1;
                        if (this.enertypes) {
                            obj.enertype = 1;
                        }
                        else {
                            obj.enertype = 0;
                        }
                        updateUser(obj).then((res) => {
                            if (res.code == 200) {
                                this.$modal.msgSuccess('修改成功');
                                this.open = false;
                                this.getList();
                            }
                            this.reset();
                        });
                    } else {
                        console.log('error submit!!');
                        return false;
                    }
                });
            }
        },
        reset(){
            this.upload = {
                open: false,
                title: null,
                deviceId: null,
                location: null,
                district: null,
                energyType: null,
                thingsModelId: null,
                type: null,
                enertype: null,
            }
        },
        handleUpdate(row) {
            this.reset();
            getData(row.id).then(res =>{
                console.log(res.data)
                const resData = res.data || {};
                this.changeSourceEnergy(resData.deviceId, true);
                this.open = true;
                this.upload = resData;
                this.title = this.$t('edit');
            })

        },
        /** 删除按钮操作 */
        handleDelete(row) {
            MessageBox.confirm('是否确认删除该数据项？', '', {
                confirmButtonText: '确认',
                cancelButtonText: '取消',
                type: 'warning',
            })
                .then(() => {
                    let obj = {
                        id: row.id,
                        type: this.type,
                        workshopId: row.workshopId,
                        thingsId: row.thingsModelId,
                    };
                    delUser(obj).then((res) => {
                        if (res.code == 200) {
                            this.$modal.msgSuccess('删除成功');
                            this.getList();
                        }
                    });
                })
                .catch(() => {
                    this.open = false;
                });
        },
    },
};
</script>
