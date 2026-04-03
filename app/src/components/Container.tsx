import { forwardRef, type ElementType, type ReactNode } from "react";

interface ContainerProps extends React.ComponentPropsWithoutRef<"section"> {
  as?: ElementType;
  children: ReactNode;
}

const Container = forwardRef<HTMLElement, ContainerProps>(
  ({ as: Tag = "section", children, className, ...restProps }, ref) => {
    return (
      <Tag
        ref={ref}
        {...restProps}
        className={`max-w-screen-2xl mx-auto py-12 px-4 sm:p-12 space-y-12 sm:space-y-16 md:space-y-20 ${className || ""}`}
      >
        {children}
      </Tag>
    );
  }
);

Container.displayName = "Container";

export default Container;

interface TProps {
  children: ReactNode;
  className?: string;
  id?: string;
}

export function Main({ children, className }: TProps) {
  return (
    <main
      className={`space-y-8 sm:space-y-16 lg:space-y-24 relative overflow-hidden ${className}`}
    >
      {children}
    </main>
  );
}
