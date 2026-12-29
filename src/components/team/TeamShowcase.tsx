"use client";

import { ArrowDown } from "lucide-react";
import { Reveal } from "@/components/home/motion";
import SectionHeading from "@/components/home/SectionHeading";
import { useLanguage } from "@/context/LanguageContext";
import { galleryPhotos } from "@/data/gallery";
import { teamData } from "@/data/team";

// bento में क्रम के हिसाब से हर फ़ोटो की जगह
const tiles = [
  { src: "/images/door-to-door-manifesto.jpg", span: "col-span-2 row-span-2" },
  { src: "/images/padyatra-campaign.jpg", span: "" },
  { src: "/images/123244502_enhanced.jpg", span: "lg:row-span-2" },
  { src: "/images/event-lamp-lighting.jpg", span: "" },
  { src: "/images/event-garland-welcome.jpg", span: "" },
  { src: "/images/chaupal-outreach.jpg", span: "col-span-2" },
  { src: "/images/138697692_enhanced.jpg", span: "col-span-2 lg:col-span-1" },
];

const photos = tiles.flatMap((tile) => {
  const photo = galleryPhotos.find((p) => p.src === tile.src);
  return photo ? [{ ...photo, span: tile.span }] : [];
});

export default function TeamShowcase() {
  const { lang } = useLanguage();
  const isEn = lang === "en";

  return (
    <>
      <section className="surface-ivory border-b border-line py-12 sm:py-16">
        <Reveal className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h2 className="font-serif text-3xl text-ink sm:text-4xl">
            {isEn ? "Friends, Change Begins Right Here" : "साथियो, बदलाव की शुरुआत यहीं से होती है"}
          </h2>
          <p className="mt-4 !text-center text-base leading-8 text-ink-soft sm:text-lg">
            {isEn
              ? "Change in Bhagwant Nagar is only possible with the participation of every village, booth, and family. Join Team Rajan Trivedi and become the voice of your village."
              : teamData.invitation.join(" ")}
          </p>
          <a href="#register" className="mt-6 inline-flex items-center gap-2 rounded-full bg-sp-red px-7 py-3 text-sm font-semibold text-white shadow-md transition-colors hover:bg-sp-red-dark">
            {isEn ? "Join the team" : "टीम से जुड़ें"}
            <ArrowDown className="h-4 w-4" />
          </a>
        </Reveal>
      </section>

      {photos.length > 0 && (
        <section className="border-b border-line bg-white py-14 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <SectionHeading center title={isEn ? "Team Activities" : "टीम की गतिविधियाँ"} />
            <div className="mt-10 grid grid-flow-dense auto-rows-[9rem] grid-cols-2 gap-3 sm:auto-rows-[13rem] sm:gap-4 lg:grid-cols-4">
              {photos.map((photo, i) => (
                <Reveal key={photo.src} delay={(i % 4) * 90} className={photo.span}>
                  <figure className="group relative h-full overflow-hidden rounded-2xl bg-tint shadow-sm">
                    <img
                      src={photo.src}
                      alt={photo[lang]}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110 motion-reduce:transition-none"
                    />
                    <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-sp-crimson-deep/90 to-transparent px-3 pb-3 pt-10 text-xs font-semibold text-white sm:px-4 sm:text-sm">
                      {photo[lang]}
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
