import request from '@/utils/request'

// 查询操作技能映射列表
export function listActionMapping(query) {
    return request({
        url: '/ccapi/actionMapping/list',
        method: 'get',
        params: query
    })
}

// 查询操作技能映射详细
export function getActionMapping(id) {
    return request({
        url: '/ccapi/actionMapping/' + id,
        method: 'get'
    })
}

// 新增操作技能映射
export function addActionMapping(data) {
    return request({
        url: '/ccapi/actionMapping',
        method: 'post',
        data: data
    })
}

// 修改操作技能映射
export function updateActionMapping(data) {
    return request({
        url: '/ccapi/actionMapping',
        method: 'put',
        data: data
    })
}

// 删除操作技能映射
export function delActionMapping(id) {
    return request({
        url: '/ccapi/actionMapping/' + id,
        method: 'delete'
    })
}
