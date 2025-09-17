import request from '@/utils/request'

// 查询产品类型映射关系列表
export function listProductTypeMapping(query) {
    return request({
        url: '/ccapi/productTypeMapping/list',
        method: 'get',
        params: query
    })
}

// 查询产品类型映射关系详细
export function getProductTypeMapping(id) {
    return request({
        url: '/ccapi/productTypeMapping/' + id,
        method: 'get'
    })
}

// 新增产品类型映射关系
export function addProductTypeMapping(data) {
    return request({
        url: '/ccapi/productTypeMapping',
        method: 'post',
        data: data
    })
}

// 修改产品类型映射关系
export function updateProductTypeMapping(data) {
    return request({
        url: '/ccapi/productTypeMapping',
        method: 'put',
        data: data
    })
}

// 删除产品类型映射关系
export function delProductTypeMapping(id) {
    return request({
        url: '/ccapi/productTypeMapping/' + id,
        method: 'delete'
    })
}
