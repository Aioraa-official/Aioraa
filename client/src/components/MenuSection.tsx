import { useState } from "react";
import { motion } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

// Import images
import burgerImg from "@assets/generated_images/gourmet_beef_burger_on_dark_background.png";
import pastaImg from "@assets/generated_images/delicious_tomato_basil_pasta.png";
import saladImg from "@assets/generated_images/fresh_garden_salad_in_black_bowl.png";
import salmonImg from "@assets/generated_images/pan-seared_salmon_with_asparagus.png";
import friesImg from "@assets/generated_images/crispy_golden_french_fries.png";
import momosImg from "@assets/generated_images/steamed_momos_dumplings.png";
import tikkaImg from "@assets/generated_images/chicken_tikka_skewers.png";
import cakeImg from "@assets/generated_images/decadent_chocolate_cake_slice.png";
import iceCreamImg from "@assets/generated_images/gourmet_vanilla_bean_ice_cream.png";
import coffeeImg from "@assets/generated_images/iced_cold_coffee_with_cream.png";

const MENU_ITEMS = {
  starters: [
    {
      id: 1,
      name: "Garden Fresh Salad",
      description: "Crisp greens, cherry tomatoes, feta cheese, balsamic glaze.",
      price: "$12",
      image: saladImg,
      tags: ["Vegetarian", "GF"],
    },
    {
      id: 2,
      name: "Truffle Arancini",
      description: "Crispy risotto balls with black truffle and mozzarella.",
      price: "$14",
      image: "https://images.unsplash.com/photo-1541529086526-db283c563270?auto=format&fit=crop&q=80&w=800",
      tags: ["Vegetarian"],
    },
    {
      id: 3,
      name: "Wagyu Beef Carpaccio",
      description: "Thinly sliced raw beef, parmesan, capers, truffle oil.",
      price: "$22",
      image: "https://images.unsplash.com/photo-1559847844-5315695dadae?auto=format&fit=crop&q=80&w=800",
      tags: ["Signature"],
    },
    {
      id: 9,
      name: "Golden Fries",
      description: "Crispy french fries tossed in sea salt, served with house ketchup.",
      price: "$8",
      image: friesImg,
      tags: ["Crispy", "V"],
    },
    {
      id: 10,
      name: "Steamed Momos",
      description: "Delicate vegetable dumplings served with spicy red chutney.",
      price: "$10",
      image: momosImg,
      tags: ["Spicy", "V"],
    },
    {
      id: 11,
      name: "Chicken Tikka",
      description: "Char-grilled chicken skewers marinated in yogurt and spices.",
      price: "$16",
      image: tikkaImg,
      tags: ["Tandoori"],
    },
  ],
  mains: [
    {
      id: 4,
      name: "The Crimson Burger",
      description: "Double patty, smoked cheddar, bacon jam, brioche bun.",
      price: "$24",
      image: burgerImg,
      tags: ["Bestseller"],
    },
    {
      id: 5,
      name: "Basil Tomato Pasta",
      description: "Handmade fettuccine, san marzano tomatoes, fresh basil.",
      price: "$19",
      image: pastaImg,
      tags: ["Vegetarian"],
    },
    {
      id: 6,
      name: "Pan-Seared Salmon",
      description: "Atlantic salmon, asparagus, lemon butter sauce.",
      price: "$28",
      image: salmonImg,
      tags: ["GF"],
    },
  ],
  desserts: [
    {
      id: 7,
      name: "Dark Chocolate Fondant",
      description: "Molten center, vanilla bean ice cream, berry coulis.",
      price: "$14",
      image: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?auto=format&fit=crop&q=80&w=800",
      tags: ["Sweet"],
    },
    {
      id: 8,
      name: "Lemon Tart",
      description: "Zesty lemon curd, meringue, buttery pastry crust.",
      price: "$12",
      image: "https://images.unsplash.com/photo-1519915028121-7d3463d20b13?auto=format&fit=crop&q=80&w=800",
      tags: ["Tangy"],
    },
    {
      id: 12,
      name: "Decadent Chocolate Cake",
      description: "Rich multi-layered chocolate cake with dark chocolate ganache.",
      price: "$12",
      image: cakeImg,
      tags: ["Indulgent"],
    },
    {
      id: 13,
      name: "Vanilla Bean Ice Cream",
      description: "House-made vanilla bean ice cream with caramel drizzle.",
      price: "$9",
      image: iceCreamImg,
      tags: ["Classic"],
    },
    {
      id: 14,
      name: "Iced Cold Coffee",
      description: "Chilled espresso with milk, cream, and a scoop of vanilla.",
      price: "$8",
      image: coffeeImg,
      tags: ["Refreshing"],
    },
  ],
};

export default function MenuSection() {
  const [activeTab, setActiveTab] = useState("starters"); // Changed default to show new items first

  return (
    <section id="menu" className="py-24 bg-background relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-secondary uppercase tracking-widest font-medium">Our Creations</span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold mt-2 text-foreground">Curated Menu</h2>
          <div className="w-24 h-1 bg-primary mx-auto mt-6" />
        </div>

        <Tabs defaultValue="starters" className="w-full max-w-6xl mx-auto" onValueChange={setActiveTab}>
          <div className="flex justify-center mb-12">
            <TabsList className="bg-transparent border-b border-border w-full justify-center h-auto p-0 gap-8 overflow-x-auto flex-nowrap px-4 md:px-0">
              {Object.keys(MENU_ITEMS).map((category) => (
                <TabsTrigger
                  key={category}
                  value={category}
                  className="bg-transparent border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:text-primary text-muted-foreground text-lg uppercase tracking-widest rounded-none px-4 py-4 transition-all shrink-0"
                >
                  {category}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          {Object.entries(MENU_ITEMS).map(([category, items]) => (
            <TabsContent key={category} value={category}>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {items.map((item, index) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                  >
                    <Card className="bg-card border-border overflow-hidden group h-full flex flex-col hover:border-primary/50 transition-colors duration-300">
                      <div className="relative h-64 overflow-hidden">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="absolute top-4 right-4 flex gap-2">
                          {item.tags.map((tag) => (
                            <Badge key={tag} variant="secondary" className="bg-secondary text-secondary-foreground font-bold">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <CardHeader>
                        <div className="flex justify-between items-start">
                          <CardTitle className="font-serif text-xl text-foreground">{item.name}</CardTitle>
                          <span className="text-primary font-bold text-lg">{item.price}</span>
                        </div>
                      </CardHeader>
                      <CardContent className="flex-grow">
                        <CardDescription className="text-muted-foreground text-base">
                          {item.description}
                        </CardDescription>
                      </CardContent>
                      <CardFooter>
                        <Button variant="outline" className="w-full border-primary/30 hover:bg-primary hover:text-white transition-colors">
                          Add to Order
                        </Button>
                      </CardFooter>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
        
        <div className="text-center mt-16">
            <Button size="lg" className="bg-transparent border border-primary text-primary hover:bg-primary hover:text-white uppercase tracking-widest px-10">
                View Full Menu
            </Button>
        </div>
      </div>
    </section>
  );
}
