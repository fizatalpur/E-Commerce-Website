import { useEffect } from "react";
import LoginForm from "../../components/auth/LoginForm";

export default function Login() {

    useEffect(() => {
        document.title = "Login | SindhMart";
    }, []);

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <LoginForm />
        </div>
    );
}