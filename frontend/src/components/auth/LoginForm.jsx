import React from 'react'
import { useState } from "react";
import { Link } from "react-router-dom";



export default function LoginForm() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        console.log(email);
        console.log(password);
    };

    return (
        <div className="w-full max-w-md bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-bold text-center mb-6">
                Login to SindhMart
            </h2>
            <form onSubmit={handleSubmit}>
                <div className="mb-4">
                    <label
                        htmlFor="email"
                        className="block mb-2"
                    >
                        Email
                    </label>

                    <input
                        id="email"
                        type="email"
                        name='email'
                        className="w-full border rounded-md p-2"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                </div>
                <div className="mb-4">
                    <label
                        htmlFor="password"
                        className="block mb-2"
                    >
                        Password
                    </label>

                    <input
                        id="password"
                        type="password"
                        name='password'
                        className="w-full border rounded-md p-2"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>
                <button
                    type='submit'
                    className="w-full bg-pink-500 text-white py-2 rounded-md hover:bg-pink-600 transition"
                >
                    Login
                </button>
            </form>
            <div className="text-center mt-5">

                <p>
                    Don't have an account?

                    <Link to="/register" className="text-pink-500">
                        Register here
                    </Link>
                </p>

                <p className="mt-2">

                    <Link to="/" className="text-pink-500">
                        Back to Home
                    </Link>

                </p>

            </div>
        </div>
    );
}