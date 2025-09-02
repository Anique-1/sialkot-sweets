import { MapPin, Phone, Clock, Facebook, Instagram, Mail } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Navigation from '@/components/Navigation';
import FloatingElements from '@/components/FloatingElements';

const Contact = () => {
  const contactInfo = [
    {
      icon: <MapPin className="h-6 w-6" />,
      title: 'Our Location',
      details: [
        'Shop No. 288, Road No. 7, Block 302',
        'Manama Center, Kingdom of Bahrain'
      ],
      action: 'Get Directions'
    },
    {
      icon: <Phone className="h-6 w-6" />,
      title: 'Phone Numbers',
      details: [
        '+92 335 4991578',
        '+973 1366 6717'
      ],
      action: 'Call Now'
    },
    {
      icon: <Clock className="h-6 w-6" />,
      title: 'Business Hours',
      details: [
        'Monday - Saturday: 7:00 AM - 11:00 PM',
        'Sunday: 8:00 AM - 10:00 PM'
      ],
      action: 'View Schedule'
    }
  ];

  const socialLinks = [
    {
      name: 'Facebook',
      icon: <Facebook className="h-5 w-5" />,
      url: '#',
      color: 'hover:text-blue-500'
    },
    {
      name: 'Instagram',
      icon: <Instagram className="h-5 w-5" />,
      url: '#',
      color: 'hover:text-pink-500'
    },
    {
      name: 'Email',
      icon: <Mail className="h-5 w-5" />,
      url: 'mailto:info@sialkotsweets.com',
      color: 'hover:text-primary'
    }
  ];

  const businessHours = [
    { day: 'Monday', hours: '7:00 AM - 11:00 PM' },
    { day: 'Tuesday', hours: '7:00 AM - 11:00 PM' },
    { day: 'Wednesday', hours: '7:00 AM - 11:00 PM' },
    { day: 'Thursday', hours: '7:00 AM - 11:00 PM' },
    { day: 'Friday', hours: '7:00 AM - 11:00 PM' },
    { day: 'Saturday', hours: '7:00 AM - 11:00 PM' },
    { day: 'Sunday', hours: '8:00 AM - 10:00 PM' }
  ];

  return (
    <div className="min-h-screen pt-20">
      <Navigation />
      <FloatingElements />
      
      {/* Hero Section */}
      <section className="py-20 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/5" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16 animate-fadeIn">
            <h1 className="font-luxury text-4xl md:text-6xl font-bold text-gradient mb-6">
              Visit Our Store
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              We're conveniently located in the heart of Manama. 
              Come experience our warm hospitality and premium confections
            </p>
          </div>

          {/* Contact Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {contactInfo.map((info, index) => (
              <Card 
                key={index} 
                className="card-luxury text-center group animate-fadeIn"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="p-8">
                  <div className="text-primary mb-4 flex justify-center group-hover:animate-glow">
                    {info.icon}
                  </div>
                  <h3 className="font-luxury text-xl font-semibold mb-4 text-gradient">
                    {info.title}
                  </h3>
                  <div className="space-y-2 mb-6">
                    {info.details.map((detail, i) => (
                      <p key={i} className="text-muted-foreground">
                        {detail}
                      </p>
                    ))}
                  </div>
                  <Button className="btn-glass w-full">
                    {info.action}
                  </Button>
                </div>
              </Card>
            ))}
          </div>

          {/* Detailed Information */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Business Hours */}
            <Card className="card-luxury animate-fadeIn" style={{ animationDelay: '0.6s' }}>
              <div className="p-8">
                <h3 className="font-luxury text-2xl font-bold text-gradient mb-6 flex items-center">
                  <Clock className="h-6 w-6 mr-3" />
                  Opening Hours
                </h3>
                <div className="space-y-4">
                  {businessHours.map((schedule, index) => (
                    <div key={index} className="flex justify-between items-center py-2 border-b border-border/50 last:border-0">
                      <span className="font-medium">{schedule.day}</span>
                      <span className="text-muted-foreground">{schedule.hours}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-6 p-4 glass rounded-lg">
                  <p className="text-sm text-muted-foreground text-center">
                    Extended hours during special occasions and festivals
                  </p>
                </div>
              </div>
            </Card>

            {/* Contact & Social */}
            <Card className="card-luxury animate-fadeIn" style={{ animationDelay: '0.8s' }}>
              <div className="p-8">
                <h3 className="font-luxury text-2xl font-bold text-gradient mb-6">
                  Get In Touch
                </h3>
                
                <div className="space-y-6">
                  <div>
                    <h4 className="font-semibold mb-3">Contact Information</h4>
                    <div className="space-y-2">
                      <div className="flex items-center space-x-3">
                        <Phone className="h-4 w-4 text-primary" />
                        <span className="text-muted-foreground">+92 335 4991578</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Phone className="h-4 w-4 text-primary" />
                        <span className="text-muted-foreground">+973 1366 6717</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Mail className="h-4 w-4 text-primary" />
                        <span className="text-muted-foreground">info@sialkotsweets.com</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-3">Follow Us</h4>
<div className="flex flex-row gap-3 items-center justify-start">
  {socialLinks.map((social, index) => (
    <Button
      key={index}
      variant="outline"
      size="sm"
      className={`btn-glass ${social.color} transition-colors duration-300 w-auto justify-center`}
      asChild
    >
      <a href={social.url} target="_blank" rel="noopener noreferrer" className="flex items-center">
        {social.icon}
        <span className="ml-2 hidden xs:inline">{social.name}</span>
      </a>
    </Button>
  ))}
</div>
                  </div>

                  <div className="mt-8 p-4 glass rounded-lg">
                    <h4 className="font-semibold mb-2 text-gradient">Special Note</h4>
                    <p className="text-sm text-muted-foreground">
                      We welcome customers from all backgrounds and are proud to serve 
                      the diverse community of Bahrain with authentic Pakistani sweets 
                      and baked goods.
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Call to Action */}
          <div className="mt-16 text-center">
            <Card className="card-luxury max-w-2xl mx-auto animate-glow">
              <div className="p-8">
                <h3 className="font-luxury text-2xl font-bold text-gradient mb-4">
                  Ready for a Sweet Experience?
                </h3>
                <p className="text-muted-foreground mb-6">
                  Visit us today and discover why we're Bahrain's favorite destination 
                  for premium Pakistani sweets and fresh baked goods.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button className="btn-luxury">
                    <MapPin className="h-4 w-4 mr-2" />
                    Get Directions
                  </Button>
                  <Button className="btn-glass">
                    <Phone className="h-4 w-4 mr-2" />
                    Call Now
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
