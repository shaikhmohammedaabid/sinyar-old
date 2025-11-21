import { Award, Users, Shield, Target } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const values = [
  {
    icon: Award,
    title: "Excellence",
    description: "Pursuing the highest standards in every service detail",
  },
  {
    icon: Users,
    title: "Team Development",
    description: "Investing in our people to deliver exceptional experiences",
  },
  {
    icon: Shield,
    title: "Safety First",
    description: "Maintaining rigorous safety protocols for all stakeholders",
  },
  {
    icon: Target,
    title: "Guest Focus",
    description: "Creating memorable moments through attentive service",
  },
];

const WhoWeAre = () => {
  return (
    <section id="who-we-are" className="py-16 lg:py-24 bg-background" aria-labelledby="who-heading">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <h2 id="who-heading" className="text-3xl lg:text-4xl font-bold mb-6 text-foreground">
              Who We Are
            </h2>
            <div className="space-y-4 text-muted-foreground">
              <p>
                Sinyar represents a commitment to high standard hospitality rooted in nautical tradition and modern excellence. We create environments where service meets sophistication.
              </p>
              <p>
                Our approach combines rigorous training, attention to detail, and a deep understanding of guest experience to deliver hospitality that exceeds expectations.
              </p>
              <p>
                Through continuous improvement and team development, we set new benchmarks for what refined hospitality can achieve.
              </p>
            </div>
            <blockquote className="mt-8 pl-4 border-l-4 border-primary italic text-foreground">
              "Excellence in hospitality is not an act, but a habit cultivated through dedication and attention to every detail."
            </blockquote>
          </div>

          {/* Values Grid */}
          <div>
            <h3 className="text-2xl font-semibold mb-6 text-foreground">Our Core Values</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {values.map((value) => {
                const Icon = value.icon;
                return (
                  <Card key={value.title} className="hover:shadow-md transition-shadow duration-300">
                    <CardContent className="p-6">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                        <Icon className="w-6 h-6 text-primary" />
                      </div>
                      <h4 className="font-semibold mb-2 text-foreground">{value.title}</h4>
                      <p className="text-sm text-muted-foreground">{value.description}</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhoWeAre;
