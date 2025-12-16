import { Link } from "react-router-dom";
import { Bed, Bath, Square, MapPin } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface PropertyCardProps {
  id: string;
  image: string;
  title: string;
  price: string;
  location: string;
  beds: number;
  baths: number;
  area: string;
  type: "sale" | "rent";
  featured?: boolean;
}

export const PropertyCard = ({
  id,
  image,
  title,
  price,
  location,
  beds,
  baths,
  area,
  type,
  featured = false,
}: PropertyCardProps) => {
  return (
    <Link to={`/property/${id}`}>
      <Card className="group overflow-hidden hover:shadow-card transition-all duration-300 h-full flex flex-col">
        {/* Image Section */}
        <div className="relative overflow-hidden">
          <img
            src={image}
            alt={title}
            className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute top-4 left-4 flex gap-2">
            <Badge className={type === "sale" ? "bg-primary" : "bg-secondary"}>
              For {type === "sale" ? "Sale" : "Rent"}
            </Badge>
            {featured && (
              <Badge className="bg-accent">Featured</Badge>
            )}
          </div>
        </div>

        {/* Content Section */}
        <CardContent className="p-5 flex flex-col flex-1">
          <h3 className="font-bold text-xl mb-2 text-foreground group-hover:text-primary transition-colors line-clamp-2">
            {title}
          </h3>
          
          <div className="flex items-center text-muted-foreground mb-4">
            <MapPin className="w-4 h-4 mr-2 flex-shrink-0" />
            <span className="text-sm line-clamp-1">{location}</span>
          </div>

          <div className="grid grid-cols-3 gap-3 mb-4">
            <div className="flex flex-col items-center p-2 bg-muted/50 rounded-lg">
              <Bed className="w-4 h-4 mb-1 text-primary" />
              <span className="text-sm font-semibold text-foreground">{beds}</span>
              <span className="text-xs text-muted-foreground">Beds</span>
            </div>
            <div className="flex flex-col items-center p-2 bg-muted/50 rounded-lg">
              <Bath className="w-4 h-4 mb-1 text-primary" />
              <span className="text-sm font-semibold text-foreground">{baths}</span>
              <span className="text-xs text-muted-foreground">Baths</span>
            </div>
            <div className="flex flex-col items-center p-2 bg-muted/50 rounded-lg">
              <Square className="w-4 h-4 mb-1 text-primary" />
              <span className="text-sm font-semibold text-foreground">{area}</span>
              <span className="text-xs text-muted-foreground">Area</span>
            </div>
          </div>

          <div className="pt-3 border-t border-border mt-auto">
            <p className="text-2xl font-bold text-primary">{price}</p>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
};
