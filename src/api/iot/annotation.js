import request from '@/utils/request';

// ===================== PDF图纸 =====================
export function listPdf(query) {
    return request({
        url: '/iot/pdf/list',
        method: 'get',
        params: query
    });
}

export function getPdf(fileId) {
    return request({
        url: '/iot/pdf/' + fileId,
        method: 'get'
    });
}

export function addPdf(data) {
    return request({
        url: '/iot/pdf',
        method: 'post',
        data: data
    });
}

export function updatePdf(data) {
    return request({
        url: '/iot/pdf',
        method: 'put',
        data: data
    });
}

export function delPdf(fileId) {
    return request({
        url: '/iot/pdf/' + fileId,
        method: 'delete'
    });
}

// ===================== PDF标注 =====================
export function listAnnotation(query) {
    return request({
        url: '/iot/annotation/list',
        method: 'get',
        params: query
    });
}

export function addAnnotation(data) {
    return request({
        url: '/iot/annotation',
        method: 'post',
        data: data
    });
}

export function delAnnotation(id) {
    return request({
        url: '/iot/annotation/' + id,
        method: 'delete'
    });
}

export function delAnnotationBatch(ids) {
    return request({
        url: '/iot/annotation/batch',
        method: 'delete',
        data: { ids }
    });
}

