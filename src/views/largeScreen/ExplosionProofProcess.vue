<template>
    <div class="explosion-proof-process" :style="{ height: processHeight }">
        <!-- 主流程容器（竖版） -->
        <div class="process-vertical-container">
            <!-- 基础流程节点 -->
            <div
                v-for="(step, index) in baseSteps"
                :key="step.id"
                class="process-step"
                :class="{
          'active': currentStep === index,
          'completed': currentStep > index,
          'disabled': currentStep < index
        }"
            >
                <!-- 节点图标 -->
                <div class="step-icon">
                    <i v-if="step.isError" class="el-icon-error"></i>
                    <i v-else-if="currentStep > index" class="el-icon-success"></i>
                    <i v-else-if="currentStep === index" class="el-icon-loading"></i>
                    <span v-else>{{ index + 1 }}</span>
                </div>

                <!-- 节点内容 -->
                <div class="step-content">
                    <h3 class="step-title">{{ step.title }}</h3>
                    <p class="step-desc" v-if="step.desc">{{ step.desc }}</p>
                </div>

                <!-- 基础节点连接线（最后一个基础节点不显示） -->
                <div
                    class="step-line"
                    v-if="index < baseSteps.length - 1"
                    :class="{ 'error-line': step.isError }"
                ></div>

                <!-- 分支节点触发（领取样品检测节点后显示分支） -->
                <div v-if="step.id === 5" class="branch-container">
                    <!-- 合格分支 -->
                    <div class="branch-item normal-branch">
                        <div class="branch-step">
                            <div class="branch-icon">
                                <i v-if="qualifiedStatus === 'completed'" class="el-icon-success"></i>
                                <i v-else-if="qualifiedStatus === 'active'" class="el-icon-loading"></i>
                                <span v-else>合</span>
                            </div>
                            <div class="branch-content">
                                <h4>检测合格</h4>
                            </div>
                        </div>
                        <div class="branch-line"></div>
                    </div>

                    <!-- 不合格分支（红色样式） -->
                    <div class="branch-item error-branch">
                        <div class="branch-step">
                            <div class="branch-icon">
                                <i v-if="unqualifiedStatus === 'completed'" class="el-icon-success"></i>
                                <i v-else-if="unqualifiedStatus === 'active'" class="el-icon-loading"></i>
                                <span v-else>不合</span>
                            </div>
                            <div class="branch-content">
                                <h4>检测不合格</h4>
                            </div>
                        </div>
                        <div class="branch-line error-line"></div>
                    </div>
                </div>
            </div>

            <!-- 分支合并后的节点（复核签发+存档） -->
            <div class="merge-step">
                <!-- 复核后签发报告 -->
                <div class="process-step merge-node" :class="{ 'active': currentStep === 6, 'completed': currentStep > 6 }">
                    <div class="step-icon">
                        <i v-if="currentStep > 6" class="el-icon-success"></i>
                        <i v-else-if="currentStep === 6" class="el-icon-loading"></i>
                        <span v-else>7</span>
                    </div>
                    <div class="step-content">
                        <h3 class="step-title">复核后签发报告</h3>
                    </div>
                    <div class="step-line"></div>
                </div>

                <!-- 存档 -->
                <div class="process-step merge-node" :class="{ 'active': currentStep === 7, 'completed': currentStep > 7 }">
                    <div class="step-icon">
                        <i v-if="currentStep > 7" class="el-icon-success"></i>
                        <i v-else-if="currentStep === 7" class="el-icon-loading"></i>
                        <span v-else>8</span>
                    </div>
                    <div class="step-content">
                        <h3 class="step-title">存档</h3>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    name: 'ExplosionProofProcess',
    props: {
        // 组件高度（默认900px）
        processHeight: {
            type: String,
            default: '900px'
        },
        // 当前步骤索引（0-7，对应8个节点）
        currentStep: {
            type: Number,
            default: 0
        },
        // 合格分支状态：disabled/active/completed
        qualifiedStatus: {
            type: String,
            default: 'disabled',
            validator: val => ['disabled', 'active', 'completed'].includes(val)
        },
        // 不合格分支状态：disabled/active/completed
        unqualifiedStatus: {
            type: String,
            default: 'disabled',
            validator: val => ['disabled', 'active', 'completed'].includes(val)
        }
    },
    data() {
        return {
            // 基础流程节点（送样到领取样品检测）
            baseSteps: [
                { id: 1, title: '送样', desc: '客户提交防爆检测样品及相关资料' },
                { id: 2, title: '委托协议书', desc: '签订检测委托协议书，确认检测要求' },
                { id: 3, title: '接收样品(样品接收单)', desc: '核对样品信息，出具样品接收单' },
                { id: 4, title: '下达检测任务单', desc: '向检测人员下达标准化检测任务单' },
                { id: 5, title: '领取样品检测', desc: '检测人员领取样品，开展防爆性能检测' }
            ]
        }
    },
    methods: {
        // 供父组件调用：更新分支状态
        updateBranchStatus(type, status) {
            if (type === 'qualified') {
                this.$emit('update:qualifiedStatus', status)
            } else if (type === 'unqualified') {
                this.$emit('update:unqualifiedStatus', status)
            }
        }
    }
}
</script>

<style scoped>
/* 核心容器样式 */
.explosion-proof-process {
    width: 100%;
    max-width: 450px;
    margin: 0 auto;
    box-sizing: border-box;
    padding: 20px 15px;
    overflow: hidden;
}

.process-vertical-container {
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    position: relative;
}

/* 基础步骤节点样式 */
.process-step {
    display: flex;
    align-items: center;
    position: relative;
    padding: 12px 0;
    width: 100%;
}

.step-icon {
    width: 42px;
    height: 42px;
    border-radius: 50%;
    background: #e6e6e6;
    color: #666;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 16px;
    font-weight: bold;
    flex-shrink: 0;
    margin-right: 18px;
    transition: all 0.3s ease;
}

/* 节点状态样式 */
.process-step.active .step-icon {
    background: #409eff;
    color: #fff;
}

.process-step.completed .step-icon {
    background: #67c23a;
    color: #fff;
}

/* 节点内容样式 */
.step-content {
    flex: 1;
}

.step-title {
    font-size: 16px;
    font-weight: 600;
    margin: 0 0 6px 0;
    color: #333;
}

.step-desc {
    font-size: 14px;
    color: #666;
    margin: 0;
    line-height: 1.4;
}

/* 基础连接线样式 */
.step-line {
    position: absolute;
    left: 21px;
    top: 64px;
    bottom: -20px;
    width: 1px;
    background: #e6e6e6;
    z-index: -1;
    transition: all 0.3s ease;
}

.process-step.active .step-line,
.process-step.completed .step-line {
    background: #409eff;
}

/* 分支容器样式 */
.branch-container {
    position: absolute;
    left: 80px;
    top: 0;
    width: 200px;
    display: flex;
    flex-direction: column;
    gap: 40px;
    padding: 20px 0;
}

.branch-item {
    display: flex;
    align-items: center;
}

/* 合格分支样式 */
.normal-branch .branch-step {
    display: flex;
    align-items: center;
}

.normal-branch .branch-icon {
    width: 36px;
    height: 36px;
    border-radius: 50%;
    background: #e6e6e6;
    color: #666;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 14px;
    margin-right: 12px;
}

.normal-branch.active .branch-icon {
    background: #409eff;
    color: #fff;
}

.normal-branch.completed .branch-icon {
    background: #67c23a;
    color: #fff;
}

/* 不合格分支样式（红色） */
.error-branch .branch-step {
    display: flex;
    align-items: center;
}

.error-branch .branch-icon {
    width: 36px;
    height: 36px;
    border-radius: 50%;
    background: #f56c6c;
    color: #fff;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 14px;
    margin-right: 12px;
}

.error-branch .branch-content h4 {
    color: #f56c6c;
    margin: 0;
    font-size: 15px;
}

/* 分支连接线 */
.branch-line {
    position: absolute;
    left: 100px;
    top: 0;
    bottom: 0;
    width: 1px;
    background: #409eff;
    z-index: -1;
}

.error-line {
    background: #f56c6c !important;
}

/* 合并节点样式 */
.merge-step {
    margin-left: 0;
    margin-top: 80px;
    width: 100%;
}

.merge-node {
    margin-left: 0 !important;
}

/* 响应式适配 */
@media (max-width: 768px) {
    .explosion-proof-process {
        height: auto !important;
        padding: 10px;
    }

    .step-icon {
        width: 36px;
        height: 36px;
        font-size: 14px;
    }

    .branch-container {
        left: 60px;
        width: 180px;
    }

    .branch-icon {
        width: 30px;
        height: 30px;
        font-size: 12px;
    }

    .step-title {
        font-size: 14px;
    }

    .step-line {
        left: 18px;
        top: 58px;
        bottom: -15px;
    }
}
</style>
