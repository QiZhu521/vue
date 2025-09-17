import request from "@/utils/request";

export function sumDifferenceValue() {
    return request({
        url: "/energyIndex/sumDifferenceValue",
        method: "get"
    });
}

export function getEcharts(timeType,energyType) {
    return request({
        url: "/energyIndex/echarts/"+timeType+"/"+energyType,
        method: "get"
    });
}

export function regionalEnergyConsumption() {
    return request({
        url: "/energyIndex/regionalEnergyConsumption",
        method: "get"
    });
}

