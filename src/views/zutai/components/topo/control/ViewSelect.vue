<template>
  <div :id="detail.identifier" :style="{
        fontSize: detail.style.fontSize + 'px',
        fontFamily: detail.style.fontFamily,
        color: detail.style.foreColor,
        textAlign: detail.style.textAlign,
        lineHeight: detail.style.position.h + 'px',
        border: detail.style.waterBorderWidth + 'px solid !important',
        borderRadius: detail.style.borderRadius + 'px !important',
        borderColor: detail.style.waterBorderColor,
        fontWeight: detail.style.fontWeight
    }" >
      <el-select v-model="editedContent" size="small" class="view-select" @change="changeHandle">
         <el-option v-if="detail.dataBind.modelDatatype == 'enum'" v-for="item in detail.dataBind.specs.enumList" :key="item.value" :value="item.value" :label="item.text"></el-option>
         <el-option v-else value="">无</el-option>
      </el-select>
  </div>
</template>

<script>

import BaseView from './View';
import topoUtil from '@/views/zutai/components/topo/util/topo-util';

export default {
  name: 'view-select',
  extends: BaseView,
  data() {
    return {
      isEditing: false,
      editedContent: "",
    }
  },
  watch: {
    paramValue(newVal, oldVal) {
      //数值初始化
      let paramValue = newVal;
      this.detail.style.text = paramValue;
      this.editedContent = paramValue;
    },
  },
    /*
    *  {
  "type": "select",
  "icon": "views/zutai/components/topo/images/select.png",
  "componentShow": [
    "参数绑定",
    "组件颜色",
    "单击",
    "动画",
    "状态字段"
  ],
  "action": [],
  "dataBind": {
    "queryParam": {},
    "imei": "D1I68H029G73",
    "paramField": "meiju",
    "paramName": "枚举类型测试",
    "driveName": null,
    "action": "操作变量",
    "paramValue": "",
    "redirectUrl": "",
    "paramUnit": "",
    "stateTextList": [],
    "specs": {
      "type": "enum",
      "showWay": "select",
      "enumList": [
        {
          "text": "按钮1",
          "value": "1"
        },
        {
          "text": "按钮2",
          "value": "2"
        },
        {
          "text": "按钮3",
          "value": "3"
        }
      ]
    },
    "identifiers": [],
    "acquisitionFormula": null,
    "writeFormula": null,
    "readWriteType": null,
    "dataType": null,
    "modelDatatype": "enum",
    "djAction": true,
    "openModels": 0
  },
  "dataAction": {
    "imei": "",
    "paramField": "",
    "paramName": "",
    "paramJudge": "",
    "paramJudgeData": "",
    "rotationSpeed": "中",
    "translateList": []
  },
  "style": {
    "position": {
      "x": 491.33,
      "y": 442,
      "w": 200,
      "h": 50
    },
    "backColor": "#fff",
    "foreColor": "#000",
    "zIndex": 1,
    "transform": 0,
    "transformType": "rotate(0deg)",
    "textAlign": "center",
    "fontSize": 14,
    "fontFamily": "Arial",
    "text": "0",
    "fontWeight": 100,
    "visible": true,
    "borderWidth": 0,
    "borderStyle": "solid",
    "borderColor": "#ccccccff",
    "temp": {
      "position": {
        "x": 491.33,
        "y": 442
      }
    }
  },
  "identifier": "e1606c2e81504764953f2b4a3d3ca569",
  "name": "CL-select2"
}
*  */
  methods: {
      changeHandle() {
      if (this.editedContent != undefined && this.detail.dataBind.action == '操作变量') {
        // 退出编辑模式时更新内容
        this.detail.dataBind.paramValue = this.editedContent;
        this.$emit('controChange', this.detail.dataBind)
      }
    },
  },
}
</script>

<style lang="scss" scoped>
.view-select {
  height: 100%;
  width: 100%;
   ::v-deep input {
       border: 0;
    }
}
</style>
