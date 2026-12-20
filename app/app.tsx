import { Outlet } from "react-router";
import { Header } from "./components/header";
import { NavigationProgress } from "./components/navigationProgress";

export default function AppPage() {
  return (
    <>
      <NavigationProgress />
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <footer className="border-t py-7 text-center font-mono text-xs text-muted-foreground">
        © Lymtu
      </footer>
    </>
  );
}
