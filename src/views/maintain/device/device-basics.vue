<template>
    <div class="device-detail-page">
        <el-card class="main-card">
            <div class="">
                <div class="common_title">
                    <div>基本信息</div>
                    <div>
                        <el-button v-if="!isEdit" icon="el-icon-edit" plain size="mini" type="primary" @click="openEditForm">编辑</el-button>
                        <template v-else>
                            <el-button plain size="mini" type="info" @click="closeEditForm">取消</el-button>
                            <el-button icon="el-icon-finished" plain size="mini" type="success" @click="saveForm">保存</el-button>
                        </template>
                    </div>
                </div>
                <el-form ref="form" :model="form" class="common_form" label-width="130px">
                    <el-row>
                        <el-col :span="12">
                            <el-form-item label="设备编号:" prop="serialNumber">
                                <el-input v-if="isEdit" v-model="form.serialNumber" :disabled="form.status != 1" maxlength="32" placeholder="请输入设备编号">
                                    <el-button v-if="form.deviceType !== 3" slot="append" v-hasPermi="['iot:device:add']" :disabled="form.status != 1" :loading="genDisabled" @click="generateNum">生成</el-button>
                                    <el-button v-if="form.deviceType === 3" slot="append" v-hasPermi="['iot:device:add']" :disabled="form.status != 1" @click="genSipID">生成</el-button>
                                </el-input>
                                <div v-else class="detail_info">{{ form.serialNumber || '-' }}</div>
                            </el-form-item>
                        </el-col>
                        <el-col :span="12">
                            <el-form-item label="设备名称:" prop="deviceName">
                                <el-input v-if="isEdit" v-model="form.deviceName" />
                                <div v-else class="detail_info">{{ form.deviceName || '-' }}</div>
                            </el-form-item>
                        </el-col>
                        <el-col :span="12">
                            <el-form-item label="设备品牌:" prop="brandName">
                                <el-input v-if="isEdit" v-model="form.brandName" />
                                <div v-else class="detail_info">{{ form.brandName || '-' }}</div>
                            </el-form-item>
                        </el-col>
                        <el-col :span="12">
                            <el-form-item label="规格型号:" prop="modelName">
                                <el-input v-if="isEdit" v-model="form.modelName" />
                                <div v-else class="detail_info">{{ form.modelName || '-' }}</div>
                            </el-form-item>
                        </el-col>
                        <el-col :span="12">
                            <el-form-item label="所属产品:" prop="productName">
                                <el-input v-if="isEdit" v-model="form.productName" placeholder="请选择产品" readonly>
                                    <el-button slot="append" @click="selectProduct()">选择</el-button>
                                </el-input>
                                <div v-else class="detail_info">{{ form.productName || '-' }}</div>
                            </el-form-item>
                        </el-col>
                        <el-col :span="12">
                            <el-form-item label="设备组:" prop="groupName">
                                <el-input v-if="isEdit" v-model="form.groupName" />
                                <div v-else class="detail_info">{{ form.groupName || '-' }}</div>
                            </el-form-item>
                        </el-col>
                        <el-col :span="12">
                            <el-form-item label="存放位置:" prop="placement">
                                <el-input v-if="isEdit" v-model="form.placement" />
                                <div v-else class="detail_info">{{ form.placement || '-' }}</div>
                            </el-form-item>
                        </el-col>
                        <el-col :span="12">
                            <el-form-item label="设备状态:" prop="groupName">
                                <el-select v-if="isEdit" v-model="form.devcieStatus" placeholder="请选择">
                                    <el-option v-for="item in options" :key="item.value" :label="item.label" :value="item.value"></el-option>
                                </el-select>
                                <div v-else class="detail_info">{{ jumpDevcieStatus(form.devcieStatus) }}</div>
                                <!--                      <div class="detail_info">{{ jumpDevcieStatus(form.devcieStatus)}}</div>-->
                            </el-form-item>
                        </el-col>
                    </el-row>
                </el-form>
            </div>
        </el-card>
        <el-card v-for="(item, index) in form.taskBodies" :key="index">
            <div class="common_title">保养配置</div>
            <el-form ref="form" :model="form" label-width="120px">
                <el-row>
                    <el-col :span="6">
                        <el-form-item label="保养名称:" prop="name">
                            <div class="detail_info">{{ item.name || '-' }}</div>
                        </el-form-item>
                    </el-col>
                    <el-col :span="6">
                        <el-form-item label="保养人员:" prop="human">
                            <div class="detail_info">{{ item.human || '-' }}</div>
                        </el-form-item>
                    </el-col>
                    <el-col :span="6">
                        <el-form-item label="保养规则:" prop="rule">
                            <div class="detail_info">{{ jumpRule(item.rule) || '-' }} - {{ jumpPeriod(item.period) || '-' }}</div>
                        </el-form-item>
                    </el-col>
                    <el-col :span="6">
                        <el-form-item label="上一次保养时间:" prop="beginDate">
                            <div class="detail_info">{{ item.beginDate || '-' }}</div>
                        </el-form-item>
                    </el-col>
                    <el-col :span="6">
                        <el-form-item label="倒计时天数:" prop="days">
                            <div class="detail_info">{{ item.days || '-' }}</div>
                        </el-form-item>
                    </el-col>
                </el-row>
            </el-form>
        </el-card>
        <el-card class="main-card">
            <div class="common_title">设备参数</div>
            <div class="product-things-outer">
                <product-things-model ref="productThingsModel" :is-edit="false" :product="productInfo" />
                <!-- 选择产品 -->
            </div>
            <product-list ref="productList" :productId="form.productId" @productEvent="getProductData($event)" />
            <sipid ref="sipidGen" :product="productInfo" @addGenEvent="getSipIDData($event)" />
        </el-card>
    </div>
</template>
<script>
import { mapGetters } from 'vuex';
import productThingsModel from '@/views/iot/product/product-things-model.vue';
import { getProduct } from '@/api/iot/product';
import ProductList from '@/views/iot/device/product-list';
import { addDevice, updateDevice } from '../api/maintain/device';
import { generatorDeviceNum } from '@/api/iot/device';
import sipid from '../../iot/sip/sipidGen.vue';
import { devcioeUpdatelifeCycle } from '@/views/maintain/api/maintain/devops';

export default {
    name: 'DeviceBasics',
    components: {
        sipid,
        ProductList,
        productThingsModel,
    },
    dicts: ['iot_things_type', 'iot_data_type', 'iot_yes_no'],
    computed: {
        ...mapGetters(['theme']),
    },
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
            genDisabled: false,
            leftParams: {
                pageNum: 1,
                pageSize: 10,
            },
            leftTotal: 0,
            leftList: [],
            activeName: 'first',
            rightParams: {
                pageNum: 1,
                pageSize: 10,
            },
            leftLoading: false,
            rightTotal: 0,
            rightList: [],
            productInfo: {},
            options: [
                {
                    value: 1,
                    label: '未安装',
                },
                {
                    value: 2,
                    label: '安装中',
                },
                {
                    value: 3,
                    label: '维修中',
                },
                {
                    value: 4,
                    label: '报废',
                },
                {
                    value: 5,
                    label: '正常',
                },
            ],
        };
    },
    beforeMount() {},
    mounted() {
        // this.form = this.device;
        // this.getProduct();
    },
    methods: {
        jumpDevcieStatus(val) {
            switch (val) {
                case 1:
                    return '未安装';
                case 2:
                    return '安装中';
                case 3:
                    return '维修中';
                case 4:
                    return '报废';
                case 5:
                    return '正常';
                default:
                    return '-';
            }
        },
        /** 获取产品信息 */
        getProduct(productId) {
            getProduct(productId).then((response) => {
                this.productInfo = response.data;
                this.changeProductCode(this.productInfo.protocolCode);
            });
        },
        changeProductCode(val) {
            if (val && val.startsWith('MODBUS')) {
                this.productInfo.deviceType = 2;
                this.productInfo.isModbus = true;
            } else {
                this.productInfo.isModbus = false;
            }
        },
        jumpRule(val) {
            switch (val) {
                case 0:
                    return '临时任务';
                case 1:
                    return '定期任务';
                default:
                    return '-';
            }
        },
        jumpPeriod(val) {
            switch (val) {
                case 1:
                    return '时';
                case 2:
                    return '日';
                case 3:
                    return '周';
                default:
                    return '-';
            }
        },
        openEditForm() {
            this.isEdit = true;
            this.oldForm = JSON.parse(JSON.stringify(this.form));
        },
        closeEditForm() {
            this.isEdit = false;
            this.form = JSON.parse(JSON.stringify(this.oldForm));
        },
        getdevcioeUpdatelifeCycle(form) {
            console.log();
            const data = {
                placement: form.placement === '' ? null : form.placement,
                deviceId: form.deviceId,
            };
            devcioeUpdatelifeCycle(data).then((response) => {
                this.form.devcieStatus = response.data[0].devcieStatus;
            });
        },
        saveForm() {
            if (this.form.deviceId != null) {
                this.form;
                updateDevice(this.form).then((response) => {
                    this.$modal.msgSuccess('修改成功');
                    this.isEdit = false;
                    //响应
                    this.getdevcioeUpdatelifeCycle(this.form);
                    this.$emit('save', '');
                });
            } else {
                addDevice(this.form).then((response) => {
                    this.$modal.msgSuccess('新增成功');
                    this.isEdit = false;
                });
            }
            /*console.log(this.form)
      this.$refs["form"].validate(valid => {
          if (valid) {

              this.$emit("update:device", this.form);
          }
      });*/
        },
        /**选择产品 */
        selectProduct() {
            this.$refs.productList.open = true;
            this.$refs.productList.getList();
        },
        /**获取选中的产品 */
        getProductData(product) {
            this.form.productId = product.productId;
            this.form.productName = product.productName;
            this.form.deviceType = product.deviceType;
            this.form.tenantId = product.tenantId;
            this.form.tenantName = product.tenantName;
            if (product.transport === 'TCP') {
                this.openServerTip = true;
                this.serverType = 3;
            } else {
                this.openServerTip = false;
                this.serverType = 1;
            }
        },
        // 生成随机字母和数字
        generateNum() {
            if (!this.form.productId || this.form.productId == 0) {
                this.$modal.alertError('请先选择产品');
                return;
            }
            this.genDisabled = true;
            const params = { type: this.serverType };
            generatorDeviceNum(params).then((response) => {
                this.form.serialNumber = response.data;
                this.genDisabled = false;
            });
        },
        genSipID() {
            this.$refs.sipidGen.open = true;
        },
        getSipIDData(devsipid) {
            this.form.serialNumber = devsipid;
        },
    },
};
</script>
<style lang="scss" scoped>
.basicData_content {
    ::v-deep.el-tabs {
        .el-tabs__active-bar {
            height: 0px !important;
        }

        .el-tabs__nav-wrap::after {
            height: 0px !important;
        }
    }
}

.common_title {
    font-size: 18px;
    line-height: 20px;
    color: #000;
    font-weight: 600;
    margin-bottom: 20px;
    display: flex;
    align-items: center;
    justify-content: space-between;
}

.common_form,
.bottom_tabs {
    padding-left: 20px;
    padding-right: 20px;
}

.common_form {
    margin-bottom: 20px;

    ::v-deep .el-form-item--medium .el-form-item__label,
    ::v-deep .el-form-item--medium .el-form-item__content {
        line-height: 50px;
    }
}

.bottom_tabs ::v-deep .el-tabs__header,
.bottom_tabs ::v-deep .el-tabs__content {
    margin-bottom: 0;
    border: 0;
    border-radius: 0;
    box-shadow: none !important;
}

.bottom_tabs ::v-deep .el-tabs__content {
    margin-top: -40px;

    .peizhi-btns {
        text-align: right;
        margin-bottom: 10px;
    }
}

::v-deep.el-form {
    .el-form-item {
        margin-bottom: 0;

        .el-form-item__label {
            //text-align: left;
        }
    }
}

::v-deep.el-tabs {
    .el-tabs__header {
        margin-left: 0px !important;
    }
}

.basicData_content_head {
    display: flex;
    align-items: center;
    justify-content: space-between;

    .toDetail {
        padding: 5px 10px;
        border: 1px solid #666;
        color: #666;
        border-radius: 5px;
        margin-bottom: 20px;
        cursor: pointer;
    }
}
</style>
