"use client";

import { useState } from "react";
import Image from "next/image";
import AnimatedReveal from "@/components/AnimatedReveal";
import Lightbox from "@/components/Lightbox";

type ProjectGalleryProps = {
  images: string[];
  projectTitle: string;
};

export default function ProjectGallery({ images, projectTitle }: ProjectGalleryProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleOpenLightbox = (index: number) => {
    setCurrentIndex(index);
    setIsOpen(true);
  };

  return (
    <>
      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {images.map((image, index) => (
          <AnimatedReveal key={`${image}-${index}`} delay={index * 0.06}>
            <button
              type="button"
              onClick={() => handleOpenLightbox(index)}
              className="group relative block w-full aspect-[4/5] overflow-hidden rounded-[6px] bg-brand-dark shadow-soft focus:outline-none focus:ring-2 focus:ring-brand-gold focus:ring-offset-2 focus:ring-offset-white"
              aria-label={`Visualizar imagem ${index + 1} de ${projectTitle}`}
            >
              <Image
                src={image}
                alt={`${projectTitle} - imagem ${index + 1}`}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                className="object-cover transition duration-1000 ease-out group-hover:scale-[1.04] group-focus-visible:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              />
              <div className="absolute inset-0 bg-brand-dark/10 opacity-100 transition-opacity duration-500 group-hover:opacity-0 group-focus-visible:opacity-0" />
            </button>
          </AnimatedReveal>
        ))}
      </div>

      <Lightbox
        images={images}
        currentIndex={currentIndex}
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        onChangeIndex={setCurrentIndex}
      />
    </>
  );
}
