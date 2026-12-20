import { useNavigation } from "react-router";

export function NavigationProgress() {
  const navigation = useNavigation();
  const active = navigation.state !== "idle";

  return (
    <div
      role="progressbar"
      aria-hidden={!active}
      aria-label="页面加载中"
      className={
        "pointer-events-none fixed left-0 top-0 z-50 h-0.5 w-full overflow-hidden transition-opacity duration-200 " +
        (active ? "opacity-100" : "opacity-0")
      }
    >
      {active && (
        <div className="nav-progress-bar h-full w-1/3 bg-foreground" />
      )}
    </div>
  );
}
