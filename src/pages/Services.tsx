import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { projectId, publicAnonKey } from '../utils/supabase/info';
import { ServiceCard } from '../components/ServiceCard';
import { useAuth } from '../contexts/AuthContext';
import { toast } from 'sonner@2.0.3';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../components/ui/dialog';
import { Calendar } from 'lucide-react';

export function Services() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedService, setSelectedService] = useState<any>(null);
  const [bookingForm, setBookingForm] = useState({
    carModel: '',
    date: '',
    notes: ''
  });
  const [isBooking, setIsBooking] = useState(false);
  const { user, accessToken } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-35830eb0/services`,
        {
          headers: { 'Authorization': `Bearer ${publicAnonKey}` }
        }
      );
      
      const data = await response.json();
      
      if (response.ok) {
        setServices(data.services);
      }
    } catch (error) {
      console.error('Error fetching services:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleBookService = (service: any) => {
    if (!user) {
      toast.error('Please login to book a service');
      navigate('/login');
      return;
    }
    setSelectedService(service);
  };

  const handleSubmitBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!accessToken || !selectedService) return;

    setIsBooking(true);

    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-35830eb0/bookings`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${accessToken}`
          },
          body: JSON.stringify({
            serviceId: selectedService.id,
            carModel: bookingForm.carModel,
            date: bookingForm.date,
            notes: bookingForm.notes
          })
        }
      );

      const data = await response.json();

      if (response.ok) {
        toast.success('Service booked successfully!');
        setSelectedService(null);
        setBookingForm({ carModel: '', date: '', notes: '' });
        navigate('/dashboard');
      } else {
        toast.error(data.error || 'Failed to book service');
      }
    } catch (error) {
      console.error('Error booking service:', error);
      toast.error('Failed to book service');
    } finally {
      setIsBooking(false);
    }
  };

  const minDate = new Date().toISOString().split('T')[0];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl mb-4">Garage Services</h1>
          <p className="text-xl text-gray-600">
            Professional maintenance and repair services for your vehicle
          </p>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((service: any) => (
              <ServiceCard
                key={service.id}
                service={service}
                onBook={() => handleBookService(service)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Booking Dialog */}
      <Dialog open={!!selectedService} onOpenChange={() => setSelectedService(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Book Service: {selectedService?.name}</DialogTitle>
          </DialogHeader>

          <form onSubmit={handleSubmitBooking} className="space-y-4">
            <div>
              <label className="block text-sm mb-2">Your Car Model</label>
              <input
                type="text"
                required
                placeholder="e.g., Tesla Model 3, BMW M4"
                value={bookingForm.carModel}
                onChange={(e) => setBookingForm({ ...bookingForm, carModel: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm mb-2">Preferred Date</label>
              <input
                type="date"
                required
                min={minDate}
                value={bookingForm.date}
                onChange={(e) => setBookingForm({ ...bookingForm, date: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm mb-2">Additional Notes (Optional)</label>
              <textarea
                rows={3}
                placeholder="Any specific concerns or requests..."
                value={bookingForm.notes}
                onChange={(e) => setBookingForm({ ...bookingForm, notes: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="flex items-center justify-between pt-4 border-t">
              <div>
                <div className="text-sm text-gray-600">Service Price</div>
                <div className="text-2xl text-blue-600">${selectedService?.price}</div>
              </div>
              <div className="text-right">
                <div className="text-sm text-gray-600">Estimated Time</div>
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4 text-gray-500" />
                  <span>{selectedService?.estimatedTime}</span>
                </div>
              </div>
            </div>

            <div className="flex gap-3 pt-4">
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isBooking}
                className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50"
              >
                {isBooking ? 'Booking...' : 'Confirm Booking'}
              </button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
