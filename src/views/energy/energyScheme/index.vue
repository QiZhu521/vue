<template>
    <div class="app-container">
        <el-card>
            <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch"
                label-width="68px">
                <el-form-item label="方案名称" prop="name">
                    <el-input v-model="queryParams.name" placeholder="请输入方案名称" clearable
                        @keyup.enter.native="handleQuery" />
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
                    <el-button type="primary" plain icon="el-icon-plus" size="mini" @click="handleAdd"
                        v-hasPermi="['energy:scheme:add']">新增</el-button>
                </el-col>
                <el-col :span="1.5">
                    <el-button type="success" plain icon="el-icon-edit" size="mini" :disabled="single"
                        @click="handleUpdate" v-hasPermi="['energy:scheme:edit']">修改</el-button>
                </el-col>
                <el-col :span="1.5">
                    <el-button type="danger" plain icon="el-icon-delete" size="mini" :disabled="multiple"
                        @click="handleDelete" v-hasPermi="['energy:scheme:remove']">删除</el-button>
                </el-col>
                <el-col :span="1.5">
                    <el-button type="warning" plain icon="el-icon-download" size="mini" @click="handleExport"
                        v-hasPermi="['energy:scheme:export']">导出</el-button>
                </el-col>
                <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
            </el-row>
            <el-table v-loading="loading" :data="schemeList" @selection-change="handleSelectionChange">
                <el-table-column type="selection" width="55" align="center" />
                <el-table-column label="方案名称" align="center" prop="name" />
<!--                <el-table-column label="类型(水电气)" align="center" prop="type">-->
<!--                    <template slot-scope="scope">-->
<!--                        <dict-tag :options="dict.type.price_scheme_type" :value="scope.row.type" />-->
<!--                    </template>-->
<!--                </el-table-column>-->
                <!-- <el-table-column label="费率类型" align="center" prop="rateType" /> -->
                 <el-table-column label="类型" align="center" prop="chargeType" >
                     <template slot-scope="scope">
                        <span v-if="scope.row.chargeType === '2'">计时</span>
                        <span v-if="scope.row.chargeType === '1'">计量</span>
                    </template>
                </el-table-column>
                <!-- <el-table-column label="状态" align="center" prop="status" /> -->
                <el-table-column label="备注" align="center" prop="remark" />
                <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
                    <template slot-scope="scope">
                        <el-button size="mini" type="text" icon="el-icon-edit" @click="handleUpdate(scope.row)"
                            v-hasPermi="['energy:scheme:edit']">修改</el-button>
                        <el-button size="mini" type="text" icon="el-icon-delete" @click="handleDelete(scope.row)"
                            v-hasPermi="['energy:scheme:remove']">删除</el-button>
                    </template>
                </el-table-column>
            </el-table>

            <pagination v-show="total > 0" :total="total" :page.sync="queryParams.pageNum"
                :limit.sync="queryParams.pageSize" @pagination="getList" />
        </el-card>




        <!-- 添加或修改价格方案对话框 -->
        <el-dialog v-if="open" :title="title" :visible.sync="open" width="1100px" append-to-body>
            <el-form ref="form" :model="form" :rules="rules" label-width="80px">
                <el-form-item label="方案名称" prop="name">
                    <el-input v-model="form.name" placeholder="请输入方案名称" />
                </el-form-item>
<!--                <el-form-item label="类型" prop="type">-->
<!--                    <el-radio-group v-model="form.type">-->
<!--                        <el-radio v-for="dict in dict.type.price_scheme_type" :key="dict.value"-->
<!--                            :label="Number(dict.value)" border>{{-->
<!--                            dict.label }}</el-radio>-->
<!--                    </el-radio-group>-->
<!--                </el-form-item>-->
                <el-form-item label="扣费类型" prop="chargeType">
                    <el-radio-group v-model="form.chargeType">
                        <el-radio v-for="dict in chargeTypeDictList" :key="dict.value" :label="(dict.value)"
                            border>{{
                            dict.label }}
                        </el-radio>
                    </el-radio-group>
                </el-form-item>
                <el-row>
                    <el-col :span="2">
                        <el-form-item label="第1类">

                        </el-form-item>
                        <el-form-item label="第2类">

                        </el-form-item>
                        <el-form-item label="第3类">

                        </el-form-item>
                        <el-form-item label="第4类">
                        </el-form-item>
                    </el-col>
                    <el-col v-if="form.chargeType === '1'" :span="8">
                        <div>
                            <el-form-item label="计量单价" prop="meterPrice">
                                <div style="display: flex;    gap: 2px;">
                                    <el-input-number v-model="form.meterPrice1" :min="0" :precision="2"
                                        controls-position="right" :step="0.1" placeholder="请输入单价" />
                                    <div>
                                        元/单位
                                    </div>
                                </div>

                            </el-form-item>
                            <el-form-item label="计量单价" prop="meterPrice">
                                <div style="display: flex;    gap: 2px;">
                                    <el-input-number v-model="form.meterPrice2" :min="0" :precision="2"
                                        controls-position="right" :step="0.1" placeholder="请输入单价" />
                                    <div>
                                        元/单位
                                    </div>
                                </div>
                            </el-form-item>
                            <el-form-item label="计量单价" prop="meterPrice">
                                <div style="display: flex;    gap: 2px;">
                                    <el-input-number v-model="form.meterPrice3" :min="0" :precision="2"
                                        controls-position="right" :step="0.1" placeholder="请输入单价" />
                                    <div>
                                        元/单位
                                    </div>
                                </div>

                            </el-form-item>
                            <el-form-item label="计量单价" prop="meterPrice">
                                <div style="display: flex;    gap: 2px;">
                                    <el-input-number v-model="form.meterPrice4" :min="0" :precision="2"
                                        controls-position="right" :step="0.1" placeholder="请输入单价" />
                                    <div>
                                        元/单位
                                    </div>
                                </div>

                            </el-form-item>
                        </div>
                    </el-col>
                    <el-col v-if="form.chargeType === '2'" :span="8">
                        <div>
                            <el-form-item label="计时单价" prop="timePrice">
                                <div style="display: flex;    gap: 2px;">
                                    <el-input-number v-model="form.timePrice1" :min="0" :precision="2"
                                        controls-position="right" :step="0.1" placeholder="请输入单价" />
                                    <div>
                                        元/1小时
                                    </div>
                                </div>

                            </el-form-item>
                            <el-form-item label="计时单价" prop="timePrice">
                                <div style="display: flex;    gap: 2px;">
                                    <el-input-number v-model="form.timePrice2" :min="0" :precision="2"
                                        controls-position="right" :step="0.1" placeholder="请输入单价" />
                                    <div>
                                        元/1小时
                                    </div>
                                </div>

                            </el-form-item>
                            <el-form-item label="计时单价" prop="timePrice">
                                <div style="display: flex;    gap: 2px;">
                                    <el-input-number v-model="form.timePrice3" :min="0" :precision="2"
                                        controls-position="right" :step="0.1" placeholder="请输入单价" />
                                    <div>
                                        元/1小时
                                    </div>
                                </div>

                            </el-form-item>
                            <el-form-item label="计时单价" prop="timePrice">
                                <div style="display: flex;    gap: 2px;">
                                    <el-input-number v-model="form.timePrice4" :min="0" :precision="2"
                                        controls-position="right" :step="0.1" placeholder="请输入单价" />
                                    <div>
                                        元/1小时
                                    </div>
                                </div>

                            </el-form-item>

                        </div>
                    </el-col>
                    <el-col :span="6">
                        <div>
                            <el-form-item label="服务费" prop="timePrice">
                                <div style="display: flex;    gap: 2px;">
                                    <el-input-number v-model="form.servicePrice1" :min="0" :precision="2"
                                        controls-position="right" :step="0.1" placeholder="请输入单价" />
                                    <div>
                                        元
                                    </div>
                                </div>

                            </el-form-item>
                            <el-form-item label="服务费" prop="timePrice">
                                <div style="display: flex;    gap: 2px;">
                                    <el-input-number v-model="form.servicePrice2" :min="0" :precision="2"
                                        controls-position="right" :step="0.1" placeholder="请输入单价" />
                                    <div>
                                        元
                                    </div>
                                </div>

                            </el-form-item>
                            <el-form-item label="服务费" prop="timePrice">
                                <div style="display: flex;    gap: 2px;">
                                    <el-input-number v-model="form.servicePrice3" :min="0" :precision="2"
                                        controls-position="right" :step="0.1" placeholder="请输入单价" />
                                    <div>
                                        元
                                    </div>
                                </div>
                            </el-form-item>
                            <el-form-item label="服务费" prop="timePrice">
                                <div style="display: flex;    gap: 2px;">
                                    <el-input-number v-model="form.servicePrice4" :min="0" :precision="2"
                                        controls-position="right" :step="0.1" placeholder="请输入单价" />
                                    <div>
                                        元
                                    </div>
                                </div>

                            </el-form-item>

                        </div>
                    </el-col>
                </el-row>
                <div>
                    <el-button :disabled="form.timeList[form.timeList.length - 1].endTime === '24:00'"
                        style="margin-bottom: 10px" type="primary" @click="addTime">新增时间段价格
                    </el-button>
                    <div v-for="(item, index) in form.timeList" :key="index">
                        <el-form-item label="价格设置" :prop="`timeList.${index}.startTime`">
                            <el-row>
                                <el-col :span="8">
                                    <el-form-item label="开始时间" :prop="`timeList.${index}.startTime`"
                                        :rules="{ required: true, message: '时间不能为空', trigger: 'blur' }">
                                        <el-time-select v-model="item.startTime" :clearable="false" :disabled="index > 0"
                                            :picker-options="{
                                                start: '00:00',
                                                step: '01:00',
                                                end: '24:00'
                                            }" placeholder="选择时间">
                                        </el-time-select>

                                    </el-form-item>

                                </el-col>
                                <el-col :span="8">
                                    <el-form-item label="结束时间" :prop="`timeList.${index}.endTime`"
                                        :rules="{ required: true, message: '时间不能为空', trigger: 'blur' }">
                                        <el-time-select v-model="item.endTime" :clearable="false" :picker-options="{
                                            start: '00:00',
                                            step: '01:00',
                                            end: '24:00'
                                        }" placeholder="选择时间">
                                        </el-time-select>

                                    </el-form-item>

                                </el-col>
                                <el-col :span="6">
                                    <el-form-item label="结算类型" :prop="`timeList.${index}.type`"
                                        :rules="{ required: true, message: '类型不能为空', trigger: 'blur' }">
                                        <el-select v-model="item.type" placeholder="请选择价格类型">
                                            <el-option label="第1类" :value="1"></el-option>
                                            <el-option label="第2类" :value="2"></el-option>
                                            <el-option label="第3类" :value="3"></el-option>
                                            <el-option label="第4类" :value="4"></el-option>
                                        </el-select>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="2">
                                    <el-button v-if="index > 0" style="margin-left: 5px" type="danger"
                                        @click="delTime(index)">删除
                                    </el-button>
                                </el-col>
                            </el-row>
                        </el-form-item>
                    </div>
                </div>
                <el-form-item label="备注" prop="remark">
                    <el-input v-model="form.remark" placeholder="请输入备注" />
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
import { listScheme, getScheme, delScheme, addScheme, updateScheme } from "../api/energy/energyScheme";

export default {
    name: "Scheme",
    dicts: ['price_scheme_type'],
    data() {
        return {
            chargeTypeDictList: [
                {
                    label: '计量',
                    value: '1',
                },
                {
                    label: '计时',
                    value: '2',
                },
            ],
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
            // 价格方案表格数据
            schemeList: [],
            // 弹出层标题
            title: "",
            // 是否显示弹出层
            open: false,
            // 查询参数
            queryParams: {
                pageNum: 1,
                pageSize: 10,
                deptId: null,
                type: null,
                name: null,
                rateType: null,
                chargeType: null,
                meterPrice: null,
                timePrice: null,
                meterPrice1: null,
                timePrice1: null,
                meterPrice2: null,
                timePrice2: null,
                meterPrice3: null,
                timePrice3: null,
                meterPrice4: null,
                timePrice4: null,
                servicePrice1: null,
                servicePrice2: null,
                servicePrice3: null,
                servicePrice4: null,
                status: null,
            },
            // 表单参数
            form: {
                chargeTypeList: [],
                timeList: [
                    {
                        startTime: '',
                        endTime: '',
                        type: '',
                    },
                ],
            },
            // 表单校验
            rules: {
                chargeType: [
                    { required: true, message: "扣费类型不能为空", trigger: "change" }
                ],
                name: [
                    { required: true, message: "方案名称不能为空", trigger: "blur" }
                ],
            }
        };
    },
    created() {
        this.getList();
    },
    methods: {
        handleBatchEndTimeChange(index, value) {
            if (index === this.batchForm.timeList.length - 1) return;
            this.batchForm.timeList[index + 1].startTime = value;
        },
        addTime() {
            this.form.timeList.push({
                startTime: this.form.timeList[this.form.timeList.length - 1].endTime,
                endTime: '24:00',
                type: '',
            });
        },
        delTime(index) {
            this.form.timeList.splice(index, 1);
        },
        /** 查询价格方案列表 */
        getList() {
            this.loading = true;
            listScheme(this.queryParams).then(response => {
                this.schemeList = response.rows;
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
                deptId: null,
                type: null,
                name: null,
                rateType: null,
                chargeType: null,
                meterPrice: null,
                timePrice: null,
                meterPrice1: null,
                timePrice1: null,
                meterPrice2: null,
                timePrice2: null,
                meterPrice3: null,
                timePrice3: null,
                meterPrice4: null,
                timePrice4: null,
                servicePrice1: null,
                servicePrice2: null,
                servicePrice3: null,
                servicePrice4: null,
                status: null,
                createBy: null,
                createTime: null,
                updateBy: null,
                updateTime: null,
                remark: null,
                chargeTypeList: [],
                timeList: [
                    {
                        startTime: '00:00',
                        endTime: '24:00',
                        type: '',
                    },
                ],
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
            this.single = selection.length !== 1
            this.multiple = !selection.length
        },
        /** 新增按钮操作 */
        handleAdd() {
            this.reset();
            this.open = true;
            this.title = "添加价格方案";
        },
        /** 修改按钮操作 */
        handleUpdate(row) {
            this.reset();
            const id = row.id || this.ids
            getScheme(id).then(response => {
                this.form = {
                    ...this.form,
                    ...response.data
                };
                this.open = true;
                this.title = "修改价格方案";
            });
        },
        /** 提交按钮 */
        submitForm() {
            this.$refs["form"].validate(valid => {
                if (valid) {
                    if (this.form.timeList[0].startTime !== '00:00') {
                        this.$modal.msgError('请将时间段填写完整');
                        return;
                    }
                    if (this.form.timeList[this.form.timeList.length - 1].endTime !== '24:00') {
                        this.$modal.msgError('请将时间段填写完整');
                        return;
                    }
                    // this.form.chargeType = this.form.chargeTypeList.join(',');
                    this.form.type=2;
                    if (this.form.id != null) {
                        updateScheme(this.form).then(response => {
                            this.$modal.msgSuccess("修改成功");
                            this.open = false;
                            this.getList();
                        });
                    } else {
                        addScheme(this.form).then(response => {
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
            this.$modal.confirm('是否确认删除价格方案编号为"' + ids + '"的数据项？').then(function () {
                return delScheme(ids);
            }).then(() => {
                this.getList();
                this.$modal.msgSuccess("删除成功");
            }).catch(() => { });
        },
        /** 导出按钮操作 */
        handleExport() {
            this.download('energy/scheme/export', {
                ...this.queryParams
            }, `scheme_${new Date().getTime()}.xlsx`)
        }
    }
};
</script>
