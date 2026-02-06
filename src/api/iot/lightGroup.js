import request from '@/utils/request';

export function getLightGroupList(query) {

    return request({
        url: '/iot/lightGroup',
        method: 'get',
        params: query
    })

}

export function addLightGroup(body) {
    return request({
        url: '/iot/lightGroup',
        method: 'post',
        data: body
    })
}

export function updateLightGroup(body) {
    return request({
        url: '/iot/lightGroup',
        method: 'put',
        data: body
    })
}

export function deleteLightGroup(id) {
    return request({
        url: '/iot/lightGroup/' + id,
        method: 'delete'
    })
}

export function selectGroupDeviceList(id){
    return request({
        url: '/iot/lightGroup/device/list/' + id,
        method: 'get',
    })
}

export function selectViewDeviceList(id){
    return request({
        url: '/iot/lightGroup/device/view/list/' + id,
        method: 'get',
    })
}
export function getDeviceNumber(data){// data--id  2智慧安防  3智慧照明   4智慧配电  5智慧消防
    return request({
        url: '/iot/lightGroup/device/view/getDeviceNumber',
        method: 'post',
        data: data
    })
}

export function addDeviceInGroup(data){
    return request({
        url: '/iot/lightGroup/add/device',
        method: 'post',
        data: data
    })
}

export function deleteDeviceInGroup(data){
    return request({
        url: '/iot/lightGroup/delete/device',
        method: 'post',
        data: data
    })
}
