<script>
let ViewText = () => import('./control/ViewText');
let View3DModel = () => import('./control/View3DModel');
let ViewImage = () => import('./control/ViewImage');
let ViewImageSwitch = () => import('./control/ViewImageSwitch');
let ViewCircular = () => import('./control/canvas/ViewCircular');
let ViewLine = () => import('./control/canvas/ViewLine');
let ViewLineArrow = () => import('./control/canvas/ViewLineArrow');
let ViewLineWave = () => import('./control/canvas/ViewLineWave');
let ViewBizierCurveArrow = () => import('./control/canvas/ViewBizierCurveArrow');
let ViewRect = () => import('./control/canvas/ViewRect');
let ViewTriangle = () => import('./control/canvas/ViewTriangle');
let ViewChart = () => import('./control/chart/ViewChart');
let ViewChartPie = () => import('./control/chart/ViewChartPie');
let ViewChartGauge = () => import('./control/chart/ViewChartGauge');
let ViewChartWater = () => import('./control/chart/ViewChartWater');
let ViewChartTemp = () => import('./control/chart/ViewChartTemp');
let ViewSvgImage = () => import('./control/svg/ViewSvgImage');
let ViewSvgStatic = () => import('./control/svg/ViewSvgStatic');
let ViewVideo = () => import('./control/ViewVideo');
let ViewTimer = () => import('./control/ViewTimer');
let ViewMap = () => import('./control/ViewMap');
let ViewWeather = () => import('./control/ViewWeather');
let ViewWarn = () => import('./control/ViewWarn');
let ViewRealData = () => import('./control/ViewRealData');
let ViewHistory = () => import('./control/ViewHistory');
let ViewFlowBar = () => import('./control/ViewFlowBar');
let ViewFlowBarDynamic = () => import('./control/ViewFlowBarDynamic');
let ViewKnobSwitch = () => import('./control/ViewKnobSwitch');
let ViewTextStatic = () => import('./control/ViewTextStatic');
let ViewPanel = () => import('./control/ViewPanel');
let ViewOrder = () => import('./control/ViewOrder');
let ViewVideoPlay = () => import('./control/ViewVideoPlay');
let ViewVideoMp4 = () => import('./control/ViewVideoMp4');
let ViewDeviceSip = () => import('./control/ViewDeviceSip');
let ViewLuckDraw = () => import('./control/ViewLuckDraw'); //远程网页
let ViewSnmp = () => import('./control/ViewSnmp');
let ViewSnmpOid = () => import('./control/ViewSnmpOid.vue');
let ViewChartMap = () => import('@/views/zutai/components/chart/ViewChartMap');
let ViewChartWrapper = () => import('@/views/zutai/components/chart/ViewChartWrapper');
let ViewVR = () => import('./control/ViewVR');
let View3DLoader = () => import('./control/View3DLoader');
let ViewTable = () => import('./control/ViewTable');
let ViewCarousel = () => import('./control/ViewCarousel');
let ViewScrollText = () => import('./control/ViewScrollText');
let ViewGdMap = () => import('./control/ViewGdMap');
let ViewCustom = () => import('./control/ViewCustom');
let ViewWarnNotice = () => import('./control/ViewWarnNotice');
export default {
    name: 'TopoBase',
    components: {
        ViewSnmp,
        ViewSnmpOid,
        ViewText,
        View3DModel,
        ViewImage,
        ViewImageSwitch,
        ViewCircular,
        ViewLine,
        ViewLineArrow,
        ViewLineWave,
        ViewBizierCurveArrow,
        ViewRect,
        ViewTriangle,
        ViewChart,
        ViewChartPie,
        ViewChartGauge,
        ViewChartWater,
        ViewChartTemp,
        ViewSvgImage,
        ViewSvgStatic,
        ViewVideo,
        ViewTimer,
        ViewMap,
        ViewWeather,
        ViewWarn,
        ViewWarnNotice,
        ViewRealData,
        ViewHistory,
        ViewFlowBar,
        ViewFlowBarDynamic,
        ViewKnobSwitch,
        ViewTextStatic,
        ViewPanel,
        ViewOrder,
        ViewVideoPlay,
        ViewVideoMp4,
        ViewDeviceSip,
        ViewLuckDraw,
        ViewChartMap,
        ViewChartWrapper,
        ViewVR,
        View3DLoader,
        ViewTable,
        ViewCarousel,
        ViewScrollText,
        ViewGdMap,
        ViewCustom,
        ViewWarnNotice,
    },
};
</script>
