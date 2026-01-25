import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Provider } from "react-redux";
import { CategoryProvider } from "@/hooks/UseCategory.tsx";
import { MoviePage } from "@components/movies/MoviePage.tsx";
import { Home } from "./pages/homePage/Home.tsx";
import { ActorsPage } from "./pages/actorsPage/ActorsPage.tsx";
import { Search } from "./pages/searchPage/Search.tsx"; 
import { store } from "./store/store.ts";
import { Login } from "./pages/loginPage/Login.tsx";
import { PublicRoutes } from "./routes/PublicRoutes.tsx";
import { ProtectedRoutes } from "./routes/ProtectedRoutes.tsx";

const router = createBrowserRouter([
  {
    element: <PublicRoutes />,
    children: [
      { path: "/login", element: <Login /> },
    ],
  },
  {
    element: <ProtectedRoutes />,
    children: [
      {path: "/", element: <Home />},
      {path: "/actors", element: <ActorsPage /> },
      {path: "/search", element: <Search />},
      {path: "/movie/:id", element: <MoviePage />},
      
    ],
  },
])

const queryClient = new QueryClient();

const App = () => {

  return (
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
          <CategoryProvider>
          <RouterProvider router={router} />
          </CategoryProvider>
      </QueryClientProvider>
    </Provider>
  );
};

export default App;
