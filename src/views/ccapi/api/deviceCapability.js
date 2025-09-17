import request from '@/utils/request'

// 查询第三平台能力映射列表
export function listDeviceCapability(query) {
    return request({
        url: '/ccapi/deviceCapability/list',
        method: 'get',
        params: query
    })
}

// 查询第三平台能力映射详细
export function getDeviceCapability(id) {
    return request({
        url: '/ccapi/deviceCapability/' + id,
        method: 'get'
    })
}

// 新增第三平台能力映射
export function addDeviceCapability(data) {
    return request({
        url: '/ccapi/deviceCapability',
        method: 'post',
        data: data
    })
}

// 修改第三平台能力映射
export function updateDeviceCapability(data) {
    return request({
        url: '/ccapi/deviceCapability',
        method: 'put',
        data: data
    })
}

// 删除第三平台能力映射
export function delDeviceCapability(id) {
    return request({
        url: '/ccapi/deviceCapability/' + id,
        method: 'delete'
    })
}
