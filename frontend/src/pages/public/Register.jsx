import { useEffect } from "react";
import RegisterForm from "../../components/auth/RegisterForm";

export default function Register() {
  useEffect(() => {
    document.title = "Register | SindhMart";
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <RegisterForm />
    </div>
  );
}