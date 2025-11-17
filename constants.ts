
import { Pizza, Testimonial, NavLink, Location, HeroSlideImage, FreshIngredient } from './types';

export const PIZZAS: Pizza[] = [
  {
    id: '1',
    nameKey: 'pizza.margherita.name',
    descriptionKey: 'pizza.margherita.description',
    price: 12.99,
    imageUrl: 'https://images8.alphacoders.com/369/369063.jpg',
  },
  {
    id: '2',
    nameKey: 'pizza.pepperoni.name',
    descriptionKey: 'pizza.pepperoni.description',
    price: 14.50,
    imageUrl: 'https://plus.unsplash.com/premium_photo-1661762555601-47d088a26b50?q=80&w=1192&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  },
  {
    id: '3',
    nameKey: 'pizza.gardenVeggie.name',
    descriptionKey: 'pizza.gardenVeggie.description',
    price: 13.75,
    imageUrl: 'https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?q=80&w=1176&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  },
  {
    id: '4',
    nameKey: 'pizza.bbqChicken.name',
    descriptionKey: 'pizza.bbqChicken.description',
    price: 15.25,
    imageUrl: 'https://images8.alphacoders.com/369/369063.jpg',
  },
  {
    id: '5',
    nameKey: 'pizza.fourCheese.name',
    descriptionKey: 'pizza.fourCheese.description',
    price: 14.00,
    imageUrl: 'https://images8.alphacoders.com/369/369063.jpg',
  },
  {
    id: '6',
    nameKey: 'pizza.hawaiian.name',
    descriptionKey: 'pizza.hawaiian.description',
    price: 13.50,
    imageUrl: 'https://images8.alphacoders.com/369/369063.jpg',
  },
];

export const SPECIAL_PIZZAS: Pizza[] = [
  {
    id: '7',
    nameKey: 'pizza.buffaloChicken.name',
    descriptionKey: 'pizza.buffaloChicken.description',
    price: 15.50,
    imageUrl: 'https://images8.alphacoders.com/369/369063.jpg',
    isSpecial: true,
  },
  {
    id: '8',
    nameKey: 'pizza.mushroomTruffle.name',
    descriptionKey: 'pizza.mushroomTruffle.description',
    price: 16.75,
    imageUrl: 'https://images8.alphacoders.com/369/369063.jpg',
    isSpecial: true,
  },
  {
    id: '9',
    nameKey: 'pizza.prosciuttoArugula.name',
    descriptionKey: 'pizza.prosciuttoArugula.description',
    price: 17.00,
    imageUrl: 'https://images8.alphacoders.com/369/369063.jpg',
    isSpecial: true,
  },
];


export const HERO_SLIDE_IMAGES: HeroSlideImage[] = [
  {
    src: 'https://images8.alphacoders.com/369/369063.jpg',
    alt: 'Delicious fresh pizza with rich toppings',
    titleKey: 'hero.slide1.title',
    descriptionKey: 'hero.slide1.description',
  },
  {
    src: 'https://media.istockphoto.com/id/1442417585/photo/person-getting-a-piece-of-cheesy-pepperoni-pizza.jpg?s=612x612&w=0&k=20&c=k60TjxKIOIxJpd4F4yLMVjsniB4W1BpEV4Mi_nb4uJU=',
    alt: 'Chef preparing pizza dough',
    titleKey: 'hero.slide2.title',
    descriptionKey: 'hero.slide2.description',
  },
  {
    src: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    alt: 'Variety of pizza slices ready to be served',
    titleKey: 'hero.slide3.title',
    descriptionKey: 'hero.slide3.description',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    nameKey: 'testimonial.sarah.name',
    reviewKey: 'testimonial.sarah.review',
    rating: 5,
    avatarUrl: 'https://images.unsplash.com/photo-1754799565126-fe1ad148db85?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', // Generic avatar URL, can be kept
  },
  {
    id: 't2',
    nameKey: 'testimonial.mark.name',
    reviewKey: 'testimonial.mark.review',
    rating: 4,
    avatarUrl: 'https://picsum.photos/id/1011/60/60', // Generic avatar URL, can be kept
  },
  {
    id: 't3',
    nameKey: 'testimonial.jessica.name',
    reviewKey: 'testimonial.jessica.review',
    rating: 5,
    avatarUrl: 'https://picsum.photos/id/1012/60/60', // Generic avatar URL, can be kept
  },
  {
    id: 't4',
    nameKey: 'testimonial.david.name',
    reviewKey: 'testimonial.david.review',
    rating: 5,
    avatarUrl: 'https://picsum.photos/id/1025/60/60', // Generic avatar URL, can be kept
  },
  {
    id: 't5',
    nameKey: 'testimonial.emily.name',
    reviewKey: 'testimonial.emily.review',
    rating: 4,
    avatarUrl: 'https://picsum.photos/id/1027/60/60', // Generic avatar URL, can be kept
  },
];

export const NAV_LINKS: NavLink[] = [
  { nameKey: 'navbar.home', href: '#home' },
  { nameKey: 'navbar.menu', href: '#menu' },
  { nameKey: 'navbar.specials', href: '#specials' },
  { nameKey: 'navbar.about', href: '#about' },
  { nameKey: 'navbar.reviews', href: '#reviews' },
  { nameKey: 'navbar.locations', href: '#locations' },
  { nameKey: 'navbar.contact', href: '#contact' },
];

export const FRESH_INGREDIENTS: FreshIngredient[] = [
  {
    nameKey: "ingredients.tomatoes.name",
    descriptionKey: "ingredients.tomatoes.description",
    imageUrl: "https://images.unsplash.com/photo-1754799565126-fe1ad148db85?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    nameKey: "ingredients.mozzarella.name",
    descriptionKey: "ingredients.mozzarella.description",
    imageUrl: "https://images.unsplash.com/photo-1754799565094-14f6e224aa9f?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    nameKey: "ingredients.basil.name",
    descriptionKey: "ingredients.basil.description",
    imageUrl: "https://images.unsplash.com/photo-1758157835961-5db4a033390b?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    nameKey: "ingredients.pepperoni.name",
    descriptionKey: "ingredients.pepperoni.description",
    imageUrl: "https://plus.unsplash.com/premium_photo-1723662004735-410e44966cd0?q=80&w=1206&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  }
];

export const LOCATIONS: Location[] = [
  {
    id: 'loc1',
    nameKey: 'location.downtown.name',
    addressKey: 'location.downtown.address',
    phone: '(111) 222-3333',
    mapLink: 'https://maps.google.com/?q=101+Main+St,+Foodie+City,+CA+90210',
  },
  {
    id: 'loc2',
    nameKey: 'location.uptown.name',
    addressKey: 'location.uptown.address',
    phone: '(444) 555-6666',
    mapLink: 'https://maps.google.com/?q=456+Oak+Ave,+Foodie+City,+CA+90210',
  },
  {
    id: 'loc3',
    nameKey: 'location.suburb.name',
    addressKey: 'location.suburb.address',
    phone: '(777) 888-9999',
    mapLink: 'https://maps.google.com/?q=789+Pine+Ln,+Foodie+City,+CA+90210',
  },
];