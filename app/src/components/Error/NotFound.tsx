import SectionHeader from "../SectionHeader";
import Container from "../Container";

export default function NotFound() {
  return (
    <Container>
      <SectionHeader
        title={{
          content: "Page not found",
          className: undefined,
        }}
        desc={{
          content: (
            <p>
              To the fullest extent permitted by law, EnabledVentures and its
              affiliates, partners, or employees shall not be liable for any
              direct, indirect, incidental, consequential, or special damages
              arising.
            </p>
          ),
        }}
      ></SectionHeader>
    </Container>
  );
}
