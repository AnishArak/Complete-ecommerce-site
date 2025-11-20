import React from 'react';
import { Card, CardContent } from '../components/ui/card';
import { Award, Users, ShieldCheck, Heart, Wrench, TrendingUp } from 'lucide-react';

export const About: React.FC = () => {
  const stats = [
    { label: 'Years in Business', value: '15+', icon: Award },
    { label: 'Happy Customers', value: '10,000+', icon: Users },
    { label: 'Cars Sold', value: '25,000+', icon: TrendingUp },
    { label: 'Service Centers', value: '50+', icon: Wrench },
  ];

  const values = [
    {
      icon: ShieldCheck,
      title: 'Quality Assurance',
      description: 'Every vehicle undergoes rigorous 200-point inspection to ensure top quality and reliability.',
    },
    {
      icon: Heart,
      title: 'Customer First',
      description: 'We prioritize customer satisfaction with transparent pricing and exceptional after-sales service.',
    },
    {
      icon: Award,
      title: 'Industry Leader',
      description: '15 years of excellence in automotive sales and service, trusted by thousands of families.',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl mb-4">About CarZone</h1>
          <p className="text-xl max-w-2xl mx-auto">
            Your trusted partner in finding the perfect vehicle and maintaining it for years to come.
          </p>
        </div>
      </div>

      {/* Stats Section */}
      <div className="container mx-auto px-4 -mt-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <Card key={stat.label} className="text-center">
                <CardContent className="p-6">
                  <Icon className="w-8 h-8 mx-auto mb-3 text-blue-600" />
                  <div className="text-3xl mb-1">{stat.value}</div>
                  <div className="text-gray-600">{stat.label}</div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Our Story */}
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl text-center mb-8">Our Story</h2>
          <div className="space-y-4 text-gray-700">
            <p>
              Founded in 2010, CarZone started with a simple mission: to make car buying and ownership
              easier, more transparent, and more enjoyable for everyone. What began as a small family-owned
              dealership has grown into one of the region's most trusted automotive brands.
            </p>
            <p>
              Over the past 15 years, we've helped over 10,000 families find their perfect vehicle,
              from reliable daily drivers to luxury dream cars. Our commitment to quality, transparency,
              and customer service has earned us numerous industry awards and, more importantly, the
              trust of our community.
            </p>
            <p>
              Today, CarZone operates 50+ service centers, offering not just vehicle sales but comprehensive
              automotive care including maintenance, repairs, and customization. Our team of certified
              technicians and sales professionals are passionate about cars and dedicated to providing
              exceptional service at every touchpoint.
            </p>
          </div>
        </div>
      </div>

      {/* Our Values */}
      <div className="bg-white py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl text-center mb-12">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {values.map((value) => {
              const Icon = value.icon;
              return (
                <div key={value.title} className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
                    <Icon className="w-8 h-8 text-blue-600" />
                  </div>
                  <h3 className="text-xl mb-2">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Mission Statement */}
      <div className="container mx-auto px-4 py-16">
        <Card className="max-w-4xl mx-auto bg-gradient-to-r from-blue-50 to-blue-100 border-blue-200">
          <CardContent className="p-8 md:p-12">
            <h2 className="text-3xl text-center mb-6">Our Mission</h2>
            <p className="text-lg text-gray-700 text-center">
              To provide the highest quality vehicles and automotive services while building lasting
              relationships with our customers through integrity, transparency, and exceptional care.
              We believe that buying a car should be an exciting and stress-free experience, and we're
              committed to making that a reality for every customer who walks through our doors.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
