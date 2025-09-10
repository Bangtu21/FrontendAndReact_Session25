import React from 'react'
import {data} from "./ListUser"
import { useParams } from 'react-router-dom'

export default function UserDetail() {
    const param = useParams();
    const result = data.filter((item:any)=>item.id == param.id);
    return (
        <div>
            <h4>Thông tin chi tiết sản phẩm</h4>
            <div style={{border:"1px solid black", width:"190px"}}>
                <p>Id: {result[0].id}</p>
                <p>UserName: {result[0].name}</p>
                <p>Email: {result[0].email}</p>
                <p>Address: {result[0].address}</p>
            </div>
        </div>
    )
}
