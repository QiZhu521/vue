<template>
    <el-card class="circuit-card" shadow="never">
        <div slot="header" class="card-header">
            <span>1#配电箱 - 电路图监控</span>
            <el-button size="mini" type="primary" @click="syncBreakerStatus" class="sync-btn">
                <i class="el-icon-refresh"></i> 同步状态
            </el-button>
        </div>

        <!-- 状态标签 -->
        <el-row class="status-overview" :gutter="10">
            <el-col :span="4" v-for="breaker in breakerList" :key="breaker.id">
                <el-tag
                    :type="breaker.status === 'close' ? 'success' : 'danger'"
                    closable
                    @close="handleCloseTag(breaker.id)"
                    class="status-tag"
                >
                    <i :class="['el-icon-' + (breaker.status === 'close' ? 'check' : 'close'), 'icon-inline']"></i>
                    {{ breaker.name }}
                </el-tag>
            </el-col>
        </el-row>

        <!-- 电路图容器：核心居中逻辑 -->
        <div class="circuit-container">
            <!-- 滚动容器：水平居中，超出滚动 -->
            <div class="scroll-wrapper">
                <!-- SVG容器：保证SVG本身居中 -->
                <div class="svg-box">
                    <svg
                        width="1400"
                        height="300"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <!-- 背景框：居中显示 -->
                        <rect x="20" y="20" width="1360" height="260" fill="#f5f7fa" stroke="#e6e6e6" rx="4" />
                        <text x="700" y="40" text-anchor="middle" font-size="14" fill="#333">1#配电箱 电路图</text>

                        <!-- 总进线（绝对居中） -->
                        <line x1="700" y1="20" x2="700" y2="80" stroke="#409eff" stroke-width="3" />
                        <text x="715" y="75" font-size="11" fill="#409eff">总进线</text>

                        <!-- 总开关（绝对居中） -->
                        <g transform="translate(700, 90)" cursor="pointer" @click="toggleBreaker('main')">
                            <line x1="0" y1="-20" x2="0" y2="-10" stroke="#666" stroke-width="2" />
                            <line x1="0" y1="10" x2="0" y2="20" stroke="#666" stroke-width="2" />
                            <line
                                x1="0" y1="-10"
                                :x2="mainStatus === 'close' ? 0 : 8"
                                :y2="mainStatus === 'close' ? 10 : 0"
                                :stroke="mainStatus === 'close' ? '#00d77b' : '#f53f3f'"
                                stroke-width="2.5"
                            />
                            <text x="0" y="35" text-anchor="middle" font-size="11" fill="#333">总开关</text>
                        </g>

                        <!-- 上下母线（对称分布） -->
                        <line x1="100" y1="110" x2="1300" y2="110" stroke="#409eff" stroke-width="2" />
                        <line x1="100" y1="200" x2="1300" y2="200" stroke="#409eff" stroke-width="2" />

                        <!-- 子开关（对称分布，居中对齐） -->
                        <g
                            v-for="(breaker, index) in breakerList"
                            :key="breaker.id"
                            :transform="`translate(${150 + index * 120}, 150)`"
                            @click="toggleBreaker(breaker.id)"
                            cursor="pointer"
                        >
                            <line x1="0" y1="-40" x2="0" y2="-15" stroke="#666" stroke-width="1.8" />
                            <line x1="0" y1="15" x2="0" y2="40" stroke="#666" stroke-width="1.8" />
                            <line
                                x1="0" y1="-15"
                                :x2="breaker.status === 'close' ? 0 : 8"
                                :y2="breaker.status === 'close' ? 15 : 0"
                                :stroke="breaker.status === 'close' ? '#00d77b' : '#f53f3f'"
                                stroke-width="2.2"
                            />
                            <text x="0" y="55" text-anchor="middle" font-size="10" fill="#333">{{ breaker.name }}</text>
                        </g>

                        <!-- 子开关进线 -->
                        <line
                            v-for="(breaker, index) in breakerList"
                            :key="`in-${breaker.id}`"
                            :x1="150 + index * 120"
                            y1="110"
                            :x2="150 + index * 120"
                            y2="130"
                            stroke="#666"
                            stroke-width="1.8"
                        />
                        <!-- 子开关出线 -->
                        <line
                            v-for="(breaker, index) in breakerList"
                            :key="`out-${breaker.id}`"
                            :x1="150 + index * 120"
                            y1="170"
                            :x2="150 + index * 120"
                            y2="200"
                            stroke="#666"
                            stroke-width="1.8"
                        />

                        <!-- 地线（绝对居中） -->
                        <g transform="translate(700, 200)">
                            <path d="M0 0 L0 20 M-10 15 L10 15 M-15 22 L15 22" stroke="#666" stroke-width="1.5" />
                            <text x="0" y="35" text-anchor="middle" font-size="10" fill="#333">接地</text>
                        </g>
                    </svg>
                </div>
            </div>
        </div>

        <!-- 操作日志 -->
        <el-collapse class="operation-log" v-model="activeLog">
            <el-collapse-item title="操作日志" name="1">
                <div class="log-empty">暂无数据</div>
            </el-collapse-item>
        </el-collapse>
    </el-card>
</template>

<script>
export default {
    name: 'CircuitDiagram',
    data() {
        return {
            mainStatus: 'close',
            breakerList: [
                { id: 'breaker1', name: '开关1', status: 'close' },
                { id: 'breaker2', name: '开关2', status: 'close' },
                { id: 'breaker3', name: '开关3', status: 'open' },
                { id: 'breaker4', name: '开关4', status: 'close' },
                { id: 'breaker5', name: '开关5', status: 'close' },
                { id: 'breaker6', name: '开关6', status: 'open' },
                { id: 'breaker7', name: '开关7', status: 'close' },
                { id: 'breaker8', name: '开关8', status: 'close' },
                { id: 'breaker9', name: '开关9', status: 'open' },
                { id: 'breaker10', name: '开关10', status: 'close' }
            ],
            activeLog: '1'
        }
    },
    methods: {
        toggleBreaker(breakerId) {
            if (breakerId === 'main') {
                this.mainStatus = this.mainStatus === 'close' ? 'open' : 'close'
                return
            }
            const breaker = this.breakerList.find(b => b.id === breakerId)
            if (breaker) {
                breaker.status = breaker.status === 'close' ? 'open' : 'close'
            }
        },
        syncBreakerStatus() {
            this.$message.info('已同步所有开关状态')
        },
        handleCloseTag(breakerId) {
            console.log('关闭标签:', breakerId)
        }
    }
}
</script>

<style scoped>
/* 全局样式：清除默认边距 */
html, body {
    margin: 0;
    padding: 0;
    height: 100%;
}
#app {
    height: 100%;
}

/* 卡片：完全铺满容器 */
.circuit-card {
    margin: 0;
    border: none;
    border-radius: 0;
    width: 100%;
    height: 100vh;
    display: flex;
    flex-direction: column;
    padding: 0;
}

/* 头部 */
.card-header {
    display: flex;
    align-items: center;
    padding: 10px 16px;
    background: #f5f7fa;
}
.sync-btn {
    margin-left: 10px;
}

/* 状态标签 */
.status-overview {
    padding: 10px 16px;
    border-bottom: 1px solid #e6e6e6;
    margin: 0;
}
.status-tag {
    width: 100%;
    height: 36px;
    line-height: 36px;
    text-align: center;
    font-size: 12px;
}
.icon-inline {
    color: #fff;
    margin-right: 4px;
}

/* 核心：电路图容器（水平+垂直居中） */
.circuit-container {
    flex: 1;
    width: 100%;
    overflow-x: auto;
    overflow-y: hidden;
    border: 1px solid #e6e6e6;
    margin: 0;
    display: flex;
    align-items: center;
    justify-content: center;
}

/* 滚动容器：只在超出时滚动，未超出时居中 */
.scroll-wrapper {
    width: 100%;
    max-width: 1000px;
    height: 300px;
    display: flex;
    align-items: center;
    justify-content: center;
}

/* SVG容器：保证SVG居中显示 */
.svg-box {
    width: 1400px;
    display: flex;
    justify-content: center;
    align-items: center;
}

/* 操作日志 */
.operation-log {
    margin: 0;
    padding: 10px 16px;
}
.log-empty {
    padding: 20px;
    text-align: center;
    color: #999;
    font-size: 12px;
}
</style>
