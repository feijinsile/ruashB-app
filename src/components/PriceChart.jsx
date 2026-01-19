import React, { useEffect, useRef } from 'react';
import * as echarts from 'echarts';

export default function PriceChart({ data }) {
    const chartRef = useRef(null);

    useEffect(() => {
        if (!chartRef.current) return;

        const myChart = echarts.init(chartRef.current);

        const option = {
            backgroundColor: 'transparent',
            grid: {
                left: '2%',
                right: '2%',
                bottom: '10%',
                top: '10%',
                containLabel: false
            },
            tooltip: {
                trigger: 'axis',
                axisPointer: { type: 'cross' },
                backgroundColor: 'rgba(20, 20, 20, 0.9)',
                borderColor: '#EAB308',
                textStyle: { color: '#fff' },
                formatter: (params) => {
                    const date = params[0].axisValue;
                    const open = params[0].data[1];
                    const close = params[0].data[2];
                    const low = params[0].data[3];
                    const high = params[0].data[4];
                    return `<div class="font-mono text-xs">
              <div class="text-gray-400 mb-1">${date}</div>
              <div class="text-rushb-gold">Cl: ¥${close}</div>
              <div class="text-gray-400">Op: ¥${open}</div>
              <div class="text-green-400">Hi: ¥${high}</div>
              <div class="text-red-400">Lo: ¥${low}</div>
            </div>`;
                }
            },
            xAxis: {
                type: 'category',
                data: data.map(item => item.date),
                axisLine: { lineStyle: { color: '#333' } },
                axisLabel: { show: false }, // Hide labels for clean look on mobile
                axisTick: { show: false }
            },
            yAxis: {
                scale: true,
                splitLine: { show: false }, // Hide grid lines
                axisLabel: { show: false }  // Hide y-axis labels
            },
            series: [
                {
                    type: 'candlestick',
                    data: data.map(item => [item.open, item.close, item.low, item.high]),
                    itemStyle: {
                        color: '#10B981', // Up color (Green)
                        color0: '#EF4444', // Down color (Red)
                        borderColor: '#10B981',
                        borderColor0: '#EF4444'
                    },
                    barWidth: '60%'
                }
            ]
        };

        myChart.setOption(option);

        const handleResize = () => myChart.resize();
        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('resize', handleResize);
            myChart.dispose();
        };
    }, [data]);

    return <div ref={chartRef} className="w-full h-40" />;
}
