import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';

export const data = [
    {
        id: 1,
        name: "Iphone",
        price: 100,
    },
    {
        id: 2,
        name: "Samsung",
        price: 200,
    },
    {
        id: 3,
        name: "Oppo",
        price: 300,
    },
]

export default function ProductManage() {
    const[products, setProducts] = useState<any>(data);

    const navigate123 = useNavigate();
    const handleClick=(id:any)=>{
        navigate123(`/admin/product/${id}`);
        console.log("id", id);
        
    }
    return (
        <div>
            Trang quản lý sản phẩm
            <table border={1}>
                <thead>
                    <tr>
                        <th>STT</th>
                        <th>Tên</th>
                        <th>Giá</th>
                        <th>Hành động</th>
                    </tr>
                </thead>
                <tbody>
                    {products.map((item:any, index:number)=>{
                        return (
                            <tr>
                                <td>{index+1}</td>
                                <td>{item.name}</td>
                                <td>{item.price}</td>
                                <td><button onClick={()=>handleClick(item.id)}>Xem chi tiết</button></td>
                            </tr>
                        )
                    })}
                </tbody>
            </table>
        </div>
    )
}
