import { Search, Mic } from "lucide-react";
import { Input } from "@/components/ui/input";

const SearchBar = () => {
  return (
    <section className="py-12 bg-accent/5" aria-label="Search the hub">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-semibold mb-4 text-center text-foreground">
            Search the Hub or Ask Copilot
          </h2>
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Try: 'Find upcoming training sessions'"
              className="pl-12 pr-12 h-14 text-lg border-border focus:border-primary"
              aria-label="Search input"
            />
            <button
              className="absolute right-4 top-1/2 -translate-y-1/2 p-2 hover:bg-muted rounded-full transition-colors"
              aria-label="Voice search"
            >
              <Mic className="w-5 h-5 text-muted-foreground" />
            </button>
          </div>
          <p className="text-sm text-muted-foreground text-center mt-3">
            Popular searches: Training schedule, Uniform guidelines, Holiday calendar
          </p>
        </div>
      </div>
    </section>
  );
};

export default SearchBar;
