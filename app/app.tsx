import { Outlet } from "react-router";
import { Header } from "./components/header";
import { NavigationProgress } from "./components/navigationProgress";

export default function AppPage() {
  return (
    <>
      <NavigationProgress />
      <Header />
      <main>
        <Outlet />
      </main>
      <div className="h-20 flex justify-center items-center">- end -</div>
    </>
  );
}
