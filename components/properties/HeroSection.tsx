"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { MapPin, Bed, Bath, Square, Search, X, PieChart, Target } from "lucide-react";

// --- FULLY EXTRACTED & ENHANCED PROPERTY DATA ---
// Added 'type' and 'neighborhood' fields to make the filtering work flawlessly
const PROPERTIES = [
  {
    id: "luxury-6-bedroom-miami",
    title: "Luxury 6-bedroom beachfront villa for sale in Miami Beach, Florida",
    price: "$12,500,000",
    location: "240 COLLINS AVE, MIAMI BEACH, FL 33139",
    beds: "5", baths: "6", area: "8,100 SQ FT", status: "FOR SALE",
    type: "Villa", neighborhood: "Miami Beach",
    image: "https://framerusercontent.com/images/3FYMqVQOW65dcz5TGHXDO8zeBaY.jpg?width=1200&height=797"
  },
  {
    id: "elegant-4-bedroom-dallas",
    title: "Elegant 4-Bedroom Single-Family Home for Rent – Highland Park, Texas",
    price: "$8,900/m",
    location: "4408 LAKESIDE DR, DALLAS, TX 75205",
    beds: "4", baths: "3.5", area: "3,000 SQ FT", status: "FOR RENT",
    type: "Single Family Home", neighborhood: "Highland Park",
    image: "https://framerusercontent.com/images/xJTau8EOtXjhP8OIcMHUqqTYFsg.webp?width=1028&height=823"
  },
  {
    id: "5-bedroom-upper-east-side",
    title: "5-Bedroom Single-Family Home for Sale – Upper East Side, New York",
    price: "$5,250,000",
    location: "985 PARK AVE, NEW YORK, NY 10028",
    beds: "4", baths: "3.5", area: "4,200 SQ FT", status: "FOR SALE",
    type: "Single Family Home", neighborhood: "Upper East Side",
    image: "https://framerusercontent.com/images/25XxdjbpyZorR10O1O1e9fVA.png?width=1200&height=960"
  },
  {
    id: "modern-6-bedroom-beverly",
    title: "Luxury 6-Bedroom Modern Home for Sale – Beverly Hills",
    price: "$9,950,000",
    location: "9420 WILSHIRE BLVD, BEVERLY HILLS, CA 90212",
    beds: "6", baths: "7", area: "8,200 SQ FT", status: "FOR SALE",
    type: "Luxury Homes", neighborhood: "Beverly Hills",
    image: "https://framerusercontent.com/images/hdTepGFjGEpgbDiUvfyzGbqajBE.png?width=904&height=1200"
  },
  {
    id: "waterfront-miami-bay",
    title: "Waterfront Home for Sale – Miami Beach, Florida’s Exclusive Biscayne Bay View",
    price: "$8,750,000",
    location: "240 COLLINS AVE, MIAMI BEACH, FL 33139",
    beds: "6", baths: "7", area: "7,600 SQ FT", status: "FOR SALE",
    type: "Luxury Homes", neighborhood: "Miami Beach",
    image: "https://framerusercontent.com/images/xDQR0pbwTq1Ba5gnJC2x2U0sY.png?width=904&height=1200"
  },
  {
    id: "single-4b-family-home-dallas",
    title: "Single- 4B Family Home for Rent – Highland Park, Dallas",
    price: "$6,200/m",
    location: "3420 MOCKINGBIRD LN, DALLAS, TX 75205",
    beds: "4", baths: "3.5", area: "3,400 SQ FT", status: "FOR RENT",
    type: "Single Family Home", neighborhood: "Highland Park",
    image: "https://framerusercontent.com/images/F3VH3thDEvQGPnvrhFKyPyEC9XQ.png?width=1200&height=960"
  },
  {
    id: "premium-office-space-beverly",
    title: "Premium Office Space for Rent – Beverly Hills, Los Angeles",
    price: "$12,400/m",
    location: "2800 WILSHIRE BLVD, BEVERLY HILLS, CA 90210",
    beds: "4", baths: "3.5", area: "4,000 SQ FT", status: "FOR RENT",
    type: "Office Space", neighborhood: "Beverly Hills",
    image: "https://framerusercontent.com/images/3OckWG8veP9fj9gHdwzoJSDhjjY.jpg?width=5472&height=3648"
  },
  {
    id: "minimal-office-space-pacific-heights",
    title: "Minimal office Space for Sale – Pacific Heights, San Francisco",
    price: "$4,450,000",
    location: "2450 BROADWAY, SAN FRANCISCO, CA 94115",
    beds: "5", baths: "3.5", area: "5,200 SQ FT", status: "FOR SALE",
    type: "Office Space", neighborhood: "Pacific Heights",
    image: "https://framerusercontent.com/images/YsLYMJYlruz5SvNv45WHg4H6Jy4.png?width=1200&height=673"
  },
  {
    id: "prime-residential-land-upper-east-side",
    title: "Prime Residential Land for Sale – Upper East Side, New York City",
    price: "$3,250,000",
    location: "47 E 76TH ST, NEW YORK, NY 10021",
    beds: "-", baths: "-", area: "1.2 ACRES", status: "SOLD",
    type: "Land", neighborhood: "Upper East Side",
    image: "https://framerusercontent.com/images/68UDFtV0cZOMD7ij5CJeJs78kmo.png?width=1200&height=904"
  },
  {
    id: "luxury-5-bedroom-oceanview-malibu",
    title: "Luxury 5-Bedroom Oceanview Villa for Sale – Malibu, California",
    price: "$3,850,000",
    location: "1207 HILLCREST RD, BEVERLY HILLS, CA 90210",
    beds: "5", baths: "6", area: "7,100 SQ FT", status: "FOR SALE",
    type: "Villa", neighborhood: "Malibu",
    image: "https://framerusercontent.com/images/Owj5eSLGwoXV2cmFYoTe5IkyQA.jpg?width=3024&height=2795"
  },
  {
    id: "oceanview-land-malibu",
    title: "Oceanview Land for Sale – Malibu, Los Angeles’ Exclusive Cliffside Enclave",
    price: "$3,250,000",
    location: "31500 BROAD BEACH RD, MALIBU, CA 90265",
    beds: "-", baths: "-", area: "1.2 ACRES", status: "FOR SALE",
    type: "Land", neighborhood: "Malibu",
    image: "https://framerusercontent.com/images/egHWrRmy6Sz8OxHkEVZpCgc0N8E.jpg?width=5549&height=4000"
  },
  {
    id: "modern-luxury-villa-palm-beach",
    title: "Modern Luxury 5-Bedroom Villa in Malibu, California",
    price: "$3,850,000",
    location: "22309 PACIFIC COAST HWY, MALIBU, CA 90265",
    beds: "5", baths: "5.5", area: "6,200 SQ FT", status: "SOLD",
    type: "Villa", neighborhood: "Malibu",
    image: "https://framerusercontent.com/images/bRXnhi4cjXoGMETPnZzjPDAW3A8.jpg?width=800&height=1200"
  },
  {
    id: "4-bedroom-single-family-brickell",
    title: "4-Bedroom Single-Family Home for Sale – Brickell, Florida",
    price: "$1,450,000",
    location: "1100 BRICKELL BAY DR, MIAMI, FL 33131",
    beds: "4", baths: "3.5", area: "1,600 SQ FT", status: "SOLD",
    type: "Single Family Home", neighborhood: "Brickell",
    image: "https://framerusercontent.com/images/1xDtNTwum0gZfmbYHcep8nq9XfE.jpg?width=4954&height=3303"
  },
  {
    id: "4-bedroom-villa-rent-brickell",
    title: "4-Bedroom Villa for Rent – Brickell, Miami’s Luxury Waterfront District",
    price: "$9,850/m",
    location: "1100 BRICKELL BAY DR, MIAMI, FL 33131",
    beds: "4", baths: "3.5", area: "4,600 SQ FT", status: "FOR RENT",
    type: "Villa", neighborhood: "Brickell",
    image: "https://framerusercontent.com/images/BLhjGyXhNRBcK4oUytBUtylo.png?width=1200&height=904"
  },
  {
    id: "2-bedroom-apartment-soho",
    title: "2-Bedroom Apartment for Rent – SoHo, New York City’s Trendiest District",
    price: "$8,900/m",
    location: "151 WOOSTER ST, NEW YORK, NY 10012",
    beds: "4", baths: "3.5", area: "3,000 SQ FT", status: "FOR RENT",
    type: "Apartment", neighborhood: "SoHo",
    image: "https://framerusercontent.com/images/o9F5BdMGZGCvmLRMBBLr1TTitAI.jpg?width=3000&height=2232"
  },
  {
    id: "stylish-retail-showroom-soho",
    title: "Stylish Retail Showroom for Rent – SoHo, New York City",
    price: "$14,400/m",
    location: "72 GREENE ST, NEW YORK, NY 10012",
    beds: "-", baths: "-", area: "2,800 SQ FT", status: "FOR RENT",
    type: "Commercial", neighborhood: "SoHo",
    image: "https://framerusercontent.com/images/mfigRKJ8N7EHXoaOZ4LkRnUEaI.jpg?width=967&height=1200"
  },
  {
    id: "beachfront-cafe-honolulu",
    title: "Beachfront Café for Sale – Honolulu, Hawaii’s Vibrant Ala Moana Coastline",
    price: "$2,950,000",
    location: "2155 KALĀKAUA AVE, HONOLULU, HI 96815",
    beds: "4", baths: "3.5", area: "3,200 SQ FT", status: "FOR SALE",
    type: "Commercial", neighborhood: "Hawaii",
    image: "https://framerusercontent.com/images/143qGHH21beSypozMAyMrImu450.jpg?width=4121&height=2747"
  },
  {
    id: "oceanview-2-bedroom-apartment-honolulu",
    title: "Oceanview 2-Bedroom Apartment for Rent – Honolulu, Hawaii’s Stunning Waikiki Coastline",
    price: "$5,600/m",
    location: "89-410 KEAULANA ST, WAIANAE, HI 96792",
    beds: "4", baths: "3.5", area: "1,600 SQ FT", status: "SOLD",
    type: "Apartment", neighborhood: "Hawaii",
    image: "https://framerusercontent.com/images/QB7QmCF0zn2MOD4Ds8JFh11P4fo.jpg?width=5472&height=3648"
  }
];

export default function PropertiesSection() {
  // --- FILTER STATES ---
  const [propertyType, setPropertyType] = useState("All Property Types");
  const [neighborhood, setNeighborhood] = useState("All Neighborhood");
  const [listingType, setListingType] = useState("All Properties");
  const [searchQuery, setSearchQuery] = useState("");

  // --- FILTER LOGIC ---
  const filteredProperties = useMemo(() => {
    return PROPERTIES.filter((property) => {
      // 1. Check Property Type
      if (propertyType !== "All Property Types" && property.type !== propertyType) return false;
      
      // 2. Check Neighborhood
      if (neighborhood !== "All Neighborhood" && property.neighborhood !== neighborhood) return false;
      
      // 3. Check Listing Type (FOR SALE, FOR RENT, SOLD)
      if (listingType !== "All Properties" && property.status !== listingType.toUpperCase()) return false;
      
      // 4. Check Search Query
      if (searchQuery.trim() !== "") {
        const query = searchQuery.toLowerCase();
        if (!property.title.toLowerCase().includes(query) && !property.location.toLowerCase().includes(query)) {
          return false;
        }
      }

      return true; // Keep the property if it passes all filters
    });
  }, [propertyType, neighborhood, listingType, searchQuery]);

  // --- RESET HANDLER ---
  const handleReset = () => {
    setPropertyType("All Property Types");
    setNeighborhood("All Neighborhood");
    setListingType("All Properties");
    setSearchQuery("");
  };

  return (
    <div className="w-full bg-[#f6f6f6] min-h-screen relative">
      
      {/* GRID BACKGROUND */}
      <div 
        className="absolute inset-0 z-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(black 1px, transparent 1px), linear-gradient(90deg, black 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }}
      />

      <div className="relative z-10 max-w-[1300px] mx-auto px-4 md:px-8 pt-24 pb-32">
        
        {/* HEADER */}
        <div className="flex flex-col items-center text-center mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-black/10 rounded-md mb-8">
            <div className="w-2 h-2 bg-black rounded-[2px]" />
            <span className="text-xs font-bold uppercase tracking-widest text-[#21201b]">Properties</span>
            <div className="w-2 h-2 bg-black rounded-[2px]" />
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-medium text-[#21201b] max-w-4xl leading-[1.1] tracking-tight">
            Find a place to live, work, or dream big — all in one beautiful map of possibilities.
          </h1>
        </div>

        {/* --- FULLY FUNCTIONAL FILTER BAR --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-16">
          
          {/* Property Type Dropdown */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2 text-black/70 ml-1">
              <PieChart size={14} />
              <span className="text-[11px] font-bold uppercase tracking-widest">Property Type</span>
            </div>
            <div className="relative w-full bg-[#ebebeb] border border-black/5 rounded-xl flex items-center cursor-pointer hover:bg-[#e2e2e2] transition-colors overflow-hidden">
              <select 
                value={propertyType}
                onChange={(e) => setPropertyType(e.target.value)}
                className="w-full bg-transparent px-4 py-3.5 text-sm font-medium text-[#21201b] outline-none cursor-pointer appearance-none relative z-10"
              >
                <option value="All Property Types">All Property Types</option>
                <option value="Villa">Villa</option>
                <option value="Single Family Home">Single Family Home</option>
                <option value="Luxury Homes">Luxury Homes</option>
                <option value="Apartment">Apartment</option>
                <option value="Office Space">Office Space</option>
                <option value="Commercial">Commercial</option>
                <option value="Land">Land</option>
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none z-0">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m6 9 6 6 6-6"/></svg>
              </div>
            </div>
          </div>

          {/* Neighborhood Dropdown */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2 text-black/70 ml-1">
              <MapPin size={14} />
              <span className="text-[11px] font-bold uppercase tracking-widest">Neighborhood</span>
            </div>
            <div className="relative w-full bg-[#ebebeb] border border-black/5 rounded-xl flex items-center cursor-pointer hover:bg-[#e2e2e2] transition-colors overflow-hidden">
              <select 
                value={neighborhood}
                onChange={(e) => setNeighborhood(e.target.value)}
                className="w-full bg-transparent px-4 py-3.5 text-sm font-medium text-[#21201b] outline-none cursor-pointer appearance-none relative z-10"
              >
                <option value="All Neighborhood">All Neighborhood</option>
                <option value="Miami Beach">Miami Beach, Florida</option>
                <option value="Beverly Hills">Beverly Hills, California</option>
                <option value="Malibu">Malibu, California</option>
                <option value="Hawaii">Hawaii</option>
                <option value="Brickell">Brickell, Miami</option>
                <option value="SoHo">SoHo, New York City</option>
                <option value="Upper East Side">Upper East Side, New York City</option>
                <option value="Highland Park">Highland Park, Dallas</option>
                <option value="Pacific Heights">Pacific Heights, San Francisco</option>
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none z-0">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m6 9 6 6 6-6"/></svg>
              </div>
            </div>
          </div>

          {/* Listing Type Dropdown */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2 text-black/70 ml-1">
              <Target size={14} />
              <span className="text-[11px] font-bold uppercase tracking-widest">Listing Type</span>
            </div>
            <div className="relative w-full bg-[#ebebeb] border border-black/5 rounded-xl flex items-center cursor-pointer hover:bg-[#e2e2e2] transition-colors overflow-hidden">
              <select 
                value={listingType}
                onChange={(e) => setListingType(e.target.value)}
                className="w-full bg-transparent px-4 py-3.5 text-sm font-medium text-[#21201b] outline-none cursor-pointer appearance-none relative z-10"
              >
                <option value="All Properties">All Properties</option>
                <option value="For Sale">For Sale</option>
                <option value="For Rent">For Rent</option>
                <option value="Sold">Sold</option>
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none z-0">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m6 9 6 6 6-6"/></svg>
              </div>
            </div>
          </div>

          {/* Search Input */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2 text-black/70 ml-1">
              <Search size={14} />
              <span className="text-[11px] font-bold uppercase tracking-widest">Search Properties</span>
            </div>
            <div className="w-full bg-[#ebebeb] border border-black/5 rounded-xl px-4 py-3.5 flex items-center cursor-text focus-within:border-black/20 transition-colors">
              <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search..." 
                className="w-full bg-transparent text-sm font-medium outline-none placeholder:text-black/50 text-[#21201b]" 
              />
            </div>
          </div>

          {/* Reset Button */}
          <div className="flex flex-col gap-2 justify-end">
            <button 
              onClick={handleReset}
              className="w-full bg-transparent border border-black/20 rounded-xl px-4 py-3.5 flex items-center justify-center gap-2 hover:bg-black/5 transition-colors"
            >
              <X size={14} className="text-[#21201b]" />
              <span className="text-[12px] font-bold uppercase tracking-widest text-[#21201b]">Reset Filters</span>
            </button>
          </div>

        </div>

        {/* --- PROPERTIES GRID --- */}
        {filteredProperties.length === 0 ? (
          // Empty State if no properties match the filters
          <div className="w-full py-24 flex flex-col items-center justify-center text-center">
            <Search size={48} className="text-black/10 mb-4" />
            <h3 className="text-2xl font-medium text-[#21201b] mb-2">No properties found</h3>
            <p className="text-black/50 mb-6">Try adjusting your filters or search query.</p>
            <button onClick={handleReset} className="text-sm font-bold uppercase tracking-widest border-b border-black text-black">Clear all filters</button>
          </div>
        ) : (
          <motion.div 
            // The key forces Framer Motion to re-animate when the filter changes
            key={filteredProperties.length}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12"
          >
            {filteredProperties.map((property, idx) => (
              // Inline staggering since we are re-rendering the list
              <motion.div 
                key={property.id} 
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
              >
                <Link href={`/properties/${property.id}`} className="group block cursor-pointer">
                  
                  {/* 1. Image & Cutout Badge */}
                  <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden mb-5">
                    <img src={property.image} alt={property.title} className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105" />
                    <div className="absolute top-0 right-0 bg-[#f6f6f6] pl-2 pb-2 rounded-bl-[20px] z-10">
                      <div className={`px-4 py-2 rounded-xl font-bold text-[11px] tracking-wide 
                        ${property.status === 'FOR SALE' ? 'bg-[#dff1c4] text-[#599400]' : 
                          property.status === 'FOR RENT' ? 'bg-[#ffc870] text-[#593906]' : 'bg-[#ff8585] text-[#800000]'}`}>
                        {property.status}
                      </div>
                    </div>
                  </div>

                  {/* 2. Location */}
                  <div className="flex items-center gap-2 text-[#21201b] mb-4">
                    <MapPin size={16} strokeWidth={2.5} />
                    <span className="text-[12px] font-bold uppercase tracking-wider">{property.location}</span>
                  </div>

                  {/* 3. Specs & Price Row */}
                  <div className="flex justify-between items-end mb-5">
                    <div className="flex items-center gap-3 text-[#21201b]">
                      <div className="flex items-center gap-1.5">
                        <Bed size={18} strokeWidth={1.5} />
                        <span className="text-[15px] font-medium">{property.beds}</span>
                      </div>
                      <span className="text-black/30">•</span>
                      <div className="flex items-center gap-1.5">
                        <Bath size={18} strokeWidth={1.5} />
                        <span className="text-[15px] font-medium">{property.baths}</span>
                      </div>
                      <span className="text-black/30">•</span>
                      <div className="flex items-center gap-1.5">
                        <Square size={16} strokeWidth={1.5} />
                        <span className="text-[15px] font-medium">{property.area}</span>
                      </div>
                    </div>
                    <div className="text-3xl font-normal tracking-tight text-[#21201b]">{property.price}</div>
                  </div>

                  {/* 4. Divider Line */}
                  <hr className="border-black/10 mb-5" />

                  {/* 5. Title */}
                  <h3 className="text-[22px] font-medium text-[#21201b] leading-[1.3] group-hover:text-black/70 transition-colors">
                    {property.title}
                  </h3>

                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
}