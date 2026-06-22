import RegisterForm from "../components/RegisterForm";
import { useRegister } from "../hooks/useRegister";

export default function Register() {
  const register = useRegister();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <RegisterForm
        fullname={register.fullname}
        email={register.email}
        password={register.password}
        loading={register.loading}
        setFullname={register.setFullname}
        setEmail={register.setEmail}
        setPassword={register.setPassword}
        onSubmit={register.handleRegister}
      />
    </div>
  );
}