<template>
  <div class="common_page">
    <div ref="mainContent" class="main_content">
      <el-form ref="queryForm" :model="formData" label-width="120px">
        <el-card style="margin-bottom:10px;">
          <div class="common_titless alone_title">新增备件</div>
          <div class="common_line"></div>
          <el-row>
            <el-col :span="12">
              <el-form-item label="备件编码:" prop="partNumber">
                <el-input v-model="formData.partNumber" :readonly="true"
                          placeholder="系统自动生成"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="备件名称:" prop="partName">
                <el-input v-model="formData.partName"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="规格型号:" prop="model">
                <el-input v-model="formData.model"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="备件类别:" prop="partType">
                <el-input v-model="formData.partType"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="备件单位:" prop="partUnit">
                <el-input v-model="formData.partUnit"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="生产厂商:" prop="partFactory">
                <el-input v-model="formData.partFactory"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="24">
              <el-form-item label="备注:" prop="remark">
                <el-input v-model="formData.remark"
                          :autosize="{ minRows: 3, maxRows: 6}"
                          type="textarea"></el-input>
              </el-form-item>
            </el-col>
          </el-row>
        </el-card>
        <el-card style="margin-bottom:10px;">
          <div class="common_titless alone_title">库存信息</div>
          <div class="common_line"></div>
          <el-row>
            <el-col :span="12">
              <el-form-item label="库存上限:" prop="stockMax">
                <el-input v-model="formData.stockMax"
                          placeholder="请输入"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="库存下限:" prop="stockMin">
                <el-input v-model="formData.stockMin"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="更换周期:" prop="partCycle">
                <el-input v-model="formData.partCycle"></el-input>
              </el-form-item>
            </el-col>
          </el-row>
        </el-card>
        <el-card style="margin-bottom:10px;">
          <div class="common_titless alone_title">
            <span>关联设备</span>
            <div class="btns">
              <el-button type="primary" @click="glsbClick">添加</el-button>
            </div>
          </div>
          <div class="page_content_bottom">
            <sysTable :columns="glsbTableColumns" :data="glsbTableData">
              <template #operation="scope">
                <el-button type="text" @click="glsbCancelAsso(scope.scope.row)">取消</el-button>
              </template>
            </sysTable>
          </div>
        </el-card>

        <el-card style="margin-bottom:10px;">
          <div class="common_titless alone_title">备件图片</div>
          <div class="common_line"></div>
          <el-row>
            <el-col :span="24">
              <image-upload ref="image-upload" v-model="partImgs" :fileSize="10" :limit="10"></image-upload>
            </el-col>
          </el-row>
        </el-card>

        <div class="text-center">
          <el-button type="primary" @click="submitClick">提交</el-button>
        </div>
      </el-form>
    </div>

    <!-- 设备列表 -->
    <deviceList ref="deviceList" @deviceEvent="getSelectProductDevice($event, 1)"></deviceList>
  </div>
</template>

<script>
import Title from '../components/Title';
import sysTable from '../components/SysTable'
import deviceList from "@/views/maintain/device/device-list.vue";
import ImageUpload from "../components/ImageUpload";
import {addSpareParts, savePartImgs} from "@/views/maintain/api/maintain/spareParts";

export default {
  name: 'sparePartsAdd',
  components: {
    deviceList,
    sysTable,
    Title,
    ImageUpload
  },
  data() {
    return {
      searchData: {
        itemType: 1,
        itemId: '',
        operatorName: '',
        relatedOrderNo: '',
        type: '',
        date: [],
        dateBegin: '',
        dateEnd: '',
        pageSize: 10,
        pageNum: 1
      },
      buildList: [
        {
          buildName: '入库',
          buildId: 1
        },
        {
          buildName: '出库',
          buildId: 2
        },
      ],
      setTableData: [],
      pageTotal: 0,
      setTableColumns: [
        {
          label: '出入库',
          prop: 'typeName',
          minWidth: '180',
          align: 'center',
          fixed: 'left',
          showOverflowTooltip: true
        },
        {
          label: '时间',
          prop: 'createTime',
          minWidth: '180',
          align: 'center',
          showOverflowTooltip: true
        },
        {
          label: '操作人',
          prop: 'operatorName',
          minWidth: '180',
          align: 'center',
          showOverflowTooltip: true
        },
        {
          label: '数量',
          prop: 'quantity',
          minWidth: '180',
          align: 'center',
          showOverflowTooltip: true
        },
        {
          label: '库存',
          prop: 'remainingStock',
          minWidth: '180',
          // fixed: 'right',
          align: 'center'
        },
        {
          label: '关联订单',
          prop: 'relatedOrderNo',
          minWidth: '180',
          align: 'center',
          showOverflowTooltip: true
        }
      ],
      buttonLoading: false,
      formData: {
        imageUrlList: [],
      },
      addOrEditTitle: '新增',
      addOrEditDialog: false,
      warehousingDialog: false,
      outLibraryDialog: false,
      materialNumber: '',
      isEdit: false,
      glsbTable: {
        pageNum: 1,
        pageTotal: 0,
        pageSize: 10,
      },
      glsbTableData: [],
      glsbTableColumns: [
        {label: '设备id', prop: 'deviceId', align: 'center'},
        {label: '设备编号', prop: 'deviceNumber', align: 'center'},
        {label: '设备名称', prop: 'deviceName', align: 'center'},
        {label: '规格型号', prop: 'deviceModelName', align: 'center'},
        {label: '设备类型', prop: 'deviceProductName', align: 'center'},
        {label: '设备部位', prop: 'devicePlace', align: 'center'},
        {label: '存放位置', prop: 'devicePlacement', align: 'center'},
        {label: '设备状态', prop: 'deviceStatus', align: 'center'},
        {label: '使用部门', prop: 'deviceDeptName', align: 'center'},
        {label: '操作', prop: 'operation', align: 'center'}
      ],
      partImgs: [],

    }
  },
  mounted() {
  },
  methods: {

    glsbClick() {
      // 刷新子组件
      this.$refs.deviceList.queryParams.pageNum = 1;
      this.$refs.deviceList.openDeviceList = true;
      this.$refs.deviceList.getList();
    },

    glsbCancelAsso(row) {
      this.$modal.confirm('确认取消关联？').then(() => {
        this.formData.deviceNums.splice(row.id);
      });
    },
    /**获取选中的产品或设备
     * type 1=设备集合，2=产品
     */
    getSelectProductDevice(data, type) {
      if (data.selectedDeviceList) {
        this.glsbTableData.push(...data.selectedDeviceList.map(row => ({
          deviceId: row.deviceId,
          deviceName: row.deviceName,
          deviceNumber: row.serialNumber,
          deviceModelName: row.modelName,
          deviceProductName: row.productName,
          devicePlace: row.place,
          devicePlacement: row.placement,
          deviceStatus: row.status,
          deviceDeptName: row.deptName,
        })));
      }
    },
    submitClick() {
      this.formData.deviceList = this.glsbTableData;
      if (this.partImgs && this.partImgs.length > 0) {
        const imgs = this.partImgs.split(',');
        const imgList = imgs.map(i => ({
          imgUrl: i,
        }))
        this.formData.imageUrlList = imgList;
      }
      addSpareParts(this.formData).then(resp => {
        this.$modal.msgSuccess("保存成功");
        this.$router.go(-1);
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.common_page {
  height: 100%;
  width: 100%;
  background: #f3f4f5;
  overflow: auto;

  .common_titless {
    margin: 10px 0;
    display: flex;
    justify-content: space-between;
    align-items: center;

    .btns {
      text-align: right;
    }
  }
}

.main_content {
  padding: 16px 20px;
}

::v-deep.el-card {
  border-radius: 8px;
}

.page_content {
  background: #fff;
  box-sizing: border-box;
  padding: 20px 20px 30px 20px;
  border-radius: 8px;

  .page_content_head {
    display: flex;
  }
}

::v-deep.sys_table {
  .tableHeaderRow {
    cursor: pointer;

    .tableHeaderCell:active {
      opacity: 0.6;
    }

    .tableHeaderCell:last-of-type:active {
      opacity: 1;
    }

    .tableHeaderCell:first-of-type:active {
      opacity: 1;
    }

    .tableHeaderCell:last-of-type {
      cursor: default;
    }

    .tableHeaderCell:first-of-type {
      cursor: default;
    }
  }
}

.ope_btn {
  width: 44px;
  height: 28px;
  line-height: 28px;
  color: #3399FF;
  font-size: 14px;
  background: #FFFFFF;
  border-radius: 4px 4px 4px 4px;
  border: 1px solid rgba(0, 85, 255, 0.5);
  padding: 0px;
}

.del_btn {
  width: 44px;
  height: 28px;
  background: #FFFFFF;
  line-height: 28px;
  color: #FF4C4D;
  font-size: 14px;
  border-radius: 4px 4px 4px 4px;
  opacity: 1;
  border: 1px solid rgba(255, 76, 77, 0.5);
  padding: 0px;
}

::v-deep.el-form {
  .el-form-item {
    .el-form-item__label {
      color: #666;
      font-size: 14px;
      font-weight: 400;
    }
  }
}

::v-deep.seach_form {
  .el-form-item {
    margin-bottom: 0px;
  }
}

.warehousing_dialog {
  ::v-deep.el-form {
    .el-form-item {
      margin-bottom: 10px;
    }

    .el-form-item:last-of-type {
      margin-bottom: 0px;
    }
  }
}

.outLibrary_dialog {
  ::v-deep.el-form {
    .el-form-item {
      margin-bottom: 10px;
    }

    .el-form-item:last-of-type {
      margin-bottom: 0px;
    }
  }
}

.dialog_content {
  background: #F3F4F5;
  width: 100%;
  padding: 10px;
  margin-bottom: 20px;

  .dialog_content_title {
    color: #333;
    font-size: 20px;
    font-weight: bold;
    line-height: 30px;
    margin-bottom: 10px;
  }
}

.alone_title {
  margin-bottom: 20px;
}

.common_line {
  margin: 20px 0;
  height: 1px;
  background: rgba(0, 0, 0, 0.08);
}
</style>
