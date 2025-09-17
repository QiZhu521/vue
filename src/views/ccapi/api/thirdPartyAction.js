import request from '@/utils/request'

// 查询语音平台动作标识列表
export function listThirdPartyAction(query) {
    return request({
        url: '/ccapi/thirdPartyAction/list',
        method: 'get',
        params: query
    })
}

// 查询语音平台动作标识详细
export function getThirdPartyAction(id) {
    return request({
        url: '/ccapi/thirdPartyAction/' + id,
        method: 'get'
    })
}

// 新增语音平台动作标识
export function addThirdPartyAction(data) {
    return request({
        url: '/ccapi/thirdPartyAction',
        method: 'post',
        data: data
    })
}

// 修改语音平台动作标识
export function updateThirdPartyAction(data) {
    return request({
        url: '/ccapi/thirdPartyAction',
        method: 'put',
        data: data
    })
}

// 删除语音平台动作标识
export function delThirdPartyAction(id) {
    return request({
        url: '/ccapi/thirdPartyAction/' + id,
        method: 'delete'
    })
}
