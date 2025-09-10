import React from 'react'
import { useParams } from 'react-router-dom'

import {data} from "./ProductManage"

export default function ProductDetail() {
    const param = useParams();
    console.log("param", param);
    const result = data.filter((item:any)=>item.id == param.id);
    console.log("result", result);
    console.log("111", data);
    
    
    return (
        <div>
            <h1>Trang chi tiết sản phẩm</h1>
            <h2>Tên sản phẩm: {result[0].name}</h2>
        </div>
    )
}
