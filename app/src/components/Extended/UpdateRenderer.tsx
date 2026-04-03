import type { ReactNode } from "react";

type TProps = {
  content: string;
  className?: string;
};

/**
 * UpdateRenderer - A CMS-style component to render HTML content
 * with consistent typography and spacing.
 */
export default function UpdateRenderer({ content, className }: TProps) {
  return (
    <div
      className={`update-content prose prose-slate max-w-none 
      [&>p]:mb-6 [&>p]:leading-relaxed [&>p]:text-gray-700
      [&>h2]:font-title [&>h2]:font-bold [&>h2]:text-2xl [&>h2]:mt-10 [&>h2]:mb-4 [&>h2]:text-primary
      [&>h3]:font-title [&>h3]:font-semibold [&>h3]:text-xl [&>h3]:mt-8 [&>h3]:mb-3 [&>h3]:text-primary/90
      [&>ul]:list-disc [&>ul]:ml-6 [&>ul]:mb-6 [&>ul]:space-y-2
      [&>li]:text-gray-700
      [&>blockquote]:border-l-4 [&>blockquote]:border-accent [&>blockquote]:pl-4 [&>blockquote]:italic [&>blockquote]:my-8 [&>blockquote]:text-gray-600
      [&>strong]:text-dark [&>strong]:font-bold
      ${className || ""}`}
      dangerouslySetInnerHTML={{ __html: content }}
    />
  );
}
