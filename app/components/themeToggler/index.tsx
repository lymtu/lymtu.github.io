import { Monitor, Moon, Sun } from "lucide-react";
import { Button } from "../ui/button";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
} from "../ui/dropdown-menu";
import { useTheme, changeTheme } from "~/lib/store/theme";

const choices = [
  ["light", "浅色", Sun],
  ["dark", "深色", Moon],
  ["os", "跟随系统", Monitor],
] as const;
export function ThemeToggler() {
  const { expectTheme } = useTheme();
  const Icon = choices.find(([key]) => key === expectTheme)![2];
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" aria-label="切换主题">
          <Icon />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuRadioGroup
          value={expectTheme}
          onValueChange={(value) => changeTheme(value as typeof expectTheme)}
        >
          {choices.map(([key, label, Symbol]) => (
            <DropdownMenuRadioItem key={key} value={key}>
              <Symbol />
              {label}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
