import { Facebook, Instagram, Twitter, MapPin, Phone, Mail, Clock } from "lucide-react";

export default function Footer() {
  return (
    <footer id="contact" className="bg-black pt-24 pb-12 border-t border-white/10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand */}
          <div>
            <a href="#" className="text-3xl font-serif font-bold text-white tracking-tighter mb-6 block">
              CRIMSON <span className="text-secondary">&</span> GOLD
            </a>
            <p className="text-gray-400 leading-relaxed mb-6">
              Elevating the dining experience with passion, creativity, and the finest ingredients. Join us for a meal you won't forget.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-primary hover:text-white transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-primary hover:text-white transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-primary hover:text-white transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold text-white uppercase tracking-widest mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-gray-400">
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-1" />
                <span>123 Culinary Avenue,<br />Gourmet District, NY 10012</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <span>reservations@crimsongold.com</span>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="text-lg font-bold text-white uppercase tracking-widest mb-6">Opening Hours</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-gray-400">
                <Clock className="w-5 h-5 text-primary shrink-0 mt-1" />
                <div>
                  <span className="block text-white font-medium">Mon - Thu</span>
                  <span>5:00 PM - 10:00 PM</span>
                </div>
              </li>
              <li className="flex items-start gap-3 text-gray-400 pl-8">
                <div>
                  <span className="block text-white font-medium">Fri - Sat</span>
                  <span>5:00 PM - 11:00 PM</span>
                </div>
              </li>
              <li className="flex items-start gap-3 text-gray-400 pl-8">
                <div>
                  <span className="block text-white font-medium">Sun</span>
                  <span>4:00 PM - 9:30 PM</span>
                </div>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-bold text-white uppercase tracking-widest mb-6">Newsletter</h3>
            <p className="text-gray-400 mb-4">Subscribe for latest updates and exclusive offers.</p>
            <form className="flex gap-2">
              <input 
                type="email" 
                placeholder="Your email" 
                className="bg-white/5 border border-white/10 px-4 py-2 text-white w-full focus:outline-none focus:border-primary transition-colors"
              />
              <button className="bg-primary text-white px-4 py-2 hover:bg-primary/90 transition-colors">
                OK
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} Crimson & Gold. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
