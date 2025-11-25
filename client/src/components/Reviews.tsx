import { Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const REVIEWS = [
  {
    id: 1,
    name: "Elena Rodriguez",
    rating: 5,
    text: "The best dining experience I've had in years. The atmosphere is intoxicating and the food is simply divine. The Crimson Burger is a masterpiece.",
    role: "Food Critic",
  },
  {
    id: 2,
    name: "James Sterling",
    rating: 5,
    text: "Impeccable service and a wine list to die for. Perfect for our anniversary dinner. Highly recommended!",
    role: "Verified Guest",
  },
  {
    id: 3,
    name: "Sarah Chen",
    rating: 5,
    text: "The fusion of flavors in the pasta dish was unexpected and delightful. A true gem in the city.",
    role: "Local Guide",
  },
];

export default function Reviews() {
  return (
    <section id="reviews" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-secondary uppercase tracking-widest font-medium">Testimonials</span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold mt-2 text-foreground">What Guests Say</h2>
        </div>

        <div className="max-w-4xl mx-auto">
          <Carousel className="w-full">
            <CarouselContent>
              {REVIEWS.map((review) => (
                <CarouselItem key={review.id}>
                  <Card className="bg-transparent border-none shadow-none">
                    <CardContent className="flex flex-col items-center text-center p-6">
                      <div className="flex gap-1 mb-6">
                        {[...Array(review.rating)].map((_, i) => (
                          <Star key={i} className="w-6 h-6 fill-secondary text-secondary" />
                        ))}
                      </div>
                      <blockquote className="text-2xl md:text-3xl font-serif italic text-foreground/90 leading-relaxed mb-8">
                        "{review.text}"
                      </blockquote>
                      <div>
                        <h4 className="text-lg font-bold text-primary uppercase tracking-wider">{review.name}</h4>
                        <span className="text-muted-foreground text-sm">{review.role}</span>
                      </div>
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="flex justify-center gap-4 mt-8">
                <CarouselPrevious className="static translate-y-0 hover:bg-primary hover:text-white hover:border-primary" />
                <CarouselNext className="static translate-y-0 hover:bg-primary hover:text-white hover:border-primary" />
            </div>
          </Carousel>
        </div>
      </div>
    </section>
  );
}
