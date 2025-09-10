import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';

export const data = [
    {
        id: 1,
        name: "Nguyễn Văn A",
        email: "nva@gmail.com",
        address: "Hà Nội",
    },
    {
        id: 2,
        name: "Nguyễn Văn B",
        email: "nvb@gmail.com",
        address: "Thanh Hóa",
    },
    {
        id: 3,
        name: "Nguyễn Văn C",
        email: "nvc@gmail.com",
        address: "Nam Định",
    },
]

export default function ListUser() {
    const [human, setHuman] = useState<any>(data);

    const navigate = useNavigate();

    const handleClick=(id:any)=>{
        navigate(`/eachProduct/${id}`);
    }


    return (
        <div style={{display:"flex", gap:"10px"}}>
            {human.map((item: any, index: number) => {
                return (
                    <div style={{ border: "1px solid black"}}>
                        <p>id: {index + 1}</p>
                        <p>UserName: {item.name}</p>
                        <p>Email: {item.email}</p>
                        <p>Address: {item.address}</p>
                        <button onClick={()=>handleClick(item.id)}>Xem chi tiết</button>
                    </div>
                )
            })}
        </div>
    )
}
