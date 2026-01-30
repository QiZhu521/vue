import request from '@/utils/request'

// 智慧照明驾驶舱---设备数量
export function getDeviceData(query) {
  return request({
    url: '/dashBoard/deviceCount',
    method: 'get',
  })
}

// 智慧照明驾驶舱---设备亮灯率
export function getDeviceRate(query) {
  return request({
    url: '/dashBoard/deviceIlluminationRate',
    method: 'get',
  })
}

// 智慧照明驾驶舱---区域设备
export function getAreaData(query) {
  return request({
    url: '/dashBoard/deviceGroup',
    method: 'get',
  })
}
// 智慧照明驾驶舱---设备在线率
export function getOnlineRate(query) {
  return request({
    url: '/dashBoard/onlineRate',
    method: 'get',
  })
}
// 智慧照明驾驶舱---照明异常预警
export function getAlertLog(query) {
  return request({
    url: '/dashBoard/alertLog',
    method: 'get',
  })
}
// 智慧配电驾驶舱---设备状态
export function getDeviceStatus(query) {
  return request({
    url: '/dashBoard/deviceStatus',
    method: 'get',
  })
}
// 智慧配电驾驶舱---告警记录
export function getDlqAlertLog(query) {
  return request({
    url: '/dashBoard/dlqAlertLog',
    method: 'get',
  })
}
// 智慧配电驾驶舱---轻微问题
export function getMinorIssues(query) {
    return request({
        url: '/dashBoard/minorIssues',
        method: 'get',
    })
}

// 查询所有灯具设备
export function getAllLight(query) {
    return request({
        url: '/dashBoard/getAllLight',
        method: 'get',
    })
}
// 查询所有配电设备
export function getAllElectric(query) {
    return request({
        url: '/dashBoard/getAllElectric',
        method: 'get',
    })
}

export function getCurrentMonthElectricityStatistics(timeType,energyType, allLights,currentYear) {
    return request({
        url: "/energyIndex/currentMonthElectricityStatistics/"+timeType+"/"+energyType+"/"+allLights+"/"+currentYear,
        method: "get"
    });
}

// 获取监控分组数量
export function getMonitorDeviceGroup(query) {
    return request({
        url: '/dashBoard/monitorDeviceGroup',
        method: 'get',
    })
}

// 智慧安防 ---获取监控在线数量
export function getMonitorOnlineNum(query) {
    return request({
        url: '/dashBoard/monitorOnlineNum',
        method: 'get',
    })
}
// 智慧安防 ----获取设备分布占比
export function getMonitorDistributionProportion(query) {
    return request({
        url: '/dashBoard/monitorDistributionProportion',
        method: 'get',
    })
}
// 智慧安防----区域设备
export function getAreaList(query) {
    return request({
        url: '/dashBoard/getAreaList',
        method: 'get',
    })
}
// 主驾驶舱中心数据
export function getCenterData(query) {
    return request({
        url: '/dashBoard/getCenterData',
        method: 'get',
    })
}
// 主驾驶舱设备总览
export function getOverviewData(query) {
    return request({
        url: '/dashBoard/deviceOverview',
        method: 'get',
    })
}
// 主驾驶舱告警信息
export function getWarningData(query) {
    return request({
        url: '/dashBoard/getWarningData',
        method: 'get',
    })
}
// 主驾驶舱 离线设备列表
export function getUnderlineData(query) {
    return request({
        url: '/dashBoard/getUnderlineData',
        method: 'get',
    })
}

// 看板 每日告警数
export function getDailyAlertCount(query) {
    return request({
        url: '/dashBoard/getDailyAlertCount/'+query,
        method: 'get',
    })
}

// 看板 今日告警信息
export function getTodayAlert(query) {
    return request({
        url: '/dashBoard/getTodayAlert/'+query,
        method: 'get',
    })
}
// 配电看板 今日告警信息
export function getElectricTodayAlert(query) {
    return request({
        url: '/dashBoard/getTodayAlert/'+query,
        method: 'get',
    })
}

// 配电看板 每日告警数
export function getElectricDailyAlertCount(query) {
    return request({
        url: '/dashBoard/getDailyAlertCount/'+query,
        method: 'get',
    })
}
// 配电看板 设备数量
export function getElectricDeviceData(query) {
    return request({
        url: '/dashBoard/getElectricDeviceData',
        method: 'get',
    })
}
// 消防看板 设备数量
export function getFireDeviceData(query) {
    return request({
        url: '/dashBoard/getFireDeviceData',
        method: 'get',
    })
}
//每日在线率
export function getOnlineData(query) {
    return request({
        url: '/dashBoard/getOnlineData/'+query,
        method: 'get',
    })
}
//设备分组详情
export function getDeviceGroupNum(query) {
    return request({
        url: '/dashBoard/getDeviceGroupNum/'+query,
        method: 'get',
    })
}
//每日天气
export function getWeather(query) {
    return request({
        url: '/dashBoard/getWeather',
        method: 'get',
    })
}
//消防占比
export function fireProportion(query) {
    return request({
        url: '/dashBoard/fireProportion',
        method: 'get',
    })
}
//设备状态检测
export function fireProductStatus(query) {
    return request({
        url: '/dashBoard/fireProductStatus',
        method: 'get',
    })
}
//告警信息
export function fireProductAlert(query) {
    return request({
        url: '/dashBoard/fireProductAlert',
        method: 'get',
    })
}
//告警信息
export function fireAlertStatistics(query) {
    return request({
        url: '/dashBoard/fireAlertStatistics',
        method: 'get',
    })
}
//消防看板近-30天告警记录
export function fireStatisticsAMonth(query) {
    return request({
        url: '/dashBoard/fireStatisticsAMonth',
        method: 'get',
    })
}
