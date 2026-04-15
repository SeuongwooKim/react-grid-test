'use client';
import React from 'react';
import {AllCommunityModule, ModuleRegistry} from 'ag-charts-community';
import CustomChart from "@/app/ag-chart/CustomChart";
import {femaleHeightWeight} from "@/data/test-data";

ModuleRegistry.registerModules([AllCommunityModule]);

const Page = () => {

    return (
        <div>
            <CustomChart type={'bubble'} data={femaleHeightWeight} x={"height"} y={"weight"}/>
        </div>
    );
};

export default Page;