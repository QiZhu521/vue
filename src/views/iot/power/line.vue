<template>
    <div class="bigBackGround">
        <div class="svg-container" ref="svgContainer">
            <svg
                ref="powerSvg"
                width="2200"
                height="1000"
                viewBox="0 0 2200 1000"
                class="power-svg"
                @mousedown="startDrag"
                @mousemove="onDrag"
                @mouseup="endDrag"
                @mouseleave="endDrag"
                @wheel="onZoom"
                @selectstart.prevent
                @dragstart.prevent
            >
                <!-- 箭头标记定义 -->
                <defs>
                    <marker id="arrow-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                        <path d="M0,0 L10,5 L0,10 Z" fill="#f00" />
                    </marker>
                    <marker id="arrow-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                        <path d="M0,0 L10,5 L0,10 Z" fill="#0f0" />
                    </marker>
                </defs>
                <!-- 2. 母线：自动到最后一个柜子 -->
                <g class="busbar">
                    <line
                        :x1="busbar.startX"
                        :y1="busbar.y + 30"
                        :x2="busbar.startX+64"
                        :y2="busbar.y + 30"
                        class="busbar-line"
                    />
                    <!-- 只有cabinets有数据时才渲染第二段母线 -->
                    <line
                        v-if="cabinets.length > 0"
                        :x1="busbar.startX+110"
                        :y1="busbar.y + 30"
                        :x2="getLastCabinetEndX()"
                        :y2="busbar.y + 30"
                        class="busbar-line"
                    />
                    <!-- 进线柜图片 + 电流数据展示 -->
                    <g v-if="cabinets.length > 0" transform="translate(200, 12)">
                        <!-- 展示circuits[0]的数据 -->
                        <g v-if="cabinets[0].circuits && cabinets[0].circuits.length > 0" transform="translate(0, 40)">
                            <g class="circuit-content" transform="translate(0, 20)">
                                <!-- 回路状态图片 -->
                                <image
                                    :xlink:href="cabinets[0].circuits[0].status === 1 ? require('@/assets/images/green-arrow.png') : require('@/assets/images/red-arrow.png')"
                                    x="2" y="15"
                                    width="80" height="30"
                                    style="cursor: pointer"
                                    @click="toggleCircuitStatus(
                                        cabinets[0].id,
                                        cabinets[0].circuits[0].id,
                                        cabinets[0].circuits[0].current.productId,
                                        cabinets[0].circuits[0].current.serialNumber
                                    )"
                                />
                                <!-- 回路名称 -->
                                <text x="0" y="90" class="data-text">{{ cabinets[0].circuits[0].name }}</text>
                                <!-- 电流数据 -->
                                <text x="90" y="45" class="data-text">Ia {{ cabinets[0].circuits[0].current.currentA || 0 }}A</text>
                                <text x="90" y="60" class="data-text">Ib {{ cabinets[0].circuits[0].current.currentB || 0 }}A</text>
                                <text x="90" y="75" class="data-text">Ic {{ cabinets[0].circuits[0].current.currentC || 0 }}A</text>
                            </g>
                        </g>
                    </g>
                </g>

                <!-- 所有柜子：动态循环渲染 -->
                <g
                    v-for="(cabinet, idx) in cabinets"
                    :key="cabinet.id"
                    class="cabinet"
                    :transform="`translate(${cabinet.position.x}, ${cabinet.position.y})`"
                >
                    <!-- 柜子主体 -->
                    <rect x="20" y="0" width="130" height="30" class="cabinet-rect" />
                    <text x="85" y="20" class="cabinet-text">{{ cabinet.name }}</text>

                    <!-- 垂直分支线：和回路同X，垂直母线 -->
                    <line v-if="cabinet.circuits && cabinet.circuits.length"
                          :y1="busbar.y + 30 - cabinet.position.y"
                          :y2="getLastCircuitBottomY(cabinet)"
                          class="busbar-line"
                    />

                    <!-- 柜子下的所有回路（第一个回路已在进线柜展示，这里从第二个开始） -->
                    <g
                        v-for="(circuit, cIdx) in cabinet.circuits"
                        :key="`${circuit.id}-${circuit.status}`"
                        class="circuit"
                        :transform="`translate(0, ${70 + cIdx * 80})`"
                        v-if="cIdx > 0"
                    >
                        <text x="0" y="15" class="data-text">{{ circuit.name }}</text>
                        <g class="circuit-content" transform="translate(0, 20)">
                            <image
                                :xlink:href="circuit.status === 1 ? require('@/assets/images/green-arrow.png') : require('@/assets/images/red-arrow.png')"
                                x="2" y="15"
                                width="80" height="30"
                                style="cursor: pointer"
                                @click="toggleCircuitStatus(cabinet.id, circuit.id, circuit.current.productId, circuit.current.serialNumber)"
                            />
                            <!-- 增加可选链，避免current为空报错 -->
                            <text x="90" y="15" class="data-text">Ia {{ circuit.current.currentA || 0 }}A</text>
                            <text x="90" y="30" class="data-text">Ib {{ circuit.current.currentB || 0 }}A</text>
                            <text x="90" y="45" class="data-text">Ic {{ circuit.current.currentC || 0 }}A</text>
                        </g>
                    </g>
                </g>
            </svg>
        </div>
    </div>
</template>

<script>
import { queryPowerGroupLine } from '@/api/iot/powerGroup';
import { serviceInvoke } from '@/api/iot/runstatus';

export default {
    name: 'PowerLineChart',
    data() {
        return {
            newCabinetsFromApi:[],
            groupId: 0,
            // 拖拽相关状态
            isDragging: false,
            dragStart: { x: 0, y: 0 },
            currentTranslate: { x: 0, y: 0 },
            currentScale: 1,
            // 缩放限制
            minScale: 0.5,
            maxScale: 3,
            // 拖拽动画优化
            dragAnimationId: null,

            busbar: {
                startX: 150,
                y: 70
            },
            // 初始化为空数组，完全由接口数据填充
            cabinets: [],
            apiCabinets: [],
            updateDataInterval: null
        };
    },
    created() {
        this.groupId = this.$route.query && this.$route.query.groupId;
        console.log("groupId :   ", this.$route.query.groupId);
        if (this.groupId && this.groupId != 0) {
            this.queryPowerGroupLine(this.groupId);
        }
        this.isSubDev = this.$route.query.isSubDev == 1 ? true : false;
        console.log('this.isSubDev', this.isSubDev);
    },
    watch: {
        // 监听缩放和平移变化
        currentScale: {
            handler() {
                this.updateSvgTransform();
            },
            immediate: true
        },
        currentTranslate: {
            handler() {
                this.updateSvgTransform();
            },
            immediate: true
        }
    },
    methods: {
        async queryPowerGroupLine(val) {
            try {
                const response = await queryPowerGroupLine({ id: val });
                this.newCabinetsFromApi = response.data || [];

                // 完全覆盖cabinets，使用接口数据
                if (this.newCabinetsFromApi.length > 0) {
                    // 格式化接口数据，设置默认position
                    const formattedCabinets = this.newCabinetsFromApi.map((cabinet, index) => {
                        let positionX = 380;
                        // 第一个机柜固定为150，后续机柜依次递增210
                        if (index > 0) {
                            positionX = 150 + (index * 210);
                        }

                        return {
                            ...cabinet,
                            // 为position设置默认值，覆盖接口返回的null
                            position: {
                                x: positionX,
                                y: cabinet.position?.y || 50
                            },
                            // 确保status有默认值
                            status: cabinet.status || 0,
                            // 确保circuits有默认值
                            circuits: cabinet.circuits || []
                        };
                    });

                    // 完全替换cabinets数组
                    this.cabinets = formattedCabinets;
                    this.apiCabinets = [...formattedCabinets];

                    console.log('更新后的机柜数据：', this.cabinets);
                }
            } catch (error) {
                console.error('查询机柜数据失败：', error);
            }
        },
        // 更新SVG变换
        updateSvgTransform() {
            const svg = this.$refs.powerSvg;
            if (svg) {
                svg.style.transform = `translate3d(${this.currentTranslate.x}px, ${this.currentTranslate.y}px, 0) scale(${this.currentScale})`;
                svg.style.transformOrigin = '0 0';
                svg.style.willChange = 'transform';
            }
        },
        // 开始拖拽
        startDrag(e) {
            if (e.button !== 0) return;
            this.isDragging = true;
            this.dragStart = {
                x: e.clientX - this.currentTranslate.x,
                y: e.clientY - this.currentTranslate.y
            };
            this.$refs.svgContainer.style.cursor = 'grabbing';
            if (this.dragAnimationId) {
                cancelAnimationFrame(this.dragAnimationId);
            }
        },
        // 拖拽中
        onDrag(e) {
            if (!this.isDragging) return;
            this.dragAnimationId = requestAnimationFrame(() => {
                this.currentTranslate = {
                    x: e.clientX - this.dragStart.x,
                    y: e.clientY - this.dragStart.y
                };
            });
        },
        // 结束拖拽
        endDrag() {
            this.isDragging = false;
            this.$refs.svgContainer.style.cursor = 'grab';
            if (this.dragAnimationId) {
                cancelAnimationFrame(this.dragAnimationId);
                this.dragAnimationId = null;
            }
        },
        // 滚轮缩放
        onZoom(e) {
            e.preventDefault();
            const delta = e.deltaY > 0 ? -0.1 : 0.1;
            const newScale = Math.max(this.minScale, Math.min(this.maxScale, this.currentScale + delta));

            const rect = this.$refs.powerSvg.getBoundingClientRect();
            const mouseX = e.clientX - rect.left;
            const mouseY = e.clientY - rect.top;

            this.currentTranslate.x = mouseX - (mouseX - this.currentTranslate.x) * (newScale / this.currentScale);
            this.currentTranslate.y = mouseY - (mouseY - this.currentTranslate.y) * (newScale / this.currentScale);
            this.currentScale = newScale;
        },
        // 母线终点
        getLastCabinetEndX() {
            if (this.cabinets.length === 0) {
                return this.busbar.startX + 64;
            }
            const last = this.cabinets[this.cabinets.length - 1];
            return last.position.x + 150;
        },
        // 分支线终点
        getLastCircuitBottomY(cabinet) {
            const len = cabinet.circuits?.length || 0;
            return 70 + (len - 1) * 80 + 65;
        },
        // 切换状态
        toggleCircuitStatus(cabinetId, circuitId, product, sn) {
            const cabinet = this.cabinets.find(c => c.id === cabinetId);
            if (!cabinet) return;

            if (circuitId) {
                const circuit = cabinet.circuits?.find(c => c.id === circuitId);
                if (circuit) {
                    const newStatus = circuit.status === 0 ? 1 : 0;
                    circuit.status = newStatus;

                    const data = {
                        serialNumber: sn,
                        productId: product,
                        remoteCommand: {state: newStatus},
                        identifier: "state",
                        modelName: "状态",
                        isShadow: true,
                        type: 2,
                    };

                    serviceInvoke(data).then((response) => {
                        if (response.code !== 200) {
                            circuit.status = circuit.status === 0 ? 1 : 0;
                            this.$message({
                                type: 'error',
                                message: this.$t('device.running-status.operation-failed'),
                            });
                        } else {
                            this.$message({
                                type: 'success',
                                message: this.$t('device.running-status.866086-25'),
                            });
                        }
                    }).catch(() => {
                        circuit.status = circuit.status === 0 ? 1 : 0;
                        this.$message({
                            type: 'error',
                            message: this.$t('device.running-status.network-error'),
                        });
                    });
                }
            } else {
                const newStatus = cabinet.status === 0 ? 1 : 0;
                cabinet.status = newStatus;
            }

            console.log("cabinetId : ", cabinetId);
            console.log("circuitId : ", circuitId);
        }
    },
    mounted() {
        this.$refs.svgContainer.style.cursor = 'grab';
        this.updateDataInterval = setInterval(() => {
            if (this.groupId && this.groupId != 0) {
                this.queryPowerGroupLine(this.groupId);
            }
        }, 5000);
    },
    beforeDestroy() {
        if (this.updateDataInterval) {
            clearInterval(this.updateDataInterval);
        }
        if (this.dragAnimationId) {
            cancelAnimationFrame(this.dragAnimationId);
        }
    }
};
</script>

<style scoped>
.svg-container {
    width: 100%;
    height: 100vh;
    overflow: hidden;
    position: relative;
    user-select: none;
    -webkit-user-select: none;
    -moz-user-select: none;
}

.power-svg {
    background: #111;
    font-family: "Microsoft YaHei", sans-serif;
    display: block;
    transition: transform 0.05s cubic-bezier(0.25, 0.46, 0.45, 0.94);
    will-change: transform;
    backface-visibility: hidden;
    perspective: 1000px;
}

.cabinet-rect {
    fill: #222;
    stroke: #f90;
    stroke-width: 2;
}

.cabinet-text {
    fill: #fff;
    font-size: 14px;
    text-anchor: middle;
    pointer-events: none;
}

.busbar-line {
    stroke: #f90;
    stroke-width: 4;
}

.data-text {
    fill: #fff;
    font-size: 14px;
    text-anchor: start;
    dominant-baseline: middle;
    pointer-events: none;
}

.total-data-text {
    fill: #fff;
    font-size: 16px;
    pointer-events: none;
}

.bigBackGround {
    background: #111111;
}
</style>
