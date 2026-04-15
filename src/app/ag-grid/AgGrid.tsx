'use client';
import React, {useRef, useState} from 'react';
import {AgGridReact} from "ag-grid-react";
import {AllCommunityModule, ColDef, ModuleRegistry, themeMaterial} from "ag-grid-community";
import {Button} from "@/styles/components/button";
import {MainContainer} from "@/styles/common";
import {testData} from "@/data/data-init";

ModuleRegistry.registerModules([AllCommunityModule]);

const AgGrid = () => {

    const gridRef = useRef<AgGridReact>(null);


    const [colDefs] = useState<ColDef<IRowData>[]>([
        {field: "id", headerName: "번호", width: 80},
        {field: "category", headerName: "카테고리", width: 120, filter: true},
        {field: "title", headerName: "제목", flex: 1, filter: true, cellStyle: {textAlign: 'center'}},
        {field: "author", headerName: "작성자", width: 100},
        {field: "views", headerName: "조회수", width: 100, sortable: true},
        {field: "createdAt", headerName: "작성일", width: 120}
    ]);

    const handleClickDownload = () => {
        gridRef.current?.api.exportDataAsCsv()
    }


    return (
        <MainContainer>
            <h1>Ag grid 테스트</h1>
            <AgGridReact
                ref={gridRef}
                rowData={testData()}
                columnDefs={colDefs}
                pagination={true}
                paginationPageSize={20}
                paginationPageSizeSelector={[10, 20, 50, 100]}
                theme={themeMaterial}
                domLayout='autoHeight'
                defaultColDef={{
                    sortable: true,
                    resizable: true
                }}
            />
            <Button onClick={handleClickDownload}>엑셀 다운로드</Button>
        </MainContainer>
    );
};

export default AgGrid;