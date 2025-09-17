<template>
  <div class="page-container">
      <el-card>
          <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch" label-width="68px">
              <el-form-item label="设备名称" prop="deviceName">
                  <el-input
                      v-model="queryParams.deviceName"
                      placeholder="请输入设备名称"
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
                      v-hasPermi="['ccapi:device:add']"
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
                      v-hasPermi="['ccapi:device:edit']"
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
                      v-hasPermi="['ccapi:device:remove']"
                  >删除</el-button>
              </el-col>
              <el-col :span="1.5">
                  <el-button
                      type="warning"
                      plain
                      icon="el-icon-download"
                      size="mini"
                      @click="handleExport"
                      v-hasPermi="['ccapi:device:export']"
                  >导出</el-button>
              </el-col>
              <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
          </el-row>

          <el-table v-loading="loading" :data="deviceList" @selection-change="handleSelectionChange">
              <el-table-column type="selection" width="55" align="center" />
              <el-table-column type="index" label="序号" />
<!--              <el-table-column label="设备Id" align="center" prop="deviceId" />-->
<!--              <el-table-column label="房屋ID" align="center" prop="groupId" />-->
              <el-table-column label="房屋名称" align="center" prop="groupName" />
<!--              <el-table-column label="设备ID" align="center" prop="deviceId" />-->
              <el-table-column label="设备名称" align="center" prop="deviceName" />
<!--              <el-table-column label="产品ID" align="center" prop="productId" />-->
              <el-table-column label="产品名称" align="center" prop="productName" />
<!--              <el-table-column label="第三方设备ID" align="center" prop="thirdDeviceId" />-->
<!--              <el-table-column label="第三方分组ID" align="center" prop="thirdGroupId" />-->
<!--              <el-table-column label="第三方房屋ID" align="center" prop="thirdHomeId" />-->
<!--              <el-table-column label="客户端ID" align="center" prop="clientId" />-->
<!--              <el-table-column label="附加信息" align="center" prop="additional" />-->
<!--              <el-table-column label="token" align="center" prop="tokenKey" />-->
<!--              <el-table-column label="刷新token" align="center" prop="refreshTokenKey" />-->
              <el-table-column label="有效" align="center" prop="tokenRenewal" />
              <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
                  <template slot-scope="scope">
                      <el-button
                          size="mini"
                          type="text"
                          icon="el-icon-edit"
                          @click="handleUpdate(scope.row)"
                          v-hasPermi="['ccapi:device:edit']"
                      >修改</el-button>
                      <el-button
                          size="mini"
                          type="text"
                          icon="el-icon-delete"
                          @click="handleDelete(scope.row)"
                          v-hasPermi="['ccapi:device:remove']"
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

          <!-- 添加或修改云云对接设备对话框 -->
          <el-dialog :title="title" :visible.sync="open" width="500px" append-to-body>
              <el-form ref="form" :model="form" :rules="rules" label-width="80px">
                  <el-form-item label="房屋" prop="groupId">
                      <el-select v-model="form.groupId" placeholder="请选择设备分组（房屋）"  clearable>
                          <el-option v-for="item in groupList" :key="item.groupId" :label="item.groupName" :value="item.groupId+''"></el-option>
                      </el-select>
                  </el-form-item>
                  <el-form-item label="选择设备" prop="deviceName">
                      <el-input v-model="form.deviceName" placeholder="请选择设备" @click.native="selectDevice" suffix-icon="el-icon-search" readonly />
                  </el-form-item>

<!--                  <el-row>
                      <el-col :span="24">
                          <el-form-item label="模型映射" >
                              <el-button @click="addAssoProductModel()">添加映射</el-button>
                              <div v-for="(m, i) in form.models" :key="m.id" class="model-mapping">
                                  <el-row >
                                      <el-col :span="12" class="model-mapping-item">
                                          <div class="model-mapping-item-title">物模型:</div>
                                          <el-select class="model-mapping-item-input" v-model="form.models[i]" placeholder="请选择物模型"  clearable>
                                              <el-option v-for="item in thingsModels" :key="item.id" :label="item.name" :value="item"></el-option>
                                          </el-select>
                                      </el-col>
                                  </el-row>
                                  <el-row v-if="m.datatype && m.datatype.type === 'bool'">
                                      <el-col :span="4" class="model-mapping-item">
                                          <div class="model-mapping-item-title">技能映射：</div>
                                      </el-col>
                                      <el-col :span="10" class="model-mapping-item">
                                          <div class="model-mapping-item-title">{{ m.datatype.trueText }}:</div>
                                          <el-input class="model-mapping-item-input" v-model="m['mapping']['true']"/>
                                      </el-col>
                                      <el-col :span="10" class="model-mapping-item">
                                          <div class="model-mapping-item-title">{{ m.datatype.falseText }}:</div>
                                          <el-input class="model-mapping-item-input" v-model="m['mapping']['false']"/>
                                      </el-col>
                                  </el-row>
                              </div>
                              <div>
                                  技能编码：turnOnState<br>
                                  <el-button @click="removeAssoProductModel(m)">删除</el-button>
                              </div>
                          </el-form-item>
                      </el-col>
                  </el-row>-->
              </el-form>
              <div slot="footer" class="dialog-footer">
                  <el-button type="primary" @click="submitForm">确 定</el-button>
                  <el-button @click="cancel">取 消</el-button>
              </div>
          </el-dialog>

          <!-- 分组设备列表 -->
          <deviceList v-if="form.groupId" ref="groupDeviceList" :groupId="form.groupId" @deviceEvent="getSelectDevice"></deviceList>
      </el-card>
  </div>
</template>

<script>
import { listDevice, getDevice, delDevice, addDevice, updateDevice } from '../api/device';
import { listGroup } from '@/api/iot/group';
import deviceList from '@/views/ccapi/components/device-list.vue';

export default {
    name: 'Device',
    components: { deviceList },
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
            // 云云对接设备表格数据
            deviceList: [],
            // 弹出层标题
            title: '',
            // 是否显示弹出层
            open: false,
            // 查询参数
            queryParams: {
                pageNum: 1,
                pageSize: 10,
                productId: null,
                thirdDeviceId: null,
                thirdGroupId: null,
                thirdHomeId: null,
                clientId: null,
                additional: null,
                tokenKey: null,
                refreshTokenKey: null,
                tokenRenewal: null,
            },
            // 表单参数
            form: {},
            // 表单校验
            rules: {
                productId: [
                    { required: true, message: '产品ID不能为空', trigger: 'blur' },
                ],
            },
            thingsModels: [],
            groupList: [],
        };
    },
    created() {
        this.getList();
    },
    methods: {
        /** 查询云云对接设备列表 */
        getList() {
            this.loading = true;
            listDevice(this.queryParams).then(response => {
                this.deviceList = response.rows;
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
                deviceId: null,
                groupId: null,
                deviceName: null,
                productId: null,
                createTime: null,
                updateTime: null,
                thirdDeviceId: null,
                thirdGroupId: null,
                thirdHomeId: null,
                clientId: null,
                additional: null,
                tokenKey: null,
                refreshTokenKey: null,
                tokenRenewal: null,
            };
            this.resetForm('form');
        },
        /** 搜索按钮操作 */
        handleQuery() {
            this.queryParams.pageNum = 1;
            this.getList();
        },
        /** 重置按钮操作 */
        resetQuery() {
            this.resetForm('queryForm');
            this.handleQuery();
        },
        // 多选框选中数据
        handleSelectionChange(selection) {
            this.ids = selection.map(item => item.deviceId);
            this.single = selection.length !== 1;
            this.multiple = !selection.length;
        },
        /** 新增按钮操作 */
        handleAssoDevice() {
            this.reset();
            this.open = true;
            this.title = '添加云云对接设备';
        },
        /** 新增按钮操作 */
        handleAdd() {
            this.reset();
            this.open = true;
            this.title = '添加云云对接设备';
            this.getGroupList();
        },
        /** 修改按钮操作 */
        handleUpdate(row) {
            this.reset();
            const deviceId = row.deviceId || this.ids;
            getDevice(deviceId).then(response => {
                const data = response.data;
                this.open = true;
                this.title = '修改云云对接设备';
                this.form = data;
            });
            this.getGroupList();
        },
        /** 提交按钮 */
        submitForm() {
            this.$refs['form'].validate(valid => {
                if (valid) {
                    if (this.form.deviceId != null) {
                        updateDevice(this.form).then(response => {
                            this.$modal.msgSuccess('修改成功');
                            this.open = false;
                            this.getList();
                        });
                    } else {
                        addDevice(this.form).then(response => {
                            this.$modal.msgSuccess('新增成功');
                            this.open = false;
                            this.getList();
                        });
                    }
                }
            });
        },
        /** 删除按钮操作 */
        handleDelete(row) {
            const deviceIds = row.deviceId || this.ids;
            this.$modal.confirm('是否确认删除云云对接设备编号为"' + deviceIds + '"的数据项？').then(function () {
                return delDevice(deviceIds);
            }).then(() => {
                this.getList();
                this.$modal.msgSuccess('删除成功');
            }).catch(() => {
            });
        },
        /** 导出按钮操作 */
        handleExport() {
            this.download('ccapi/device/export', {
                ...this.queryParams,
            }, `device_${new Date().getTime()}.xlsx`);
        },
        addAssoProductModel() {
            if (this.form.models) {
                this.form.models.push('');
            } else {
                this.form.models = [''];
            }
        },
        removeAssoProductModel(index) {
            this.form.models.splice(index, 1);
        },
        getGroupList() {
            listGroup({
                pageSize: 1000,
                pageNum: 1,
            }).then(resp => {
                this.groupList = resp.rows;
            });
        },
        /** 选择设备 */
        selectDevice() {
            if (!this.form.groupId) {
                this.$message.error('请先选择分组');
                return;
            }

            // 刷新子组件
            this.$refs.groupDeviceList.getList();
            this.$refs.groupDeviceList.openDeviceList = true;
        },
        getSelectDevice(row) {
            console.log("getSelectDevice", row);
            this.form.deviceId = row.deviceId;
            this.form.productId = row.productId;
            this.form.deviceName = row.deviceName;
        }
    },
};
</script>
