import request from '@/utils/request'

// 查询自定义映射模板列表
export function listCustomMapping(query) {
    return request({
        url: '/ccapi/customMapping/list',
        method: 'get',
        params: query
    })
}

// 查询自定义映射模板详细
export function getCustomMapping(id) {
    return request({
        url: '/ccapi/customMapping/' + id,
        method: 'get'
    })
}

// 新增自定义映射模板
export function addCustomMapping(data) {
    return request({
        url: '/ccapi/customMapping',
        method: 'post',
        data: data
    })
}

// 修改自定义映射模板
export function updateCustomMapping(data) {
    return request({
        url: '/ccapi/customMapping',
        method: 'put',
        data: data
    })
}

// 删除自定义映射模板
export function delCustomMapping(id) {
    return request({
        url: '/ccapi/customMapping/' + id,
        method: 'delete'
    })
}
