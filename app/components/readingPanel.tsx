import { useState, type ReactNode } from "react";
import { List, PanelLeft } from "lucide-react";
import { Button } from "./ui/button";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "./ui/sheet";

export function ReadingPanel({
  side,
  title,
  children,
}: {
  side: "left" | "right";
  title: string;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const left = side === "left";
  const Icon = left ? PanelLeft : List;
  return (
    <>
      <aside
        className={
          "sticky top-15 hidden h-[calc(100dvh-60px)] shrink-0 overflow-y-auto px-5 py-10 " +
          (left ? "w-64 border-r lg:block" : "w-60 border-l xl:block")
        }
      >
        <h2 className="mb-5 text-sm font-semibold">{title}</h2>
        {children}
      </aside>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          <Button
            variant="outline"
            size="sm"
            className={
              "fixed bottom-5 z-20 shadow-md " +
              (left ? "left-4 lg:hidden" : "right-4 xl:hidden")
            }
          >
            <Icon />
            {title}
          </Button>
        </SheetTrigger>
        <SheetContent
          side={side}
          aria-describedby={undefined}
          className="gap-0"
        >
          <SheetHeader>
            <SheetTitle>{title}</SheetTitle>
          </SheetHeader>
          <div
            className="overflow-y-auto px-4 pb-8"
            onClick={(event) => {
              if ((event.target as Element).closest("a")) setOpen(false);
            }}
          >
            {children}
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}
