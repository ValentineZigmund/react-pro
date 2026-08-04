import { BrowserRouter, Route, Routes } from "react-router";
import { LoginPage } from "./LoginPage";
import { ProfilePage } from "./ProfilePage";
import { ProtectedRoute } from "./ProtectedRoute";
import { PublicPage } from "./PublicPage";


export const AppRouter = () =>

  <BrowserRouter>
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/public" element={<PublicPage />} />

      <Route element={<ProtectedRoute />}>
        <Route  path="/profile" element={<ProfilePage />} />
      </Route>
    </Routes>
  </BrowserRouter>


