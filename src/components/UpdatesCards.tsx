import { ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import update1 from "@/assets/update-1.jpg";

const updates = [
  {
    id: 1,
    title: "Q4 Performance Recognition Program",
    date: "November 10, 2025",
    excerpt: "Learn about our new recognition program celebrating outstanding service and team achievements.",
    image: update1,
  },
  {
    id: 2,
    title: "Enhanced Guest Experience Protocols",
    date: "November 5, 2025",
    excerpt: "Discover the updated service standards designed to elevate every guest interaction.",
    image: update1,
  },
  {
    id: 3,
    title: "Sustainability Initiative Launch",
    date: "November 1, 2025",
    excerpt: "Our commitment to environmental responsibility with new green hospitality practices.",
    image: update1,
  },
];

const UpdatesCards = () => {
  return (
    <section className="py-16 lg:py-24 bg-muted" aria-labelledby="updates-heading">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 id="updates-heading" className="text-3xl lg:text-4xl font-bold mb-4 text-foreground">
            Latest Company Updates
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Stay informed about our latest initiatives, programs, and achievements.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {updates.map((update) => (
            <Card
              key={update.id}
              className="overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={update.image}
                  alt={update.title}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                  loading="lazy"
                />
              </div>
              <CardContent className="p-6">
                <span className="text-xs text-muted-foreground">{update.date}</span>
                <h3 className="text-lg font-semibold my-2 text-foreground line-clamp-2">
                  {update.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                  {update.excerpt}
                </p>
                <Button variant="link" className="px-0 h-auto">
                  Read more
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button variant="outline" size="lg">
            View All Updates
          </Button>
        </div>
      </div>
    </section>
  );
};

export default UpdatesCards;
