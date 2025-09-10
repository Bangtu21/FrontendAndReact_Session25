import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function Home() {
    const navigate = useNavigate();
    const handleClick = () => {
        navigate("/login");
    }
    return (
        <div>
            <h1>Trang chủ</h1>
            <header>
                Phần đầu
                <button onClick={handleClick}>Đăng nhập</button>
            </header>
            <main>
                Phần nội dung trang
            </main>
            <footer>
                Phần chân trang
            </footer>
        </div>
    )
}
