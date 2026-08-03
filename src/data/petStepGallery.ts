import { GalleryItem } from './buddyKittyGallery';

export const petStepGalleryTitle = "Virtual Store Tour";
export const petStepGallerySubtitle = "Take a glimpse inside our wholesale facility and explore our extensive collection of premium pet products.";

export const petStepGalleryItems: GalleryItem[] = Array.from({ length: 8 }, (_, i) => {
  const index = i + 1;
  const isRotated = index === 6 || index === 8;
  const filename = isRotated ? `${index}_v2.webp` : `${index}.webp`;
  return {
    id: `pet-step-image-${index}`,
    image: `/gallery/pet-step/${filename}`,
    title: "",
    description: "",
  };
});
