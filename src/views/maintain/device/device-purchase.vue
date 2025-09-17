<template>
    <div class="device-detail-page">
        <el-card class="main-card">
            <div class="common_title">
                <div>购置信息</div>
                <div>
                    <el-button v-if="!isEdit" icon="el-icon-edit" plain size="mini" type="primary" @click="openEditForm">编辑</el-button>
                    <template v-else>
                        <el-button plain size="mini" type="info" @click="closeEditForm">取消</el-button>
                        <el-button icon="el-icon-finished" plain size="mini" type="success" @click="saveForm">保存</el-button>
                    </template>
                </div>
            </div>
            <el-form ref="form" :model="form" class="common_form" label-width="150px">
                <el-row>
                    <el-col :span="12">
                        <el-form-item label="采购部门:" prop="purchaseDeptName">
                            <el-input v-if="isEdit" v-model="form.purchaseDeptName" />
                            <div v-else class="detail_info">{{ form.purchaseDeptName || '-' }}</div>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="采购人员:" prop="purchaseUserName">
                            <el-input v-if="isEdit" v-model="form.purchaseUserName" />
                            <div v-else class="detail_info">{{ form.purchaseUserName || '-' }}</div>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="出厂日期:" prop="leaveDate">
                            <el-date-picker v-if="isEdit" v-model="form.leaveDate" format="yyyy-MM-dd HH:mm:ss" placeholder="选择日期" type="date" value-format="yyyy-MM-dd HH:mm:ss"></el-date-picker>
                            <div v-else class="detail_info">{{ form.leaveDate || '-' }}</div>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="采购日期:" prop="buyDate">
                            <el-date-picker v-if="isEdit" v-model="form.buyDate" format="yyyy-MM-dd HH:mm:ss" placeholder="选择日期" type="date" value-format="yyyy-MM-dd HH:mm:ss"></el-date-picker>
                            <div v-else class="detail_info">{{ form.buyDate || '-' }}</div>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="生产厂商:" prop="venderName">
                            <el-input v-if="isEdit" v-model="form.venderName" />
                            <div v-else class="detail_info">{{ form.venderName || '-' }}</div>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="购买价格（元）:" prop="price">
                            <el-input v-if="isEdit" v-model="form.price" type="number" />
                            <div v-else class="detail_info">{{ form.price || '-' }}</div>
                        </el-form-item>
                    </el-col>
                </el-row>
            </el-form>
        </el-card>
    </div>
</template>
<script>
import { addDevice, updateDevice } from '../api/maintain/device';

export default {
    components: {},
    props: {
        device: {
            type: Object,
            default: null,
        },
    },
    watch: {
        // 获取到父组件传递的device后，刷新列表
        device: function (newVal, oldVal) {
            this.form = JSON.parse(JSON.stringify(newVal));
        },
    },
    data() {
        return {
            form: {},
            oldForm: {},
            isEdit: false,
        };
    },
    methods: {
        openEditForm() {
            this.isEdit = true;
            this.oldForm = JSON.parse(JSON.stringify(this.form));
        },
        closeEditForm() {
            this.isEdit = false;
            this.form = JSON.parse(JSON.stringify(this.oldForm));
        },
        saveForm() {
            this.$refs['form'].validate((valid) => {
                if (valid) {
                    if (this.form.deviceId != null) {
                        updateDevice(this.form).then((response) => {
                            this.$modal.msgSuccess('修改成功');
                            this.isEdit = false;
                        });
                    } else {
                        addDevice(this.form).then((response) => {
                            this.$modal.msgSuccess('新增成功');
                            this.isEdit = false;
                        });
                    }
                    this.$emit('update:device', this.form);
                }
            });
        },
    },
};
</script>
<style lang="scss" scoped>
.common_title {
    font-size: 18px;
    line-height: 20px;
    // border-left: 4px solid #3399FF;
    // padding-left: 10px;
    color: #000;
    font-weight: 600;
    margin-bottom: 10px;
    border-bottom: 1px solid #e8e8e8;
    padding-bottom: 10px;
    display: flex;
    align-items: center;
    justify-content: space-between;
}

.common_form,
.bottom_tabs {
    padding-left: 20px;
    padding-right: 20px;
}
</style>
