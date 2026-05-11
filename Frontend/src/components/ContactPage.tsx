import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Button } from "./ui/button";
import { Label } from "./ui/label";

export function ContactPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center">
              <Mail className="w-5 h-5 text-white" />
            </div>
            <div className="h-px w-12 bg-amber-400"></div>
          </div>
          <h1 className="text-4xl text-slate-800 mb-4">
            Contact Us
          </h1>
          <p className="text-slate-600 max-w-2xl mx-auto text-lg">
            Have questions about reservations? We're here to help.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div>
            <Card className="p-8 bg-white rounded-2xl shadow-lg border-amber-100">
              <h2 className="text-2xl text-slate-800 mb-6">Send us a Message</h2>
              
              <form className="space-y-6">
                <div>
                  <Label htmlFor="name" className="text-slate-700 mb-2 block">
                    Your Name
                  </Label>
                  <Input
                    id="name"
                    placeholder="John Doe"
                    className="rounded-xl border-slate-200 focus:border-amber-300"
                  />
                </div>

                <div>
                  <Label htmlFor="email" className="text-slate-700 mb-2 block">
                    Email Address
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="john@example.com"
                    className="rounded-xl border-slate-200 focus:border-amber-300"
                  />
                </div>

                <div>
                  <Label htmlFor="subject" className="text-slate-700 mb-2 block">
                    Subject
                  </Label>
                  <Input
                    id="subject"
                    placeholder="Reservation Question"
                    className="rounded-xl border-slate-200 focus:border-amber-300"
                  />
                </div>

                <div>
                  <Label htmlFor="message" className="text-slate-700 mb-2 block">
                    Message
                  </Label>
                  <Textarea
                    id="message"
                    placeholder="How can we help you?"
                    rows={5}
                    className="rounded-xl border-slate-200 focus:border-amber-300"
                  />
                </div>

                <Button className="w-full bg-amber-600 hover:bg-amber-700 text-white rounded-full h-12">
                  Send Message
                </Button>
              </form>
            </Card>
          </div>

          {/* Contact Information */}
          <div className="space-y-6">
            <Card className="p-6 bg-white rounded-2xl shadow-sm border-amber-100">
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-blue-200 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-lg text-slate-800 mb-1">Email</h3>
                  <p className="text-slate-600">reservations@gracechapel.org</p>
                  <p className="text-slate-600">info@gracechapel.org</p>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-white rounded-2xl shadow-sm border-amber-100">
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-emerald-100 to-emerald-200 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-emerald-600" />
                </div>
                <div>
                  <h3 className="text-lg text-slate-800 mb-1">Phone</h3>
                  <p className="text-slate-600">(555) 123-4567</p>
                  <p className="text-sm text-slate-500 mt-1">Monday - Friday, 9am - 5pm</p>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-white rounded-2xl shadow-sm border-amber-100">
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-amber-100 to-amber-200 rounded-xl flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-amber-600" />
                </div>
                <div>
                  <h3 className="text-lg text-slate-800 mb-1">Address</h3>
                  <p className="text-slate-600">123 Faith Street</p>
                  <p className="text-slate-600">Springfield, ST 12345</p>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-white rounded-2xl shadow-sm border-amber-100">
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-100 to-purple-200 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <h3 className="text-lg text-slate-800 mb-1">Office Hours</h3>
                  <p className="text-slate-600">Monday - Friday: 9:00 AM - 5:00 PM</p>
                  <p className="text-slate-600">Saturday: 10:00 AM - 2:00 PM</p>
                  <p className="text-slate-600">Sunday: Closed</p>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-gradient-to-br from-amber-50 to-blue-50 rounded-2xl border-amber-100">
              <p className="text-slate-700 text-sm leading-relaxed">
                <strong>Need immediate assistance?</strong> For urgent matters or same-day 
                reservations, please call our office directly during business hours.
              </p>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
