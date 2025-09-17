import request from '@/utils/request'

// 查询云云对接用户授权列表
export function listUserAuthorize(query) {
    return request({
        url: '/ccapi/userAuthorize/list',
        method: 'get',
        params: query
    })
}

// 查询云云对接用户授权详细
export function getUserAuthorize(id) {
    return request({
        url: '/ccapi/userAuthorize/' + id,
        method: 'get'
    })
}

// 新增云云对接用户授权
export function addUserAuthorize(data) {
    return request({
        url: '/ccapi/userAuthorize',
        method: 'post',
        data: data
    })
}

// 修改云云对接用户授权
export function updateUserAuthorize(data) {
    return request({
        url: '/ccapi/userAuthorize',
        method: 'put',
        data: data
    })
}

// 删除云云对接用户授权
export function delUserAuthorize(id) {
    return request({
        url: '/ccapi/userAuthorize/' + id,
        method: 'delete'
    })
}
