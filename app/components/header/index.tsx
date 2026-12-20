import { NavLink, Link } from "react-router";
import { ThemeToggler } from "../themeToggler";

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b bg-background/90 backdrop-blur-lg">
      <div className="mx-auto flex h-15 max-w-5xl items-center justify-between px-4 sm:px-8">
        <Link
          to="/"
          className="flex items-center gap-2 text-xl font-semibold tracking-tight"
        >
          <span
            className="hidden size-7 place-items-center rounded-md bg-primary font-mono text-base text-primary-foreground sm:grid"
            aria-hidden
          >
            L
          </span>
          Lymtu
        </Link>
        <nav aria-label="主导航" className="flex items-center gap-1 text-sm">
          {[
            ["/", "首页"],
            ["/articles", "归档"],
            ["/about", "关于"],
          ].map(([to, title]) => (
            <NavLink
              key={to}
              to={to}
              prefetch="intent"
              className="rounded-md px-2 py-2 text-muted-foreground hover:text-foreground aria-[current=page]:bg-muted aria-[current=page]:text-foreground sm:px-4"
            >
              {title}
            </NavLink>
          ))}
          <ThemeToggler />
        </nav>
      </div>
    </header>
  );
}
