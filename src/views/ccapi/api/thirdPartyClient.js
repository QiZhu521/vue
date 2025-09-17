import request from '@/utils/request'

// 查询云云对接客户端列表
export function listThirdPartyClient(query) {
    return request({
        url: '/ccapi/thirdPartyClient/list',
        method: 'get',
        params: query
    })
}

// 查询云云对接客户端详细
export function getThirdPartyClient(clientId) {
    return request({
        url: '/ccapi/thirdPartyClient/' + clientId,
        method: 'get'
    })
}

// 新增云云对接客户端
export function addThirdPartyClient(data) {
    return request({
        url: '/ccapi/thirdPartyClient',
        method: 'post',
        data: data
    })
}

// 修改云云对接客户端
export function updateThirdPartyClient(data) {
    return request({
        url: '/ccapi/thirdPartyClient',
        method: 'put',
        data: data
    })
}

// 删除云云对接客户端
export function delThirdPartyClient(clientId) {
    return request({
        url: '/ccapi/thirdPartyClient/' + clientId,
        method: 'delete'
    })
}
