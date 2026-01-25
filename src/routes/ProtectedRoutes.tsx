import { UseAuth } from "@/hooks/UseAuth";
import { Spinner } from "@components/ui/spinner";
import { Navigate, Outlet } from "react-router-dom";

export const ProtectedRoutes = () => {
  const { isAuthenticated, isLoading } = UseAuth();

  if (isLoading) {
    return (
      <div className=" fixed bg-black/50 inset-0 z-100 opacity-75">
        <div className="absolute inset-0 bg-[url(./spiderman.jpg)] bg-repeat bg-contain w-full h-full flex justify-center items-center">
        <Spinner className="size-20 text-black-500" />
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};
