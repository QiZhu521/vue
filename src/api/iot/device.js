import request from '@/utils/request';

// 查询设备列表
export function listDevice(query) {
    return request({
        url: '/iot/device/list',
        method: 'get',
        params: query,
    });
}

// 查询未授权设备列表
export function listUnAuthDevice(query) {
    return request({
        url: '/iot/device/unAuthlist',
        method: 'get',
        params: query,
    });
}

// 查询分组可添加设备分页列表
export function listDeviceByGroup(query) {
    return request({
        url: '/iot/device/listByGroup',
        method: 'get',
        params: query,
    });
}

// 查询设备简短列表
export function listDeviceShort(query) {
    return request({
        url: '/iot/device/shortList',
        method: 'get',
        params: query,
    });
}

// 查询所有设备简短列表
export function listAllDeviceShort() {
    return request({
        url: '/iot/device/all',
        method: 'get',
    });
}

// 查询设备详细
export function getDevice(deviceId) {
    return request({
        url: '/iot/device/' + deviceId,
        method: 'get',
    });
}

// 设备数据同步
export function deviceSynchronization(serialNumber) {
    return request({
        url: '/iot/device/synchronization/' + serialNumber,
        method: 'get',
    });
}

// 根据设备编号查询设备详细
export function getDeviceBySerialNumber(serialNumber) {
    return request({
        url: '/iot/device/getDeviceBySerialNumber/' + serialNumber,
        method: 'get',
    });
}

// 查询设备统计信息
export function getDeviceStatistic() {
    return request({
        url: '/iot/device/statistic',
        method: 'get',
    });
}

// 选择分配设备
export function distributionDevice(deptId, deviceIds) {
    return request({
        url: '/iot/device/assignment?deptId=' + deptId + '&deviceIds=' + deviceIds,
        method: 'post',
    });
}
//回收设备
export function recycleDevice(deviceIds, recoveryDeptId) {
    return request({
        url: '/iot/device/recovery?deviceIds=' + deviceIds + '&recoveryDeptId=' + recoveryDeptId,
        method: 'post',
    });
}
//查询设备导入记录
export function listImportRecord(params) {
    return request({
        url: '/iot/record/list',
        method: 'get',
        params: params,
    });
}
//查询设备回收记录
export function listRecycleRecord(params) {
    return request({
        url: '/iot/record/list',
        method: 'get',
        params: params,
    });
}
//查询设备分配记录
export function listAllotRecord(params) {
    return request({
        url: '/iot/record/list',
        method: 'get',
        params: params,
    });
}

// 查询设备运行状态详细
export function getDeviceRunningStatus(params) {
    return request({
        url: '/iot/device/runningStatus',
        method: 'get',
        params: params,
    });
}

// 查询设备物模型的值
export function getDeviceThingsModelValue(deviceId) {
    return request({
        url: '/iot/device/thingsModelValue/' + deviceId,
        method: 'get',
    });
}

// 新增设备
export function addDevice(data) {
    return request({
        url: '/iot/device',
        method: 'post',
        data: data,
    });
}

// 修改设备
export function updateDevice(data) {
    return request({
        url: '/iot/device',
        method: 'put',
        data: data,
    });
}

// 删除设备
export function delDevice(deviceId) {
    return request({
        url: '/iot/device/' + deviceId,
        method: 'delete',
    });
}

// 生成设备编号
export function generatorDeviceNum(params) {
    return request({
        url: '/iot/device/generator',
        method: 'get',
        params: params,
    });
}

export function getGwDevCode(params) {
    return request({
        url: '/iot/device/gwDevCount',
        method: 'get',
        params: params,
    });
}

//mqtt连接参数查看
export function getMqttConnect(params) {
    return request({
        url: '/iot/device/getMqttConnectData',
        method: 'get',
        params: params,
    });
}


// 查询设备变量概况
export function listThingsModel(query) {
    return request({
        url: '/iot/device/listThingsModel',
        method: 'get',
        params: query,
    });
}

// 查询设备历史轨迹
export function getdevicehis(params) {
    return request({
        url: '/iot/device/devicehis',
        method: 'get',
        params: params,
    });
}

// 测试dtu
export function getDevDtu(data) {
    return request({
        url: '/iot/device/getDevDtu',
        method: 'post',
        data: data,
    });
}

export function getDtuDeviceList(params) {
    return request({
        url: '/iot/device/getDtuDeviceList',
        method: 'get',
        params: params,
    });
}

export function addDeviceUsers(data) {
    return request({
        url: '/iot/device/addDeviceUsers',
        method: 'post',
        data: data,
    });
}

export function getDtuDeviceGroup() {
    return request({
        url: '/iot/device/getDtuDeviceGroup',
        method: 'get',
    });
}

export function updateDtuDevice(data) {
    return request({
        url: '/iot/device/updateDtuDevice',
        method: 'post',
        data: data,
    });
}

export function deleteDtuDevice(data) {
    return request({
        url: '/iot/device/deleteDtuDevice',
        method: 'post',
        data: data,
    });
}

export function getDtuDeviceGroupList(params) {
    return request({
        url: '/iot/device/getDtuDeviceGroupList',
        method: 'get',
        params: params,
    });
}


export function importJSON(data) {
    return request({
        url: '/iot/device/importJSON',
        method: 'post',
        data: data,
    });
}

export function addAndUpdateDtuDevGroup(data) {
    return request({
        url: '/iot/device/addAndUpdateDtuDevGroup',
        method: 'post',
        data: data,
    });
}

export function deleteDtuDeviceGroup(params) {
    return request({
        url: '/iot/device/deleteDtuDeviceGroup',
        method: 'get',
        params: params,
    });
}

export function selectDeviceAisfptList(params) {
    return request({
        url: '/iot/device/selectDeviceAisfptList',
        method: 'get',
        params: params,
    });
}

export function addAndUpdateDeviceAisfpt(data) {
    return request({
        url: '/iot/device/addAndUpdateDeviceAisfpt',
        method: 'post',
        data: data,
    });
}

export function deleteDeviceAisfpt(params) {
    return request({
        url: '/iot/device/deleteDeviceAisfpt',
        method: 'get',
        params: params,
    });
}

export function getDeviceAbnormalList(query) {
    return request({
        url: `/iot/device/getDeviceAbnormalList`,
        method: 'get',
        params: query
    })
}

export function updateMqttConnectData(query) {
    return request({
        url: `/iot/device/updateMqttConnectData`,
        method: 'post',
        data: query
    })
}

export function assignmentList(query) {
    return request({
        url: '/iot/device/assignmentList',
        method: 'post',
        params: query,
    });
}

// 取消分配设备
export function unDistributionDevice(deptId, deviceIds) {
    return request({
        url: '/iot/device/unAssignmentList?deptId=' + deptId + '&deviceIds=' + deviceIds,
        method: 'post',
    });
}

// 查询设备统计信息
export function getdeviceBoardList() {
    return request({
        url: '/iot/device/deviceBoardList',
        method: 'get',
    });
}


// 根据经纬度来查询地图上的数据
export function deviceLongitudeAndLatitudeApi() {
    return request({
        url: '/iot/device/deviceLongitudeAndLatitude',
        method: 'get',
    });
}
