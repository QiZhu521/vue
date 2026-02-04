import request from '@/utils/request';


export function getPowerGroupList(query) {

    return request({
        url: '/iot/powerGroup/list',
        method: 'get',
        params: query
    })

}

export function addPowerGroup(form) {
    return request({
        url: '/iot/powerGroup',
        method: 'post',
        data: form
    })
}

export function updatePowerGroup(form) {
    return request({
        url: '/iot/powerGroup',
        method: 'put',
        data: form
    })
}

export function deletePowerGroup(id) {
    return request({
        url: '/iot/powerGroup/'+id,
        method: 'delete',
    })
}

export function getPowerGroupById(id) {
    return request({
        url: '/iot/powerGroup/'+id,
        method: 'get'
    })
}
