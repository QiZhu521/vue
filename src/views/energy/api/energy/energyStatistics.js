import request from '@/utils/request';

// 能源花费查询时间窗口
export function energyCostStatisticsTimeWindow(query) {
  return request({
    url: '/energy/statistics/energyCostStatisticsTimeWindow',
    method: 'get',
    params: query,
  });
}

// 能源花费查询时间窗口
export function energyCostStatisticsTimeWindows(query) {
  return request({
    url: '/energy/statistics/energyCostStatisticsTimeWindows',
    method: 'get',
    params: query,
  });
}

export function energyConsumeStatisticsTimeWindow(query) {
  return request({
    url: '/energy/statistics/energyConsumeStatisticsTimeWindow',
    method: 'get',
    params: query,
  });
}
export function energyCountAllStatisticsTimeWindow(query) {
  return request({
    url: '/energy/statistics/energyCountAllStatisticsTimeWindowPage',
    method: 'get',
    params: query,
  });
}
export function energyCountAllStatisticsTimeWindowPage(query) {
  return request({
    url: '/energy/statistics/energyCountAllStatisticsTimeWindowPage',
    method: 'get',
    params: query,
  });
}

// 能源电花费查询时间窗口
export function energyCostStatisticsTimeWindowsByType(query) {
  return request({
    url: '/energy/statistics/energyCostStatisticsTimeWindowsByType',
    method: 'get',
    params: query,
  });
}

// 能源其他花费查询时间窗口
export function energyCostStatisticsTimeWindowsByWater(query) {
  return request({
    url: '/energy/statistics/energyCostStatisticsTimeWindowsByWater',
    method: 'get',
    params: query,
  });
}

// 能源花费查询
export function energyCost(query) {
  return request({
    url: '/energy/statistics/energyCost',
    method: 'get',
    params: query,
  });
}

// 能源花费查询
export function energyCostStatisticsTimeWindowsByBuilding(query) {
  return request({
    url: '/energy/statistics/energyCostStatisticsTimeWindowsByBuilding',
    method: 'get',
    params: query,
  });
}

export function buildingEnergyFlowStatistics(query) {
  return request({
    url: '/energy/statistics/buildingEnergyFlowStatistics',
    method: 'get',
    params: query,
  });
}
export function energyComparisonOfTheSameCycle(query) {
  return request({
    url: '/energy/statistics/energyComparisonOfTheSameCycle',
    method: 'get',
    params: query,
  });
}

/**
 * 综合水费，电费的图表接口
 */
export function energyCostStatisticsTimeWindowsByDate(query) {
  return request({
    url: '/energy/statistics/energyCostStatisticsTimeWindowsByDate',
    method: 'get',
    params: query,
  });
}

/**
 * 设备能源下载
 */
export function exportEnergyDeviceHistory(data) {
  return request({
    url: '/energy/statistics/exportEnergyDeviceHistory',
    method: 'post',
    data: data,
  });
}