import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import AnnouncementsTicker from "@/components/AnnouncementsTicker";
import EventsList from "@/components/EventsList";
import WhoWeAre from "@/components/WhoWeAre";
import SearchBar from "@/components/SearchBar";
import UpdatesCards from "@/components/UpdatesCards";
import Gallery from "@/components/Gallery";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <AnnouncementsTicker />
        <EventsList />
        <WhoWeAre />
        <SearchBar />
        <UpdatesCards />
        <Gallery />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
