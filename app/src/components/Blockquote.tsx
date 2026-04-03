type TProps = {
  quote: string;
  author: string;
  className?: string;
};

export default function Blockquote({ quote, author, className }: TProps) {
  return (
    <blockquote
      className={`text-white text-center italic block text-xl sm:text-2xl md:text-3xl ${className || ""}`}
    >
      "{quote}"<footer className="text-muted text-base mt-2">{author}</footer>
    </blockquote>
  );
}
