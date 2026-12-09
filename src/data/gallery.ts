import type { GalleryImage } from '@/types'

/**
 * GALLERY IMAGES
 * --------------
 * Central registry of all photos used across the site.
 * EASY TO REPLACE: simply swap the file under /public/images/<category>/
 * keeping the same filename, or update the `src` path here.
 * Recommended format: JPG, landscape 3:2, min. 1600px wide.
 */
export const galleryImages: GalleryImage[] = [
  { id: 'hero-1', src: '/images/Photo-Gallerie-1-1200.jpg', alt: 'Façade du Marina Beach Toamasina', altEn: 'Marina Beach Toamasina façade', category: 'hero' },

  { id: 'room-1', src: '/images/Photo-chambre.jpg', alt: 'Chambre supérieure avec lit confortable', altEn: 'Superior room with a comfortable bed', category: 'rooms' },
  { id: 'room-2', src: '/images/Photo-Bloc-1.jpg', alt: 'Chambre deluxe élégante', altEn: 'Elegant deluxe room', category: 'rooms' },
  { id: 'room-3', src: '/images/Image-GYX72HV.jpg', alt: 'Suite royale avec décoration raffinée', altEn: 'Royal suite with refined décor', category: 'rooms' },
  { id: 'room-4', src: '/images/Photo-Gallerie-5-1200.jpg', alt: 'Chambre classique lumineuse', altEn: 'Bright classic room', category: 'rooms' },

  { id: 'restaurant-1', src: '/images/restaurant/terrace-real.jpg', alt: 'Terrasse du restaurant Marina Beach', altEn: 'Marina Beach restaurant terrace', category: 'restaurant' },
  { id: 'restaurant-2', src: '/images/restaurant/dish-real.jpg', alt: 'Plat raffiné du restaurant Marina Beach', altEn: 'Refined dish from the Marina Beach restaurant', category: 'restaurant' },
  { id: 'restaurant-3', src: '/images/restaurant/cocktails-real.jpg', alt: 'Cocktails et boissons fraîches', altEn: 'Cocktails and cold drinks', category: 'restaurant' },
  { id: 'restaurant-4', src: '/images/Photo-nourriture-1.webp', alt: 'Création culinaire du restaurant', altEn: 'Culinary creation from the restaurant', category: 'restaurant' },

  { id: 'spa-1', src: '/images/Photo-Gallerie-3-1200.jpg', alt: 'Cabine de soin du spa', altEn: 'Spa treatment room', category: 'spa' },
  { id: 'spa-2', src: '/images/spa/spa-2.jpg', alt: 'Ambiance zen du spa', altEn: 'Zen spa atmosphere', category: 'spa' },
  { id: 'spa-3', src: '/images/spa/spa-3.jpg', alt: 'Salle de massage apaisante', altEn: 'Soothing massage room', category: 'spa' },

  { id: 'pool-1', src: '/images/pool/pool-1.jpg', alt: 'Piscine extérieure bordée de palmiers', altEn: 'Outdoor pool lined with palm trees', category: 'pool' },

  { id: 'events-1', src: '/images/Salle%20de%20banquet%20tropicale%20%C3%A9l%C3%A9gante.png', alt: 'Salle de réunion et événements', altEn: 'Meeting and event room', category: 'events' },
  { id: 'events-2', src: '/images/Photo-Gallerie-1-1200.jpg', alt: 'Salle de conférence professionnelle', altEn: 'Professional conference room', category: 'events' },
  { id: 'events-3', src: '/images/Photo-Gallerie-2-1200.jpg', alt: 'Espace de réception pour événements', altEn: 'Reception space for events', category: 'events' },

  { id: 'discover-1', src: '/images/discover/toamasina-1.jpg', alt: "Rue de Toamasina avec architecture coloniale", altEn: 'Toamasina street with colonial architecture', category: 'discover' },
  { id: 'discover-2', src: '/images/discover/toamasina-2.jpg', alt: 'Paysage de la côte Est de Madagascar', altEn: "Landscape of Madagascar's East coast", category: 'discover' },
  { id: 'discover-3', src: '/images/discover/toamasina-3.jpg', alt: "Vue de Toamasina", altEn: 'View of Toamasina', category: 'discover' },
  { id: 'discover-4', src: '/images/discover/garden-1.jpg', alt: 'Jardin tropical luxuriant', altEn: 'Lush tropical garden', category: 'discover' },

  { id: 'gallery-1', src: '/images/Photo-Gallerie-4-1200.jpg', alt: "Hall d'accueil élégant du Marina Beach", altEn: 'Elegant Marina Beach reception hall', category: 'gallery' },
]

export const getImagesByCategory = (category: GalleryImage['category']) =>
  galleryImages.filter((img) => img.category === category)

export default galleryImages
