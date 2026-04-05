import { type ReactNode } from "react";
import LazyImage from "../Extended/LazyImage";
import Container from "../Container";

type TProps = {
  data: {
    title: string;
    desc?: string;
    img?: {
      src: string;
      alt: string;
    };
  };
  children?: ReactNode;
  className?: string;
};

export default function OverlayCard({ data, children, className }: TProps) {
  return (
    <Container className={`relative z-10 pt-0! ${className || ""}`}>
      <div className="relative">
        <div className="p-8 md:p-16 bg-dark relative z-10 md:max-w-xl space-y-4 h-full border border-accent/40">
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-title font-bold">
            {data.title}
          </h3>

          {data.desc && <p>{data.desc}</p>}
          {children}
        </div>

        <div className="size-full p-4 absolute left-0 top-0">
          <LazyImage
            src={
              data.img?.src ??
              "https://plus.unsplash.com/premium_photo-1764702388416-d9bf18cec9dc?q=80&w=2232&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            }
            alt={
              data.img?.alt ?? "Volunteers supporting social equality programs"
            }
            className="size-full object-cover -z-10"
          />
        </div>
      </div>
    </Container>
  );
}
