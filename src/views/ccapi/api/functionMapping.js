import request from '@/utils/request'

// 查询产品功能属性映射列表
export function listFunctionMapping(query) {
    return request({
        url: '/ccapi/functionMapping/list',
        method: 'get',
        params: query
    })
}

// 查询产品功能属性映射详细
export function getFunctionMapping(id) {
    return request({
        url: '/ccapi/functionMapping/' + id,
        method: 'get'
    })
}

// 新增产品功能属性映射
export function addFunctionMapping(data) {
    return request({
        url: '/ccapi/functionMapping',
        method: 'post',
        data: data
    })
}

// 修改产品功能属性映射
export function updateFunctionMapping(data) {
    return request({
        url: '/ccapi/functionMapping',
        method: 'put',
        data: data
    })
}

// 删除产品功能属性映射
export function delFunctionMapping(id) {
    return request({
        url: '/ccapi/functionMapping/' + id,
        method: 'delete'
    })
}
