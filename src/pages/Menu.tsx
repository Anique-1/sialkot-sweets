import { useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import Navigation from '@/components/Navigation';
import FloatingElements from '@/components/FloatingElements';

// Import product images
import parathasImg from '@/assets/products/parathas.jpg';
import gulabJamunImg from '@/assets/products/gulab-jamun.jpg';
import barfiImg from '@/assets/products/barfi.jpg';
import jalebiImg from '@/assets/products/jalebi.jpg';
import orangeJuiceImg from '@/assets/products/orange-juice.jpg';
import burgerImg from '@/assets/products/burger.jpg';

interface MenuItem {
  id: string;
  name: string;
  price: string;
  category: string;
  description?: string;
  isSpecial?: boolean;
  image?: string;
}

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = [
    'All', 'Breakfast', 'Sweets', 'Fast Food', 'Juices', 'Pizza', 'Cakes', 'Snacks'
  ];

  const menuItems: MenuItem[] = [
    // Breakfast
    { id: '1', name: 'Sada Paratha', price: '0.100', category: 'Breakfast', image: parathasImg },
    { id: '2', name: 'Aaloo Paratha', price: '0.250', category: 'Breakfast', image: parathasImg },
    { id: '3', name: 'Cheese Paratha', price: '0.300', category: 'Breakfast', image: parathasImg },
    { id: '4', name: 'Egg Paratha', price: '0.300', category: 'Breakfast', image: parathasImg },
    { id: '5', name: 'Chicken Paratha', price: '0.400', category: 'Breakfast', image: parathasImg },
    { id: '6', name: 'Qeema Paratha', price: '0.400', category: 'Breakfast', image: parathasImg },
    
    // Traditional Sweets
    { id: '7', name: 'Gulab Jamun', price: '2.000', category: 'Sweets', description: 'Classic milk dumplings in rose syrup', image: gulabJamunImg },
    { id: '8', name: 'Barfi', price: '3.000', category: 'Sweets', description: 'Premium milk fudge with pistachios', image: barfiImg },
    { id: '9', name: 'Rasgulla', price: '2.500', category: 'Sweets', description: 'Soft cottage cheese balls in syrup', image: gulabJamunImg },
    { id: '10', name: 'Jalebi', price: '2.500', category: 'Sweets', description: 'Crispy spiral sweets in saffron syrup', isSpecial: true, image: jalebiImg },
    { id: '11', name: 'Kheer', price: '4.000', category: 'Sweets', description: 'Rich rice pudding with nuts', image: gulabJamunImg },
    
    // Fast Food
    { id: '12', name: 'Masala Burger', price: '5.000', category: 'Fast Food', image: burgerImg },
    { id: '13', name: 'Chicken Roll', price: '6.000', category: 'Fast Food', image: burgerImg },
    { id: '14', name: 'Seekh Kabab Roll', price: '7.000', category: 'Fast Food', image: burgerImg },
    { id: '15', name: 'French Fries', price: '3.000', category: 'Fast Food', image: burgerImg },
    
    // Juices & Drinks
    { id: '16', name: 'Orange Juice', price: '0.700', category: 'Juices', description: 'Fresh squeezed orange juice', image: orangeJuiceImg },
    { id: '17', name: 'Mango Shake', price: '0.800', category: 'Juices', description: 'Creamy mango shake', image: orangeJuiceImg },
    { id: '18', name: 'Lassi', price: '0.500', category: 'Juices', description: 'Traditional yogurt drink', image: orangeJuiceImg },
    { id: '19', name: 'Fresh Lime', price: '0.600', category: 'Juices', image: orangeJuiceImg },
    
    // Pizza
    { id: '20', name: 'Chicken Tikka Pizza', price: '8.000', category: 'Pizza', description: 'Spicy chicken tikka with cheese', image: burgerImg },
    { id: '21', name: 'Cheese Pizza', price: '6.000', category: 'Pizza', image: burgerImg },
    { id: '22', name: 'Veg Pizza', price: '7.000', category: 'Pizza', image: burgerImg },
    
    // Cakes & Pastries
    { id: '23', name: 'Chocolate Cake', price: '6.000', category: 'Cakes', description: 'Rich chocolate layer cake', image: barfiImg },
    { id: '24', name: 'Fruit Cake', price: '1.000', category: 'Cakes', image: barfiImg },
    { id: '25', name: 'Red Velvet Pastries', price: '0.800', category: 'Cakes', isSpecial: true, image: barfiImg },
    { id: '26', name: 'Fresh Cookies', price: '5.000', category: 'Cakes', description: 'Per kg - Assorted fresh cookies', image: barfiImg },
    
    // Snacks
    { id: '27', name: 'Samosa', price: '0.200', category: 'Snacks', description: 'Crispy triangle pastry with filling', image: parathasImg },
    { id: '28', name: 'Pakora', price: '0.300', category: 'Snacks', image: parathasImg },
    { id: '29', name: 'Spring Roll', price: '0.400', category: 'Snacks', image: parathasImg },
  ];

  const filteredItems = activeCategory === 'All' 
    ? menuItems 
    : menuItems.filter(item => item.category === activeCategory);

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
              Our Premium Menu
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Discover our exquisite collection of traditional sweets, artisanal baked goods, 
              and culinary delights crafted with the finest ingredients
            </p>
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((category) => (
              <button
                key={category}
                className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
                  activeCategory === category 
                    ? 'btn-luxury' 
                    : 'btn-glass hover:border-primary/50'
                }`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Menu Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item, index) => (
              <Card 
                key={item.id} 
                className="card-luxury group animate-fadeIn relative overflow-hidden"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {item.isSpecial && (
                  <Badge className="absolute top-4 right-4 bg-gradient-to-r from-luxury to-primary text-luxury-foreground z-10">
                    Special
                  </Badge>
                )}

                {/* Product Image */}
                {item.image && (
                  <div className="relative h-48 overflow-hidden">
                    <img 
                      src={item.image} 
                      alt={item.name}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  </div>
                )}
                
                <div className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="font-luxury text-xl font-semibold text-gradient group-hover:scale-105 transition-transform duration-300">
                      {item.name}
                    </h3>
                    <div className="text-right">
                      <span className="text-2xl font-bold text-primary">
                        {item.price}
                      </span>
                      <span className="text-sm text-muted-foreground ml-1">BD</span>
                    </div>
                  </div>
                  
                  {item.description && (
                    <p className="text-muted-foreground mb-4 text-sm">
                      {item.description}
                    </p>
                  )}
                  
                  <div className="flex justify-center">
                    <Badge variant="secondary" className="text-xs">
                      {item.category}
                    </Badge>
                  </div>
                </div>

                {/* Shimmer Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/5 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
              </Card>
            ))}
          </div>

          {/* Special Offers Section */}
          <div className="mt-20 text-center">
            <Card className="card-luxury max-w-2xl mx-auto animate-glow">
              <div className="p-8">
                <h3 className="font-luxury text-2xl font-bold text-gradient mb-4">
                  Daily Fresh Guarantee
                </h3>
                <p className="text-muted-foreground mb-6">
                  All our items are prepared fresh daily using traditional methods 
                  and premium ingredients. Experience authentic flavors that have 
                  been perfected over generations.
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  <Badge className="bg-primary/20 text-primary border-primary/30">
                    Fresh Daily
                  </Badge>
                  <Badge className="bg-accent/20 text-accent border-accent/30">
                    Premium Quality
                  </Badge>
                  <Badge className="bg-luxury/20 text-luxury border-luxury/30">
                    Traditional Recipes
                  </Badge>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Menu;