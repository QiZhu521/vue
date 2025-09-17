<template>
    <div class="device-detail-page">
        <el-card class="main-card">
            <div class="common_title">
                <div>设备图片</div>
                <div>
                    <template>
                        <el-button plain size="mini" type="info" @click="closeEditForm">取消</el-button>
                        <el-button icon="el-icon-finished" plain size="mini" type="success" @click="saveForm">保存</el-button>
                    </template>
                </div>
            </div>
            <div class="common_body">
                <image-upload ref="image-upload" v-model="imgs" :fileSize="10" :limit="10"></image-upload>
            </div>
        </el-card>
    </div>
</template>
<script>
import imageUpload from '../components/ImageUpload';
import { listImgs, batchAddImgs } from '../api/maintain/device-imgs';

export default {
    components: {
        imageUpload,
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
            isEdit: false,
            imgs: [],
            oldImgs: {},
            list: [],
        };
    },
    methods: {
        /**获取上传图片的路径 */
        getImagePath(data) {
            console.log('图片', data);
        },
        getImgs(deviceId) {
            this.deviceId = deviceId;
            listImgs({
                deviceId: deviceId,
            }).then((resp) => {
                this.list = resp.rows;
                this.imgs = this.list.map((row) => row.imgUrl);
                this.oldImgs = JSON.parse(JSON.stringify(this.imgs));
            });
        },
        closeEditForm() {
            this.imgs = JSON.parse(JSON.stringify(this.oldImgs));
        },
        saveForm() {
            if (this.imgs && this.imgs.length > 0) {
                const imgs = this.imgs.split(',');
                const imgList = imgs.map((i) => ({
                    imgUrl: i,
                    deviceId: this.deviceId,
                }));
                batchAddImgs(imgList).then((resp) => {
                    this.$modal.msgSuccess('保存成功');
                });
            }
        },
    },
};
</script>
<style lang="scss" scoped>
.common_title {
    font-size: 18px;
    line-height: 20px;
    color: #000;
    font-weight: 600;
    border-bottom: 1px solid #e8e8e8;
    padding: 0 20px 10px 0;
    display: flex;
    align-items: center;
    justify-content: space-between;
}

.common_body {
    padding: 20px 20px 20px 0;
}
</style>
