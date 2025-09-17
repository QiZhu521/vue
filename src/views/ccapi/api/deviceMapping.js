import request from '@/utils/request'

// 查询云云对接设备映射列表
export function listDeviceMapping(query) {
    return request({
        url: '/ccapi/deviceMapping/list',
        method: 'get',
        params: query
    })
}

// 查询云云对接设备映射详细
export function getDeviceMapping(id) {
    return request({
        url: '/ccapi/deviceMapping/' + id,
        method: 'get'
    })
}

// 新增云云对接设备映射
export function addDeviceMapping(data) {
    return request({
        url: '/ccapi/deviceMapping',
        method: 'post',
        data: data
    })
}

// 修改云云对接设备映射
export function updateDeviceMapping(data) {
    return request({
        url: '/ccapi/deviceMapping',
        method: 'put',
        data: data
    })
}

// 删除云云对接设备映射
export function delDeviceMapping(id) {
    return request({
        url: '/ccapi/deviceMapping/' + id,
        method: 'delete'
    })
}
