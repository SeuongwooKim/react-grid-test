type IRowData = {
    id: number;
    title: string;
    author: string;
    category: string;
    views: number;
    createdAt: string;
}

type AgChart = {
    data: object;
    series: object;
}

export type MyChartType = 'bar' | 'line' | 'pie' | 'area' | 'donut' | 'bubble' | 'scatter' | 'combination';