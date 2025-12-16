import { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PropertyCard } from "@/components/PropertyCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { SlidersHorizontal, Filter, Home, Building2, Store, MapPin as LandPlot } from "lucide-react";
import { properties } from "@/data/properties";

// Best practice: 9 cards per page (3x3 grid)
const ITEMS_PER_PAGE = 9;

const Properties = () => {
  const [searchParams] = useSearchParams();
  const [showFilters, setShowFilters] = useState(true);
  const [priceRange, setPriceRange] = useState([0, 1000000000]);
  const [selectedPropertyTypes, setSelectedPropertyTypes] = useState<string[]>([]);
  const [selectedListingTypes, setSelectedListingTypes] = useState<string[]>([]);
  const [selectedBedrooms, setSelectedBedrooms] = useState("any");
  const [selectedBathrooms, setSelectedBathrooms] = useState("any");
  const [locationFilter, setLocationFilter] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [sortBy, setSortBy] = useState("featured");

  // Use centralized property data
  const allProperties = properties;

  // Apply URL params on mount
  useEffect(() => {
    const location = searchParams.get("location");
    const type = searchParams.get("type");
    const price = searchParams.get("price");

    if (location) setLocationFilter(location);
    if (type) setSelectedPropertyTypes([type]);
    if (price) {
      const [min, max] = price.split("-").map(p => p === "+" ? "5000000" : p);
      setPriceRange([parseInt(min), parseInt(max || "5000000")]);
    }
  }, [searchParams]);

  const handlePropertyTypeToggle = (type: string) => {
    setSelectedPropertyTypes(prev =>
      prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]
    );
  };

  const handleListingTypeToggle = (type: string) => {
    setSelectedListingTypes(prev =>
      prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]
    );
  };

  const resetFilters = () => {
    setPriceRange([0, 1000000000]);
    setSelectedPropertyTypes([]);
    setSelectedListingTypes([]);
    setSelectedBedrooms("any");
    setSelectedBathrooms("any");
    setLocationFilter("");
    setCurrentPage(1);
  };

  const filteredProperties = useMemo(() => {
    let filtered = [...allProperties];

    // Property Type Filter
    if (selectedPropertyTypes.length > 0) {
      filtered = filtered.filter(p => selectedPropertyTypes.includes(p.propertyType));
    }

    // Listing Type Filter
    if (selectedListingTypes.length > 0) {
      filtered = filtered.filter(p => {
        if (selectedListingTypes.includes("For Sale") && p.listingType === "sale") return true;
        if (selectedListingTypes.includes("For Rent") && p.listingType === "rent") return true;
        return false;
      });
    }

    // Price Range Filter
    filtered = filtered.filter(p => 
      p.numericPrice >= priceRange[0] && p.numericPrice <= priceRange[1]
    );

    // Bedrooms Filter
    if (selectedBedrooms !== "any") {
      const minBeds = parseInt(selectedBedrooms);
      filtered = filtered.filter(p => p.beds >= minBeds);
    }

    // Bathrooms Filter
    if (selectedBathrooms !== "any") {
      const minBaths = parseInt(selectedBathrooms);
      filtered = filtered.filter(p => p.baths >= minBaths);
    }

    // Location Filter
    if (locationFilter.trim()) {
      const query = locationFilter.toLowerCase();
      filtered = filtered.filter(p => p.location.toLowerCase().includes(query) || 
                                      p.fullAddress.toLowerCase().includes(query));
    }

    // Sorting
    if (sortBy === "featured") {
      filtered.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    } else if (sortBy === "price-low") {
      filtered.sort((a, b) => a.numericPrice - b.numericPrice);
    } else if (sortBy === "price-high") {
      filtered.sort((a, b) => b.numericPrice - a.numericPrice);
    }

    return filtered;
  }, [allProperties, selectedPropertyTypes, selectedListingTypes, priceRange, selectedBedrooms, selectedBathrooms, locationFilter, sortBy]);

  // Pagination logic
  const totalPages = Math.ceil(filteredProperties.length / ITEMS_PER_PAGE);
  const paginatedProperties = filteredProperties.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedPropertyTypes, selectedListingTypes, priceRange, selectedBedrooms, selectedBathrooms, locationFilter]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Page Header */}
      <section className="gradient-hero text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Property Listings</h1>
          <p className="text-xl text-white/90">Find your perfect property from our extensive collection</p>
        </div>
      </section>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <aside className={`lg:w-80 ${showFilters ? 'block' : 'hidden lg:block'}`}>
            <div className="bg-card border border-border rounded-xl p-6 lg:sticky lg:top-20">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-foreground">Filters</h2>
                <Button variant="ghost" size="sm" onClick={resetFilters}>Reset</Button>
              </div>

              <div className="space-y-6">
                {/* Property Type */}
                <div>
                  <Label className="text-sm font-semibold mb-4 block">Property Type</Label>
                  <ToggleGroup 
                    type="multiple" 
                    value={selectedPropertyTypes}
                    onValueChange={setSelectedPropertyTypes}
                    className="flex flex-col gap-2"
                  >
                    <ToggleGroupItem value="apartment" className="w-full justify-start">
                      <Building2 className="w-4 h-4 mr-2" />
                      Apartment
                    </ToggleGroupItem>
                    <ToggleGroupItem value="house" className="w-full justify-start">
                      <Home className="w-4 h-4 mr-2" />
                      House
                    </ToggleGroupItem>
                    <ToggleGroupItem value="commercial" className="w-full justify-start">
                      <Store className="w-4 h-4 mr-2" />
                      Commercial
                    </ToggleGroupItem>
                    <ToggleGroupItem value="landplot" className="w-full justify-start">
                      <LandPlot className="w-4 h-4 mr-2" />
                      Land/Plot
                    </ToggleGroupItem>
                  </ToggleGroup>
                </div>

                {/* Listing Type */}
                <div>
                  <Label className="text-sm font-semibold mb-4 block">Listing Type</Label>
                  <ToggleGroup 
                    type="multiple" 
                    value={selectedListingTypes}
                    onValueChange={setSelectedListingTypes}
                    className="flex flex-col gap-2"
                  >
                    <ToggleGroupItem value="For Sale" className="w-full justify-start">
                      For Sale
                    </ToggleGroupItem>
                    <ToggleGroupItem value="For Rent" className="w-full justify-start">
                      For Rent
                    </ToggleGroupItem>
                  </ToggleGroup>
                </div>

                {/* Price Range */}
                <div>
                  <Label className="text-sm font-semibold mb-3 block">
                    Price Range: PKR {priceRange[0].toLocaleString()} - PKR {priceRange[1].toLocaleString()}
                  </Label>
                  <Slider
                    value={priceRange}
                    onValueChange={setPriceRange}
                    max={1000000000}
                    step={5000000}
                    className="mb-2"
                  />
                </div>

                {/* Bedrooms */}
                <div>
                  <Label className="text-sm font-semibold mb-3 block">Bedrooms</Label>
                  <Select value={selectedBedrooms} onValueChange={setSelectedBedrooms}>
                    <SelectTrigger>
                      <SelectValue placeholder="Any" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="any">Any</SelectItem>
                      <SelectItem value="1">1+</SelectItem>
                      <SelectItem value="2">2+</SelectItem>
                      <SelectItem value="3">3+</SelectItem>
                      <SelectItem value="4">4+</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Bathrooms */}
                <div>
                  <Label className="text-sm font-semibold mb-3 block">Bathrooms</Label>
                  <Select value={selectedBathrooms} onValueChange={setSelectedBathrooms}>
                    <SelectTrigger>
                      <SelectValue placeholder="Any" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="any">Any</SelectItem>
                      <SelectItem value="1">1+</SelectItem>
                      <SelectItem value="2">2+</SelectItem>
                      <SelectItem value="3">3+</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Location */}
                <div>
                  <Label className="text-sm font-semibold mb-3 block">Location</Label>
                  <Input 
                    placeholder="City, neighborhood..." 
                    value={locationFilter}
                    onChange={(e) => setLocationFilter(e.target.value)}
                  />
                </div>
              </div>

              {/* Apply Filters Button */}
              <div className="pt-4 border-t border-border">
                <Button className="w-full" size="lg">
                  <Filter className="w-4 h-4 mr-2" />
                  Apply Filters
                </Button>
              </div>
            </div>
          </aside>

          {/* Properties Grid */}
          <div className="flex-1">
            {/* Toolbar */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
              <div>
                <p className="text-muted-foreground">
                  Showing <span className="font-semibold text-foreground">{(currentPage - 1) * ITEMS_PER_PAGE + 1}-{Math.min(currentPage * ITEMS_PER_PAGE, filteredProperties.length)}</span> of <span className="font-semibold text-foreground">{filteredProperties.length}</span> properties
                </p>
              </div>

              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  size="sm"
                  className="lg:hidden"
                  onClick={() => setShowFilters(!showFilters)}
                >
                  <SlidersHorizontal className="w-4 h-4 mr-2" />
                  Filters
                </Button>

                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-48">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="featured">Featured First</SelectItem>
                    <SelectItem value="price-low">Price: Low to High</SelectItem>
                    <SelectItem value="price-high">Price: High to Low</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Properties Grid */}
            {paginatedProperties.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground text-lg">No properties found matching your criteria.</p>
                <Button variant="outline" className="mt-4" onClick={resetFilters}>
                  Reset Filters
                </Button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mb-8">
                  {paginatedProperties.map((property) => (
                    <PropertyCard 
                      key={property.id} 
                      id={property.id}
                      image={property.images[0]}
                      title={property.title}
                      price={property.price}
                      location={property.location}
                      beds={property.beds}
                      baths={property.baths}
                      area={property.area}
                      type={property.listingType}
                      featured={property.featured}
                    />
                  ))}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="flex justify-center items-center gap-2 flex-wrap">
                    <Button 
                      variant="outline"
                      onClick={() => handlePageChange(currentPage - 1)}
                      disabled={currentPage === 1}
                    >
                      Previous
                    </Button>
                    
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                      <Button 
                        key={page}
                        variant={currentPage === page ? "default" : "outline"}
                        onClick={() => handlePageChange(page)}
                        className="min-w-[40px]"
                      >
                        {page}
                      </Button>
                    ))}
                    
                    <Button 
                      variant="outline"
                      onClick={() => handlePageChange(currentPage + 1)}
                      disabled={currentPage === totalPages}
                    >
                      Next
                    </Button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Properties;
