import request from '@/utils/request'

// 查询网关与子设备关联列表
export function listGateway(query) {
  return request({
    url: '/sub/gateway/list',
    method: 'get',
    params: query
  })
}

// 查询网关与子设备关联详细
export function getGateway(id) {
  return request({
    url: '/sub/gateway/' + id,
    method: 'get'
  })
}

// 新增网关与子设备关联
export function addGateway(data) {
  return request({
    url: '/sub/gateway',
    method: 'post',
    data: data
  })
}

// 修改网关与子设备关联
export function updateGateway(data) {
  return request({
    url: '/sub/gateway',
    method: 'put',
    data: data
  })
}

// 删除网关与子设备关联
export function delGateway(id) {
  return request({
    url: '/sub/gateway/' + id,
    method: 'delete'
  })
}

// 获取可选择的网关子设备列表
export function listSubGateway(query) {
  return request({
    url: '/sub/gateway/subDevice',
    method: 'get',
    params: query
  })
}

// 批量新增网关与子设备关联
export function addGatewayBatch(data) {
  return request({
    url: '/sub/gateway/addBatch',
    method: 'post',
    data: data
  })
}

// 批量新增网关与子设备关联
export function editGatewayBatch(data) {
  return request({
    url: '/sub/gateway/editBatch',
    method: 'post',
    data: data
  })
}



// 智能网关列表
export function getGatewayList(data) {
    return request({
        url: '/iot/gateway/gatewayList',
        method: 'post',
        data: data
    })
}
// 智能网关新增
export function addIotGateway(data) {
    return request({
        url: '/iot/gateway/add',
        method: 'post',
        data: data
    })
}
// 智能网关编辑
export function updateIotGateway(data) {
    return request({
        url: '/iot/gateway/update',
        method: 'post',
        data: data
    })
}
// 智能网关绑定设备
export function addGatewayDevice(data) {
    return request({
        url: '/iot/gateway/addGatewayDevice',
        method: 'post',
        data: data
    })
}
export function deleteGateway(id) {
    return request({
        url: '/iot/gateway/' + id,
        method: 'delete',
    });
}
export function deleteDeviceInGateway(id) {
    return request({
        url: '/iot/gateway/deleteDeviceInGateway/' + id,
        method: 'delete',
    });
}
// 查询未绑定的设备
export function getDeviceList(data) {
    return request({
        url: '/iot/gateway/getDeviceList',
        method: 'get',
        params: data
    })
}
// 查询已绑定的设备
export function getGatewayDeviceList(data) {
    return request({
        url: '/iot/gateway/getGatewayDeviceList',
        method: 'get',
        params: data
    })
}
