<template>
  <div class="page-container">
      <el-card>

          <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch" label-width="68px">
              <el-form-item label="实例名" prop="instanceName">
                  <el-input
                      v-model="queryParams.instanceName"
                      placeholder="请输入实例名"
                      clearable
                      @keyup.enter.native="handleQuery"
                  />
              </el-form-item>
              <el-form-item label="解释" prop="description">
                  <el-input
                      v-model="queryParams.description"
                      placeholder="请输入解释"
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
                      v-hasPermi="['ccapi:deviceCapability:add']"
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
                      v-hasPermi="['ccapi:deviceCapability:edit']"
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
                      v-hasPermi="['ccapi:deviceCapability:remove']"
                  >删除</el-button>
              </el-col>
              <el-col :span="1.5">
                  <el-button
                      type="warning"
                      plain
                      icon="el-icon-download"
                      size="mini"
                      @click="handleExport"
                      v-hasPermi="['ccapi:deviceCapability:export']"
                  >导出</el-button>
              </el-col>
              <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
          </el-row>

          <el-table v-loading="loading" :data="deviceCapabilityList" @selection-change="handleSelectionChange">
              <el-table-column type="selection" width="55" align="center" />
              <el-table-column label="主键"  width="80"  align="center" prop="id" />
              <el-table-column label="能力语义" align="center" prop="capabilitySemantics"  show-overflow-tooltip/>
              <el-table-column label="资源配置" align="center" prop="capabilityConfiguration"  show-overflow-tooltip/>
              <el-table-column label="实例名" align="center" prop="instanceName"  show-overflow-tooltip/>
              <el-table-column label="值语义" align="center" prop="valueSemantics"  show-overflow-tooltip/>
              <el-table-column label="解释" align="center" prop="description"  show-overflow-tooltip/>
              <el-table-column label="技能云" align="center" prop="thirdPartyCloud">
                  <template slot-scope="scope">
                      <dict-tag :options="dict.type.ccapi_type" :value="scope.row.thirdPartyCloud" />
                  </template>
              </el-table-column>
              <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
                  <template slot-scope="scope">
                      <el-button
                          size="mini"
                          type="text"
                          icon="el-icon-edit"
                          @click="handleUpdate(scope.row)"
                          v-hasPermi="['ccapi:deviceCapability:edit']"
                      >修改</el-button>
                      <el-button
                          size="mini"
                          type="text"
                          icon="el-icon-delete"
                          @click="handleDelete(scope.row)"
                          v-hasPermi="['ccapi:deviceCapability:remove']"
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
      </el-card>


      <!-- 添加或修改第三平台能力映射对话框 -->
      <el-dialog :title="title" :visible.sync="open" width="500px" append-to-body>
          <el-form ref="form" :model="form" :rules="rules" label-width="80px">
              <el-form-item label="语音平台" prop="thirdPartyCloud">
                  <el-input v-model="form.thirdPartyCloud" placeholder="请输入内容" />
              </el-form-item>
              <el-form-item label="实例名" prop="instanceName">
                  <el-input v-model="form.instanceName" placeholder="请输入内容" />
              </el-form-item>
              <el-form-item label="资源配置" prop="capabilityConfiguration">
                  <el-input v-model="form.capabilityConfiguration" type="textarea" placeholder="请输入内容" />
              </el-form-item>
              <el-form-item label="能力语义" prop="capabilitySemantics">
                  <el-input v-model="form.capabilitySemantics" type="textarea" placeholder="请输入内容" />
              </el-form-item>
              <el-form-item label="值语义" prop="valueSemantics">
                  <el-input v-model="form.valueSemantics" type="textarea" placeholder="请输入内容" />
              </el-form-item>
              <el-form-item label="解释" prop="description">
                  <el-input v-model="form.description" type="textarea" placeholder="请输入内容" />
              </el-form-item>
          </el-form>
          <div slot="footer" class="dialog-footer">
              <el-button type="primary" @click="submitForm">确 定</el-button>
              <el-button @click="cancel">取 消</el-button>
          </div>
      </el-dialog>

  </div>
</template>

<script>
import { listDeviceCapability, getDeviceCapability, delDeviceCapability, addDeviceCapability, updateDeviceCapability } from "../api/deviceCapability";

export default {
  name: "DeviceCapability",
    dicts: ['ccapi_type'],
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
      // 第三平台能力映射表格数据
      deviceCapabilityList: [],
      // 弹出层标题
      title: "",
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        capabilitySemantics: null,
        capabilityConfiguration: null,
        thirdPartyCloud: null,
        instanceName: null,
        valueSemantics: null,
        description: null,
      },
      // 表单参数
      form: {},
      // 表单校验
      rules: {
      }
    };
  },
  created() {
    this.getList();
  },
  methods: {
    /** 查询第三平台能力映射列表 */
    getList() {
      this.loading = true;
      listDeviceCapability(this.queryParams).then(response => {
        this.deviceCapabilityList = response.rows;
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
        id: null,
        capabilitySemantics: null,
        capabilityConfiguration: null,
        thirdPartyCloud: null,
        instanceName: null,
        valueSemantics: null,
        description: null,
        updateTime: null
      };
      this.resetForm("form");
    },
    /** 搜索按钮操作 */
    handleQuery() {
      this.queryParams.pageNum = 1;
      this.getList();
    },
    /** 重置按钮操作 */
    resetQuery() {
      this.resetForm("queryForm");
      this.handleQuery();
    },
    // 多选框选中数据
    handleSelectionChange(selection) {
      this.ids = selection.map(item => item.id)
      this.single = selection.length!==1
      this.multiple = !selection.length
    },
    /** 新增按钮操作 */
    handleAdd() {
      this.reset();
      this.open = true;
      this.title = "添加第三平台能力映射";
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const id = row.id || this.ids
      getDeviceCapability(id).then(response => {
        this.form = response.data;
        this.open = true;
        this.title = "修改第三平台能力映射";
      });
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs["form"].validate(valid => {
        if (valid) {
          if (this.form.id != null) {
            updateDeviceCapability(this.form).then(response => {
              this.$modal.msgSuccess("修改成功");
              this.open = false;
              this.getList();
            });
          } else {
            addDeviceCapability(this.form).then(response => {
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
      const ids = row.id || this.ids;
      this.$modal.confirm('是否确认删除第三平台能力映射编号为"' + ids + '"的数据项？').then(function() {
        return delDeviceCapability(ids);
      }).then(() => {
        this.getList();
        this.$modal.msgSuccess("删除成功");
      }).catch(() => {});
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download('ccapi/deviceCapability/export', {
        ...this.queryParams
      }, `deviceCapability_${new Date().getTime()}.xlsx`)
    }
  }
};
</script>
