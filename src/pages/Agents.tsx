import { useState, useMemo } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { AgentCard } from "@/components/AgentCard";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import girlOneAgent from "@/assets/agents2girl.jpg"
import boyOneAgent2 from "@/assets/agent1.jpg"
import boyOneAgent3 from "@/assets/agent3.jpg"
import boyOneAgent4 from "@/assets/agent5.jpg"
import girlOneAgent5 from "@/assets/agent6girsl.jpg"
import girlOneAgent6 from "@/assets/agnet4girl.jpg"

const Agents = () => {
  const [searchQuery, setSearchQuery] = useState("");
  
  const agents = [
    {
      name: "Ayesha Khan",
      image: girlOneAgent,
      title: "Senior Real Estate Agent - Zameen Associates",
      phone: "+92 300 1234567",
      email: "ayesha.khan@zameenassociates.pk",
      properties: 45,
    },
    {
      name: "Ahmed Hassan",
      image: boyOneAgent2,
      title: "Property Specialist - Pak Properties",
      phone: "+92 321 2345678",
      email: "ahmed.hassan@pakproperties.pk",
      properties: 38,
    },
    {
      name: "Fatima Ali",
      image: girlOneAgent5,
      title: "Luxury Home Expert - Al-Haram Estate",
      phone: "+92 333 3456789",
      email: "fatima.ali@alharamestate.pk",
      properties: 52,
    },
    {
      name: "Usman Malik",
      image: boyOneAgent3,
      title: "Commercial Property Advisor - Trust Realty",
      phone: "+92 301 4567890",
      email: "usman.malik@trustrealty.pk",
      properties: 29,
    },
    {
      name: "Zainab Hussain",
      image: girlOneAgent6,
      title: "Residential Sales Expert - Dream Homes Pakistan",
      phone: "+92 311 5678901",
      email: "zainab.hussain@dreamhomespk.com",
      properties: 41,
    },
    {
      name: "Bilal Ahmed",
      image: boyOneAgent4,
      title: "Investment Property Consultant - Elite Properties",
      phone: "+92 322 6789012",
      email: "bilal.ahmed@eliteproperties.pk",
      properties: 35,
    },
  ];

  const filteredAgents = useMemo(() => {
    if (!searchQuery.trim()) return agents;
    
    const query = searchQuery.toLowerCase();
    return agents.filter(agent => 
      agent.name.toLowerCase().includes(query) ||
      agent.title.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Page Header */}
      <section className="gradient-hero text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Expert Agents</h1>
          <p className="text-xl text-white/90">Professional real estate experts ready to help you find your dream property</p>
        </div>
      </section>

      {/* Search Bar */}
      <div className="container mx-auto px-4 -mt-8 mb-12">
        <div className="max-w-2xl mx-auto">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
            <Input
              placeholder="Search agents by name or specialty..."
              className="pl-12 h-14 bg-white shadow-lg border-0 text-lg text-gray-900"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Agents Grid */}
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <p className="text-muted-foreground">
            Showing <span className="font-semibold text-foreground">{filteredAgents.length}</span> expert agents
          </p>
        </div>

        {filteredAgents.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">No agents found matching your search.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {filteredAgents.map((agent) => (
              <AgentCard key={agent.name} {...agent} />
            ))}
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default Agents;
