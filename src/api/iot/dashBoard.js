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
