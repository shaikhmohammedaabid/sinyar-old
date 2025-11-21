import { Calendar, MapPin, Clock, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import event1 from "@/assets/event-1.jpg";
import event2 from "@/assets/event-2.jpg";

const events = [
  {
    id: 1,
    title: "Leadership Excellence Workshop",
    date: "December 8, 2025",
    time: "9:00 AM - 4:00 PM",
    location: "Main Training Center",
    image: event1,
    description: "Develop essential leadership skills for hospitality management.",
    type: "Training",
  },
  {
    id: 2,
    title: "Annual Networking Gala",
    date: "December 15, 2025",
    time: "6:00 PM - 10:00 PM",
    location: "Grand Ballroom",
    image: event2,
    description: "Connect with industry leaders and celebrate our achievements.",
    type: "Social",
  },
];

const EventsList = () => {
  return (
    <section id="events" className="py-16 lg:py-24 bg-background" aria-labelledby="events-heading">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 id="events-heading" className="text-3xl lg:text-4xl font-bold mb-4 text-foreground">
            Upcoming Events
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Join us for professional development, networking, and celebration of excellence.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8 mb-8">
          {events.map((event) => (
            <Card
              key={event.id}
              className="overflow-hidden hover:shadow-lg transition-shadow duration-300"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-primary text-primary-foreground text-xs font-semibold rounded-full">
                    {event.type}
                  </span>
                </div>
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-3 text-foreground">{event.title}</h3>
                <p className="text-sm text-muted-foreground mb-4">{event.description}</p>
                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="w-4 h-4" />
                    <span>{event.date}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    <span>{event.time}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="w-4 h-4" />
                    <span>{event.location}</span>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Button variant="default" size="sm" className="flex-1">
                    Register Now
                  </Button>
                  <Button variant="outline" size="sm">
                    Add to Calendar
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button variant="outline" size="lg">
            See All Events
            <ChevronRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default EventsList;
