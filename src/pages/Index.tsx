import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Car, Plane, Users, MapPin as MapPinIcon, Calendar, DollarSign, Clock, Headphones, CheckCircle2, MapPin, Phone, Mail, MessageCircle } from "lucide-react";
import heroImage from "@/assets/hero-cab.jpg";
import royalLogo from "@/assets/royal-logo.jpg";
import { useState } from "react";
import { toast } from "sonner";

const Index = () => {
  const services = [
    {
      icon: Car,
      title: "Outstation Cab Service",
      description: "One-way and round trip rides - subject to availability"
    },
    {
      icon: Plane,
      title: "Airport Pickup & Drop",
      description: "Reliable airport transfers at any time"
    },
    {
      icon: Users,
      title: "Family & Group Travel",
      description: "Spacious vehicles for comfortable group journeys"
    },
    {
      icon: MapPinIcon,
      title: "City-to-City Drop Service",
      description: "Safe intercity travel with professional drivers"
    },
    {
      icon: Calendar,
      title: "Pilgrimage & Tourism Rides",
      description: "Spiritual and sightseeing trips made easy"
    },
    {
      icon: Car,
      title: "Event / Marriage Travel",
      description: "Special occasion transportation services"
    },
    {
      icon: DollarSign,
      title: "Price Quotation on Request",
      description: "Transparent pricing with no hidden charges"
    },
    {
      icon: Headphones,
      title: "24/7 Call & WhatsApp Support",
      description: "Round-the-clock booking assistance"
    }
  ];

  const whyChooseUs = [
    "Professional & Polite Drivers",
    "Clean, Comfortable Cars",
    "Transparent & Fair Pricing",
    "Safe for Families",
    "Quick Booking Response",
    "Local Trusted Service"
  ];

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    pickupLocation: "",
    dropLocation: "",
    date: "",
    time: "",
    passengers: "",
    tripType: "",
    cabType: "",
    specialNotes: ""
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Create WhatsApp message
    const message = `*New Cab Booking Request*%0A%0A*Name:* ${formData.name}%0A*Phone:* ${formData.phone}%0A*Pickup:* ${formData.pickupLocation}%0A*Drop:* ${formData.dropLocation}%0A*Date:* ${formData.date}%0A*Time:* ${formData.time}%0A*Passengers:* ${formData.passengers}%0A*Trip Type:* ${formData.tripType}%0A*Cab Type:* ${formData.cabType}%0A*Special Notes:* ${formData.specialNotes || "None"}`;
    
    window.open(`https://wa.me/919004938900?text=${message}`, "_blank");
    toast.success("Opening WhatsApp to send your booking details!");
  };

  const handleWhatsAppClick = () => {
    window.open("https://wa.me/919004938900", "_blank");
  };

  return (
    <div className="min-h-screen bg-background relative">
      {/* Subtle background texture */}
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(139,92,246,0.03),transparent),radial-gradient(circle_at_80%_70%,rgba(168,85,247,0.03),transparent)] pointer-events-none" />
      
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src={heroImage} 
            alt="Travel services - buses, trains, and flights" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-primary/90 via-primary/70 to-purple-600/80" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(255,215,0,0.1),transparent)]" />
        </div>
        
        <div className="relative z-10 container mx-auto px-4 text-center text-white animate-fade-in">
          <div className="mb-8 flex justify-center animate-float">
            <img 
              src={royalLogo} 
              alt="Royal Travels Logo" 
              className="h-32 md:h-40 w-auto drop-shadow-2xl"
            />
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 drop-shadow-lg animate-fade-in" style={{ animationDelay: '0.2s' }}>
            Royal Travels
          </h1>
          <p className="text-xl md:text-3xl mb-4 font-semibold animate-fade-in" style={{ animationDelay: '0.2s' }}>
            Reliable Outstation & Airport Cab Services
          </p>
          <p className="text-lg md:text-xl mb-8 max-w-3xl mx-auto animate-fade-in" style={{ animationDelay: '0.4s' }}>
            Book safe, comfortable outstation rides and airport pickup/drop with trusted drivers and transparent pricing
          </p>
          <Button 
            variant="whatsapp" 
            size="lg" 
            onClick={handleWhatsAppClick}
            className="text-lg px-8 py-6 animate-fade-in hover:scale-110 transition-transform duration-300"
            style={{ animationDelay: '0.6s' }}
          >
            <MessageCircle className="mr-2 h-6 w-6" />
            Book on WhatsApp
          </Button>
        </div>
      </section>

      {/* About Us Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-primary">About Us</h2>
            <p className="text-lg md:text-xl text-foreground leading-relaxed">
              Royal Travels provides dependable cab services for long-distance travel and airport rides. 
              With trusted drivers, clean vehicles, and simple booking through phone or WhatsApp, 
              we make your travel smooth and stress-free.
            </p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(139,92,246,0.05),transparent)]" />
        <div className="container mx-auto px-4 relative">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-primary animate-fade-in">Our Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card 
                key={index} 
                className="hover:shadow-2xl transition-all duration-500 hover:scale-105 hover:-translate-y-2 animate-fade-in border-2 hover:border-accent bg-gradient-to-br from-card to-card/50 backdrop-blur-sm group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-6 text-center">
                  <div className="mb-4 flex justify-center">
                    <div className="p-4 bg-gradient-to-br from-primary/20 to-purple-600/20 rounded-full group-hover:scale-110 transition-transform duration-300 animate-shine">
                      <service.icon className="h-12 w-12 text-primary group-hover:text-accent transition-colors duration-300" />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-foreground group-hover:text-primary transition-colors duration-300">{service.title}</h3>
                  <p className="text-muted-foreground">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-gradient-to-br from-primary via-primary to-purple-600 text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(255,215,0,0.15),transparent)]" />
        <div className="container mx-auto px-4 relative">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 animate-fade-in">Why Choose Us</h2>
          <div className="max-w-3xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {whyChooseUs.map((reason, index) => (
                <div 
                  key={index} 
                  className="flex items-center gap-4 animate-fade-in bg-primary-foreground/10 backdrop-blur-sm p-4 rounded-lg hover:bg-primary-foreground/20 transition-all duration-300 hover:scale-105 border border-primary-foreground/20 hover:border-accent group"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CheckCircle2 className="h-8 w-8 flex-shrink-0 text-accent group-hover:scale-110 transition-transform duration-300 animate-shine" />
                  <span className="text-lg font-semibold">{reason}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Booking Form Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-primary">Book Your Cab</h2>
          <p className="text-center text-muted-foreground mb-16 text-lg">Send your trip details to book a cab</p>
          
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Booking Form */}
              <Card className="hover:shadow-2xl transition-all duration-500 animate-fade-in border-2">
                <CardContent className="p-8">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="name">Name *</Label>
                        <Input 
                          id="name" 
                          placeholder="Your name" 
                          required 
                          value={formData.name}
                          onChange={(e) => handleInputChange("name", e.target.value)}
                        />
                      </div>
                      <div>
                        <Label htmlFor="phone">Phone Number *</Label>
                        <Input 
                          id="phone" 
                          placeholder="+91 XXXXX XXXXX" 
                          required 
                          value={formData.phone}
                          onChange={(e) => handleInputChange("phone", e.target.value)}
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="pickup">Pickup Location *</Label>
                      <Input 
                        id="pickup" 
                        placeholder="Enter pickup location" 
                        required 
                        value={formData.pickupLocation}
                        onChange={(e) => handleInputChange("pickupLocation", e.target.value)}
                      />
                    </div>

                    <div>
                      <Label htmlFor="drop">Drop Location *</Label>
                      <Input 
                        id="drop" 
                        placeholder="Enter drop location" 
                        required 
                        value={formData.dropLocation}
                        onChange={(e) => handleInputChange("dropLocation", e.target.value)}
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="date">Date *</Label>
                        <Input 
                          id="date" 
                          type="date" 
                          required 
                          value={formData.date}
                          onChange={(e) => handleInputChange("date", e.target.value)}
                        />
                      </div>
                      <div>
                        <Label htmlFor="time">Time *</Label>
                        <Input 
                          id="time" 
                          type="time" 
                          required 
                          value={formData.time}
                          onChange={(e) => handleInputChange("time", e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="passengers">Number of Passengers *</Label>
                        <Input 
                          id="passengers" 
                          type="number" 
                          min="1" 
                          placeholder="e.g., 4" 
                          required 
                          value={formData.passengers}
                          onChange={(e) => handleInputChange("passengers", e.target.value)}
                        />
                      </div>
                      <div>
                        <Label htmlFor="tripType">Trip Type *</Label>
                        <Select required onValueChange={(value) => handleInputChange("tripType", value)}>
                          <SelectTrigger id="tripType">
                            <SelectValue placeholder="Select trip type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="one-way">One-Way</SelectItem>
                            <SelectItem value="round-trip">Round Trip</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="cabType">Type of Cab Needed *</Label>
                      <Select required onValueChange={(value) => handleInputChange("cabType", value)}>
                        <SelectTrigger id="cabType">
                          <SelectValue placeholder="Select cab type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="sedan">Sedan</SelectItem>
                          <SelectItem value="suv">SUV</SelectItem>
                          <SelectItem value="innova">Innova</SelectItem>
                          <SelectItem value="tempo-traveller">Tempo Traveller</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="notes">Special Notes (Optional)</Label>
                      <Textarea 
                        id="notes" 
                        placeholder="Any special requirements or notes" 
                        rows={3}
                        value={formData.specialNotes}
                        onChange={(e) => handleInputChange("specialNotes", e.target.value)}
                      />
                    </div>

                    <Button 
                      type="submit" 
                      variant="whatsapp" 
                      size="lg" 
                      className="w-full"
                    >
                      <MessageCircle className="mr-2 h-5 w-5" />
                      Send Booking via WhatsApp
                    </Button>
                  </form>
                </CardContent>
              </Card>

              {/* Contact Details */}
              <div className="space-y-6">
                <Card className="hover:shadow-2xl transition-all duration-500 hover:scale-105 animate-fade-in border-2 hover:border-primary" style={{ animationDelay: '0.1s' }}>
                  <CardContent className="p-8">
                    <div className="flex items-start gap-4 mb-6">
                      <MapPin className="h-8 w-8 text-primary flex-shrink-0 mt-1" />
                      <div>
                        <h3 className="text-xl font-bold mb-2 text-foreground">Office Address</h3>
                        <p className="text-muted-foreground">
                          Royal Travels<br />
                          Shop No: 12/549, Vinnarasi Complex<br />
                          Radhapuram Road, Vadakangulam<br />
                          Tirunelveli District - 627116<br />
                          Tamil Nadu
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-4 mb-6">
                      <Phone className="h-8 w-8 text-primary flex-shrink-0 mt-1" />
                      <div>
                        <h3 className="text-xl font-bold mb-2 text-foreground">Phone Number</h3>
                        <p className="text-muted-foreground">+91 90049 38900</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <Mail className="h-8 w-8 text-primary flex-shrink-0 mt-1" />
                      <div>
                        <h3 className="text-xl font-bold mb-2 text-foreground">Email</h3>
                        <p className="text-muted-foreground">royaltravels@gmail.com</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-2xl transition-all duration-500 hover:scale-105 bg-gradient-to-br from-accent to-yellow-400 text-accent-foreground animate-fade-in border-2 hover:border-accent-foreground/20" style={{ animationDelay: '0.2s' }}>
                  <CardContent className="p-8 flex flex-col justify-center">
                    <MessageCircle className="h-16 w-16 mx-auto mb-6" />
                    <h3 className="text-2xl font-bold mb-4 text-center">Quick WhatsApp</h3>
                    <p className="text-center mb-6 text-lg">
                      Get instant response!
                    </p>
                    <p className="text-center text-xl font-bold mb-6">
                      +91 90049 38900
                    </p>
                    <Button 
                      variant="hero" 
                      size="lg" 
                      onClick={handleWhatsAppClick}
                      className="w-full bg-primary-foreground text-primary hover:bg-primary-foreground/90"
                    >
                      <MessageCircle className="mr-2 h-5 w-5" />
                      Chat Now
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground py-12 relative">
        <div className="container mx-auto px-4">
          <div className="flex flex-col items-center gap-6">
            <img 
              src={royalLogo} 
              alt="Royal Travels Logo" 
              className="h-20 w-auto opacity-90"
            />
            <div className="text-center">
              <p className="text-lg font-semibold mb-2">Royal Travels - Cab Services</p>
              <p className="text-sm opacity-90">Reliable Outstation & Airport Cab Services</p>
              <p className="text-xs mt-4 opacity-75">© 2024 Royal Travels. All rights reserved.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
