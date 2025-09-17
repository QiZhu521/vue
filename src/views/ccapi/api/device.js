import request from '@/utils/request'

// 查询云云对接设备列表
export function listDevice(query) {
    return request({
        url: '/ccapi/device/list',
        method: 'get',
        params: query
    })
}

// 查询云云对接设备详细
export function getDevice(deviceId) {
    return request({
        url: '/ccapi/device/' + deviceId,
        method: 'get'
    })
}

// 新增云云对接设备
export function addDevice(data) {
    return request({
        url: '/ccapi/device',
        method: 'post',
        data: data
    })
}

// 修改云云对接设备
export function updateDevice(data) {
    return request({
        url: '/ccapi/device',
        method: 'put',
        data: data
    })
}

// 删除云云对接设备
export function delDevice(deviceId) {
    return request({
        url: '/ccapi/device/' + deviceId,
        method: 'delete'
    })
}
