'use client';
import React from 'react';
import {DataGrid, GridColDef} from "@mui/x-data-grid";
import {femaleHeightWeight} from "@/data/test-data";
import {GridToolbar} from "@mui/x-data-grid/internals";

const Page = () => {
    const columns: GridColDef[] = [
        {field: 'id', headerName: 'No', width: 70},
        {field: 'height', headerName: '키 (cm)', width: 130, type: 'number'},
        {field: 'weight', headerName: '몸무게 (kg)', width: 130, type: 'number'},
        {field: 'age', headerName: '나이', width: 100, type: 'number'},
        {
            field: 'bmi',
            headerName: 'BMI',
            width: 120,
            // 데이터를 가공해서 보여줄 수도 있습니다.
            valueGetter: (params, row) => {
                const h = row.height / 100;
                return (row.weight / (h * h)).toFixed(2);
            }
        },
    ]
    const rowsWithId = femaleHeightWeight.map((row, index) => ({
        id: index + 1,
        ...row,
    }));
    return (
        <div>
            <DataGrid rows={rowsWithId} columns={columns} initialState={{
                pagination: {
                    paginationModel: {page: 0, pageSize: 10}
                }
            }}
                      pageSizeOptions={[10, 20, 50]}
                      slots={{toolbar: GridToolbar}}
                      disableRowSelectionOnClick
            />
        </div>
    );
};

export default Page;