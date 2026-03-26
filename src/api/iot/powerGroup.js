import request from '@/utils/request';

export function getPowerGroupList(query) {

    return request({
        url: '/iot/powerGroup/list',
        method: 'get',
        params: query,
    });

}

export function addPowerGroup(form) {
    return request({
        url: '/iot/powerGroup',
        method: 'post',
        data: form,
    });
}

export function updatePowerGroup(form) {
    return request({
        url: '/iot/powerGroup',
        method: 'put',
        data: form,
    });
}

export function deletePowerGroup(id) {
    return request({
        url: '/iot/powerGroup/' + id,
        method: 'delete',
    });
}

export function getPowerGroupById(id) {
    return request({
        url: '/iot/powerGroup/' + id,
        method: 'get',
    });
}

export function getDeviceList(id) {
    return request({
        url: '/iot/powerGroup/device/list/' + id,
        method: 'get',
    });
}

export function getViewList(id) {
    return request({
        url: '/iot/powerGroup/device/view/list/' + id,
        method: 'get',
    })
}

export function addDeviceInGroup(data){
    return request({
        url: '/iot/powerGroup/add/device',
        method: 'post',
        data: data
    })
}

export function deleteDeviceInGroup(data){
    return request({
        url: '/iot/powerGroup/delete/device',
        method: 'post',
        data: data
    })
}
export function queryPowerGroupLine(data){
    return request({
        url: '/iot/powerGroup/powerLine',
        method: 'post',
        data: data
    })
}

export function updateDeviceInGroupMaster(data){
    return request({
        url: '/iot/powerGroup/updateDeviceInGroupMaster',
        method: 'post',
        data: data
    })
}
