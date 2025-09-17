<template>
    <div class="app-container">
        <el-card class="main-card">
            <el-form v-show="showSearch" ref="queryForm" :inline="true" :model="queryParams" label-width="68px"
                size="small">
                <el-form-item :label="$t('index.bEchartType.20250324-1')" prop="echartName">
                    <el-input v-model="queryParams.echartName" clearable
                        :placeholder="$t('index.bEchartType.20250324-2')" @keyup.enter.native="handleQuery" />
                </el-form-item>
                <el-form-item :label="$t('index.bEchartType.20250324-3')" prop="echartType">
                    <el-select v-model="queryParams.echartType" clearable
                        :placeholder="$t('index.bEchartType.20250324-4')">
                        <el-option v-for="dict in dict.type.scada_echart_type" :key="dict.value" :label="dict.label"
                            :value="dict.value" />
                    </el-select>
                </el-form-item>
                <el-form-item>
                    <el-button v-hasPermi="['zutai:bEchartType:list']" icon="el-icon-search" size="mini" type="primary"
                        @click="handleQuery">{{ $t('search') }}</el-button>
                    <el-button v-hasPermi="['zutai:bEchartType:list']" icon="el-icon-refresh" size="mini"
                        @click="resetQuery">{{ $t('reset') }}</el-button>
                </el-form-item>
            </el-form>
        </el-card>
        <el-card class="main-card">
            <div class="flex-between mb20">
                <div>
                    <el-button v-hasPermi="['zutai:bEchartType:add']" icon="el-icon-plus" plain size="mini"
                        type="primary" @click="handleAdd" style="margin-right: 20px">{{ $t('add') }}</el-button>
                    <el-dropdown @command="(command) => handleCommand1(command)">
                        <el-button v-hasPermi="['zutai:bEchartType:assignment']" plain size="mini" type="primary"
                            style="margin-right: 20px">
                            {{ $t('index.bEchartType.20250324-5') }}
                            <i class="el-icon-arrow-down el-icon--right"></i>
                        </el-button>
                        <el-dropdown-menu slot="dropdown">
                            <el-dropdown-item v-hasPermi="['iot:zutai:assignment']" command="handleSelectAllot">
                                {{ $t('index.zutai.20250324-4') }}
                            </el-dropdown-item>
                            <!--                    <el-dropdown-item command="handleImportAllot">导入分配</el-dropdown-item>-->
                        </el-dropdown-menu>
                    </el-dropdown>
                </div>
                <div class="flex-between">
                    <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
                    <el-radio-group class="ml10" plain size="mini" v-model="showType">
                        <el-radio-button label="card"><i class="el-icon-menu"></i></el-radio-button>
                        <el-radio-button label="list"><i class="el-icon-s-fold"></i></el-radio-button>
                    </el-radio-group>
                </div>
            </div>
            <el-table class="base-table" :border="false" v-if="showType == 'list'" v-loading="loading"
                :data="bEchartTypeList" @selection-change="handleSelectionChange">
                <el-table-column align="center" type="selection" width="55" />
                <el-table-column align="center" :label="$t('index.zutai.20250324-1')" prop="echartName" />
                <el-table-column align="center" :label="$t('index.zutai.20250324-3')" prop="echartType">
                    <template slot-scope="scope">
                        <dict-tag :options="dict.type.scada_echart_type" :value="scope.row.echartType" />
                    </template>
                </el-table-column>
                <el-table-column align="center" :label="$t('index.bEchartType.20250324-6')" prop="echartImgae"
                    width="100">
                    <template slot-scope="scope">
                        <image-preview :height="25" :src="scope.row.echartImgae" :width="25" />
                    </template>
                </el-table-column>
                <el-table-column align="center" class-name="small-padding fixed-width" :label="$t('opation')">
                    <template slot-scope="scope">
                        <el-button v-hasPermi="['zutai:bEchartType:edit']" icon="el-icon-edit" type="primary" plain
                            style="padding: 5px; margin: 0" size="small" @click="jumpDetail(scope.row)">{{ $t('edit')
                            }}</el-button>
                        <el-button v-hasPermi="['zutai:bEchartType:remove']" icon="el-icon-delete" type="danger" plain
                            style="padding: 5px; margin: 0" size="small" @click="handleDelete(scope.row)">{{ $t('del')
                            }}</el-button>
                    </template>
                </el-table-column>
            </el-table>
            <el-row v-else :gutter="30" v-loading="loading">
                <el-col v-for="item in bEchartTypeList" :key="item.id"
                    style="width: 20%; margin-bottom: 30px; text-align: center">
                    <div class="card-box-outer">
                        <el-card
                            style="height: 300px; background-image: linear-gradient(#e9f1fc, #fefefe); box-sizing: border-box; margin-bottom: 20px; border: 0"
                            :body-style="{ padding: '5px' }">
                            <!-- <span class="device-name">{{ item.deviceName }}</span> -->
                            <div class="card-image">
                                <el-image :src="item.echartImgae == null ? noImage : baseApi + item.echartImgae"
                                    class="flex-center" />
                                <div style="padding: 5px">
                                    <div class="card-name">{{ item.echartName }}</div>
                                    <!-- <svg-icon icon-class="qrCode" style="width:25px;height:25px;cursor:pointer;float: right;"
                    v-if="item.isShare == 1" @click="showCodeClick(item)" /> -->
                                    <div class="bottom clearfix">
                                        <el-button size="small" class="detail-btn" @click="jumpDetail(item)"
                                            v-hasPermi="['iot:zutai:edit']">{{ $t('edit') }}</el-button>
                                        <el-button size="small" class="delete-btn" @click="handleDelete(item)"
                                            v-hasPermi="['iot:zutai:delete']">{{ $t('del') }}</el-button>
                                    </div>
                                </div>
                            </div>
                        </el-card>
                    </div>
                </el-col>
            </el-row>
            <pagination v-show="total > 0" :limit.sync="queryParams.pageSize" :page.sync="queryParams.pageNum"
                :total="total" @pagination="getList" />
        </el-card>
        <!-- 添加或修改图表管理对话框 -->
        <el-dialog :close-on-click-modal="false" :title="title" :visible.sync="open" :width="dialogWidth"
            append-to-body>
            <el-form ref="form" :model="form" :rules="rules" label-width="80px">
                <el-form-item v-if="isShow" :label="$t('index.bEchartType.20250324-6')">
                    <image-upload v-model="form.echartImgae" />
                </el-form-item>
                <el-form-item :label="$t('index.bEchartType.20250324-1')" prop="echartName">
                    <el-input v-model="form.echartName" :placeholder="$t('index.bEchartType.20250324-2')" />
                </el-form-item>
                <el-form-item v-if="isShow" :label="$t('index.bEchartType.20250324-3')" prop="echartType">
                    <el-select v-model="form.echartType" :placeholder="$t('index.bEchartType.20250324-4')"
                        style="width: 100%">
                        <el-option v-for="dict in dict.type.scada_echart_type" :key="dict.value" :label="dict.label"
                            :value="dict.value"></el-option>
                    </el-select>
                </el-form-item>
            </el-form>
            <div slot="footer" class="dialog-footer">
                <el-button type="primary" @click="submitForm">{{ $t('confirm') }}</el-button>
                <el-button @click="cancel">{{ $t('cancel') }}</el-button>
            </div>
        </el-dialog>
    </div>
</template>

<script>
import { listBEchartType, getBEchartType, delBEchartType, addBEchartType, updateBEchartType } from '@/views/zutai/api/zutai/bEchartType';
import noImage from '../images/no-zt.png';
import ImageUpload from "@/components/ImageUpload"
import ImagePreview from "@/components/ImagePreview" // 图片预览组件

export default {
    name: 'BEchartType',
    dicts: ['scada_echart_type'],
    components: {
        ImageUpload,
        ImagePreview
    },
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
            totalCard: 0,
            // 图表管理表格数据
            bEchartTypeList: [],
            // 弹出层标题
            title: '',
            // 是否显示弹出层
            open: false,
            // 查询参数
            queryParams: {
                pageNum: 1,
                pageSize: 10,
                orderByColumn: 'id',
                isAsc: 'desc',
                guid: null,
                deptIdStrs: null,
                echartType: null,
                echartData: null,
            },
            // 表单参数
            form: {},
            // 表单校验
            rules: {
                echartType: [{ required: true, message: '图表类别不能为空', trigger: 'change' }],
                echartData: [{ required: true, message: '图表内容不能为空', trigger: 'blur' }],
                echartName: [{ required: true, message: '图表名称不能为空', trigger: 'change' }],
            },
            dialogFull: false,
            isShow: false,
            dialogWidth: '30%',
            showType: 'card',
            baseApi: process.env.VUE_APP_BASE_API,
            noImage: noImage,
        };
    },
    created() {
        this.getList();
    },
    methods: {
        // 跳转详情页
        jumpDetail(row) {
            this.$router.push({
                path: '/zutai/echartDetail',
                query: {
                    id: row.id,
                },
            });
        },
        /** 查询图表管理列表 */
        getList() {
            this.loading = true;
            listBEchartType(this.queryParams).then((response) => {
                this.bEchartTypeList = response.rows;
                this.total = response.total;
                this.totalCard = 4 - (this.bEchartTypeList.length % 4);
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
                guid: null,
                createBy: null,
                createTime: null,
                updateBy: null,
                updateTime: null,
                deptIdStrs: null,
                echartType: null,
                echartData: null,
                echartImgae: null,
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
            this.ids = selection.map((item) => item.id);
            this.single = selection.length !== 1;
            this.multiple = !selection.length;
        },
        /** 新增按钮操作 */
        handleAdd() {
            this.reset();
            this.open = true;
            this.isShow = true;
            this.title = '添加图表管理';
        },
        /** 修改按钮操作 */
        handleUpdate(row) {
            if (row.id) {
                this.isShow = false;
                this.dialogWidth = '50%';
            } else {
                this.isShow = true;
                this.dialogWidth = '30%';
            }
            console.log(this.dialogWidth, row);
            this.reset();
            const id = row.id || this.ids;
            getBEchartType(id).then((response) => {
                this.form = response.data;
                this.open = true;
                this.title = '修改图表管理';
            });
        },
        /** 提交按钮 */
        submitForm() {
            this.$refs['form'].validate((valid) => {
                if (valid) {
                    if (this.form.id != null) {
                        updateBEchartType(this.form).then((response) => {
                            this.$modal.msgSuccess('修改成功');
                            this.open = false;
                            this.getList();
                        });
                    } else {
                        addBEchartType(this.form).then((response) => {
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
            const ids = row.id || this.ids;
            this.$modal
                .confirm('是否确认删除图表管理编号为"' + ids + '"的数据项？')
                .then(function () {
                    return delBEchartType(ids);
                })
                .then(() => {
                    this.getList();
                    this.$modal.msgSuccess('删除成功');
                })
                .catch(() => { });
        },
        /** 导出按钮操作 */
        handleExport() {
            this.download(
                'ghxx/bEchartType/export',
                {
                    ...this.queryParams,
                },
                `图表管理_${new Date().getTime()}.xlsx`
            );
        },
        // 分配组态更多操作触发
        handleCommand1(command) {
            switch (command) {
                case 'handleSelectAllot':
                    this.handleSelectAllot();
                    break;
                case 'handleImportAllot':
                    alert('开发中!!!');
                    break;
                default:
                    break;
            }
        },
        //跳转选择分配设备页面
        handleSelectAllot() {
            this.$router.push({
                path: '/zutai/assignmentEchart',
            });
        },
    },
};
</script>
<style lang="scss" scoped>
.right-toolbar .top-right-btn {
    float: none;
}

.ztImage {
    width: 100%;
    display: block;
    height: 200px;
}

.ztImage:hover {
    cursor: pointer;
    transform: scale(1.1);
}

.device-name {
    background-color: #5479f7;
    display: inline-block;
    color: #fff;
    text-align: center;
    height: 25px;
    line-height: 15px;
    font-size: 12px;
    padding: 4px 6px;
    position: fixed;
    margin: -5px;
    z-index: 2;
}

.bottom {
    margin-top: 13px;
    line-height: 12px;
    text-align: right;
}

.clearfix:before,
.clearfix:after {
    display: table;
    content: '';
}

.clearfix:after {
    clear: both;
}
</style>
