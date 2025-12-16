import { useNavigate } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SearchBar } from "@/components/SearchBar";
import { PropertyCard } from "@/components/PropertyCard";
import { AgentCard } from "@/components/AgentCard";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Building2, Home, Store, TreePine, Sparkles, Shield, Clock, Award } from "lucide-react";
import heroImage from "@/assets/hero-image.jpg";
import { getFeaturedProperties } from "@/data/properties";
import { agents } from "@/data/agents";

const Index = () => {
  const navigate = useNavigate();
  
  // Get featured properties from centralized data
  const featuredProperties = getFeaturedProperties().slice(0, 3);

  const categories = [
    { icon: Building2, title: "Apartments", count: "1,234 Properties" },
    { icon: Home, title: "Houses", count: "892 Properties" },
    { icon: Store, title: "Commercial", count: "456 Properties" },
    { icon: TreePine, title: "Land & Plots", count: "678 Properties" },
  ];

  const whyChooseUs = [
    {
      icon: Shield,
      title: "Verified Listings",
      description: "All properties are verified and checked for authenticity"
    },
    {
      icon: Clock,
      title: "Fast Response",
      description: "Get immediate responses from our dedicated agents"
    },
    {
      icon: Award,
      title: "Expert Guidance",
      description: "Professional real estate experts at your service"
    },
    {
      icon: Sparkles,
      title: "Best Deals",
      description: "Access to exclusive deals and competitive pricing"
    },
  ];


  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section - Enhanced visibility */}
      <section className="relative h-[600px] md:h-[700px] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-primary/70 to-primary/50" />
        </div>
        
        <div className="relative z-10 container mx-auto px-4 text-center text-white">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in font-display">
            Find Your Dream Home
          </h1>
          <p className="text-xl md:text-2xl mb-10 text-white/90 max-w-2xl mx-auto animate-fade-in">
            Discover the perfect property from our extensive collection of verified listings
          </p>
          
          <div className="animate-scale-in">
            <SearchBar />
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Featured Properties</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Handpicked properties that offer exceptional value and quality
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {featuredProperties.map((property) => (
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

        <div className="text-center">
          <Button 
            size="lg" 
            variant="outline"
            className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground font-semibold"
            onClick={() => navigate("/properties")}
          >
            View All Properties
          </Button>
        </div>
      </section>

      {/* Categories */}
      <section className="bg-muted py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Property Categories</h2>
            <p className="text-muted-foreground text-lg">Browse by property type</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category) => (
              <Card key={category.title} className="group hover:shadow-card transition-all duration-300 cursor-pointer">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                    <category.icon className="w-8 h-8 text-primary group-hover:text-primary-foreground" />
                  </div>
                  <h3 className="font-semibold text-lg text-foreground mb-2">{category.title}</h3>
                  <p className="text-sm text-muted-foreground">{category.count}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Why Choose PropertyHub</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Your trusted partner in finding the perfect property
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {whyChooseUs.map((item) => (
            <Card key={item.title} className="text-center hover:shadow-card transition-all duration-300">
              <CardContent className="p-6">
                <div className="w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-7 h-7 text-accent" />
                </div>
                <h3 className="font-semibold text-lg text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-muted py-20">
  <div className="container mx-auto px-4">
    <div className="text-center mb-12">
      <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
        What Our Clients Say
      </h2>
      <p className="text-muted-foreground text-lg">
        Real stories from real people
      </p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {[
        {
          name: "David Williams",
          role: "Happy Homeowner",
          text: "PropertyHub made finding my dream home effortless. The agents were professional and the process was seamless.",
          image: "https://randomuser.me/api/portraits/men/32.jpg",
        },
        {
          name: "Lisa Anderson",
          role: "Property Investor",
          text: "The best platform for property investment. Great listings, verified information, and excellent support.",
          image: "https://randomuser.me/api/portraits/women/44.jpg",
        },
        {
          name: "James Miller",
          role: "First-time Buyer",
          text: "As a first-time buyer, I was nervous. The team at PropertyHub guided me through every step with patience.",
          image: "https://randomuser.me/api/portraits/men/65.jpg",
        },
      ].map((testimonial) => (
        <Card
          key={testimonial.name}
          className="hover:shadow-card transition-all duration-300"
        >
          <CardContent className="p-6">
            <p className="text-muted-foreground mb-4 italic">
              "{testimonial.text}"
            </p>

            <div className="flex items-center space-x-3">
              {/* ONLY THIS PART CHANGED */}
              <img
                src={testimonial.image}
                alt={testimonial.name}
                className="w-12 h-12 rounded-full object-cover"
              />

              <div>
                <p className="font-semibold text-foreground">
                  {testimonial.name}
                </p>
                <p className="text-sm text-muted-foreground">
                  {testimonial.role}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  </div>
</section>


      {/* Featured Agents */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Meet Our Expert Agents</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Professional real estate experts ready to help you
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {agents.map((agent) => (
            <AgentCard 
              key={agent.id}
              name={agent.name}
              image={agent.image}
              title={`${agent.title} - ${agent.company}`}
              phone={agent.phone}
              email={agent.email}
              properties={agent.properties}
            />
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
