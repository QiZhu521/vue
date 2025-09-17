<template>
  <div class="common_child">
    <div class="device_child_box">
      <div v-for="(item, index) in thingsModelList" :key="index" class="single_device_child">
        <el-image :src="require('../images/common.png')" fit="cover" style="width:50px;height:50px;"></el-image>
        <div class="device_child_name">{{ item.name }}</div>
        <div class="device_child_tips">{{ item.tips }}</div>
        <div class="page_line"></div>
        <el-switch
            v-model="item.isTop"
            :active-value="1"
            :inactive-value="0"
            :width="50"
            active-color="#3399FF"
            style="height: 24px"
            @change="switchChange(item, index)">
        </el-switch>
      </div>
    </div>
  </div>
</template>

<script>

export default {
  name: "running-status",
  components: {},
  props: {
    device: {
      type: Object,
      default: null
    },
    thingsModelList: {
      type: Array,
      default: () => []
    }
  },
  // watch: {
  //   thingsModelList(newVal){
  //     console.log(newVal, '322')
  //   }
  // },
  data() {
    return {
      deviceList: [
        {
          name: '设备反控',
          tips: '设备反控已关闭',
          status: false
        }
      ]
    }
  },
  created() {

  },
  methods: {
    switchChange(val, index) {
      const obj = {
        value: val,
        index: index
      }
      this.$emit('changeStatus', obj)
    },
  },
}
</script>

<style lang="scss" scoped>
.common_child {
  // background: #fff;
}

.device_status {
  font-size: 16px;
  line-height: 24px;
  color: #333;
  margin-bottom: 20px;
  font-weight: 500;
}

.page_title {
  margin: 20px 0px;
}

.device_child_box {
  display: flex;
  flex-wrap: wrap;
  align-items: center;

  .single_device_child {
    width: 160px;
    height: 193px;
    background: linear-gradient(180deg, rgba(51, 153, 255, 0.1) 0%, rgba(255, 255, 255, 0) 100%, #3399FF 100%);
    border-radius: 0px 0px 0px 0px;
    opacity: 1;
    border: 1px solid rgba(0, 0, 0, 0.08);
    display: flex;
    box-sizing: border-box;
    padding: 20px;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    margin-left: 20px;

    .device_child_name {
      font-weight: 500;
      color: #333333;
      line-height: 24px;
      font-size: 16px;
      margin-top: 10px;
    }

    .device_child_tips {
      font-weight: 400;
      color: #999999;
      line-height: 20px;
      font-size: 14px;
    }

    .page_line {
      height: 1px;
      width: 100%;
      background: rgba(0, 0, 0, 0.08);
      margin: 10px 0px;
    }
  }

  .single_device_child:first-of-type {
    margin-left: 0px;
  }
}

::v-deep.el-switch {
  height: 24px;

  .el-switch__core {
    height: 24px;
  }

  .el-switch__core::after {
    top: 2px;
    height: 18px;
    width: 18px;
  }
}
</style>
