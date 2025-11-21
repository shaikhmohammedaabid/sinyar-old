import { useState } from "react";
import { ChevronDown, Calendar, FileText, Building, Users, Settings } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const announcements = [
  {
    id: "1",
    date: "Nov 15, 2025",
    title: "New Safety Training Protocol Launched",
    details: "All team members are required to complete the updated safety certification by month end. Register through the portal.",
  },
  {
    id: "2",
    date: "Nov 12, 2025",
    title: "Holiday Schedule Released",
    details: "Check the portal for holiday service hours and staffing requirements. Requests must be submitted by November 20th.",
  },
  {
    id: "3",
    date: "Nov 8, 2025",
    title: "Guest Experience Awards Announced",
    details: "Congratulations to this month's outstanding service team members. Ceremony details to be shared soon.",
  },
  {
    id: "4",
    date: "Nov 5, 2025",
    title: "Q4 Performance Reviews Begin",
    details: "Schedule your one-on-one meeting with your department lead through the HR portal by November 30th.",
  },
  {
    id: "5",
    date: "Nov 1, 2025",
    title: "Updated Uniform Guidelines Available",
    details: "New seasonal uniform options are now available. Review the complete guidelines in the employee handbook.",
  },
];

const quickLinks = [
  { icon: FileText, label: "Feedback Form", href: "#feedback" },
  { icon: Settings, label: "IT Support", href: "#support" },
  { icon: Building, label: "Privacy Policy", href: "#privacy" },
  { icon: Users, label: "Job Requests", href: "#careers" },
];

const AnnouncementsTicker = () => {
  const [expandedAnnouncement, setExpandedAnnouncement] = useState<string | null>(null);

  return (
    <section className="bg-muted py-8 border-y border-border" aria-label="Announcements and quick links">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-[2fr,1fr] gap-8">
          {/* Announcements */}
          <div>
            <h2 className="text-lg font-semibold mb-4 text-foreground">Latest Announcements</h2>
            <Accordion
              type="single"
              collapsible
              className="space-y-2"
              value={expandedAnnouncement || undefined}
              onValueChange={setExpandedAnnouncement}
            >
              {announcements.map((announcement) => (
                <AccordionItem
                  key={announcement.id}
                  value={announcement.id}
                  className="bg-background rounded-lg border border-border px-4"
                >
                  <AccordionTrigger className="hover:no-underline py-3">
                    <div className="flex items-start gap-3 text-left">
                      <Calendar className="w-4 h-4 mt-1 text-muted-foreground flex-shrink-0" />
                      <div>
                        <span className="text-xs text-muted-foreground block mb-1">
                          {announcement.date}
                        </span>
                        <span className="text-sm font-medium text-foreground">
                          {announcement.title}
                        </span>
                      </div>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="text-sm text-muted-foreground pl-7 pb-3">
                    {announcement.details}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          {/* Quick Links */}
          <div>
            <h2 className="text-lg font-semibold mb-4 text-foreground">Quick Links</h2>
            <div className="grid grid-cols-2 gap-3">
              {quickLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    className="flex flex-col items-center gap-2 p-4 bg-background rounded-lg border border-border hover:border-primary hover:shadow-sm transition-all duration-300 min-h-[100px] justify-center"
                  >
                    <Icon className="w-6 h-6 text-primary" />
                    <span className="text-xs font-medium text-center text-foreground">
                      {link.label}
                    </span>
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AnnouncementsTicker;
