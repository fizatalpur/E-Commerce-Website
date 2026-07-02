import { useState } from "react";
import { Link } from "react-router-dom";

export default function RegisterForm() {

    const [formData, setFormData] = useState({
        username: "",
        email: "",
        password: "",
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        console.log(formData);
    };

    return (
        <div className="w-full max-w-md bg-white rounded-lg shadow-lg p-6">
<h2 className="text-2xl font-bold text-center mb-6">
    Register to SindhMart
</h2>
<form onSubmit={handleSubmit}>
<div className="mb-4">
    <label
        htmlFor="username"
        className="block mb-2"
    >
        Username
    </label>

    <input
        id="username"
        name="username"
        type="text"
        placeholder="Enter username"
        value={formData.username}
        onChange={handleChange}
        className="w-full border rounded-md p-2"
        required
    />
</div>
<div className="mb-4">
    <label
        htmlFor="email"
        className="block mb-2"
    >
        Email
    </label>

    <input
        id="email"
        name="email"
        type="email"
        placeholder="Enter email"
        value={formData.email}
        onChange={handleChange}
        className="w-full border rounded-md p-2"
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
        name="password"
        type="password"
        placeholder="Enter password"
        value={formData.password}
        onChange={handleChange}
        className="w-full border rounded-md p-2"
        required
    />
</div>
<button
    type="submit"
    className="w-full bg-pink-500 text-white py-2 rounded-md hover:bg-pink-600 transition"
>
    Register
</button>
<div className="text-center mt-5">

    <p>
        Already have an account?

        <Link
            to="/login"
            className="text-pink-500 ml-1"
        >
            Login here
        </Link>

    </p>

    <p className="mt-2">

        <Link
            to="/"
            className="text-pink-500"
        >
            Back to Home
        </Link>

    </p>

</div>
</form>
        </div>
    );
}