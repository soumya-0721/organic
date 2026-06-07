export interface Testimonial {
  id: string;
  name: string;
  title: string;
  location: string;
  avatar: string;
  text: string;
  rating: number;
}

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Sarah Mitchell",
    title: "Home Cook",
    location: "Portland",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80",
    text: "The wild forest honey has completely transformed my morning routine. It's not just a sweetener — it's liquid gold. You can taste the love and care in every jar.",
    rating: 5,
  },
  {
    id: "2",
    name: "James Chen",
    title: "Chef",
    location: "San Francisco",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80",
    text: "I've never tasted olive oil this fresh. It's like the Tuscan grove is right in my kitchen. The millet flour makes the most incredible gluten-free bread I've ever baked.",
    rating: 5,
  },
  {
    id: "3",
    name: "Emily Rivera",
    title: "Nutritionist",
    location: "Austin",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80",
    text: "Knowing exactly where my food comes from and supporting family farms gives me such peace of mind. The turmeric is potent and vibrant — nothing like store-bought.",
    rating: 5,
  },
  {
    id: "4",
    name: "Michael Torres",
    title: "Father & Home Baker",
    location: "Denver",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80",
    text: "Organic Roots has redefined what organic means for my family. The kids love the honey, and I love that it's ethically sourced. A brand I can truly trust.",
    rating: 5,
  },
];
