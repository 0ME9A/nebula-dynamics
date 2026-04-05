import { galleryData } from "~/src/data/gallery";
import Container from "~/src/components/Container";

export default function Gallery() {
  return (
    <div
      id="gallery"
      aria-labelledby="gallery-title"
      className="bg-[#050B15] max-w-none!"
    >
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-px border-y border-white/5 bg-white/5">
        {galleryData.map((item) => (
          <figure
            key={item.id}
            className="relative overflow-hidden aspect-square group"
          >
            <img
              src={item.img.src}
              alt={item.img.alt}
              loading="lazy"
              className="size-full object-cover duration-700 group-hover:scale-110 transition-transform  "
            />
            <div className="absolute inset-0 bg-accent/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
          </figure>
        ))}
      </div>
    </div>
  );
}
