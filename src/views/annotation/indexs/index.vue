<template>
    <div class="drawing-preview-container" style="padding: 20px; box-sizing: border-box;">

        <!-- PDF 列表 -->
        <el-card shadow="hover" style="margin-bottom: 20px;">
            <div slot="header" class="clearfix">
                <span>PDF图纸列表</span>
                <el-button style="float:right;" type="primary" size="mini" @click="handleAdd">
                    上传PDF
                </el-button>
            </div>
            <el-table
                :data="pdfList"
                border
                size="mini"
                style="width:100%"
                @row-click="handlePdfRowClick"
                row-key="fileId"
                :highlight-current-row="true"
            >
                <el-table-column label="序号" type="index" width="60" align="center" />
                <el-table-column prop="fileName" label="PDF文件名" min-width="220" />
                <el-table-column prop="createTime" label="上传时间" width="180" align="center" />
                <el-table-column label="标注数量" width="100" align="center">
                    <template slot-scope="scope">
                        {{ getPdfAnnotationCount(scope.row.fileId) }}
                    </template>
                </el-table-column>
                <el-table-column label="操作" width="180" align="center">
                    <template slot-scope="scope">
                        <el-button type="text" icon="el-icon-edit" @click.stop="handleEdit(scope.row)">
                            编辑
                        </el-button>
                        <el-button type="text" icon="el-icon-delete" @click.stop="deletePdf(scope.row.fileId)" style="color:#f56c6c">
                            删除
                        </el-button>
                    </template>
                </el-table-column>
            </el-table>
        </el-card>

        <!-- PDF 预览 & 标注 -->
        <el-card shadow="hover" style="height: calc(100vh - 260px); position:relative;">
            <div slot="header">PDF图纸预览 & 标注</div>
            <div style="display:flex; align-items:center; margin-bottom:10px; gap:10px;">
                <el-button size="small" @click="toggleAnnotation" :type="isAnnotationMode ? 'success' : 'primary'">
                    {{ isAnnotationMode ? '✅ 标注模式' : '✋ 浏览模式' }}
                </el-button>
                <el-button size="small" type="danger" icon="el-icon-delete" @click="deleteMultipleAnnotations"
                           :disabled="selectedAnnotationIds.length === 0">
                    删除选中 ({{ selectedAnnotationIds.length }})
                </el-button>
            </div>

            <div v-if="currentPdf.fileId" style="display:flex; gap:10px; margin-bottom:10px; align-items:center;">
                <span>选择产品：</span>
                <el-select v-model="productId" placeholder="请选择产品" @change="getDeviceListByProductId" style="width:280px;">
                    <el-option v-for="item in productList" :key="item.productId" :label="item.productName" :value="item.productId" />
                </el-select>

                <span>选择设备：</span>
                <el-select v-model="selectedDeviceId" placeholder="请选择设备" style="width:280px;">
                    <el-option v-for="item in availableDeviceList" :key="item.deviceId" :label="item.deviceName" :value="item.deviceId" />
                </el-select>

                <span>图标样式：</span>
                <el-select v-model="selectedIconKey" placeholder="选择图标" style="width:180px;">
                    <el-option label="默认图标(蓝)" value="default" />
                    <el-option label="灯具图标" value="lamp" />
                    <el-option label="传感器" value="sensor" />
                    <el-option label="摄像头" value="camera" />
                </el-select>

                <el-input v-model="annotationContent" placeholder="输入标注内容" style="width:280px;" />
            </div>

            <div v-if="currentPdf.fileId" class="preview-wrapper"
                 style="width:100%; height:calc(100% - 80px); border:1px solid #eee; background:#f9f9f9; position:relative;">
                <div class="scroll-container" ref="scrollContainer" style="width:100%; height:100%; overflow:auto; position:relative;">
                    <div class="content-wrapper" ref="contentWrapper" style="position:relative; width:fit-content; height:fit-content;">
                        <div ref="pdfContainer" style="position:relative; z-index:1;"></div>
                        <canvas ref="annotationCanvas" class="annotation-canvas" @click="handleCanvasClick"
                                @mousemove="handleCanvasMouseMove"
                                style="position:absolute; left:0; top:0; z-index:10; cursor:pointer;"></canvas>

                        <!-- 固定在标注点旁的悬浮框，可点击详情 -->
                        <div
                            v-show="tooltipVisible"
                            class="station-tooltip"
                            :style="{ left: tooltipX + 'px', top: tooltipY + 'px' }"
                        >
                            <div class="tooltip-header">
                                <span>设备信息</span>
                                <el-button type="text" style="color:#fff; padding:0 4px" @click="goToDeviceDetail">详情</el-button>
                            </div>
                            <div class="tooltip-body">
                                <div>编号：{{ tooltipData.deviceId }}</div>
                                <div>名称：{{ tooltipData.deviceName }}</div>
                                <div>状态：{{
                                        tooltipData.status == 3 ? '在线' :
                                            tooltipData.status == 2 ? '⚠️ 告警' :
                                                tooltipData.status == 4 ? '离线' : '未知'
                                    }}</div>
                                <div>地址：{{ tooltipData.networkAddress || tooltipData.installPlace || '无' }}</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div v-else style="color:#999; padding-top:20px; text-align:center;">
                请从上方列表选择一个 PDF 进行预览
            </div>
        </el-card>

        <!-- PDF 新增/编辑弹窗 -->
        <el-dialog :title="pdfForm.title" :visible.sync="pdfDialogVisible" width="500px" append-to-body>
            <el-form ref="pdfFormRef" model="pdfForm" label-width="80px">
                <el-form-item label="文件名称" prop="fileName">
                    <el-input v-model="pdfForm.fileName" placeholder="请输入文件名称" />
                </el-form-item>
                <el-form-item label="文件路径" prop="filePath">
                    <el-input v-model="pdfForm.filePath" placeholder="请上传文件" readonly />
                </el-form-item>
                <el-form-item label="上传文件">
                    <FileUpload :value="pdfForm.filePath" :limit="1" :file-size="50" :file-type="['pdf']" @input="handleFileUploaded" />
                </el-form-item>
            </el-form>
            <div slot="footer" class="dialog-footer">
                <el-button @click="pdfDialogVisible = false">取 消</el-button>
                <el-button type="primary" @click="submitPdfForm">确 定</el-button>
            </div>
        </el-dialog>
    </div>
</template>

<script>
import * as pdfjsLib from 'pdfjs-dist';
import pdfjsWorker from 'pdfjs-dist/build/pdf.worker.entry';
import FileUpload from '@/components/FileUpload/index.vue';

import {
    listPdf, getPdf, addPdf, updatePdf, delPdf,
    listAnnotation, addAnnotation, delAnnotation, delAnnotationBatch
} from '@/api/iot/annotation';

import { listShortProduct, selectDeviceById, selectProductAllList } from '@/api/iot/product';

export default {
    name: 'DrawingPreview',
    components: { FileUpload },
    data() {
        return {
            pdfList: [],
            currentPdf: {},
            annotationList: [],
            productId: '',
            productList: [],
            deviceList: [],
            availableDeviceList: [],
            selectedDeviceId: '',
            annotationContent: '',
            selectedIconKey: 'default',
            iconConfig: {
                default: { normal: { color: '#1890ff', radius: 8 }, alarm: { color: '#ff4d4f', radius: 10 } },
                lamp: { normal: { color: '#00b42a', radius: 8 }, alarm: { color: '#ff7d00', radius: 10 } },
                sensor: { normal: { color: '#722ed1', radius: 7 }, alarm: { color: '#f77234', radius: 9 } },
                camera: { normal: { color: '#0fc6c2', radius: 8 }, alarm: { color: '#f53f3f', radius: 10 } }
            },
            pdfDoc: null,
            isAnnotationMode: false,
            selectedAnnotationIds: [],
            clickRange: 16,
            tooltipVisible: false,
            tooltipX: 0,
            tooltipY: 0,
            tooltipData: {},
            pdfDialogVisible: false,
            pdfForm: { title: '新增PDF', fileId: null, fileName: '', filePath: '' },
            blinkAnim: 0
        };
    },
    mounted() {
        pdfjsLib.GlobalWorkerOptions.workerSrc = pdfjsWorker;
        this.getPdfList();
        this.getProductList();
        this.startBlinkAnimation();
    },
    beforeDestroy() {
        this.destroyCanvas();
        if (this.blinkAnim) cancelAnimationFrame(this.blinkAnim);
    },
    methods: {
        goToDeviceDetail() {
            if (!this.tooltipData.deviceId) return;
            this.$message.success('查看设备详情：' + this.tooltipData.deviceId);
            this.$router.push({
                path: '/iotdev/iot/device-edit',
                query: {
                    deviceId: this.tooltipData.deviceId,
                    // isSubDev: isSubDev,
                    // pageNum: this.queryParams.pageNum,
                    activeName: 'runningStatus',
                },
            });
        },
        startBlinkAnimation() {
            this.renderAnnotations();
            this.blinkAnim = requestAnimationFrame(() => this.startBlinkAnimation());
        },
        async getPdfList() {
            const res = await listPdf();
            this.pdfList = res.data;
        },
        handleAdd() {
            this.pdfForm = { title: '新增PDF', fileId: null, fileName: '', filePath: '' };
            this.pdfDialogVisible = true;
        },
        async handleEdit(row) {
            const res = await getPdf(row.fileId);
            this.pdfForm = {
                title: '编辑PDF',
                fileId: res.data.fileId,
                fileName: res.data.fileName,
                filePath: res.data.filePath
            };
            this.pdfDialogVisible = true;
        },
        handleFileUploaded(path) {
            this.pdfForm.filePath = path;
            if (!this.pdfForm.fileName) {
                this.pdfForm.fileName = path.split('/').pop();
            }
        },
        async submitPdfForm() {
            if (!this.pdfForm.fileName || !this.pdfForm.filePath) {
                return this.$message.warning('请完善信息');
            }
            if (this.pdfForm.fileId) {
                await updatePdf(this.pdfForm);
            } else {
                await addPdf(this.pdfForm);
            }
            this.pdfDialogVisible = false;
            this.getPdfList();
            this.$message.success('保存成功');
        },
        async deletePdf(fileId) {
            this.$confirm('确定删除该PDF及所有标注？', '提示', { type: 'warning' }).then(async () => {
                await delPdf(fileId);
                this.getPdfList();
                if (this.currentPdf.fileId === fileId) {
                    this.currentPdf = {};
                    this.destroyCanvas();
                }
                this.$message.success('删除成功');
            });
        },
        async getProductList() {
            const res = await selectProductAllList({ pageSize: 100, pageNum: 1 });
            this.productList = res.rows;
        },
        async getDeviceListByProductId() {
            if (!this.productId) {
                this.deviceList = [];
                this.availableDeviceList = [];
                return;
            }
            const res = await selectDeviceById(this.productId);
            this.deviceList = res.data || [];
            this.filterMarkedDevice();
        },
        filterMarkedDevice() {
            if (!this.currentPdf || !this.currentPdf.fileId) {
                this.availableDeviceList = [];
                return;
            }
            if (!this.deviceList || this.deviceList.length === 0) {
                this.availableDeviceList = [];
                return;
            }
            const markedDeviceIds = this.annotationList
                .filter(a => a.fileId === this.currentPdf.fileId)
                .map(a => String(a.deviceId));
            this.availableDeviceList = this.deviceList.filter(d => !markedDeviceIds.includes(String(d.deviceId)));
        },
        async handlePdfRowClick(row) {
            this.currentPdf = row;
            this.productId = '';
            this.selectedDeviceId = '';
            this.selectedAnnotationIds = [];
            this.deviceList = [];
            this.availableDeviceList = [];
            this.tooltipVisible = false;
            this.destroyCanvas();
            await this.getAnnotationList();
            this.loadPdf(row.filePath);
        },
        async getAnnotationList() {
            const res = await listAnnotation({ fileId: this.currentPdf.fileId });
            this.annotationList = res.data;
            this.filterMarkedDevice();
        },
        async saveAnnotation(anno) {
            const exists = this.annotationList.some(
                a => a.fileId === this.currentPdf.fileId && String(a.deviceId) === String(anno.deviceId)
            );
            if (exists) {
                this.$message.warning('该设备已标注，不可重复选择！');
                return;
            }
            const res = await addAnnotation(anno);
            const newAnno = res.data || anno;
            this.annotationList.push(newAnno);
            this.selectedDeviceId = '';
            this.annotationContent = '';
            this.filterMarkedDevice();
            this.$message.success('标注成功');
        },
        async deleteSingleAnnotation(id) {
            await delAnnotation(id);
            this.annotationList = this.annotationList.filter(i => i.id !== id);
            this.filterMarkedDevice();
        },
        async deleteMultipleAnnotations() {
            if (!this.selectedAnnotationIds || this.selectedAnnotationIds.length === 0) {
                this.$message.warning('请选择要删除的标注');
                return;
            }
            try {
                await delAnnotationBatch(this.selectedAnnotationIds);
                this.annotationList = this.annotationList.filter(i => !this.selectedAnnotationIds.includes(i.id));
                this.selectedAnnotationIds = [];
                this.filterMarkedDevice();
                this.$message.success('批量删除成功');
            } catch (err) {
                this.$message.error('删除失败');
                console.error(err);
            }
        },
        async loadPdf(url) {
            this.destroyCanvas();
            const fullUrl = process.env.VUE_APP_BASE_API + url;
            this.pdfDoc = await pdfjsLib.getDocument(fullUrl).promise;
            this.renderPage(1);
        },
        renderPage(num) {
            this.pdfDoc.getPage(num).then(page => {
                const vp = page.getViewport({ scale: 1 });
                const container = this.$refs.scrollContainer;
                const scale = container.clientWidth / vp.width;
                const viewport = page.getViewport({ scale });

                const pdfCanvas = document.createElement('canvas');
                pdfCanvas.width = viewport.width;
                pdfCanvas.height = viewport.height;
                this.$refs.pdfContainer.innerHTML = '';
                this.$refs.pdfContainer.appendChild(pdfCanvas);

                const annoCanvas = this.$refs.annotationCanvas;
                annoCanvas.width = viewport.width;
                annoCanvas.height = viewport.height;
                annoCanvas.style.width = viewport.width + 'px';
                annoCanvas.style.height = viewport.height + 'px';

                page.render({
                    canvasContext: pdfCanvas.getContext('2d'),
                    viewport: viewport
                }).promise.then(() => {
                    this.renderAnnotations();
                });
            });
        },
        renderAnnotations() {
            const c = this.$refs.annotationCanvas;
            if (!c) return;
            const ctx = c.getContext('2d');
            ctx.clearRect(0, 0, c.width, c.height);

            const ts = Date.now() / 150;
            const blinkAlpha = 0.7 + 0.3 * Math.sin(ts);

            const currentAnnotations = this.annotationList.filter(a => a.fileId === this.currentPdf.fileId);
            currentAnnotations.forEach(a => {
                const iconType = a.iconKey || 'default';
                const status = a.status;
                const isAlarm = status == 2 || status === '2';
                const isOnline = status == 3 || status === '3';
                const isOffline = status == 4 || status === '4';

                const icon = this.iconConfig[iconType];
                let fillColor;
                let radius;

                if (isAlarm) {
                    fillColor = icon.alarm.color;
                    radius = icon.alarm.radius;
                } else if (isOffline) {
                    // 离线 → 灰色
                    fillColor = '#999999';
                    radius = icon.normal.radius;
                } else {
                    // 在线 → 正常颜色
                    fillColor = icon.normal.color;
                    radius = icon.normal.radius;
                }

                ctx.beginPath();
                ctx.arc(a.x, a.y, radius, 0, 2 * Math.PI);

                if (isAlarm) {
                    // 告警闪烁
                    ctx.fillStyle = fillColor + Math.floor(blinkAlpha * 255).toString(16).padStart(2, '0');
                    ctx.globalAlpha = blinkAlpha;
                } else {
                    // 在线/离线不闪烁
                    ctx.fillStyle = this.selectedAnnotationIds.includes(a.id) ? '#1890ff' : fillColor;
                    ctx.globalAlpha = 1;
                }

                ctx.fill();
                ctx.strokeStyle = '#fff';
                ctx.lineWidth = 2;
                ctx.stroke();
                ctx.globalAlpha = 1;
            });
        },
        getRealCanvasXY(e) {
            const c = this.$refs.annotationCanvas;
            const rect = c.getBoundingClientRect();
            const scaleX = c.width / rect.width || 1;
            const scaleY = c.height / rect.height || 1;
            return {
                x: (e.clientX - rect.left) * scaleX,
                y: (e.clientY - rect.top) * scaleY
            };
        },
        handleCanvasClick(e) {
            if (!this.isAnnotationMode) return;
            const { x, y } = this.getRealCanvasXY(e);

            const targetAnno = this.annotationList.find(item => {
                return Math.hypot(x - item.x, y - item.y) <= this.clickRange;
            });

            if (targetAnno) {
                if (e.ctrlKey) {
                    const index = this.selectedAnnotationIds.indexOf(targetAnno.id);
                    index > -1 ? this.selectedAnnotationIds.splice(index, 1) : this.selectedAnnotationIds.push(targetAnno.id);
                } else {
                    this.selectedAnnotationIds = [targetAnno.id];
                }
                return;
            }

            if (!this.selectedDeviceId) {
                this.$message.warning('请先选择设备');
                return;
            }
            const device = this.deviceList.find(d => String(d.deviceId) === String(this.selectedDeviceId));
            if (!device) return;

            this.saveAnnotation({
                fileId: this.currentPdf.fileId,
                deviceId: device.deviceId,
                deviceName: device.deviceName,
                productName: device.productName,
                networkAddress: device.networkAddress,
                installPlace: device.installPlace,
                status: device.status,
                iconKey: this.selectedIconKey,
                annotationContent: this.annotationContent,
                x, y
            });
        },
        handleCanvasMouseMove(e) {
            if (this.isAnnotationMode) {
                this.tooltipVisible = false;
                return;
            }
            const { x, y } = this.getRealCanvasXY(e);
            const targetAnno = this.annotationList.find(item => Math.hypot(x - item.x, y - item.y) <= this.clickRange);
            if (targetAnno) {
                this.tooltipData = targetAnno;
                this.tooltipX = targetAnno.x + 15;
                this.tooltipY = targetAnno.y - 60;
                this.tooltipVisible = true;
            } else {
                this.tooltipVisible = false;
            }
        },
        toggleAnnotation() {
            this.isAnnotationMode = !this.isAnnotationMode;
            this.selectedAnnotationIds = [];
        },
        getPdfAnnotationCount(fileId) {
            return this.annotationList.filter(i => i.fileId === fileId).length;
        },
        destroyCanvas() {
            if (this.pdfDoc) {
                this.pdfDoc.cleanup();
                this.pdfDoc = null;
            }
            if (this.$refs.annotationCanvas) {
                const ctx = this.$refs.annotationCanvas.getContext('2d');
                ctx.clearRect(0, 0, this.$refs.annotationCanvas.width, this.$refs.annotationCanvas.height);
            }
            if (this.$refs.pdfContainer) this.$refs.pdfContainer.innerHTML = '';
        }
    }
};
</script>

<style scoped>
.station-tooltip {
    position: absolute;
    width: 220px;
    background: #fff;
    border-radius: 6px;
    box-shadow: 0 0 8px rgba(0,0,0,0.2);
    z-index: 9999;
    font-size: 12px;
    overflow: hidden;
}
.tooltip-header {
    background: #303133;
    color: #fff;
    padding: 6px 10px;
    display: flex;
    justify-content: space-between;
    align-items: center;
}
.tooltip-body {
    padding: 8px 10px;
    line-height: 1.6;
}
</style>
