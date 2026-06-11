import { Outlet } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import GlobalRouteLoader from "../components/GlobalRouteLoader";

export default function MainLayout() {
  return (
    <GlobalRouteLoader>
      <Header />
      <Outlet />
      <Footer />
    </GlobalRouteLoader>
  );
}
