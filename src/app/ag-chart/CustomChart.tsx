'use client';

import React from 'react';
import {AgCharts} from 'ag-charts-react';
import {AgChartOptions} from 'ag-charts-community';
import {MyChartType} from "@/types/Common";

interface CustomChartProps {
    type: MyChartType;
    data: any[];
    x: string;      // 보통 String (범례나 X축 이름)
    y: string;      // 보통 Number (값)
    title?: string;
}

const CustomChart = ({type, data, x, y, title}: CustomChartProps) => {
    const getSeries = () => {
        // 1. 비중 중심 (Pie, Donut)
        if (type === 'pie' || type === 'donut') {
            return [{
                type: type,
                angleKey: y,
                legendItemKey: x,
                innerRadiusRatio: type === 'donut' ? 0.7 : 0,
                sectorLabelKey: y,
            }];
        }

        // 2. 버블 차트 (세 가지 수치 변수: x, y, size)
        if (type === 'bubble') {
            return [{
                type: 'bubble',
                xKey: x,
                yKey: y,
                sizeKey: y,
                xName: x,
                yName: y,
                sizeName: 'Size',
                title: title || 'Bubble Chart',
            }];
        }

        // 3. 산점도 (Scatter) - 보내주신 형식 반영
        if (type === 'scatter') {
            return [{
                type: 'scatter',
                xKey: x,
                yKey: y,
                xName: x, // 축 이름에 키 값을 그대로 사용
                yName: y,
                title: title || 'Scatter Chart',
            }];
        }

        // 4. 복합 차트 (Combination)
        if (type === 'combination') {
            return [
                {type: 'bar', xKey: x, yKey: y, yName: 'Actual'},
                {type: 'line', xKey: x, yKey: y, yName: 'Trend'}
            ];
        }

        // 5. 기본형 (Bar, Line, Area)
        return [{
            type: type,
            xKey: x,
            yKey: y,
            xName: x,
            yName: y,
        }];
    };

    const options: AgChartOptions = {
        data: data,
        title: {text: title || '차트 데이터'},
        series: getSeries(),
        // 기본 애니메이션 효과 추가
        animation: {enabled: true},
    };

    return (
        <div style={{height: '400px'}}>
            <AgCharts options={options}/>
        </div>
    );
};

export default CustomChart;