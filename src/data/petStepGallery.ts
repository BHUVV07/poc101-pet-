import { GalleryItem } from './buddyKittyGallery';

export const petStepGalleryTitle = "Virtual Store Tour";
export const petStepGallerySubtitle = "Take a glimpse inside our wholesale facility and explore our extensive collection of premium pet products.";

export const petStepGalleryItems: GalleryItem[] = Array.from({ length: 8 }, (_, i) => ({
  id: `pet-step-image-${i + 1}`,
  image: `/gallery/pet-step/${i + 1}.webp`,
  title: "",
  description: "",
}));
