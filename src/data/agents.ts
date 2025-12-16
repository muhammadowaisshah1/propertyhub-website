/**
 * Agent Type Definition
 * Defines the structure for real estate agents
 */

import agent1 from "@/assets/agent1.jpg"
import agent2 from "@/assets/agent3.jpg"
import agent3 from "@/assets/agent5.jpg"
import agent4 from "@/assets/agent6girsl.jpg"
import agent5 from "@/assets/agents2girl.jpg"
import agent6 from "@/assets/agnet4girl.jpg"

export interface Agent {
  id: string;
  name: string;
  image: string;
  title: string;
  company: string;
  phone: string;
  email: string;
  properties: number;
  whatsapp?: string;
}

/**
 * All Real Estate Agents
 * Centralized data source for agent information
 */
export const agents: Agent[] = [
  {
    id: "1",
    name: "Ayesha Khan",
    image:agent5 ,
    title: "Senior Real Estate Agent",
    company: "Zameen Associates",
    phone: "+92 300 1234567",
    email: "ayesha.khan@zameenassociates.pk",
    properties: 45,
    whatsapp: "+923001234567"
  },
  {
    id: "2",
    name: "Ahmed Hassan",
    image: agent1,
    title: "Property Specialist",
    company: "Pak Properties",
    phone: "+92 321 2345678",
    email: "ahmed.hassan@pakproperties.pk",
    properties: 38,
    whatsapp: "+923212345678"
  },
  {
    id: "3",
    name: "Fatima Ali",
    image: agent4,
    title: "Luxury Home Expert",
    company: "Al-Haram Estate",
    phone: "+92 333 3456789",
    email: "fatima.ali@alharamestate.pk",
    properties: 52,
    whatsapp: "+923333456789"
  }
];

/**
 * Helper function to get an agent by ID
 */
export const getAgentById = (id: string): Agent | undefined => {
  return agents.find(agent => agent.id === id);
};
