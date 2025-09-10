import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function CustomLink() {
    const navigate = useNavigate();

    const handleClick=()=>{
        navigate("/home-page")
    }
    return (
        <div>
            <Link to="/home-page" onClick={handleClick}>Home page</Link>
        </div>
    )
}
