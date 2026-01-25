
import { LoginForm } from "@components/login/loginForm"; 

export const Login = () => {
  return (
    <div className=" fixed bg-black/50 inset-0 z-100 opacity-75">
      <div className="absolute inset-0 bg-[url(./spiderman.jpg)] bg-repeat bg-contain w-full h-full">
      <LoginForm />
      </div>
    </div>
  )
};
