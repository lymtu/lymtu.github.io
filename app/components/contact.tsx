import { Mail } from "lucide-react";
import { GithubSvg } from "./svg";
import { Button } from "./ui/button";
export function Contact() {
  return (
    <div className="mt-6 flex gap-3">
      <Button asChild>
        <a
          href="https://github.com/lymtu"
          target="_blank"
          rel="noopener noreferrer"
        >
          <GithubSvg />
          GitHub
        </a>
      </Button>
      <Button asChild variant="outline">
        <a href="mailto:lymtu2611@outlook.com">
          <Mail />
          发邮件
        </a>
      </Button>
    </div>
  );
}
