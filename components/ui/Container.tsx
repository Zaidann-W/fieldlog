import type { ReactNode } from "react";

type ContainerProps = {
  children: ReactNode;
  className?: string;
};

export function Container({ children, className = "" }: ContainerProps) {
  return (
    <div
      className={`mx-auto w-full max-w-[1200px] px-[22px] min-[640px]:px-8 min-[1080px]:px-10 ${className}`}
    >
      {children}
    </div>
  );
}
