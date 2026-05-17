import React, { useState } from 'react';
import { 
  Phone, 
  MessageCircle, 
  MapPin, 
  Home, 
  Image as ImageIcon, 
  ShieldCheck, 
  Clock, 
  CheckCircle,
  Filter,
  Map,
  ChevronDown,
  ChevronUp,
  Mail
} from 'lucide-react';
import { propertyData } from './data/properties';

const FaqItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border border-slate-200 rounded-xl mb-4 bg-white overflow-hidden transition-all duration-300 shadow-sm hover:border-emerald-200">
      <button 
        onClick={() => setIsOpen(!isOpen)} 
        className="w-full flex justify-between items-center p-5 text-left focus:outline-none"
      >
        <span className="font-bold text-slate-800 text-lg md:text-xl pr-4">{question}</span>
        {isOpen ? <ChevronUp className="h-6 w-6 text-[#047857] shrink-0" /> : <ChevronDown className="h-6 w-6 text-slate-400 shrink-0" />}
      </button>
      <div 
        className={`transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
      >
        <div className="p-5 pt-0 text-slate-600 leading-relaxed border-t border-slate-50 mt-2">
          {answer}
        </div>
      </div>
    </div>
  );
};

export default function KaruMararabaHomes() {
  const [filterType, setFilterType] = useState('All');
  const [filterLocation, setFilterLocation] = useState('All');

  const filteredProperties = propertyData.filter(property => {
    const matchType = filterType === 'All' || property.type === filterType;
    const matchLocation = filterLocation === 'All' || property.location === filterLocation;
    return matchType && matchLocation;
  });

  const handleWhatsAppClick = (property) => {
    const phoneNumber = "2347063925919";
    const message = property 
      ? `Hello Nazifi Tech, I am highly interested in inspecting the ${property.title} at ${property.location} listed for ${property.price}. Please send me the inner pictures and video tour.`
      : `Hello Nazifi Tech, I am looking for a property in the Karu-Mararaba axis. Can you assist me?`;
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const faqs = [
    {
      question: "Are there any hidden viewing or inspection fees?",
      answer: "Absolutely not. We do not charge 'form fees' or hidden inspection fees. You only pay the standard, transparent agency commission when you have successfully secured and paid for the property."
    },
    {
      question: "How do I know these properties are legitimate?",
      answer: "Every single property listed on our platform is physically inspected by our NYSC verification team. We personally verify the 'Local Government Papers' and 'Change of Ownership' documents with landlords and primary caretakers before we ever list them here to protect you from scams."
    },
    {
      question: "How much is your agency percentage?",
      answer: "For rentals, the standard is a 10% agency fee and a 10% legal/caution fee. For land and house sales, it is a 5% commission from the total sale price. Everything is discussed transparently upfront."
    },
    {
      question: "Can I inspect the property on weekends?",
      answer: "Yes! Once you request the media on WhatsApp and confirm you like what you see, we can schedule a physical inspection on a day and time that works best for you, including weekends."
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 relative pb-16 md:pb-0">
      
      {/* Floating WhatsApp Button */}
      <button 
        onClick={() => handleWhatsAppClick(null)}
        className="fixed bottom-6 right-6 z-[100] bg-[#25D366] hover:bg-[#1ebd5a] text-white p-4 rounded-full shadow-2xl flex items-center justify-center transition-transform hover:scale-110 group animate-bounce-slow"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="h-8 w-8" />
        <span className="absolute right-full mr-4 bg-slate-900 text-white text-xs font-bold px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          Chat with us!
        </span>
      </button>

      {/* Header Section */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex flex-col justify-center">
              <div className="flex items-center gap-2">
                <Home className="text-[#047857] h-6 w-6" />
                <h1 className="text-xl md:text-2xl font-bold text-[#047857] tracking-tight">
                  Karu-Mararaba Homes
                </h1>
              </div>
              <span className="text-[10px] md:text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full w-fit mt-1 border border-emerald-100 shadow-sm">
                NYSC Verified Agent Portal
              </span>
            </div>
            
            <div className="flex items-center gap-3">
              <button 
                onClick={() => handleWhatsAppClick(null)}
                className="p-2.5 rounded-full bg-emerald-50 text-[#047857] hover:bg-emerald-100 transition-colors"
                aria-label="Contact on WhatsApp"
              >
                <MessageCircle className="h-5 w-5" />
              </button>
              <a 
                href="tel:+2347063925919" 
                className="hidden md:flex items-center gap-2 bg-[#047857] hover:bg-emerald-800 text-white px-5 py-2.5 rounded-full font-medium transition-all shadow-sm hover:shadow-md"
              >
                <Phone className="h-4 w-4" />
                <span>Call Agent</span>
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative bg-[#047857] bg-gradient-to-br from-[#047857] to-emerald-900 pt-16 pb-28 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
            Escape FCT Rent. Find Affordable Homes Near Abuja <span className="text-[#F59E0B]">Without Traditional Agent Fees.</span>
          </h2>
          <p className="text-emerald-100 text-lg md:text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
            Direct listings, verified inspections, and fast WhatsApp responses. Exclusively curated for smart professionals.
          </p>
        </div>
      </section>

      {/* Search & Filters */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-20">
        <div className="bg-white rounded-2xl shadow-xl p-4 md:p-6 border border-slate-100 flex flex-col md:flex-row gap-4 items-center">
          <div className="w-full md:w-1/2 flex flex-col">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-1">
              <Filter className="h-3 w-3"/> Property Type
            </label>
            <select 
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 text-slate-800 rounded-xl px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-[#047857] focus:border-transparent font-medium cursor-pointer"
            >
              <option value="All">All Properties</option>
              <option value="For Rent">For Rent</option>
              <option value="For Sale">For Sale</option>
            </select>
          </div>
          <div className="w-full md:w-1/2 flex flex-col">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-1">
              <Map className="h-3 w-3"/> Location
            </label>
            <select 
              value={filterLocation}
              onChange={(e) => setFilterLocation(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 text-slate-800 rounded-xl px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-[#047857] focus:border-transparent font-medium cursor-pointer"
            >
              <option value="All">All Locations</option>
              <option value="Abacha Road">Abacha Road</option>
              <option value="Karu Site">Karu Site</option>
              <option value="Kabayi">Kabayi</option>
              <option value="One Man Village">One Man Village</option>
            </select>
          </div>
        </div>
      </section>

      {/* Property Grid Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h3 className="text-2xl md:text-3xl font-bold text-slate-900 mb-2">Verified Listings</h3>
            <p className="text-slate-500">Showing {filteredProperties.length} secure properties in our network</p>
          </div>
        </div>

        {filteredProperties.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center shadow-sm">
            <ImageIcon className="h-16 w-16 text-slate-300 mx-auto mb-4" />
            <h4 className="text-xl font-bold text-slate-800 mb-2">No properties found</h4>
            <p className="text-slate-500">Try adjusting your filters to see more listings.</p>
            <button 
              onClick={() => {setFilterType('All'); setFilterLocation('All');}}
              className="mt-6 text-[#047857] font-bold hover:text-emerald-800 bg-emerald-50 px-6 py-2.5 rounded-full transition-colors"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProperties.map((property) => (
              <div 
                key={property.id} 
                className={`bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col group ${property.status === 'rented' ? 'opacity-70 grayscale-[30%]' : ''}`}
              >
                {/* Property Media Section */}
                <div className="relative h-60 bg-slate-200 w-full overflow-hidden">
                  {property.imageUrl ? (
                    <img 
                      src={property.imageUrl} 
                      alt={property.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                    />
                  ) : (
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-400 bg-slate-100">
                      <ImageIcon className="h-12 w-12 mb-2 opacity-50" />
                      <span className="text-sm font-medium">Image Preview Unavailable</span>
                    </div>
                  )}
                  
                  {/* Status & Urgent Badges */}
                  <div className="absolute top-4 left-4 flex flex-col gap-2 items-start">
                    <div className="bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-lg text-sm font-bold text-slate-800 shadow-sm">
                      {property.type}
                    </div>
                    {property.tag && property.status !== 'rented' && (
                      <div className="bg-[#F59E0B]/90 backdrop-blur-sm px-3 py-1.5 rounded-lg text-xs font-bold text-white shadow-sm border border-[#F59E0B]">
                        {property.tag}
                      </div>
                    )}
                    {property.status === 'rented' && (
                      <div className="bg-red-500/90 backdrop-blur-sm px-3 py-1.5 rounded-lg text-xs font-bold text-white shadow-sm border border-red-500">
                        RENTED OUT
                      </div>
                    )}
                  </div>
                  
                  {/* WhatsApp Media Loop Badge */}
                  <div className="absolute bottom-3 left-3 right-3 bg-black/75 backdrop-blur-md border border-white/10 text-white text-[11px] sm:text-xs py-2.5 px-3 rounded-xl shadow-lg text-center font-medium">
                    📸 Full HD Photos & Video Tour Available on WhatsApp
                  </div>
                </div>

                {/* Property Details */}
                <div className="p-6 flex flex-col flex-grow">
                  <h4 className="text-xl font-bold text-slate-900 leading-tight mb-3 line-clamp-2">
                    {property.title}
                  </h4>
                  
                  <div className="flex items-center text-slate-500 text-sm mb-4">
                    <MapPin className="h-4 w-4 mr-1.5 shrink-0 text-[#047857]" />
                    <span className="truncate">{property.location}</span>
                  </div>
                  
                  <div className="text-2xl font-extrabold text-[#047857] mb-5">
                    {property.price}
                  </div>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {property.features.map((feature, idx) => (
                      <span 
                        key={idx} 
                        className="bg-slate-50 border border-slate-100 text-slate-600 text-[11px] font-semibold px-2.5 py-1.5 rounded-md flex items-center gap-1.5"
                      >
                        <CheckCircle className="h-3 w-3 text-[#047857]" />
                        {feature}
                      </span>
                    ))}
                  </div>

                  {/* CTA */}
                  <div className="mt-auto pt-2">
                    {property.status === 'rented' ? (
                      <button 
                        disabled
                        className="w-full bg-slate-300 text-slate-500 font-bold py-4 px-4 rounded-xl flex justify-center items-center gap-2.5 cursor-not-allowed"
                      >
                        <span>Currently Unavailable</span>
                      </button>
                    ) : (
                      <button 
                        onClick={() => handleWhatsAppClick(property)}
                        className="w-full bg-[#F59E0B] hover:bg-amber-600 text-white font-bold py-4 px-4 rounded-xl flex justify-center items-center gap-2.5 transition-all shadow-md shadow-amber-500/20 active:scale-[0.98]"
                      >
                        <MessageCircle className="h-5 w-5" />
                        <span>Inspect via WhatsApp</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Trust & Why Choose Us Section */}
      <section className="bg-white border-y border-slate-200 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h3 className="text-2xl md:text-4xl font-bold text-slate-900 mb-4">Why Choose Us?</h3>
            <p className="text-slate-500 max-w-2xl mx-auto text-lg">We have eliminated the friction of finding property in the Karu-Mararaba axis.</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {[
              { icon: ShieldCheck, title: "Scam-Free Verification", desc: "Every property's ownership and Local Govt papers are physically verified by our NYSC team." },
              { icon: Clock, title: "Fast Response", desc: "Get full HD pictures and videos via WhatsApp within minutes. No waiting around." },
              { icon: Home, title: "Inspection Assistance", desc: "Guided physical tours to ensure you get exactly what you saw online." },
              { icon: CheckCircle, title: "No Hidden Agent Fees", desc: "Transparent pricing from day one. No sudden surprises or extra inspection forms." }
            ].map((item, idx) => (
              <div key={idx} className="text-center flex flex-col items-center group">
                <div className="h-16 w-16 bg-emerald-50 rounded-2xl flex items-center justify-center text-[#047857] mb-6 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
                  <item.icon className="h-8 w-8" />
                </div>
                <h4 className="text-lg font-bold text-slate-900 mb-2">{item.title}</h4>
                <p className="text-slate-500 text-sm leading-relaxed px-4">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-slate-50 py-16 md:py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h3 className="text-2xl md:text-4xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h3>
            <p className="text-slate-500 text-lg">Everything you need to know about renting or buying with us.</p>
          </div>
          
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <FaqItem key={index} question={faq.question} answer={faq.answer} />
            ))}
          </div>
          
          <div className="mt-10 text-center">
             <p className="text-slate-500 mb-4">Still have questions?</p>
             <button 
                onClick={() => handleWhatsAppClick(null)}
                className="text-[#047857] font-bold hover:underline inline-flex items-center gap-1"
             >
               Ask us directly on WhatsApp
             </button>
          </div>
        </div>
      </section>

      {/* WhatsApp Inspection Process */}
      <section className="py-16 md:py-24 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-[#047857] rounded-full blur-3xl opacity-20"></div>
        <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-96 h-96 bg-[#F59E0B] rounded-full blur-3xl opacity-10"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="bg-slate-800/60 backdrop-blur-xl border border-slate-700/50 rounded-3xl p-8 md:p-14 lg:p-16 shadow-2xl">
            <div className="text-center mb-16">
              <h3 className="text-3xl md:text-4xl font-bold mb-4">Our WhatsApp Process</h3>
              <p className="text-slate-400 text-lg">From online browsing to moving in, simplified on your favorite app.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-12 relative">
              <div className="hidden md:block absolute top-8 left-16 right-16 h-0.5 bg-slate-700 z-0"></div>
              
              {[
                { step: "1", title: "Browse", desc: "Find properties you love right here on our verified portal." },
                { step: "2", title: "Request", desc: "Click the WhatsApp CTA to get full property media instantly." },
                { step: "3", title: "Inspect", desc: "Schedule a physical viewing with our dedicated field agents." },
                { step: "4", title: "Secure", desc: "Pay securely and get your keys without hidden agency drama." }
              ].map((item, idx) => (
                <div key={idx} className="relative z-10 flex flex-col items-center text-center">
                  <div className="h-16 w-16 rounded-full bg-[#047857] border-4 border-slate-800 flex items-center justify-center font-bold text-xl mb-6 shadow-xl">
                    {item.step}
                  </div>
                  <h4 className="text-xl font-bold mb-3">{item.title}</h4>
                  <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
            
            <div className="mt-16 text-center">
              <button 
                onClick={() => handleWhatsAppClick(null)}
                className="inline-flex items-center gap-3 bg-[#047857] hover:bg-emerald-600 text-white px-8 py-4 rounded-full font-bold transition-all shadow-lg shadow-emerald-900/50 hover:-translate-y-1"
              >
                <MessageCircle className="h-6 w-6" />
                <span>Start Conversation Now</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 pt-16 pb-8 border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
            <div className="flex items-center gap-2">
              <Home className="text-[#047857] h-7 w-7" />
              <span className="text-2xl font-bold text-white tracking-tight">Karu-Mararaba Homes</span>
            </div>
            <div className="flex gap-4">
              <button 
                onClick={() => handleWhatsAppClick(null)}
                className="bg-slate-800 hover:bg-slate-700 p-3.5 rounded-full text-emerald-400 transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle className="h-5 w-5" />
              </button>
              <a 
                href="tel:+2347063925919" 
                className="bg-slate-800 hover:bg-slate-700 p-3.5 rounded-full text-emerald-400 transition-colors"
                aria-label="Call Us"
              >
                <Phone className="h-5 w-5" />
              </a>
              <a 
                href="mailto:archtech1056@gmail.com" 
                className="bg-slate-800 hover:bg-slate-700 p-3.5 rounded-full text-emerald-400 transition-colors"
                aria-label="Email Us"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>
          
          <div className="border-t border-slate-800/80 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
            <p>&copy; {new Date().getFullYear()} Karu-Mararaba Homes. All rights reserved.</p>
            <p>A Digital Property Venture by <span className="text-emerald-500 font-semibold">Nazifi Tech</span></p>
          </div>
        </div>
      </footer>
      
      {/* Required style to support bouncing animation for WhatsApp button */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
        .animate-bounce-slow {
          animation: bounce-slow 3s infinite;
        }
      `}} />
    </div>
  );
}
