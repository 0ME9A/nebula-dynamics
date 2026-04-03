import { type ReactElement, type ReactNode } from "react";

type TProps = {
  data: {
    id: string;
    title: string;
    desc?: string;
    icon?: ReactElement;
  };
  children?: ReactNode;
  className?: string;
};

export default function IconCard_v2({ data, children, className }: TProps) {
  return (
    <div
      className={`flex flex-col items-center text-center gap-3 p-8 md:p-16 bs group ${className || ""}`}
    >
      <div className="text-3xl text-primary duration-300 group-hover:scale-120 group-hover:rotate-5">
        {data.icon}
      </div>
      <h3 className="font-title text-lg font-semibold">
        {data.title}
      </h3>
      {data.desc && <p className="text-sm">{data.desc}</p>}
      {children && children}
    </div>
  );
}
