import { useEffect, useRef, useState } from "react";
import type {
  TypeWriterTaskQueue,
  TypeTask,
  DeleteTask,
  DelayTask,
} from "./types";

import style from "./index.module.css";

export function Typewriter() {
  const [content, setContent] = useState<string>("");
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const typewriterTaskHandle = {
      currentLength: 0,
      typeSpeed: 150,
      deleteSpeed: 100,
      type(task: TypeTask, index: number) {
        const contentArr = task.content.split("");

        const writeOne = () => {
          if (!contentArr.length) {
            this.currentLength += task.content.length;
            this.todo(index + 1);
            return;
          }
          const text = contentArr.shift();
          setContent((prev) => prev + text);
          timeoutRef.current = setTimeout(() => {
            writeOne();
          }, this.typeSpeed);
        };

        writeOne();
      },
      delete(task: DeleteTask, index: number) {
        const count = task.count || this.currentLength;
        let currentLength = this.currentLength;
        const deleteOne = () => {
          if (currentLength <= this.currentLength - count) {
            this.currentLength -= count;
            this.todo(index + 1);
            return;
          }

          setContent((prev) => prev.slice(0, -1));
          currentLength -= 1;
          timeoutRef.current = setTimeout(() => {
            deleteOne();
          }, this.deleteSpeed);
        };

        deleteOne();
      },
      delay(task: DelayTask, index: number) {
        timeoutRef.current = setTimeout(() => {
          this.todo(index + 1);
        }, task.timeout);
      },
      todo(index: number = 0) {
        index = index % queue.length;
        const task = queue[index];
        if (!task) return;
        this[task.type](task as TypeTask & DeleteTask & DelayTask, index);
      },
    };

    timeoutRef.current = setTimeout(() => {
      typewriterTaskHandle.todo();
    }, 500);

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  return (
    <pre className="font-sans text-muted-foreground text-sm leading-6 h-12 whitespace-pre-line">
      这里记录我的开发笔记与随想。
      <br />
      <span aria-hidden>{content}</span>
      <span className={"inline-block motion-reduce:hidden " + style.typewriter}>
        |
      </span>
    </pre>
  );
}

const queue: TypeWriterTaskQueue = [
  { type: "type", content: "欢迎来读我的博客。" },
  { type: "delay", timeout: 3500 },
  { type: "delete" },
  { type: "type", content: "从前端开发到 Go 和 AI 编程。" },
  { type: "delay", timeout: 3500 },
  { type: "delete" },
];
