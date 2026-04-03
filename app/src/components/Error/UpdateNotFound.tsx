import { IoArrowBackOutline, IoSearchOutline } from "react-icons/io5";
import { Link } from "react-router";
import ButtonLink from "../Extended/ButtonLink";
import Container from "../Container";

type TProps = {
  title?: string;
  message?: string;
  className?: string;
};

export default function UpdateNotFound({
  title = "Update Not Found",
  message = "The activity or project update you're looking for might have been moved, renamed, or is temporarily unavailable.",
  className,
}: TProps) {
  return (
    <Container className={`py-20 md:py-32 ${className || ""}`}>
      <div className="flex flex-col items-center justify-center gap-12 text-center">
        {/* Content side */}
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 bg-accent/10 px-4 py-1.5 text-accent font-bold text-sm uppercase tracking-wider">
            <IoSearchOutline size={16} />
            <span>404 - Not Found</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-title font-bold text-dark leading-tight">
            {title}
          </h1>
          <p className="text-gray-600 leading-relaxed max-w-md mx-auto">
            {message}
          </p>
        </div>
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <ButtonLink to={"/updates"}>
            <IoArrowBackOutline className="group-hover:-translate-x-1 transition-transform" />
            Back to All Updates
          </ButtonLink>

          <ButtonLink to="/" variant="outline">
            Go to Homepage
          </ButtonLink>
        </div>
        <div className="pt-8 border-t border-gray-100">
          <p className="text-sm text-gray-400">
            Need immediate assistance?{" "}
            <Link
              to="/contact"
              className="text-accent hover:underline font-semibold"
            >
              Contact us
            </Link>
          </p>
        </div>
      </div>
    </Container>
  );
}
