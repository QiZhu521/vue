<template>
    <div>
        <el-card style="margin: 10px">
            <el-row :gutter="10">
                <i class="el-icon-arrow-left" @click="goBack()"></i>
                <el-divider direction="vertical"></el-divider>
                <span>分配组态</span>
            </el-row>
            <el-divider></el-divider>
            <div style="width: 70%">
                <el-row>
                    <el-form ref="queryForm" :model="queryParams">
                        <el-col :span="6">
                            <el-form-item prop="pageName">
                                <el-input v-model="queryParams.pageName" :placeholder="'请输入页面名称'" clearable
                                          style="width: 95%"></el-input>
                            </el-form-item>
                        </el-col>
                        <el-col :span="1.5">
                            <el-button icon="el-icon-search" type="primary" @click="handleQuery">查询</el-button>
                        </el-col>
                        <el-button icon="el-icon-refresh-left" style="margin-left: 5px" @click="resetQuery">重置
                        </el-button>
                    </el-form>
                </el-row>
            </div>
            <div class="general">
                <div class="topLeft">
                    <div style="padding: 10px 10px; background-color: #f8f8f9">
                        <span style="font-size: 15px; font-weight: bold">所有组态</span>
                        <span style="font-size: 15px; font-weight: bold; float: right">{{ selectedCount }}/{{
                                this.count
                            }}</span>
                    </div>
                    <el-row>
                        <el-table ref="leftTableData" :border="false" :data="menuTableData" max-height="373"
                                  style="width: 100%" @selection-change="changeCheckBoxValueLeft">
                            <template slot="empty">
                                <el-empty :image-size="100" description="暂无数据"></el-empty>
                            </template>
                            <el-table-column :selectable="checkSelectable" type="selection"
                                             width="55"></el-table-column>
                            <el-table-column label="DeviceKey" prop="guid" show-overflow-tooltip></el-table-column>
                            <el-table-column label="页面名称" prop="pageName" show-overflow-tooltip></el-table-column>
                            <el-table-column label="页面大小" prop="pageSize" show-overflow-tooltip></el-table-column>
                        </el-table>
                    </el-row>
                </div>
                <div class="topCenter">
                    <el-button :disabled="add" type="primary" @click="rightAdd"><i
                        class="el-icon-arrow-right el-icon--right"></i></el-button>
                    <el-button :disabled="del" type="primary" @click="leftDelete"><i
                        class="el-icon-arrow-left el-icon--left"></i></el-button>
                </div>
                <div class="topRight">
                    <div style="padding: 10px 10px; background-color: #f8f8f9">
                        <span style="font-size: 15px; font-weight: bold">已选组态</span>
                        <span style="font-size: 15px; font-weight: bold; float: right">{{ selectedCount1 }}/1</span>
                    </div>
                    <el-row>
                        <el-table ref="rightTableData" :border="false" :data="rightTableData" max-height="373"
                                  style="width: 100%" @selection-change="changeCheckBoxValueRight">
                            <template slot="empty">
                                <el-empty :image-size="100" description="暂无数据"></el-empty>
                            </template>
                            <el-table-column type="selection" width="55"></el-table-column>
                            <el-table-column label="DeviceKey" prop="guid" show-overflow-tooltip></el-table-column>
                            <el-table-column label="页面名称" prop="pageName" show-overflow-tooltip></el-table-column>
                            <el-table-column label="页面大小" prop="pageSize" show-overflow-tooltip></el-table-column>
                        </el-table>
                    </el-row>
                </div>
            </div>
            <div class="pagination-container">
                <pagination v-show="total > 0" :limit.sync="queryParams.pageSize" :page.sync="queryParams.pageNum"
                            :page-sizes="[10, 20, 30, 40]" :pager-count="5" :total="total" @pagination="getlist"/>
            </div>
            <div style="width: 100%">
                <el-form ref="allotForm" label-position="top" :model="allotForm" :rules="allotRules" :inline="true">
                    <div style="width: 45%; margin: 60px 0">
                        <el-form-item label="电机">
                            <el-select v-model="deviceGroupId" placeholder="请选择电机" @change="getTableData">
                                <el-option
                                    v-for="item in optionsdianzhan"
                                    :key="item.groupId"
                                    :label="item.groupName"
                                    :value="item.groupId">
                                </el-option>
                            </el-select>
                        </el-form-item>
                    </div>
                </el-form>
            </div>
        </el-card>
        <div class="footer">
            <el-button type="primary" @click="confirmDistribution">确定分配</el-button>
        </div>
    </div>
</template>
<script type="text/javascript">
import Treeselect from '@riophae/vue-treeselect';
import '@riophae/vue-treeselect/dist/vue-treeselect.css';
import {deptsTreeSelect} from '@/api/system/user';
import {listBDeviceZhZt} from '@/views/zutai/api/zutai/zutai';
import {listGroup} from './../../../api/iot/group';
import {addZuitai,listZuitai,delZuitai} from './../../../views/zutai/api/zutai/zutai';
import {allocationsApi} from '@/views/zutai/api/zutai/bEchartZt';

export default {
    components: {
        Treeselect,
    },
    data() {
        return {
            total: 0,
            queryParams: {
                pageNum: 1,
                pageSize: 10,
                orderByColumn: 'id',
                isAsc: 'desc',
            },
            count: 0,
            // 导入表单
            allotForm: {
                deptId: 0,
                productId: 0,
                builds: 0,
                buildsbh: 0,
                deviceGrouping: null,
                dianzhanIds: 0
            },
            buildings: {},
            deviceIds: {},
            selectedCount: 0,
            // 机构树选项
            deptOptions: [],
            selectedRow: null,
            add: true,
            del: true,
            leftTableData: [],
            rightTableData: [],
            selectedListLeft: [], // 点击左边选中的组态
            selectedListRight: [], // 点击右边选中的组态
            menuTableData: [],
            optionsBuild: [],
            optionsdianzhan: [],
            deviceGroupId:null,
            // 导入分配表单校验
            allotRules: {
                // deptId: [{ required: true, message: '目标机构不能为空', trigger: 'change' }],
                deviceGroupId: [{required: true, message: '电机不能为空', trigger: 'change'}],
                // builds: [{ required: true, message: '楼栋不能为空', trigger: 'change' }],
                // deviceGrouping: [{ required: true, message: '设备组不能为空', trigger: 'change' }],
            },
        };
    },
    computed: {
        selectedCount1() {
            return this.rightTableData.length;
        },
    },
    watch: {
        selectedListLeft: function (val) {
            if (val.length === 1) {
                this.add = false;
            } else {
                this.add = true;
            }
        },
        selectedListRight: function (val) {
            if (val.length) {
                this.del = false;
            } else {
                this.del = true;
            }
        },
    },
    created() {
        this.getDeptTree();
        this.getlist();
        this.getlistGroup();
    },
    methods: {
        handleChange(valueBuild) {
            console.log('valueBuild', valueBuild);
            this.allotForm.builds = valueBuild[valueBuild.length - 1];
            console.log('valueBuild', this.allotForm.builds);
        },
        getlistGroup() {
            listGroup().then((res) => {
                console.log('optionsdianzhan', res.rows)
                this.optionsdianzhan = res.rows;
            });
        },
        // 获取
        getlist() {
            this.loading = true;
            listBDeviceZhZt(this.queryParams).then((response) => {
                this.menuTableData = response.rows;
                // isSelect用于判断是否可选
                this.menuTableData.map((item) => {
                    this.leftTableData.push(
                        Object.assign(item, {
                            isSelect: 0,
                        }),
                    );
                });
                console.log("getlist rightTableData")
                // 分页后保持已选中状态
                if (this.rightTableData.length != 0) {
                    this.menuTableData.forEach((item, index) => {
                        this.rightTableData.forEach((item1) => {
                            if (item1.id == item.id) {
                                item.isSelect = 1;
                            }
                        });
                    });
                }
                this.total = response.total;
                if (this.count === 0) {
                    this.count = this.total;
                }
                this.loading = false;
            });
        },
        /** 搜索按钮操作 */
        handleQuery() {
            this.queryParams.pageNum = 1;
            this.getlist();
        },
        /** 重置按钮操作 */
        resetQuery() {
            this.rightTableData = [];
            this.allotForm.builds = 0;
            this.allotForm.deviceGrouping = null;
            this.deviceGroupId=null;
            this.resetForm('queryForm');
            this.handleQuery();
        },
        /** 查询机构下拉树结构 */
        getDeptTree() {
            this.allotForm.deptId = null;
            deptsTreeSelect().then((response) => {
                this.deptOptions = response.data;
            });
        },
        /** 返回按钮 */
        goBack() {
            const obj = {
                path: '/zutai/device',
            };
            this.$tab.closeOpenPage(obj);
        },
        // 右边增加的数据
        rightAdd() {
            if (this.selectedCount1 === 1) {
                this.add = false;
                this.$modal.msgWarning('已选组态中存在数据,要更换请先移除！');
                return;
            }
            if(!this.deviceGroupId){
                this.$modal.msgWarning('请选择要分配的电站！');
                return;
            }
            let leftTableData = JSON.parse(JSON.stringify(this.menuTableData));
            leftTableData.forEach((item, index) => {
                this.selectedListLeft.forEach((item1) => {
                    if (item.id == item1.id) {
                        this.rightTableData = this.rightTableData.concat(item).sort((a, b) => {
                            return a.id - b.id;
                        });
                        item.isSelect = 1;
                    }
                });
            });
            if (this.selectedCount1 != 0) {
                this.count = this.count - this.selectedListLeft.length;
            }
            leftTableData = leftTableData.filter((val) => {
                return val;
            });
            this.menuTableData = leftTableData;
            this.selectedListLeft = [];
        },
      // 删除的数据
      leftDelete() {
          let rightTableData = JSON.parse(JSON.stringify(this.rightTableData));
          if(rightTableData[0].did==null || rightTableData[0].did==undefined || rightTableData[0].did==''){
              this.rightTableData = [];
              return;
          }
          delZuitai(rightTableData[0].did).then((response => {
              console.log('response', response);
              if (response.code === 200) {
                  this.menuTableData.forEach((item2) => {
                      if (item2.id === rightTableData[0].id) {
                          item2.isSelect = true;
                      }
                  });
                  this.rightTableData = [];
                  this.getlist();
                  this.$modal.msgSuccess('删除成功');
              }
          }));
      },

        checkSelectable(row) {
            let flag = true;
            if (row.isSelect === 0) {
                flag = true;
            } else {
                flag = false;
            }
            return flag;
        },
        // 左边数据
        changeCheckBoxValueLeft(val) {
            this.selectedListLeft = val;
            this.selectedCount = val.length;
        },
        // 右边
        changeCheckBoxValueRight(val) {
            this.selectedListRight = val;
        },
        // 确定分配操作
        confirmDistribution() {
            if(!this.deviceGroupId){
                this.$modal.msgWarning('请选择要分配的电站！');
                return;
            }
            this.$refs['allotForm'].validate((valid) => {
                if (valid) {
                    var form={};
                    form.deviceGroupId=this.deviceGroupId;
                    form.zutaiId=this.rightTableData[0].id;
                    console.log('form：', form)
                    addZuitai(form).then((response) => {
                        if (response.code === 200) {
                            this.$modal.msgSuccess(response.msg);
                            this.resetQuery();
                        } else {
                            this.$modal.msgError(response.msg);
                        }
                    });
                }
                // listZuitai().then((response) => {
                //     this.rightTableData=response.rows;
                // });
            });
        },
        getTableData(){
            listZuitai({deviceGroupId:this.deviceGroupId}).then((response) => {
                this.rightTableData=response.rows;
            });

        }
    },
};
</script>
<style lang="scss">
.topCenter {
    .el-button + .el-button {
        margin-left: 0px;
        margin-top: 10px;
    }
}

.vue-treeselect__label {
    font-weight: normal;
    font-size: 14px;
    /* 取消加粗 */
}

.general {
    display: flex;
    align-items: center;
}

.topLeft {
    width: 45%;
    height: 373px;
}

.topCenter {
    width: 10%;
    display: flex;
    flex-direction: column;
    align-items: center;
}

.topRight {
    width: 45%;
    height: 373px;
}

.footer {
    position: fixed;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 999;
    padding: 20px 50px 20px 360px;
    margin-bottom: 0 !important;
    color: #fff;
    text-align: center;
    box-shadow: 0 0 10px rgba(0, 0, 0, 0.08);
}

.pagination-container {
    text-align: left;
    width: 45%;
    margin-left: 200px;
    margin-top: 20px;
}
</style>
