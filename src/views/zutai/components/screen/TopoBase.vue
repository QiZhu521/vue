<script>
import ViewText from './control/ViewText';

import ViewVideo from './control/ViewVideo';
import ViewTimer from './control/ViewTimer';
import ViewWeather from './control/ViewWeather';

import ViewVideoPlay from './control/ViewVideoPlay';
import ViewVideoMp4 from './control/ViewVideoMp4';
import ViewChartMap from '../chart/ViewChartMap';
import ViewChartWrapper from '../chart/ViewChartWrapper';
import ViewImage from './control/ViewImage';
import topoUtil from '../topo/util/topo-util';
export default {
    name: 'TopoBase',
    components: {
        ViewText,
        ViewImage,
        ViewVideo,
        ViewTimer,
        ViewWeather,
        ViewVideoPlay,
        ViewVideoMp4,
        ViewChartMap,
        ViewChartWrapper,
    },
    data() {
        return {
            topoUtil: topoUtil,
        };
    },
};
</script>
