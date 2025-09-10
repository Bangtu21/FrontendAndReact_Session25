import React from 'react'
import { NavLink, Outlet } from 'react-router-dom'

export default function Header() {
    return (
        <div>
            <div style={{display:'flex', gap:"3px"}}>
                <NavLink
                    to="/home"
                    style={({ isActive }) => ({
                        padding: "6px 12px",
                        borderRadius: "0",      
                        textDecoration: "none",   
                        color: isActive ? "white" : "black",          
                        backgroundColor: isActive ? "#ee2f2f" : "white",
                    })}
                >
                    Home
                </NavLink>

                <NavLink
                    to="/product"
                    style={({ isActive }) => ({
                        padding: "6px 12px",
                        borderRadius: "0",
                        textDecoration: "none",
                        color: isActive ? "white" : "black",
                        backgroundColor: isActive ? "#ee2f2f" : "white",
                    })}
                >
                    Product
                </NavLink>

                <NavLink
                    to="/detail"
                    style={({ isActive }) => ({
                        padding: "6px 12px",
                        borderRadius: "0",
                        textDecoration: "none",
                        color: isActive ? "white" : "black",
                        backgroundColor: isActive ? "#ee2f2f" : "white",
                    })}
                >
                    Detail
                </NavLink>
            </div>
            <hr />
            <Outlet></Outlet>
        </div>
    )
}
