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
        <div className="p-8 md:p-16 bg-accent/90 relative z-10 md:max-w-xl space-y-4 h-full">
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-title font-bold">
            {data.title}
          </h3>

          {data.desc && <p>{data.desc}</p>}
          {children}
        </div>

        <LazyImage
          src={
            data.img?.src ??
            "https://images.unsplash.com/photo-1627676569762-ea59379ed3b3?ixlib=rb-4.1.0&auto=format&fit=crop&q=80&w=2070"
          }
          alt={
            data.img?.alt ?? "Volunteers supporting social equality programs"
          }
          className="absolute left-0 top-0 size-full object-cover -z-10"
        />
      </div>
    </Container>
  );
}
