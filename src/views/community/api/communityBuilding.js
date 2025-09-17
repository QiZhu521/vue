import request from '@/utils/request'

// 查询建筑列表
export function listBuilding(query) {
    return request({
        url: '/community/building/list',
        method: 'get',
        params: query
    })
}

// 查询建筑详细
export function getBuilding(buildingId) {
    return request({
        url: '/community/building/' + buildingId,
        method: 'get'
    })
}

// 新增建筑
export function addBuilding(data) {
    return request({
        url: '/community/building',
        method: 'post',
        data: data
    })
}

// 修改建筑
export function updateBuilding(data) {
    return request({
        url: '/community/building',
        method: 'put',
        data: data
    })
}

// 删除建筑
export function delBuilding(buildingId) {
    return request({
        url: '/community/building/' + buildingId,
        method: 'delete'
    })
}

// 查询建筑列表
export function buildingAll(query) {
    return request({
        url: '/community/building/buildingAll',
        method: 'get',
        params: query
    })
}

// 查询树结构
export function buildingTree(query) {
    return request({
        url: '/community/building/buildingTree',
        method: 'get',
        params: query
    })
}
