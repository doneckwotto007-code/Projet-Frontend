export type Testimonial = {
  name: string;
  role: string;
  text: string;
  photo: string;
};

// Données fictives (aucun back-end)
export const testimonials: Testimonial[] = [
  {
    name: "Marc Tayson",
    role: "Ingénieur en informatique",
    text: "Recevez des tâches rapides à réaliser et gagnez en ressources financières autant que vous voulez",
    photo: "/images/temoin-marc.png",
  },
  {
    name: "Ella TOKO",
    role: "Gestionnaire d'entreprises",
    text: "Recevez des tâches rapides à réaliser et gagnez en ressources financières autant que vous voulez",
    photo: "/images/temoin-ella.png",
  },
];