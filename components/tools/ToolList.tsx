import type { Tool } from "@/types/content";
import { ToolCard } from "./ToolCard";

type ToolListProps = {
  items: Tool[];
};

export function ToolList({ items }: ToolListProps) {
  return (
    <div className="grid grid-cols-1 gap-4 min-[900px]:grid-cols-2 min-[900px]:gap-5">
      {items.map((tool, index) => (
        <ToolCard key={tool.id} tool={tool} revealIndex={index} />
      ))}
    </div>
  );
}
