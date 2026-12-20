import type { ComponentPropsWithoutRef } from "react";

export function MdxTable({
  children,
  className = "",
  ...props
}: ComponentPropsWithoutRef<"table">) {
  return (
    <div className="my-6 overflow-x-auto rounded-lg border border-border">
      <table
        {...props}
        className={`w-full border-collapse text-left text-[14.5px] leading-[1.6] ${className}`}
      >
        {children}
      </table>
    </div>
  );
}
