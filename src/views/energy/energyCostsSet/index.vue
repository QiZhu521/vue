<template>
    <div class="common_page">
        <el-card class="main-card">
            <div class="main_content" ref="mainContent">
                <Ntitle :titles="$t('index.energy.20250324-40')" />
                <el-card style="margin-bottom: 15px">
                    <div slot="header" class="clearfix">
                        <span>{{ $t('index.energy.20250324-41') }}</span>
                    </div>
                    <el-row>
                        <el-col :span="5">
                            <div class="content-item">
                                {{ $t('index.index.20250324-40') }}：
                                <el-input v-model="submitData.spikesPrice" type="number"></el-input>
                                {{ $t('index.index.20250324-39') }}
                            </div>
                        </el-col>
                        <el-col :span="5">
                            <div class="content-item">
                                {{ $t('index.index.20250324-54') }}：
                                <el-input v-model="submitData.peaksPrice" type="number"></el-input>
                                {{ $t('index.index.20250324-39') }}
                            </div>
                        </el-col>
                        <el-col :span="5">
                            <div class="content-item">
                                {{ $t('index.index.20250324-55') }}：
                                <el-input v-model="submitData.parityPrice" type="number"></el-input>
                                {{ $t('index.index.20250324-39') }}
                            </div>
                        </el-col>
                        <el-col :span="5">
                            <div class="content-item">
                                {{ $t('index.index.20250324-56') }}：
                                <el-input v-model="submitData.lowEbbPrice" type="number"></el-input>
                                {{ $t('index.index.20250324-39') }}
                            </div>
                        </el-col>
                        <el-col :span="4">
                            <div class="content-action">
                                <el-button type="primary" size="mini" @click="toDetail()">{{
                                    $t('index.energy.20250324-45') }}</el-button>
                                <el-button type="primary" size="mini"
                                    @click="submitForm(['spikesPrice', 'peaksPrice', 'parityPrice', 'lowEbbPrice'])">{{
                                        $t('index.editor.20250324-5') }}</el-button>

                                <!--                            <el-button type="primary" icon="el-icon-view" size="mini" @click="jumpDetail([7, 8, 9, 10])">详情</el-button>-->
                            </div>
                        </el-col>
                    </el-row>
                </el-card>

                <el-card style="margin-bottom: 15px">
                    <div slot="header" class="clearfix">
                        <span>{{ $t('index.energy.20250324-42') }}</span>
                    </div>
                    <el-row>
                        <el-col :span="5">
                            <div class="content-item">
                                {{ $t('index.index.20250324-44') }}：
                                <el-input v-model="submitData.coolingType" type="number"></el-input>
                                {{ $t('index.index.20250324-43') }}
                            </div>
                        </el-col>
                        <el-col :span="5">
                            <div class="content-item">
                                {{ $t('index.energy.20250324-46') }}：
                                <el-input v-model="submitData.softeningType" type="number"></el-input>
                                {{ $t('index.index.20250324-43') }}
                            </div>
                        </el-col>
                        <el-col :span="5">
                            <div class="content-item">
                                {{ $t('index.energy.20250324-47') }}：
                                <el-input v-model="submitData.tapType" type="number"></el-input>
                                {{ $t('index.index.20250324-43') }}
                            </div>
                        </el-col>
                        <el-col :span="9">
                            <div class="content-action">
                                <el-button type="primary" size="mini"
                                    @click="submitForm(['coolingType', 'softeningType', 'tapType'])">{{
                                        $t('index.editor.20250324-5') }}</el-button>
                                <!--                            <el-button type="primary" icon="el-icon-view" size="mini" @click="jumpDetail([1, 2, 3])">详情</el-button>-->
                            </div>
                        </el-col>
                    </el-row>
                </el-card>
                <el-card style="margin-bottom: 15px">
                    <div slot="header" class="clearfix">
                        <span>{{ $t('index.energy.20250324-44') }}</span>
                    </div>
                    <el-row>
                        <el-col :span="5">
                            <div class="content-item">
                                {{ $t('index.index.20250324-47') }}：
                                <el-input v-model="submitData.compressedAir" type="number"></el-input>
                                {{ $t('index.index.20250324-43') }}
                            </div>
                        </el-col>
                        <el-col :span="5">
                            <div class="content-item">
                                {{ $t('index.index.20250324-48') }}：
                                <el-input v-model="submitData.naturalGas" type="number"></el-input>
                                {{ $t('index.index.20250324-43') }}
                            </div>
                        </el-col>

                        <el-col :span="14">
                            <div class="content-action">
                                <el-button type="primary" size="mini"
                                    @click="submitForm(['compressedAir', 'naturalGas'])">{{
                                        $t('index.editor.20250324-5') }}</el-button>
                                <!--                            <el-button type="primary" icon="el-icon-view" size="mini" @click="jumpDetail([4, 5])">详情</el-button>-->
                            </div>
                        </el-col>
                    </el-row>
                </el-card>

                <el-card style="margin-bottom: 15px">
                    <div slot="header" class="clearfix">
                        <span>{{ $t('index.energy.20250324-44') }}</span>
                    </div>
                    <el-row>
                        <el-col :span="5">
                            <div class="content-item">
                                {{ $t('index.index.20250324-50') }}：
                                <el-input v-model="submitData.coolCapacity" type="number"></el-input>
                                {{ $t('index.index.20250324-43') }}
                            </div>
                        </el-col>
                        <el-col :span="5">
                            <div class="content-item">
                                {{ $t('index.index.20250324-51') }}：
                                <el-input v-model="submitData.heatCapacity" type="number"></el-input>
                                {{ $t('index.index.20250324-43') }}
                            </div>
                        </el-col>

                        <el-col :span="14">
                            <div class="content-action">
                                <el-button type="primary" size="mini"
                                    @click="submitForm(['coolCapacity', 'heatCapacity'])">{{
                                        $t('index.editor.20250324-5') }}</el-button>
                                <!--                            <el-button type="primary" icon="el-icon-view" size="mini" @click="jumpDetail([12, 13])">详情</el-button>-->
                            </div>
                        </el-col>
                    </el-row>
                </el-card>
            </div>

            <!-- 添加或修改用户配置对话框 -->
            <el-dialog :title="title" class="set_dialog" :visible.sync="open" width="1100px" append-to-body
                @close="cancel">
                <div class="dialog_content">
                    <div class="dialog_content_top">
                        <div class="dialog_top_item">
                            {{ $t('index.index.20250324-40') }}：
                            <el-input v-model="submitData.spikesPrice" type="number" style="width: 100px"
                                :placeholder="$t('index.category.20250324-10')"></el-input>
                            （{{ $t('index.index.20250324-39') }}）
                        </div>
                        <div class="dialog_top_item">
                            {{ $t('index.index.20250324-54') }}：
                            <el-input v-model="submitData.peaksPrice" type="number" style="width: 100px"
                                :placeholder="$t('index.category.20250324-10')"></el-input>
                            （{{ $t('index.index.20250324-39') }}）
                        </div>
                        <div class="dialog_top_item">
                            {{ $t('index.index.20250324-55') }}：
                            <el-input v-model="submitData.parityPrice" type="number" style="width: 100px"
                                :placeholder="$t('index.category.20250324-10')"></el-input>
                            （{{ $t('index.index.20250324-39') }}）
                        </div>
                        <div class="dialog_top_item">
                            {{ $t('index.index.20250324-56') }}：
                            <el-input v-model="submitData.lowEbbPrice" type="number" style="width: 100px"
                                :placeholder="$t('index.category.20250324-10')"></el-input>
                            （{{ $t('index.index.20250324-39') }}）
                        </div>
                    </div>
                    <div class="dialog_content_bottom">
                        <div class="single_bottom_data" v-for="(item, index) in dataList" :key="index">
                            {{ item.begin }} 至 {{ item.end }}
                            <el-select v-model="item.type" clearable :placeholder="$t('index.VarTemp.20250324-34')">
                                <el-option v-for="item in options" :key="item.value" :label="item.label"
                                    :value="item.value"></el-option>
                            </el-select>
                        </div>
                    </div>
                </div>
                <div slot="footer" class="dialog-footer">
                    <el-button type="primary" @click="submitForm1">{{ $t('confirm') }}</el-button>
                    <el-button @click="cancel">{{ $t('cancel') }}</el-button>
                </div>
            </el-dialog>
        </el-card>
    </div>
</template>

<script>
import Ntitle from '../components/Title';
import sysTable from '../components/SysTable';
import { electricitySelect, putUnitPriceSet, priceEcho, unitPriceSet, unitPriceSetRecord } from '../api/energy/energyCostsSet';

export default {
    name: 'energyCostsSet',
    components: {
        Ntitle,
        sysTable,
    },
    data() {
        return {
            userInfo: {},
            dataList: [
                {
                    begin: '00:00:00',
                    end: '00:59:59',
                    type: '',
                },
                {
                    begin: '01:00:00',
                    end: '01:59:59',
                    type: '',
                },
                {
                    begin: '02:00:00',
                    end: '02:59:59',
                    type: '',
                },
                {
                    begin: '03:00:00',
                    end: '03:59:59',
                    type: '',
                },
                {
                    begin: '04:00:00',
                    end: '04:59:59',
                    type: '',
                },
                {
                    begin: '05:00:00',
                    end: '05:59:59',
                    type: '',
                },
                {
                    begin: '06:00:00',
                    end: '06:59:59',
                    type: '',
                },
                {
                    begin: '07:00:00',
                    end: '07:59:59',
                    type: '',
                },
                {
                    begin: '08:00:00',
                    end: '08:59:59',
                    type: '',
                },
                {
                    begin: '09:00:00',
                    end: '09:59:59',
                    type: '',
                },
                {
                    begin: '10:00:00',
                    end: '10:59:59',
                    type: '',
                },
                {
                    begin: '11:00:00',
                    end: '11:59:59',
                    type: '',
                },
                {
                    begin: '12:00:00',
                    end: '13:59:59',
                    type: '',
                },
                {
                    begin: '13:00:00',
                    end: '13:59:59',
                    type: '',
                },
                {
                    begin: '14:00:00',
                    end: '14:59:59',
                    type: '',
                },
                {
                    begin: '15:00:00',
                    end: '15:59:59',
                    type: '',
                },
                {
                    begin: '16:00:00',
                    end: '16:59:59',
                    type: '',
                },
                {
                    begin: '17:00:00',
                    end: '17:59:59',
                    type: '',
                },
                {
                    begin: '18:00:00',
                    end: '18:59:59',
                    type: '',
                },
                {
                    begin: '19:00:00',
                    end: '19:59:59',
                    type: '',
                },
                {
                    begin: '20:00:00',
                    end: '20:59:59',
                    type: '',
                },
                {
                    begin: '21:00:00',
                    end: '21:59:59',
                    type: '',
                },
                {
                    begin: '22:00:00',
                    end: '22:59:59',
                    type: '',
                },
                {
                    begin: '23:00:00',
                    end: '23:59:59',
                    type: '',
                },
            ],
            setSerach: {
                currPage: 1,
                pageSize: 9,
            },
            submitData: {
                coolingType: null, // 冷却水
                softeningType: null, // 软化水
                tapType: null, // 自来水
                compressedAir: null, // 压缩空气
                naturalGas: null, // '燃气'
                steam: null, // 蒸汽
                spikesPrice: null, // '尖电'
                peaksPrice: null, // '峰电'
                parityPrice: null, // '平电'
                lowEbbPrice: null, // '谷电'
                airHeat: null, // 压缩空气
                coolCapacity: null, // 冷量
                heatCapacity: null, // 热量
            },
            options: [],
            setDataTotal: 0,
            searchData: {
                currPage: 1,
                pageSize: 10,
            },
            tableData: [],
            dataTotal: 0,
            open: false,
            title: this.$t('index.energy.20250324-40'),
            form: {
                list: [],
            },
            listBackup: [],
            types: [
                { type: 1, value: 'coolingType', name: '冷却水' },
                { type: 2, value: 'softeningType', name: '软化水' },
                { type: 3, value: 'tapType', name: '自来水' },
                { type: 4, value: 'compressedAir', name: '压缩空气' },
                { type: 5, value: 'naturalGas', name: '燃气' },
                { type: 6, value: 'steam', name: '蒸汽' },
                { type: 7, value: 'spikesPrice', name: '尖电' },
                { type: 8, value: 'peaksPrice', name: '峰电' },
                { type: 9, value: 'parityPrice', name: '平电' },
                { type: 10, value: 'lowEbbPrice', name: '谷电' },
                { type: 11, value: 'airHeat', name: '压缩空气' },
                { type: 12, value: 'coolCapacity', name: '冷量' },
                { type: 13, value: 'heatCapacity', name: '热量' },
            ],
        };
    },
    mounted() {
        this.getUnitPriceSet();
        this.getUnitPriceSetRecord();
        this.getSelectList();
    },
    methods: {
        getSelectList() {
            electricitySelect({ cId: 2 }).then((res) => {
                res.data.map((item) => {
                    console.log(item);
                    item.label = item.date === '尖电' ? this.$t('index.index.20250324-40') : item.date === '峰电' ? this.$t('index.index.20250324-54') : item.date === '平电' ? this.$t('index.index.20250324-55') : item.date === '谷电' ? this.$t('index.index.20250324-56') : item.date
                    item.value = item.count;
                });
                this.options = res.data;
            });
        },
        getUnitPriceSet() {
            unitPriceSet(this.setSerach).then((response) => {
                const res = response.data;
                this.form.list = res.list;
                res.list.forEach((item) => {
                    this.submitData[this.jumpType(item.type)] = item.price;
                });
            });
        },
        getUnitPriceSetRecord() {
            const obj = {
                currPage: this.searchData.currPage,
                pageSize: this.searchData.pageSize,
            };
            unitPriceSetRecord(obj).then((response) => {
                const res = response.data;
                this.tableData = res.list || [];
                this.tableData.map((item) => {
                    item.startTime = item.startTime ? item.startTime.slice(11) : '';
                    item.endTime = item.endTime ? item.endTime.slice(11) : '';
                });
                this.dataTotal = res.total;
            });
        },
        sizeChange(val) {
            this.searchData.pageSize = val;
            this.getUnitPriceSetRecord();
        },
        currentChange(val) {
            this.searchData.currPage = val;
            this.getUnitPriceSetRecord();
        },
        jumpType(ty) {
            const it = this.types.filter((item) => item.type == ty);
            if (it && it.length > 0) {
                return it[0].value;
            }
            return null;
        },
        getTypeIndex(val) {
            const it = this.types.filter((item) => item.value == val);
            if (it && it.length > 0) {
                return it[0].type;
            }
            return null;
        },
        // 取消按钮
        cancel() {
            this.open = false;
            // this.form.list = this.listBackup;
            this.dataList = [
                {
                    begin: '00:00:00',
                    end: '00:59:59',
                    type: '',
                },
                {
                    begin: '01:00:00',
                    end: '01:59:59',
                    type: '',
                },
                {
                    begin: '02:00:00',
                    end: '02:59:59',
                    type: '',
                },
                {
                    begin: '03:00:00',
                    end: '03:59:59',
                    type: '',
                },
                {
                    begin: '04:00:00',
                    end: '04:59:59',
                    type: '',
                },
                {
                    begin: '05:00:00',
                    end: '05:59:59',
                    type: '',
                },
                {
                    begin: '06:00:00',
                    end: '06:59:59',
                    type: '',
                },
                {
                    begin: '07:00:00',
                    end: '07:59:59',
                    type: '',
                },
                {
                    begin: '08:00:00',
                    end: '08:59:59',
                    type: '',
                },
                {
                    begin: '09:00:00',
                    end: '09:59:59',
                    type: '',
                },
                {
                    begin: '10:00:00',
                    end: '10:59:59',
                    type: '',
                },
                {
                    begin: '11:00:00',
                    end: '11:59:59',
                    type: '',
                },
                {
                    begin: '12:00:00',
                    end: '13:59:59',
                    type: '',
                },
                {
                    begin: '13:00:00',
                    end: '13:59:59',
                    type: '',
                },
                {
                    begin: '14:00:00',
                    end: '14:59:59',
                    type: '',
                },
                {
                    begin: '15:00:00',
                    end: '15:59:59',
                    type: '',
                },
                {
                    begin: '16:00:00',
                    end: '16:59:59',
                    type: '',
                },
                {
                    begin: '17:00:00',
                    end: '17:59:59',
                    type: '',
                },
                {
                    begin: '18:00:00',
                    end: '18:59:59',
                    type: '',
                },
                {
                    begin: '19:00:00',
                    end: '19:59:59',
                    type: '',
                },
                {
                    begin: '20:00:00',
                    end: '20:59:59',
                    type: '',
                },
                {
                    begin: '21:00:00',
                    end: '21:59:59',
                    type: '',
                },
                {
                    begin: '22:00:00',
                    end: '22:59:59',
                    type: '',
                },
                {
                    begin: '23:00:00',
                    end: '23:59:59',
                    type: '',
                },
            ];
        },
        submitForm1() {
            const objs = JSON.parse(JSON.stringify(this.dataList));
            objs.map((item) => {
                if (item.type && item.type == 7) {
                    item.price = this.submitData['spikesPrice'];
                } else if (item.type && item.type == 8) {
                    item.price = this.submitData['peaksPrice'];
                } else if (item.type && item.type == 9) {
                    item.price = this.submitData['parityPrice'];
                } else if (item.type && item.type == 10) {
                    item.price = this.submitData['lowEbbPrice'];
                } else {
                    item.price = 0;
                }
            });
            const priceStatistics = [];
            objs.map((item) => {
                const datas = {
                    id: item.id,
                    begin: item.begin,
                    end: item.end,
                    type: item.type,
                    price: item.price,
                };
                priceStatistics.push(datas);
            });
            putUnitPriceSet(priceStatistics).then((res) => {
                if (res) {
                    this.open = false;
                    this.getUnitPriceSet();
                    this.getUnitPriceSetRecord();
                    this.cancel();
                }
            });
        },
        submitForm(list) {
            let updateList = [];
            list.forEach((key) => {
                const tp = this.getTypeIndex(key);
                const row = this.form.list.filter((item) => item.type === tp)[0];
                updateList.push({
                    id: row.id,
                    type: tp,
                    price: this.submitData[key],
                });
            });

            putUnitPriceSet(updateList).then((res) => {
                if (res) {
                    this.$message.success('操作成功');
                    this.getUnitPriceSet();
                }
            });
        },
        // 跳转详情页
        jumpDetail(type) {
            this.$router.push({
                path: '/energy/detail',
                query: {
                    type: type.join(','),
                },
            });
        },
        toDetail() {
            priceEcho().then((res) => {
                res.data.map((item) => {
                    item.begin = item.startTime;
                    item.end = item.endTime;
                    // if(item.type == 7 ) {
                    //   this.submitData.spikesPrice = item.price || ''
                    // } else if (item.type == 8) {
                    //   this.submitData.peaksPrice = item.price || ''
                    // } else if (item.type == 9) {
                    //   this.submitData.parityPrice = item.price || ''
                    // } else if (item.type == 10) {
                    //   this.submitData.lowEbbPrice =  item.price || ''
                    // }
                });
                this.dataList = res.data;
                this.open = true;
            });
            // this.open = true;
            // this.listBackup = JSON.parse(JSON.stringify(this.form.list))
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
        margin-bottom: 30px;
    }
}

.content-item {
    display: flex;
    align-items: center;

    .el-input {
        width: 130px;
        margin-right: 5px;
    }
}

.content-action {
    text-align: end;
}

.set_dialog {
    ::v-deep .el-dialog {
        .el-dialog__body {
            padding: 0px 20px !important;
            padding-top: 10px;
        }
    }
}

.dialog_content_top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-top: 20px;
    margin-bottom: 20px;
}

.dialog_content_bottom {
    height: 480px;
    display: flex;
    flex-direction: column;
    flex-wrap: wrap;

    .single_bottom_data {
        margin-bottom: 15px;
    }
}
</style>
