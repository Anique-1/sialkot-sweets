import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Award, Clock, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import Navigation from '@/components/Navigation';
import FloatingElements from '@/components/FloatingElements';
import storefrontHero from '@/assets/tiktok_video_s3FWx.jpeg';

const Home = () => {
  const [counters, setCounters] = useState({ years: 0, customers: 0, items: 0 });

  useEffect(() => {
    const animateCounters = () => {
      const duration = 2000;
      const steps = 60;
      const interval = duration / steps;
      
      let step = 0;
      const timer = setInterval(() => {
        step++;
        const progress = step / steps;
        
        setCounters({
          years: Math.floor(progress * 1),
          customers: Math.floor(progress * 10000),
          items: Math.floor(progress * 50),
        });
        
        if (step >= steps) clearInterval(timer);
      }, interval);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          animateCounters();
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );

    const statsSection = document.getElementById('stats');
    if (statsSection) observer.observe(statsSection);

    return () => observer.disconnect();
  }, []);

  const services = [
    {
      icon: <Star className="h-8 w-8" />,
      title: "Premium Sweets",
      description: "Traditional Pakistani sweets made with finest ingredients"
    },
    {
      icon: <Award className="h-8 w-8" />,
      title: "Fresh Bakery",
      description: "Daily fresh bread, cakes, and pastries baked to perfection"
    },
    {
      icon: <Clock className="h-8 w-8" />,
      title: "Fast Service",
      description: "Quick service without compromising on quality"
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "Family Recipes",
      description: "Time-honored recipes passed down through generations"
    }
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      <FloatingElements />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image with Parallax */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat transform scale-105"
          style={{ 
            backgroundImage: `url(${storefrontHero})`,
            backgroundAttachment: 'fixed'
          }}
        />
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/60 to-black/40" />
        
        {/* Red Carpet Animation */}
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-luxury/60 to-transparent animate-fadeIn" 
             style={{ animationDelay: '1s' }} />

        {/* Hero Content */}
        <div className="relative z-20 text-center px-4 max-w-4xl mx-auto">
          <div className="glass-dark p-8 md:p-12 rounded-2xl animate-scale-in">
            <h1 className="font-luxury text-4xl md:text-6xl lg:text-7xl font-bold mb-6">
              <span className="text-gradient">Sialkot Sweets</span>
              <br />
              <span className="text-foreground">& Bakers</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Experience the finest traditional sweets and artisanal baked goods. 
              Where heritage meets premium quality since 2024.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button asChild className="btn-luxury text-lg px-8 py-4">
                <Link to="/menu">
                  Explore Our Menu
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              
              <Button asChild variant="outline" className="btn-glass text-lg px-8 py-4">
                <Link to="/contact">Visit Our Store</Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Floating Golden Particles */}
        <div className="absolute inset-0 pointer-events-none">
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-primary/40 rounded-full animate-float"
              style={{
                left: `${10 + i * 10}%`,
                top: `${20 + (i % 3) * 20}%`,
                animationDelay: `${i * 0.5}s`,
                animationDuration: '4s'
              }}
            />
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section id="stats" className="py-20 relative">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-5xl font-bold text-gradient mb-2">
                {counters.years}+
              </div>
              <p className="text-muted-foreground">Years of Excellence</p>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-gradient mb-2">
                {counters.customers.toLocaleString()}+
              </div>
              <p className="text-muted-foreground">Happy Customers</p>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-gradient mb-2">
                {counters.items}+
              </div>
              <p className="text-muted-foreground">Fresh Items Daily</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-luxury text-4xl md:text-5xl font-bold text-gradient mb-4">
              Our Specialties
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Discover the artistry behind our premium confections and baked goods
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="card-luxury text-center group animate-fadeIn"
                    style={{ animationDelay: `${index * 0.2}s` }}>
                <div className="text-primary mb-4 flex justify-center group-hover:animate-glow">
                  {service.icon}
                </div>
                <h3 className="font-luxury text-xl font-semibold mb-3 text-gradient">
                  {service.title}
                </h3>
                <p className="text-muted-foreground">
                  {service.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-accent/10" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <h2 className="font-luxury text-4xl md:text-5xl font-bold mb-6">
              <span className="text-gradient">Ready to Indulge</span>
              <br />
              <span className="text-foreground">in Premium Flavors?</span>
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Visit our store and experience the warmth of traditional hospitality
            </p>
            <Button asChild className="btn-luxury text-lg px-8 py-4 animate-glow">
              <Link to="/contact">
                Find Our Location
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;