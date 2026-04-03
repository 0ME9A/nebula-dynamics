import { Link } from "react-router";
import ButtonLink from "./Extended/ButtonLink";
import SectionHeader from "./SectionHeader";
import Container from "./Container";

type TProps = {
  message: string;
  details: string;
  stack: string | undefined;
};

export default function Err({ details, message, stack }: TProps) {
  return (
    <Container>
      <SectionHeader
        title={{
          content: message,
          className: "text-[8rem]! lg:text-[10rem]! font-black!",
        }}
        desc={{
          content: (
            <>
              <p className="text-xl lg:text-2xl text-white">{details}</p>
              <p>
                Oops! Something went wrong and we couldn't complete your
                request. This could be due to a temporary issue or an unexpected
                error. Please try refreshing the page or return to the homepage
                using the button below. If the problem persists, feel free to
                contact our{" "}
                <Link to="/contact" className="underline">
                  support team
                </Link>{" "}
                for assistance. We're here to help you get back on track as
                quickly as possible.
              </p>
            </>
          ),
          className: "",
        }}
      >
        <div className="text-center mt-10 mx-auto">
          <ButtonLink to={"/"}>Go to homepage</ButtonLink>
        </div>
      </SectionHeader>
    </Container>
  );
}
