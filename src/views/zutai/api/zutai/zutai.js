import request from '@/utils/request'

// 查询云组态列表
export function listBDeviceZt(query) {
    return request({
        url: '/zutai/bDeviceZt/list',
        method: 'get',
        params: query
    })
}

// 分配组态时查询租户云组态列表
export function listBDeviceFpZhZt(query) {
    return request({
        url: '/zutai/bDeviceZt/listfp',
        method: 'get',
        params: query
    })
}

// 查询租户云组态列表
export function listBDeviceZhZt(query) {
    return request({
        url: '/zutai/bDeviceZt/listztuser',
        method: 'get',
        params: query
    })
}



// 查询组态列表
export function getAllZuTai() {
    return request({
        url: '/zutai/bDeviceZt/getAllZuTai',
        method: 'get'
    })
}

export function getBDeviceZtByGuid(guid) {
    return request({
        url: '/zutai/bDeviceZt/getInfoByGuid/' + guid,
        method: 'get'
    })
}

// 查询云组态详细
export function getBDeviceZt(id) {
    return request({
        url: '/zutai/bDeviceZt/' + id,
        method: 'get'
    })
}

// 新增云组态
export function addBDeviceZt(data) {
    return request({
        url: '/zutai/bDeviceZt',
        method: 'post',
        data: data
    })
}

//复制
export function addBDeviceZtCopy(data) {
    return request({
        url: '/zutai/bDeviceZtCopy',
        method: 'post',
        data: data
    })
}
// 修改云组态
export function updateBDeviceZt(data) {
    return request({
        url: '/zutai/bDeviceZt',
        method: 'put',
        data: data
    })
}

// 删除云组态
export function delBDeviceZt(id) {
    return request({
        url: '/zutai/bDeviceZt/' + id,
        method: 'delete'
    })
}

export function zutaiList() {
    return request({
        url: '/zutai/zutaiList/',
        method: 'get'
    })
}

export function bDeviceZtList(data) {
    return request({
        url: '/zutai/bDeviceZtList',
        method: 'post',
        data: data
    })
}

// 查询设备组分配单个组态列表
export function listZuitai(query) {
    return request({
        url: '/iot/zuitai/list',
        method: 'get',
        params: query
    })
}

// 查询设备组分配单个组态详细
export function getZuitai(id) {
    return request({
        url: '/iot/zuitai/' + id,
        method: 'get'
    })
}

// 新增设备组分配单个组态
export function addZuitai(data) {
    return request({
        url: '/iot/zuitai',
        method: 'post',
        data: data
    })
}

// 修改设备组分配单个组态
export function updateZuitai(data) {
    return request({
        url: '/iot/zuitai',
        method: 'put',
        data: data
    })
}

// 删除设备组分配单个组态
export function delZuitai(id) {
    return request({
        url: '/iot/zuitai/' + id,
        method: 'delete',
    })
}
