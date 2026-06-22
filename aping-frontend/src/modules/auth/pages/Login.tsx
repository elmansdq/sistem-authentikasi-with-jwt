import LoginForm from "../components/LoginForm";
import { useLogin } from "../hooks/useLogin";

export default function Login() {
  const auth = useLogin();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <LoginForm
        email={auth.email}
        password={auth.password}
        loading={auth.loading}
        setEmail={auth.setEmail}
        setPassword={auth.setPassword}
        onSubmit={auth.handleLogin}
      />
    </div>
  );
}