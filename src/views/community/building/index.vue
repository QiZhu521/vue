<template>
  <div class="app-container">
    <el-card>
      <el-form v-show="showSearch" ref="queryForm" :model="queryParams" :inline="true" label-width="68px">

        <el-form-item label="建筑名称" prop="buildingName">
          <el-input
            v-model="queryParams.buildingName"
            placeholder="请输入建筑名称"
            clearable
            size="small"
            @keyup.enter.native="handleQuery"
          />
        </el-form-item>
        <el-form-item label="联系人" prop="leader">
          <el-input
            v-model="queryParams.leader"
            placeholder="请输入联系人"
            clearable
            size="small"
            @keyup.enter.native="handleQuery"
          />
        </el-form-item>
        <el-form-item label="联系电话" prop="phone">
          <el-input
            v-model="queryParams.phone"
            placeholder="请输入联系电话"
            clearable
            size="small"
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
      <el-row :gutter="20">
        <el-col :span="24" :xs="24">
          <el-table
            v-loading="loading"
            :border="false"
            class="base-table"
            :data="buildingList"
            row-key="buildingId"
            default-expand-all
            :tree-props="{ children: 'children', hasChildren: 'hasChildren' }"
            @selection-change="handleSelectionChange"
          >
            <el-table-column key="buildingName" label="名称" align="center" prop="buildingName" />
            <el-table-column key="buildingType" label="类型" align="center" prop="buildingType">
              <template slot-scope="scope">
                <dict-tag :options="dict.type.community_building_type" :value="scope.row.buildingType" />
              </template>
            </el-table-column>
            <el-table-column key="area" label="面积" align="center" prop="area" />

            <el-table-column key="leader" label="负责人" align="center" prop="leader" />
            <el-table-column key="phone" label="联系电话" align="center" prop="phone" show-overflow-tooltip />
            <el-table-column key="status" label="状态" align="center" prop="status">
              <template slot-scope="scope">
                <dict-tag :options="dict.type.sys_normal_disable" :value="scope.row.status" />
              </template>
            </el-table-column>
            <el-table-column key="typeName" label="操作" align="center" class-name="small-padding fixed-width" width="300">
              <template slot-scope="scope">

                <el-button
                  v-if="scope.row.buildingType !== 1"
                  v-hasPermi="['community:building:edit']"
                  size="small"
                  type="primary"
                  plain
                  style="padding: 5px"
                  icon="el-icon-edit"
                  @click="handleUpdate(scope.row)"
                >修改
                </el-button>
                <el-button
                  v-if="scope.row.buildingType !== 1"
                  v-hasPermi="['community:building:remove']"
                  size="small"
                  type="danger"
                  plain
                  style="padding: 5px"
                  icon="el-icon-delete"
                  @click="handleDelete(scope.row)"
                >删除
                </el-button>
                <el-button
                  v-hasPermi="['community:building:add']"
                  size="small"
                  type="primary"
                  plain
                  style="padding: 5px; margin-left: 5px; "
                  icon="el-icon-plus"
                  @click="handleAdd(scope.row)"
                >
                  新增下一级
                </el-button>

              </template>
            </el-table-column>
          </el-table>
        </el-col>
      </el-row>

    </el-card>

    <!-- 添加或修改建筑对话框 -->
    <el-dialog :title="title" :visible.sync="open" width="800px" append-to-body>
      <el-form ref="form" :model="form" :rules="rules" label-width="80px" :inline="true">
        <el-form-item label="上级建筑" prop="parentName">
          <el-input v-model="form.parentName" placeholder="请输入上级建筑" disabled />
        </el-form-item>
        <el-form-item label="名称" prop="buildingName">
          <el-input v-model="form.buildingName" placeholder="请输入建筑名称" />
        </el-form-item>
        <el-form-item label="负责人" prop="leader">
          <el-input v-model="form.leader" placeholder="请输入负责人" />
        </el-form-item>
        <el-form-item label="联系电话" prop="phone">
          <el-input v-model="form.phone" placeholder="请输入联系电话" />
        </el-form-item>
        <el-form-item label="楼栋面积" prop="area">
          <el-input v-model="form.area" placeholder="请输入楼栋面积" />
        </el-form-item>
<!--        <el-form-item label="楼栋面积" prop="area">-->
<!--          <el-input v-model="form.area" placeholder="请输入楼栋面积" />-->
<!--        </el-form-item>-->
        <el-form-item label="状态" prop="status">
          <el-radio-group v-model="form.status">
            <el-radio v-for="dict in dict.type.sys_normal_disable" :key="dict.value" :label="dict.value">{{ dict.label }}</el-radio>
          </el-radio-group>
        </el-form-item>
        <!--        <el-form-item label="显示顺序" prop="orderNum">-->
        <!--          <el-input v-model="form.orderNum" placeholder="请输入显示顺序" />-->
        <!--        </el-form-item>-->

        <!--        <el-form-item label="邮箱" prop="email">-->
        <!--          <el-input v-model="form.email" placeholder="请输入邮箱" />-->
        <!--        </el-form-item>-->
        <!--        <el-form-item label="删除标志" prop="delFlag">-->
        <!--          <el-input v-model="form.delFlag" placeholder="请输入删除标志" />-->
        <!--        </el-form-item>-->
        <!--        <el-form-item label="租户编号" prop="communityId">-->
        <!--          <el-input v-model="form.communityId" placeholder="请输入租户编号" />-->
        <!--        </el-form-item>-->
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="submitForm">确 定</el-button>
        <el-button @click="cancel">取 消</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { addBuilding, delBuilding, getBuilding, updateBuilding, buildingAll } from '../api/communityBuilding';

export default {
  name: 'Building',
  dicts: ['community_building_type','sys_normal_disable'],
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
      // 建筑表格数据
      buildingList: [],
      // 弹出层标题
      title: '',
      // 是否显示弹出层
      open: false,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        parentId: null,
        ancestors: null,
        buildingName: null,
        orderNum: null,
        area: null,
        leader: null,
        phone: null,
        email: null,
        buildingType: null,
        status: null,
        communityId: null,
      },
      typeList: [
        {
          id: 1,
          name: '公司',
        },
        {
          id: 2,
          name: '停用',
        },
        {
          id: 3,
          name: '停用',
        },
      ],
      // 表单参数
      form: {},
      // 表单校验
      rules: {
        parentId: [
          {
            required: true,
            message: '上级建筑id不能为空', trigger: 'blur',
          },
        ],
        ancestors: [
          {
            required: true,
            message: '祖级列表不能为空', trigger: 'blur',
          },
        ],
        communityId: [
          {
            required: true,
            message: '租户编号不能为空', trigger: 'blur',
          },
        ],
      },
    };
  },
  created() {
    this.getList();
  },
  methods: {
    /** 查询建筑列表 */
    getList() {
      this.loading = true;
      buildingAll(this.queryParams).then(response => {
        this.buildingList = this.handleTree(response.data, 'buildingId');
        // this.buildingList = response.data;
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
        buildingId: null,
        parentId: null,
        parentName: null,
        ancestors: null,
        buildingName: null,
        orderNum: null,
        area: null,
        leader: null,
        phone: null,
        email: null,
        buildingType: null,
        status: '0',
        delFlag: null,
        createBy: null,
        createTime: null,
        updateBy: null,
        updateTime: null,
        communityId: null,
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
      this.ids = selection.map(item => item.buildingId);
      this.single = selection.length !== 1;
      this.multiple = !selection.length;
    },
    /** 新增按钮操作 */
    handleAdd(row) {
      this.reset();
      this.form.parentId = row.buildingId;
      this.form.parentName = row.buildingName;
      this.form.buildingType = Number(row.buildingType) + 1;
      this.open = true;
      this.title = '添加建筑';
    },
    /** 修改按钮操作 */
    handleUpdate(row) {
      this.reset();
      const buildingId = row.buildingId || this.ids;
      getBuilding(buildingId).then(response => {
        this.form = response.data;
        this.open = true;
        this.title = '修改建筑';
      });
    },
    /** 提交按钮 */
    submitForm() {
      this.$refs['form'].validate(valid => {
        if (valid) {
          if (this.form.buildingId != null) {
            updateBuilding(this.form).then(response => {
              this.$modal.msgSuccess('修改成功');
              this.open = false;
              this.getList();
            });
          } else {
            addBuilding(this.form).then(response => {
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
      const buildingIds = row.buildingId || this.ids;
      this.$modal.confirm('是否确认删除建筑编号为"' + buildingIds + '"的数据项？').then(function () {
        return delBuilding(buildingIds);
      }).then(() => {
        this.getList();
        this.$modal.msgSuccess('删除成功');
      }).catch(() => {
      });
    },
    /** 导出按钮操作 */
    handleExport() {
      this.download('building/building/export', {
        ...this.queryParams,
      }, `building_${new Date().getTime()}.xlsx`);
    },
  },
};
</script>
