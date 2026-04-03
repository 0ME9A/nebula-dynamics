import type { ElementType, ReactNode } from "react";

type TProps = {
  as?: ElementType;
  title: {
    content: ReactNode;
    className?: string;
  };
  label?: {
    content: ReactNode;
    className?: string;
  };
  desc?: {
    content: ReactNode;
    className?: string;
  };
  align?: "l" | "r" | "c";
  children?: ReactNode;
  className?: string;
};

export default function SectionHeader({
  as: Tag = "h2",
  title,
  label,
  desc,
  align = "c",
  children,
  className,
}: TProps) {
  const textAlign = {
    l: "text-left",
    r: "text-right",
    c: "text-center",
  };

  return (
    <header
      className={`max-w-3xl md:w-full md:mx-auto flex flex-col gap-4 ${textAlign[align]} ${align === "c" ? "sm:w-full" : "sm:w-[80%]"} ${className}`}
    >
      {label && (
        <h3
          className={`font-title italic border-b-2 border-accent-dark text-accent-dark font-semibold py-1 w-fit text-sm ${label.className}`}
        >
          {label.content}
        </h3>
      )}
      <Tag
        className={`text-3xl md:text-4xl lg:text-5xl text-primary font-light font-title ${
          title.className || ""
        }`}
      >
        {title.content}
      </Tag>
      {desc?.content && (
        <div className={`space-y-2 text-base ${desc.className || ""}`}>
          {desc.content}
        </div>
      )}

      {children}
    </header>
  );
}
