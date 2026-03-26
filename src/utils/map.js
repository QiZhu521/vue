export function loadBMap() {
    return new Promise(function(resolve, reject) {
        if (typeof BMap !== 'undefined') {
            resolve(BMap)
            return true
        }
        window.onBMapCallback = function() {
            resolve(BMap)
        }
        // 使用https协议需要添加一下meta标签
        var protocolStr = document.location.protocol;
        if(protocolStr == "https:")
        {
            let meta = document.createElement('meta')
            meta.httpEquiv = 'Content-Security-Policy'
            meta.content ='upgrade-insecure-requests'
            meta.onerror = reject
            document.head.appendChild(meta)
        }
        // 引入百度地图
        let script = document.createElement('script')
        script.type = 'text/javascript'
        script.src =
            'http://api.map.baidu.com/api?v=2.0&ak='+ process.env.VUE_APP_BAI_DU_AK +'&s=1&__ec_v__=20190126&callback=onBMapCallback'
        script.onerror = reject
        document.head.appendChild(script)
    })
}



/*
/!**
 * 加载百度地图 SDK（修复协议、版本、回调、错误处理等问题）
 * @returns {Promise<BMap>} 百度地图实例 Promise
 *!/
export function loadBMap() {
    // 唯一回调标识，避免全局覆盖
    const callbackName = `bmap_load_${Date.now()}_${Math.random().toString(36).substr(2, 8)}`;

    return new Promise((resolve, reject) => {
        // 1. 已加载则直接返回
        if (typeof window.BMap !== 'undefined') {
            resolve(window.BMap);
            return;
        }

        // 2. 校验 AK 配置
        const ak = process.env.VUE_APP_BAI_DU_AK;
        if (!ak || ak.trim() === '') {
            reject(new Error('百度地图 AK 未配置，请检查 .env 文件中的 VUE_APP_BAI_DU_AK'));
            return;
        }

        // 3. 处理 HTTPS 协议（自动适配当前页面协议）
        const protocol = document.location.protocol === 'https:' ? 'https:' : 'http:';

        // 4. 解决 HTTPS 混合内容问题（仅必要时添加）
        if (protocol === 'https:') {
            const meta = document.createElement('meta');
            meta.httpEquiv = 'Content-Security-Policy';
            meta.content = 'upgrade-insecure-requests';
            document.head.appendChild(meta);
        }

        // 5. 定义全局回调函数
        window[callbackName] = function() {
            // 回调执行后删除全局函数，避免污染
            delete window[callbackName];
            resolve(window.BMap);
        };

        // 6. 设置超时处理（防止 SDK 加载卡住）
        const timeoutTimer = setTimeout(() => {
            delete window[callbackName];
            reject(new Error('百度地图 SDK 加载超时（超过10秒）'));
        }, 10000);

        // 7. 创建 script 标签加载 SDK
        const script = document.createElement('script');
        script.type = 'text/javascript';
        // 使用 v3.0 稳定版，自动适配协议，添加唯一回调
        script.src = `${protocol}//api.map.baidu.com/api?v=3.0&ak=${ak}&s=1&callback=${callbackName}`;

        // 8. 错误处理
        script.onerror = function(error) {
            clearTimeout(timeoutTimer);
            delete window[callbackName];
            reject(new Error(`百度地图 SDK 加载失败：${error.message}`));
        };

        // 9. 加载完成后清除超时定时器
        script.onload = function() {
            clearTimeout(timeoutTimer);
        };

        document.head.appendChild(script);
    });
}
*/
