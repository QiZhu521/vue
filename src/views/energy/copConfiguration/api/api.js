import request from '@/utils/request'

// 查询cop配置列表
export function listCop(query) {
    return request({
        url: '/iot/cop/list',
        method: 'get',
        params: query
    })
}

// 查询cop配置详细
export function getCop(copId) {
    return request({
        url: '/iot/cop/' + copId,
        method: 'get'
    })
}

// 新增cop配置
export function addCop(data) {
    return request({
        url: '/iot/cop',
        method: 'post',
        data: data
    })
}

// 修改cop配置
export function updateCop(data) {
    return request({
        url: '/iot/cop',
        method: 'put',
        data: data
    })
}

// 删除cop配置
export function delCop(copId) {
    return request({
        url: '/iot/cop/' + copId,
        method: 'delete'
    })
}
