import { useState } from "react";
import { useParams, Navigate, Link } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  Bed,
  Bath,
  Square,
  MapPin,
  Calendar,
  Home,
  Car,
  Wifi,
  Dumbbell,
  Shield,
  Phone,
  Mail,
  MessageCircle,
  ChevronLeft,
} from "lucide-react";
import { getPropertyById } from "@/data/properties";
import { getAgentById } from "@/data/agents";
import { useToast } from "@/hooks/use-toast";

/**
 * PropertyDetail Component
 * Displays detailed information about a specific property
 * Uses dynamic routing with property ID from URL params
 */
const PropertyDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { toast } = useToast();
  const [selectedImage, setSelectedImage] = useState(0);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  // Get property data from centralized data source
  const property = id ? getPropertyById(id) : undefined;
  
  // If property not found, redirect to properties page
  if (!property) {
    return <Navigate to="/properties" replace />;
  }

  // Get agent data
  const agent = getAgentById(property.agentId);

  // Calculate days since listing
  const listedDate = new Date(property.listedDate);
  const today = new Date();
  const daysAgo = Math.floor((today.getTime() - listedDate.getTime()) / (1000 * 3600 * 24));
  const listedText = daysAgo === 0 ? "today" : daysAgo === 1 ? "yesterday" : `${daysAgo} days ago`;

  // Icon mapping for features
  const featureIcons = [
    { icon: Bed, label: `${property.beds} Bedroom${property.beds !== 1 ? 's' : ''}`, show: property.beds > 0 },
    { icon: Bath, label: `${property.baths} Bathroom${property.baths !== 1 ? 's' : ''}`, show: property.baths > 0 },
    { icon: Square, label: property.area, show: true },
    { icon: Car, label: "Parking", show: property.amenities.some(a => a.toLowerCase().includes('parking')) },
    { icon: Home, label: "Furnished", show: property.amenities.some(a => a.toLowerCase().includes('furnish')) },
    { icon: Wifi, label: "High-Speed WiFi", show: property.amenities.some(a => a.toLowerCase().includes('wifi')) },
    { icon: Dumbbell, label: "Gym Access", show: property.amenities.some(a => a.toLowerCase().includes('gym')) },
    { icon: Shield, label: "24/7 Security", show: property.amenities.some(a => a.toLowerCase().includes('security')) },
  ].filter(f => f.show);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message Sent!",
      description: "Our agent will contact you shortly.",
    });
    setFormData({ name: "", email: "", phone: "", message: "" });
  };

  const handleCallAgent = () => {
    if (agent) {
      window.location.href = `tel:${agent.phone}`;
    }
  };

  const handleWhatsApp = () => {
    if (agent?.whatsapp) {
      window.open(`https://wa.me/${agent.whatsapp.replace(/[^0-9]/g, '')}`, '_blank');
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Breadcrumb */}
      <div className="bg-muted border-b border-border">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Link to="/" className="hover:text-primary transition-colors">Home</Link>
            <span>/</span>
            <Link to="/properties" className="hover:text-primary transition-colors">Properties</Link>
            <span>/</span>
            <span className="text-foreground">{property.title}</span>
          </div>
          <Link 
            to="/properties" 
            className="inline-flex items-center text-sm text-primary hover:underline mt-2"
          >
            <ChevronLeft className="w-4 h-4 mr-1" />
            Back to Properties
          </Link>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Image Gallery */}
            <div className="mb-8">
              <div className="rounded-2xl overflow-hidden shadow-lg">
                <img 
                  src={property.images[selectedImage]} 
                  alt={property.title}
                  className="w-full h-96 object-cover transition-opacity duration-300" 
                />
              </div>
              <div className="grid grid-cols-4 gap-4 mt-4">
                {property.images.map((img, idx) => (
                  <div 
                    key={idx} 
                    className={`rounded-lg overflow-hidden cursor-pointer transition-all duration-300 ${
                      selectedImage === idx
                        ? 'ring-4 ring-primary opacity-100' 
                        : 'opacity-70 hover:opacity-100'
                    }`}
                    onClick={() => setSelectedImage(idx)}
                  >
                    <img src={img} alt={`Gallery ${idx + 1}`} className="w-full h-32 object-cover" />
                  </div>
                ))}
              </div>
            </div>

            {/* Property Info */}
            <div className="mb-8">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <Badge className={property.listingType === "sale" ? "bg-primary" : "bg-secondary"}>
                  For {property.listingType === "sale" ? "Sale" : "Rent"}
                </Badge>
                {property.featured && (
                  <Badge className="bg-accent">Featured</Badge>
                )}
                <Badge variant="outline" className="capitalize">
                  {property.propertyType === "landplot" ? "Land/Plot" : property.propertyType}
                </Badge>
              </div>

              <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
                {property.title}
              </h1>

              <div className="flex items-center text-muted-foreground mb-4">
                <MapPin className="w-5 h-5 mr-2" />
                <span className="text-lg">{property.fullAddress}</span>
              </div>

              <div className="flex items-center text-muted-foreground mb-6">
                <Calendar className="w-5 h-5 mr-2" />
                <span>Listed {listedText}</span>
              </div>

              <div className="text-4xl font-bold text-primary mb-6">{property.price}</div>
            </div>

            {/* Features Grid */}
            {featureIcons.length > 0 && (
              <Card className="mb-8">
                <CardContent className="p-6">
                  <h2 className="text-2xl font-semibold text-foreground mb-6">Key Features</h2>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {featureIcons.map((feature, idx) => (
                      <div key={idx} className="flex flex-col items-center text-center">
                        <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-3">
                          <feature.icon className="w-7 h-7 text-primary" />
                        </div>
                        <span className="text-sm font-medium text-foreground">{feature.label}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Description */}
            <Card className="mb-8">
              <CardContent className="p-6">
                <h2 className="text-2xl font-semibold text-foreground mb-4">Description</h2>
                <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
                  {property.description}
                </p>
              </CardContent>
            </Card>

            {/* Amenities */}
            {property.amenities.length > 0 && (
              <Card className="mb-8">
                <CardContent className="p-6">
                  <h2 className="text-2xl font-semibold text-foreground mb-4">Amenities</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {property.amenities.map((amenity, idx) => (
                      <div key={idx} className="flex items-center space-x-2">
                        <div className="w-2 h-2 rounded-full bg-primary" />
                        <span className="text-muted-foreground">{amenity}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Map Placeholder */}
            <Card>
              <CardContent className="p-6">
                <h2 className="text-2xl font-semibold text-foreground mb-4">Location</h2>
                <div className="w-full h-80 bg-muted rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="w-12 h-12 text-muted-foreground mx-auto mb-2" />
                    <p className="text-muted-foreground font-medium">{property.location}</p>
                    <p className="text-sm text-muted-foreground mt-1">Map integration can be added here</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="space-y-6 lg:sticky lg:top-20">
              {/* Agent Card */}
              {agent && (
                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold text-foreground mb-4">Contact Agent</h3>
                    <div className="flex items-center space-x-4 mb-6">
                      <div className="w-16 h-16 rounded-full overflow-hidden">
                        <img
                          src={agent.image}
                          alt={agent.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <h4 className="font-semibold text-lg text-foreground">{agent.name}</h4>
                        <p className="text-sm text-muted-foreground">{agent.company}</p>
                      </div>
                    </div>

                    <div className="space-y-3 mb-6">
                      <a
                        href={`tel:${agent.phone}`}
                        className="flex items-center space-x-2 text-muted-foreground hover:text-primary transition-colors"
                      >
                        <Phone className="w-4 h-4" />
                        <span className="text-sm">{agent.phone}</span>
                      </a>
                      <a
                        href={`mailto:${agent.email}`}
                        className="flex items-center space-x-2 text-muted-foreground hover:text-primary transition-colors"
                      >
                        <Mail className="w-4 h-4" />
                        <span className="text-sm">{agent.email}</span>
                      </a>
                    </div>

                    <Button 
                      className="w-full mb-3 gradient-cta text-white font-semibold"
                      onClick={handleCallAgent}
                    >
                      <Phone className="w-4 h-4 mr-2" />
                      Call Agent
                    </Button>

                    {agent.whatsapp && (
                      <Button
                        className="w-full bg-green-600 hover:bg-green-700 text-white"
                        onClick={handleWhatsApp}
                      >
                        <MessageCircle className="w-4 h-4 mr-2" />
                        WhatsApp
                      </Button>
                    )}
                  </CardContent>
                </Card>
              )}

              {/* Inquiry Form */}
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-foreground mb-4">Send Inquiry</h3>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <Label htmlFor="name">Full Name</Label>
                      <Input 
                        id="name" 
                        placeholder="Enter your name" 
                        className="mt-1"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        required
                      />
                    </div>

                    <div>
                      <Label htmlFor="email">Email</Label>
                      <Input 
                        id="email" 
                        type="email" 
                        placeholder="your@email.com" 
                        className="mt-1"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        required
                      />
                    </div>

                    <div>
                      <Label htmlFor="phone">Phone</Label>
                      <Input 
                        id="phone" 
                        type="tel" 
                        placeholder="+92 300 1234567" 
                        className="mt-1"
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        required
                      />
                    </div>

                    <div>
                      <Label htmlFor="message">Message</Label>
                      <Textarea
                        id="message"
                        placeholder="I'm interested in this property..."
                        className="mt-1"
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({...formData, message: e.target.value})}
                        required
                      />
                    </div>

                    <Button type="submit" className="w-full bg-primary text-primary-foreground font-semibold">
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default PropertyDetail;
