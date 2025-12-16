import { Phone, Mail, MessageCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface AgentCardProps {
  name: string;
  image: string;
  title: string;
  phone: string;
  email: string;
  properties?: number;
}

export const AgentCard = ({ name, image, title, phone, email, properties = 0 }: AgentCardProps) => {
  return (
    <Card className="overflow-hidden hover:shadow-card transition-all duration-300">
      <div className="aspect-square overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        />
      </div>
      <CardContent className="p-5">
        <h3 className="font-semibold text-lg text-foreground mb-1">{name}</h3>
        <p className="text-sm text-muted-foreground mb-3">{title}</p>
        {properties > 0 && (
          <p className="text-sm text-primary font-medium mb-4">{properties} Properties Listed</p>
        )}
        
        <div className="space-y-2">
          <a
            href={`tel:${phone}`}
            className="flex items-center space-x-2 text-sm text-muted-foreground hover:text-primary transition-colors"
          >
            <Phone className="w-4 h-4" />
            <span>{phone}</span>
          </a>
          <a
            href={`mailto:${email}`}
            className="flex items-center space-x-2 text-sm text-muted-foreground hover:text-primary transition-colors"
          >
            <Mail className="w-4 h-4" />
            <span className="line-clamp-1">{email}</span>
          </a>
        </div>

        <Button
          className="w-full mt-4 bg-green-600 hover:bg-green-700 text-white"
          onClick={() => window.open(`https://wa.me/${phone.replace(/\D/g, '')}`, '_blank')}
        >
          <MessageCircle className="w-4 h-4 mr-2" />
          WhatsApp
        </Button>
      </CardContent>
    </Card>
  );
};
