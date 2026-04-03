type TProps = {
  mode?: "dark" | "light";
  className?: string;
};

export default function Divider({ mode = "light", className }: TProps) {
  return (
    <div className={`px-4 sm:px-12 max-w-screen-2xl mx-auto ${className}`}>
      <hr className={mode === "dark" ? "border-white/20" : "border-black/20"} />
    </div>
  );
}
