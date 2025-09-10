import React from 'react'

export default function Register() {
    return (
        <div>
            <h1>Create account</h1>
            <label htmlFor="">Your Email</label><br />
            <input type="text" placeholder='name@company.com' /><br />
            <label htmlFor="">Password</label><br />
            <input type="text" placeholder='****************' /><br />
            <label htmlFor="">Confirm Password</label><br />
            <input type="text" placeholder='****************' /><br />
            <button>Create an account</button>
        </div>
    )
}
