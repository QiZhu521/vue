import request from '@/utils/request'

// 查询价格方案列表
export function listScheme(query) {
    return request({
        url: '/energy/scheme/list',
        method: 'get',
        params: query
    })
}

// 查询价格方案列表
export function listSchemeAll() {
    return request({
        url: '/energy/scheme/listAll',
        method: 'get'
    })
}

// 查询价格方案详细
export function getScheme(id) {
    return request({
        url: '/energy/scheme/' + id,
        method: 'get'
    })
}

// 新增价格方案
export function addScheme(data) {
    return request({
        url: '/energy/scheme',
        method: 'post',
        data: data
    })
}

// 修改价格方案
export function updateScheme(data) {
    return request({
        url: '/energy/scheme',
        method: 'put',
        data: data
    })
}

// 删除价格方案
export function delScheme(id) {
    return request({
        url: '/energy/scheme/' + id,
        method: 'delete'
    })
}
