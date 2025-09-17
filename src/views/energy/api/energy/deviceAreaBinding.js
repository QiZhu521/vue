import request from "@/utils/request";
import {parseStrEmpty} from "@/utils/yanfan";

// 查询用户列表
export function listDevice(query) {
    return request({
        url: "energyBuild/findBindDeviceEnergy",
        method: "get",
        params: query,
    });
}
export function findBindDeviceByBuildingId(buildingId) {
    return request({
        url: "energyBuild/findBindDeviceByBuildingId/"+buildingId,
        method: "get"
    });
}

// 查询用户详细
export function getUser(userId) {
    return request({
        url: "/system/user/" + parseStrEmpty(userId),
        method: "get",
    });
}

// 新增用户
export function addData(data) {
    return request({
        url: "/energyBuild/addBindDeviceEnergy",
        method: "post",
        data: data,
    });
}

export function getData(id) {
    return request({
        url: "/energyBuild/getBindDeviceEnergy/"+id,
        method: "get"
    });
}

// 修改用户
export function updateUser(data) {
    return request({
        url: "/energyBuild/updateBindDeviceEnergy",
        method: "post",
        data: data,
    });
}

// 删除用户
export function delUser(query) {
    return request({
        url: "/energyBuild/deleteBindDeviceEnergy",
        method: "delete",
        params: query,
    });
}

// 查询部门下拉树结构
export function deptTreeSelect() {
    return request({
        url: "/energyBuild/deviceLocationDeptTree",
        // url: "/system/user/deptTree",
        method: "get",
    });
}

// 设备下拉框
export function listsByDeviceComboBox() {
    return request({
        url: "/energy/listsByDeviceComboBox",
        method: "get",
    });
}

export function listsByDeviceComboBoxCop() {
    return request({
        url: "/energy/listsByDeviceComboBoxCop",
        method: "get",
    });
}

// 能源下拉框
export function findPurchasing() {
    return request({
        url: "/energy/findPurchasing",
        method: "get",
    });
}

// 模型下拉框
export function findIotThingsByDeviceId(query) {
    return request({
        url: "/energyBuild/findIotThingsByDeviceId",
        method: "get",
        params: query,
    });
}

export function findIotThingsByDeviceIdCop(query) {
    return request({
        url: "/energyBuild/findIotThingsByDeviceIdCop",
        method: "get",
        params: query,
    });
}
