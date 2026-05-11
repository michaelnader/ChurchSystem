import { Church, Heart, Users, Calendar } from "lucide-react";
import { Card } from "./ui/card";

export function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center">
              <Church className="w-5 h-5 text-white" />
            </div>
            <div className="h-px w-12 bg-amber-400"></div>
          </div>
          <h1 className="text-4xl text-slate-800 mb-4">
            About Our Reservation System
          </h1>
          <p className="text-slate-600 max-w-2xl mx-auto text-lg">
            A simple and spiritual way to manage church spaces for our community.
          </p>
        </div>

        {/* Mission */}
        <Card className="p-10 mb-12 bg-gradient-to-br from-amber-50 to-blue-50 rounded-2xl border-amber-100 shadow-sm">
          <div className="text-center">
            <h2 className="text-2xl text-slate-800 mb-4">Our Mission</h2>
            <p className="text-slate-700 text-lg leading-relaxed max-w-3xl mx-auto">
              To provide our church family with easy access to gathering spaces, fostering 
              community, fellowship, and spiritual growth through seamless room reservations.
            </p>
          </div>
        </Card>

        {/* Values */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <Card className="p-8 bg-white rounded-2xl shadow-sm hover:shadow-lg transition-all border-amber-100">
            <div className="w-14 h-14 bg-gradient-to-br from-amber-100 to-amber-200 rounded-xl flex items-center justify-center mb-6">
              <Heart className="w-7 h-7 text-amber-600" />
            </div>
            <h3 className="text-xl text-slate-800 mb-3">Community First</h3>
            <p className="text-slate-600 leading-relaxed">
              We prioritize the needs of our church community, ensuring everyone has 
              equal access to our facilities for worship, fellowship, and service.
            </p>
          </Card>

          <Card className="p-8 bg-white rounded-2xl shadow-sm hover:shadow-lg transition-all border-amber-100">
            <div className="w-14 h-14 bg-gradient-to-br from-blue-100 to-blue-200 rounded-xl flex items-center justify-center mb-6">
              <Users className="w-7 h-7 text-blue-600" />
            </div>
            <h3 className="text-xl text-slate-800 mb-3">Accessibility</h3>
            <p className="text-slate-600 leading-relaxed">
              Our user-friendly system makes it simple for staff and members to reserve 
              rooms, check availability, and manage their bookings effortlessly.
            </p>
          </Card>

          <Card className="p-8 bg-white rounded-2xl shadow-sm hover:shadow-lg transition-all border-amber-100">
            <div className="w-14 h-14 bg-gradient-to-br from-emerald-100 to-emerald-200 rounded-xl flex items-center justify-center mb-6">
              <Calendar className="w-7 h-7 text-emerald-600" />
            </div>
            <h3 className="text-xl text-slate-800 mb-3">Organization</h3>
            <p className="text-slate-600 leading-relaxed">
              Keep track of all events, meetings, and gatherings in one place, helping 
              prevent conflicts and maximize the use of our church spaces.
            </p>
          </Card>

          <Card className="p-8 bg-white rounded-2xl shadow-sm hover:shadow-lg transition-all border-amber-100">
            <div className="w-14 h-14 bg-gradient-to-br from-purple-100 to-purple-200 rounded-xl flex items-center justify-center mb-6">
              <Church className="w-7 h-7 text-purple-600" />
            </div>
            <h3 className="text-xl text-slate-800 mb-3">Sacred Spaces</h3>
            <p className="text-slate-600 leading-relaxed">
              We honor the sacred nature of our facilities by ensuring they are used 
              purposefully and maintained with care and respect.
            </p>
          </Card>
        </div>

        {/* How It Works */}
        <div className="bg-white rounded-2xl shadow-sm border border-amber-100 p-10">
          <h2 className="text-2xl text-slate-800 mb-8 text-center">How It Works</h2>
          
          <div className="space-y-8">
            <div className="flex gap-6">
              <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center text-white">
                1
              </div>
              <div>
                <h3 className="text-lg text-slate-800 mb-2">Choose Your Date & Time</h3>
                <p className="text-slate-600">
                  Select when you need the space using our easy calendar and time picker.
                </p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center text-white">
                2
              </div>
              <div>
                <h3 className="text-lg text-slate-800 mb-2">View Available Rooms</h3>
                <p className="text-slate-600">
                  Browse all available spaces with details about capacity and features.
                </p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-full flex items-center justify-center text-white">
                3
              </div>
              <div>
                <h3 className="text-lg text-slate-800 mb-2">Confirm Your Reservation</h3>
                <p className="text-slate-600">
                  Review your details and confirm your booking with a single click.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
