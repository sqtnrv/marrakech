import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import FloatingCube from "@/components/floating-cube";

// Form schemas
const cafeReservationSchema = z.object({
  date: z.string().min(1, "Date is required"),
  time: z.string().min(1, "Time is required"),
  partySize: z.number().min(1).max(10),
  specialRequests: z.string().optional(),
});

const apartmentBookingSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email address"),
  checkIn: z.string().min(1, "Check-in date is required"),
  checkOut: z.string().min(1, "Check-out date is required"),
  apartment: z.string().min(1, "Apartment selection is required"),
  guests: z.number().min(1).max(10),
  specialRequirements: z.string().optional(),
});

type CafeReservationForm = z.infer<typeof cafeReservationSchema>;
type ApartmentBookingForm = z.infer<typeof apartmentBookingSchema>;

export default function Home() {
  const [bookingMode, setBookingMode] = useState<'cafe' | 'apartment'>('cafe');
  const { toast } = useToast();

  // Mutations
  const cafeReservationMutation = useMutation({
    mutationFn: async (data: CafeReservationForm) => {
      if (import.meta.env.MODE === "demo") return { demo: true };
      const response = await apiRequest('POST', '/api/cafe-reservations', data);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: import.meta.env.MODE === "demo" ? "Demo completed" : "Reservation Confirmed!",
        description: import.meta.env.MODE === "demo" ? "No reservation was sent." : "Your café table has been reserved. We look forward to serving you.",
      });
      cafeForm.reset();
    },
    onError: (error) => {
      toast({
        title: "Reservation Failed",
        description: "There was an error processing your reservation. Please try again.",
        variant: "destructive",
      });
    },
  });

  const apartmentBookingMutation = useMutation({
    mutationFn: async (data: ApartmentBookingForm) => {
      if (import.meta.env.MODE === "demo") return { demo: true };
      const response = await apiRequest('POST', '/api/apartment-bookings', data);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: import.meta.env.MODE === "demo" ? "Demo completed" : "Booking Confirmed!",
        description: import.meta.env.MODE === "demo" ? "No booking was sent." : "Your luxury apartment has been booked. Check your email for confirmation details.",
      });
      apartmentForm.reset();
    },
    onError: (error) => {
      toast({
        title: "Booking Failed",
        description: "There was an error processing your booking. Please try again.",
        variant: "destructive",
      });
    },
  });

  // Forms
  const cafeForm = useForm<CafeReservationForm>({
    resolver: zodResolver(cafeReservationSchema),
    defaultValues: {
      date: "",
      time: "",
      partySize: 2,
      specialRequests: "",
    },
  });

  const apartmentForm = useForm<ApartmentBookingForm>({
    resolver: zodResolver(apartmentBookingSchema),
    defaultValues: {
      name: "",
      email: "",
      checkIn: "",
      checkOut: "",
      apartment: "",
      guests: 2,
      specialRequirements: "",
    },
  });

  const onCafeSubmit = (data: CafeReservationForm) => {
    cafeReservationMutation.mutate(data);
  };

  const onApartmentSubmit = (data: ApartmentBookingForm) => {
    apartmentBookingMutation.mutate(data);
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const menuItems = [
    { 
      name: 'Moroccan Mint Tea', 
      price: '$8', 
      description: 'Traditional blend with fresh mint leaves',
      image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300'
    },
    { 
      name: 'Atlas Mountain Coffee', 
      price: '$12', 
      description: 'Single origin beans from the High Atlas',
      image: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300'
    },
    { 
      name: 'Argan Oil Latte', 
      price: '$14', 
      description: 'Unique Moroccan twist on classic latte',
      image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300'
    },
    { 
      name: 'Desert Rose Espresso', 
      price: '$10', 
      description: 'Intense and aromatic shot of perfection',
      image: 'https://images.unsplash.com/photo-1453614512568-c4024d13c247?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300'
    }
  ];

  const apartments = [
    {
      name: 'Red Velvet Lounge',
      description: 'Luxurious suite with traditional Moroccan décor and modern amenities',
      price: '$180/night',
      value: 'red-velvet',
      image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300'
    },
    {
      name: 'Luxury Touchpoints',
      description: 'Premium apartment featuring golden accents and marble finishes',
      price: '$220/night',
      value: 'luxury-touchpoints',
      image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300'
    },
    {
      name: 'Royal Palace Suite',
      description: 'Experience luxury through immersive traditional craftsmanship',
      price: '$350/night',
      value: 'royal-palace',
      image: 'https://images.unsplash.com/photo-1540979388789-6cee28a1cdc9?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300'
    },
    {
      name: 'Heritage Riad',
      description: 'Authentic Moroccan architecture with modern comfort and stunning courtyard views',
      price: '$280/night',
      value: 'heritage-riad',
      image: 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300'
    }
  ];

  // Get today's date for min date validation
  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      <FloatingCube onClick={() => scrollToSection('hero')} />

      {/* Hero Section */}
      <section id="hero" className="relative h-screen overflow-hidden bg-gradient-to-br from-red-900 via-red-800 to-black">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1559925393-8be0ec4767c8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080)' }}
        />
        
        {/* Red Light Effects */}
        <div className="absolute top-20 left-10 w-4 h-4 bg-red-400 rounded-full animate-pulse blur-sm opacity-70" />
        <div className="absolute top-32 right-20 w-3 h-3 bg-red-500 rounded-full animate-ping blur-sm opacity-60" />
        <div className="absolute top-40 left-1/4 w-2 h-2 bg-red-600 rounded-full animate-pulse blur-sm opacity-80" />
        <div className="absolute bottom-1/3 right-1/3 w-3 h-3 bg-red-400 rounded-full animate-pulse blur-sm opacity-70" />
        
        {/* Floating Coffee Cup */}
        <div className="absolute top-1/3 right-1/4 animate-bounce">
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-red-600 to-red-800 shadow-2xl relative">
            {/* Steam effects */}
            <div className="absolute -top-2 left-1/2 transform -translate-x-1/2">
              <div className="w-1 h-1 bg-white rounded-full opacity-60 animate-steam-rise" style={{ animationDelay: '0s' }} />
              <div className="w-1 h-1 bg-white rounded-full opacity-40 animate-steam-rise ml-1" style={{ animationDelay: '0.5s' }} />
              <div className="w-1 h-1 bg-white rounded-full opacity-50 animate-steam-rise ml-0.5" style={{ animationDelay: '1s' }} />
            </div>
          </div>
        </div>
        
        {/* Main Content */}
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-4">
          <h1 className="text-6xl md:text-8xl font-bold mb-4 tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-black via-gray-800 to-white drop-shadow-2xl">
            MARRAKECH
          </h1>
          <p className="text-xl md:text-2xl mb-8 font-light italic opacity-90 luxury-text-shadow">
            Coffee. Comfort. Culture.
          </p>
          {/* Arabic calligraphy */}
          <div dir="rtl" lang="ar" className="text-3xl md:text-4xl text-red-200 mb-6 font-medium luxury-text-shadow">
            القهوة والراحة والثقافة
          </div>
          <Button
            onClick={() => scrollToSection('experience')}
            className="px-8 py-4 bg-gradient-to-r from-red-700 to-red-600 text-white font-semibold rounded-full shadow-2xl hover:from-red-600 hover:to-red-500 transform hover:scale-105 transition-all duration-300 luxury-glow"
          >
            Enter Experience
          </Button>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 bg-black">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-6xl font-bold text-center mb-16 text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-red-600">
            The Experience
          </h2>
          
          <div className="flex overflow-x-auto space-x-8 pb-8 scrollbar-hide">
            {/* Latte Art Experience */}
            <div className="min-w-80 h-96 bg-gradient-to-br from-red-900 to-black rounded-lg shadow-2xl overflow-hidden transform hover:scale-105 transition-all duration-300 relative luxury-glow">
              <div 
                className="absolute inset-0 bg-cover bg-center opacity-60"
                style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1559925393-8be0ec4767c8?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=600)' }}
              />
              <div className="relative z-10 p-8 h-full flex flex-col justify-end bg-gradient-to-t from-black/80 to-transparent">
                <h3 className="text-2xl font-bold text-white mb-4">Latte Art Mastery</h3>
                <p className="text-red-100">Masterfully crafted coffee art that tells a story of Moroccan heritage</p>
              </div>
            </div>
            
            {/* Premium Apartment Experience */}
            <div className="min-w-80 h-96 bg-gradient-to-br from-black to-red-900 rounded-lg shadow-2xl overflow-hidden transform hover:scale-105 transition-all duration-300 relative luxury-glow">
              <div 
                className="absolute inset-0 bg-cover bg-center opacity-60"
                style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=600)' }}
              />
              <div className="relative z-10 p-8 h-full flex flex-col justify-end bg-gradient-to-t from-black/80 to-transparent">
                <h3 className="text-2xl font-bold text-white mb-4">Premium Apartment Unlock</h3>
                <p className="text-red-100">Exclusive access to luxury Moroccan living spaces with authentic charm</p>
              </div>
            </div>
            
            {/* Cultural Heritage Experience */}
            <div className="min-w-80 h-96 bg-gradient-to-br from-red-800 to-red-900 rounded-lg shadow-2xl overflow-hidden transform hover:scale-105 transition-all duration-300 relative luxury-glow">
              <div 
                className="absolute inset-0 bg-cover bg-center opacity-50"
                style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1548048026-5a1a941d93d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=600)' }}
              />
              <div className="relative z-10 p-8 h-full flex flex-col justify-end bg-gradient-to-t from-black/80 to-transparent">
                <h3 className="text-2xl font-bold text-white mb-4">Arabic Calligraphy</h3>
                <p dir="rtl" lang="ar" className="text-4xl text-red-200 mb-4">الضيافة فن</p>
                <p className="text-red-100">Hospitality is an art - discover authentic Moroccan culture</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cafe Menu */}
      <section id="menu" className="py-20 bg-gradient-to-br from-red-900 to-black">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-6xl font-bold text-center mb-16 text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-red-600">
            Café Menu
          </h2>
          
          {/* Featured Brew */}
          <div className="mb-16 max-w-6xl mx-auto bg-gradient-to-r from-red-800 to-black rounded-lg shadow-2xl overflow-hidden transform hover:scale-105 transition-all duration-300 luxury-glow">
            <div className="grid md:grid-cols-2 gap-0">
              <div className="p-8 md:p-12 flex flex-col justify-center">
                <h3 className="text-3xl font-bold text-white mb-4">Featured Brew</h3>
                <h4 className="text-2xl font-semibold text-red-200 mb-4">Crimson Velvet Blend</h4>
                <p className="text-red-100 mb-6 text-lg leading-relaxed">A rich blend of Ethiopian and Moroccan beans, roasted to perfection with hints of dark chocolate and spices.</p>
                <span className="text-4xl font-bold text-white">$16</span>
              </div>
              <div 
                className="h-64 md:h-auto bg-cover bg-center"
                style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400)' }}
              />
            </div>
          </div>
          
          {/* Menu Items Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {menuItems.map((item, index) => (
              <div key={index} className="bg-gradient-to-br from-red-900 to-black rounded-lg shadow-2xl overflow-hidden transform hover:scale-105 transition-all duration-300">
                <div 
                  className="h-48 bg-cover bg-center"
                  style={{ backgroundImage: `url(${item.image})` }}
                />
                <div className="p-6">
                  <h4 className="text-xl font-bold text-white mb-2">{item.name}</h4>
                  <p className="text-red-100 mb-4 text-sm">{item.description}</p>
                  <span className="text-2xl font-bold text-red-300">{item.price}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Apartments Section */}
      <section id="apartments" className="py-20 bg-black">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-6xl font-bold text-center mb-16 text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-red-600">
            Luxury Apartments
          </h2>
          
          <div className="grid lg:grid-cols-2 xl:grid-cols-4 gap-8">
            {apartments.map((apt, index) => (
              <div key={index} className="bg-gradient-to-br from-red-900 to-black rounded-lg shadow-2xl overflow-hidden transform hover:scale-105 transition-all duration-300">
                <div 
                  className="h-64 bg-cover bg-center"
                  style={{ backgroundImage: `url(${apt.image})` }}
                />
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-white mb-4">{apt.name}</h3>
                  <p className="text-red-100 mb-4">{apt.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-red-300 font-semibold">From {apt.price}</span>
                    <Button 
                      onClick={() => scrollToSection('booking')}
                      className="bg-red-600 hover:bg-red-500 text-white px-4 py-2 rounded-full transition-colors duration-300"
                    >
                      Book Now
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Module */}
      <section id="booking" className="py-20 bg-gradient-to-br from-red-900 to-black">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-4xl md:text-6xl font-bold text-center mb-16 text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-red-600">
            Book Your Experience
          </h2>
          
          {/* Mode Toggle */}
          <div className="flex justify-center mb-8">
            <div className="bg-red-900 rounded-full p-1">
              <Button
                aria-pressed={bookingMode === "cafe"}
                onClick={() => setBookingMode('cafe')}
                className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                  bookingMode === 'cafe' 
                    ? 'bg-red-600 text-white shadow-lg' 
                    : 'bg-transparent text-red-200 hover:text-white hover:bg-red-700'
                }`}
              >
                Reserve Café Table
              </Button>
              <Button
                aria-pressed={bookingMode === "apartment"}
                onClick={() => setBookingMode('apartment')}
                className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                  bookingMode === 'apartment' 
                    ? 'bg-red-600 text-white shadow-lg' 
                    : 'bg-transparent text-red-200 hover:text-white hover:bg-red-700'
                }`}
              >
                Book Apartment
              </Button>
            </div>
          </div>

          {/* Booking Forms */}
          <div className="bg-gradient-to-br from-red-900 to-black rounded-lg shadow-2xl p-8">
            
            {/* Cafe Booking Form */}
            {bookingMode === 'cafe' && (
              <Form {...cafeForm}>
                <form aria-label="Café reservation" onSubmit={cafeForm.handleSubmit(onCafeSubmit)} className="space-y-6">
                  <div className="grid md:grid-cols-3 gap-6">
                    <FormField
                      control={cafeForm.control}
                      name="date"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-red-200 font-medium">Date</FormLabel>
                          <FormControl>
                            <Input
                              type="date"
                              min={today}
                              className="bg-black/30 border-red-600 text-white placeholder-red-300 focus:ring-red-500"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={cafeForm.control}
                      name="time"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-red-200 font-medium">Time</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger className="bg-black/30 border-red-600 text-white focus:ring-red-500">
                                <SelectValue placeholder="Select time" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="09:00">9:00 AM</SelectItem>
                              <SelectItem value="10:00">10:00 AM</SelectItem>
                              <SelectItem value="11:00">11:00 AM</SelectItem>
                              <SelectItem value="12:00">12:00 PM</SelectItem>
                              <SelectItem value="13:00">1:00 PM</SelectItem>
                              <SelectItem value="14:00">2:00 PM</SelectItem>
                              <SelectItem value="15:00">3:00 PM</SelectItem>
                              <SelectItem value="16:00">4:00 PM</SelectItem>
                              <SelectItem value="17:00">5:00 PM</SelectItem>
                              <SelectItem value="18:00">6:00 PM</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={cafeForm.control}
                      name="partySize"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-red-200 font-medium">Party Size</FormLabel>
                          <Select onValueChange={(value) => field.onChange(parseInt(value))} defaultValue={field.value?.toString()}>
                            <FormControl>
                              <SelectTrigger className="bg-black/30 border-amber-600 text-white focus:ring-amber-500">
                                <SelectValue placeholder="Select party size" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="1">1 person</SelectItem>
                              <SelectItem value="2">2 people</SelectItem>
                              <SelectItem value="3">3 people</SelectItem>
                              <SelectItem value="4">4 people</SelectItem>
                              <SelectItem value="5">5 people</SelectItem>
                              <SelectItem value="6">6+ people</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <FormField
                    control={cafeForm.control}
                    name="specialRequests"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-amber-200 font-medium">Special Requests</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Any dietary restrictions or special occasions?"
                            className="bg-black/30 border-amber-600 text-white placeholder-amber-300 focus:ring-amber-500"
                            rows={3}
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button
                    type="submit"
                    disabled={cafeReservationMutation.isPending}
                    className="w-full py-4 bg-gradient-to-r from-amber-600 to-red-600 text-white font-semibold rounded-lg shadow-lg hover:from-amber-500 hover:to-red-500 transform hover:scale-105 transition-all duration-300"
                  >
                    {cafeReservationMutation.isPending ? "Reserving..." : "Reserve Table"}
                  </Button>
                </form>
              </Form>
            )}

            {/* Apartment Booking Form */}
            {bookingMode === 'apartment' && (
              <Form {...apartmentForm}>
                <form aria-label="Apartment booking" onSubmit={apartmentForm.handleSubmit(onApartmentSubmit)} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <FormField
                      control={apartmentForm.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-amber-200 font-medium">Full Name</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Enter your full name"
                              className="bg-black/30 border-amber-600 text-white placeholder-amber-300 focus:ring-amber-500"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={apartmentForm.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-amber-200 font-medium">Email</FormLabel>
                          <FormControl>
                            <Input
                              type="email"
                              placeholder="Enter your email"
                              className="bg-black/30 border-amber-600 text-white placeholder-amber-300 focus:ring-amber-500"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={apartmentForm.control}
                      name="checkIn"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-amber-200 font-medium">Check-in Date</FormLabel>
                          <FormControl>
                            <Input
                              type="date"
                              min={today}
                              className="bg-black/30 border-amber-600 text-white focus:ring-amber-500"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={apartmentForm.control}
                      name="checkOut"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-amber-200 font-medium">Check-out Date</FormLabel>
                          <FormControl>
                            <Input
                              type="date"
                              min={today}
                              className="bg-black/30 border-amber-600 text-white focus:ring-amber-500"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={apartmentForm.control}
                      name="apartment"
                      render={({ field }) => (
                        <FormItem className="md:col-span-2">
                          <FormLabel className="text-amber-200 font-medium">Apartment Selection</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger className="bg-black/30 border-amber-600 text-white focus:ring-amber-500">
                                <SelectValue placeholder="Select apartment" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {apartments.map((apt) => (
                                <SelectItem key={apt.value} value={apt.value}>
                                  {apt.name} - {apt.price}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={apartmentForm.control}
                      name="guests"
                      render={({ field }) => (
                        <FormItem className="md:col-span-2">
                          <FormLabel className="text-amber-200 font-medium">Number of Guests</FormLabel>
                          <Select onValueChange={(value) => field.onChange(parseInt(value))} defaultValue={field.value?.toString()}>
                            <FormControl>
                              <SelectTrigger className="bg-black/30 border-amber-600 text-white focus:ring-amber-500">
                                <SelectValue placeholder="Select number of guests" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="1">1 guest</SelectItem>
                              <SelectItem value="2">2 guests</SelectItem>
                              <SelectItem value="3">3 guests</SelectItem>
                              <SelectItem value="4">4 guests</SelectItem>
                              <SelectItem value="5">5 guests</SelectItem>
                              <SelectItem value="6">6+ guests</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <FormField
                    control={apartmentForm.control}
                    name="specialRequirements"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-amber-200 font-medium">Special Requirements</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Any special requirements or preferences?"
                            className="bg-black/30 border-amber-600 text-white placeholder-amber-300 focus:ring-amber-500"
                            rows={3}
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button
                    type="submit"
                    disabled={apartmentBookingMutation.isPending}
                    className="w-full py-4 bg-gradient-to-r from-amber-600 to-red-600 text-white font-semibold rounded-lg shadow-lg hover:from-amber-500 hover:to-red-500 transform hover:scale-105 transition-all duration-300"
                  >
                    {apartmentBookingMutation.isPending ? "Booking..." : "Book Apartment"}
                  </Button>
                </form>
              </Form>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black py-16 border-t border-amber-900/30">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h3 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-red-300 mb-4">
              Marrakech Experience
            </h3>
            <p className="text-amber-200 mb-8 max-w-2xl mx-auto">
              Where traditional Moroccan hospitality meets modern luxury. 
              Experience the authentic flavors and culture of Marrakech in our carefully curated spaces.
            </p>
            <div dir="rtl" lang="ar" className="text-2xl text-amber-200 mb-6">
              مرحبا بكم في مراكش
            </div>
            <div className="flex justify-center space-x-8 text-amber-300">
              <a href="#" className="hover:text-white transition-colors duration-300">Contact</a>
              <a href="#" className="hover:text-white transition-colors duration-300">About</a>
              <a href="#" className="hover:text-white transition-colors duration-300">Gallery</a>
              <a href="#" className="hover:text-white transition-colors duration-300">Reviews</a>
            </div>
            <p className="text-amber-600 text-sm mt-8">
              © 2024 Marrakech Experience. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
