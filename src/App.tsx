import React, { useState, useEffect } from 'react';
import VoiceAgent from './components/VoiceAgent';
import { Settings, BookOpen, Globe, ChevronRight, X, Upload, FileText, Download } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [websiteName, setWebsiteName] = useState("Shahrukhz by Danube");
  const [websiteUrl, setWebsiteUrl] = useState("https://promotions.danubeproperties.com/shahrukhz/");
  const [knowledgeBase, setKnowledgeBase] = useState(`Shahrukhz by Danube: A Landmark Office Tower Rising on Sheikh Zayed Road

Location : https://promotions.danubeproperties.com/shahrukhz/
Set against the iconic skyline of Sheikh Zayed Road, Shahrukhz by Danube is poised to become Dubai’s next business landmark. This premium 55-storey commercial tower is designed for entrepreneurs, leaders and visionaries who aspire not just to build companies — but to build empires.
Inspired by the extraordinary, self-made journey of Shah Rukh Khan, the tower represents ambition, resilience and success. Shahrukhz is more than a workspace; it is a tribute to individuals who script their own destiny.
A Visionary Space for Visionary Minds
Shahrukhz offers a rare combination of unmatched visibility, a prestigious business address, and carefully curated amenities that elevate productivity and wellbeing. Its location along Sheikh Zayed Road ensures seamless connectivity to all major areas of Dubai, making it one of the most strategically placed office towers in the city.
Inside, the tower features a mix of Executive, Premium, Prestige and Standard commercial units, thoughtfully crafted for dynamic businesses of all scales. With 615 office units, companies gain access to a sophisticated environment that enhances success and growth.
World-Class Amenities That Elevate Work and Lifestyle
Danube has integrated world-class facilities to redefine what a workplace can be. Every detail — from interior design to shared spaces — is built to foster efficiency, comfort and prestige. The tower reflects a perfect balance between productivity and wellness, catering to modern businesses that value employee experience as much as operational excellence.
Attractive Pricing & Flexible Payment Plan
Shahrukhz offers an accessible entry into one of Dubai’s most premium commercial addresses.
Starting Price: AED 1.9 Million


Payment Plan: Pay 1% monthly


Completion: 2029


This flexible approach makes it easier for businesses and investors to secure a prime corporate address without heavy upfront commitments.
Prime Location on Sheikh Zayed Road
Shahrukhz’s location is one of its strongest advantages. Positioned at the heart of Dubai, it ensures quick access to major commercial and lifestyle destinations:
5 minutes – Palm Jumeirah


8 minutes – Dubai Marina


8 minutes – Mall of the Emirates


8 minutes – Burj Al Arab


20 minutes – Dubai International Airport


20 minutes – Dubai Expo


This level of connectivity places businesses at the center of opportunity, talent and global movement.
A Destination for Leaders, Founders & Visionaries
Shahrukhz by Danube is more than an office tower — it is a symbol of ambition. It represents a new era in commercial real estate where workspace meets inspiration. Whether you’re an emerging founder or an established leader, this tower offers the prestige and power of a global business address.
With its world-class amenities, strategic location and flexible payment plan, Shahrukhz is set to redefine the future of business in Dubai.

_________

Breez by Danube: Where City Pulse Meets Sea Breeze

Breez by Danube is a luxurious 60-floor waterfront residential tower rising in the heart of Dubai Maritime City. Designed for those who crave the perfect balance of urban energy and seaside calm, Breez promises a lifestyle where every day feels like a retreat. With fully furnished ocean-front homes and more than 40 resort-style amenities, Breez is more than just a home — it’s a haven.

🏙️ Apartment Variety & Flexible Ownership

Breez offers a wide range of living options to suit different needs, from compact studios to spacious family homes:

Studio

1-Bedroom

2-Bedroom

3-Bedroom

4-Bedroom

Breez Villa (for those seeking maximum space and comfort)

With a total of 1,200 apartments, the tower ensures a vibrant residential community.

Price & Payment Plan

Starting Price: AED 1.4 Million

Flexible Payment Plan: Pay 1% monthly

Estimated Completion: 2029

This makes Breez an accessible yet premium investment opportunity — ideal for both home-seekers and investors.

🌊 Prime Waterfront Location — Dubai Maritime City

One of the greatest strengths of Breez is its location. Dubai Maritime City merges the energy of the city with the calm and luxury of waterfront living. Key landmarks and conveniences are just minutes away:

🛥️ 2 mins — Port Rashid Boat Station

🛳️ 3 mins — Dubai Cruise Terminal 2

🏖️ 8 mins — Gold Souk & Jumeirah Beach

🏢 8 mins — Dubai World Trade Center

🏙️ 10 mins — Burj Khalifa (world’s tallest building)

✈️ 15 mins — Dubai International Airport

Whether you want easy airport access, quick commutes, or beachside relaxation — Breez offers them all.



____________

Montiva By Vida
Montiva by Vida is a new residential tower by Emaar, located in the heart of Dubai Creek Harbour. This waterfront development offers a curated selection of 1, 2, and 3-bedroom branded residences, each designed for elevated living with bright interiors, efficient layouts, and access to a full suite of lifestyle amenities. 
Overlooking the Central Park and set within the prestigious Creek Island, Montiva blends the energy of urban Dubai with the calm of a nature-inspired waterfront setting.
Apartment Variety
Studio : 


1 BHK
2 BHK
3 BHK
With a total of 474 apartments, the tower ensures a vibrant residential community.
Payment Plan
Emaar offers a flexible 80/20 plan: 10–20% down payment on booking, 50–70% during construction in installments, and 20% on handover.

Estimated Completion - 2029

Prime Waterfront Location — Dubai Creek Harbour
Dubai Creek Harbour is swiftly becoming one of Dubai’s most desirable waterfront destinations, offering a seamless blend of contemporary urban living and natural tranquility. Key landmarks and conveniences are just minutes away:
05 Minutes – Ras Al Khor Wildlife Sanctuary

10 Minutes – Dubai International Airport

15 Minutes – Burj Khalifa & Downtown Dubai

25 Minutes – Dubai Marina

35 Minutes – Expo 2021

40 Minutes – Al Maktoum Airport
Whether you want easy airport access, or quick commutes — Montiva offers them all.
____________


Vida Residence Hillside
Vida Residences Hillside is a luxury residential development by Emaar Properties, located within the lush, master-planned Dubai Hills Estate. It offers a blend of modern minimalism, natural surroundings and premium community living.
Apartment Variety 
Studio : 
1 BHK
2 BHK
3 BHK
3 BHK Townhouse

Price & Payment Plan

Starting Price: AED 1.82 M

Flexible Payment Plan: 10% downpayment

Estimated Completion: 2029

Prime Location — Dubai Hills Estate
Dubai Hills Estate unfolds like a retreat, an escape into a blissful sanctuary. A place to unwind, recharge, and reconnect with nature. Key landmarks and conveniences are just minutes away:
10 mins — Downtown Dubai

10 mins — Dubai Marina

15 mins — Dubai International Airport

25 mins — Al Maktoum International Airport
Whether you want easy airport access, or quick commutes — Vida Residence Hills offers them all.
____________
Pelagia Apartments : Your Serene Paradise
Pelagia at Al Marjan Island is an ultra-luxurious waterfront residential development by BNW Developments, designed to elevate island living to new heights. This project seamlessly blends contemporary elegance with the tranquility of seaside living.
Pelagia is more than just a residence—it is a statement of exclusivity and modern refinement. With its prime location, impeccable design, and resort-style amenities, the development is set to become a landmark of elegance and innovation on Al Marjan Island.
Apartment Variety 
Studio : 
1 BHK Apartment
2 BHK Apartment
3 BHK Apartment
Two exclusive 4 Bedroom Penthouses
With a total of 158 apartments, the tower ensures a vibrant residential community.

Price & Payment Plan
Starting Price: AED 2.3 Mn.

Flexible Payment Plan: 10% downpayment

Estimated Completion: 2027


Prime Location — Al Marjan Island
Al Marjan Island in Ras Al Khaimah, a premier waterfront destination in the UAE known for its pristine beaches, luxury resorts, and vibrant lifestyle offerings. Key landmarks and conveniences are just minutes away:
16 mins — Cosmo Health Center

34 mins — RAK Airport

56 mins — Dubai International Airport

90 mins — Al Maktoum International Airport
Whether you want easy airport access, or quick commutes — Vida Residence Hills offers them all.
____________
Aquino By BNW Develoment : Seaside Serenity
The design of the structure flawlessly integrates aesthetics and purpose, with each angle meticulously crafted to establish an iconic presence. Its refined lines, contemporary materials, and balanced proportions create a striking silhouette while seamlessly complementing its environment. The exterior transcends mere design—it embodies a marriage between elegance and functionality.
Aquino stands as a symbol of cultivated sophistication, poised along the sunlit shores of Al Marjan Island. This exclusive low-rise residence reimagines coastal living, crafted for those who appreciate a seamless fusion of grace, comfort, and tranquility.
Apartment Variety 
Studio : 
1 BHK Apartment
2 BHK Apartment
3 BHK Apartment
With a total of 29 apartments, the tower ensures a vibrant residential community.
Price & Payment Plan
Starting Price: AED 1.63 Mn.

Flexible Payment Plan: 20% downpayment

Estimated Completion: 2027
Prime Location — Al Marjan Island
Aquino offers a well-rounded lifestyle through many features and amenities designed for comfort and leisure. Key landmarks and conveniences are just minutes away:
20 mins — Cosmo Health Center

34 mins — RAK Airport

56 mins — Dubai International Airport

90 mins — Al Maktoum International Airport
Whether you want easy airport access, or quick commutes — Vida Residence Hills offers them all.
____________
Azizi David : Where Heritage Shapes The Future
In the heart of Al Jaddaf, surrounded by culture, connected to opportunity, and framed by sweeping creek views, Azizi David rises as a celebration of a tradition-rich past, seamlessly woven with modernity. 
Here, contemporary design meets wellness-focused amenities, from infinity rooftop pools and lush landscaped gardens to exclusive spa zones and vibrant social spaces. Azizi David isn’t just a residence, it’s a lifestyle crafted for those who seek the perfect balance between luxury, comfort, and convenience.
Apartment Variety 
Studio : 
1 BHK Apartment
2 BHK Apartment
Studio
3 Bedroom Penthouse
4 Bedroom Penthouse
Price & Payment Plan
Starting Price: didn’t found

Flexible Payment Plan: 10% on booking

Estimated Completion: 2027


Prime Location — Al Jaddaf
In the heart of Al Jaddaf, surrounded by culture, connected to opportunity, and framed by sweeping creek views, Azizi David rises as a celebration of a tradition-rich past, seamlessly woven with modernity. Key landmarks and conveniences are just minutes away:
10 mins — Downtown Dubai

10 mins — Dubai International Airport

10 mins - Dubai Mall

12 mins — Business Bay

Whether you want easy airport access or quick commutes, Azizi David offers them all.
____________
Azizi Wares : Your Gateway To A World of Opportunity
In the vibrant core of Downtown Jebel Ali, where business pulses and connectivity thrives, Azizi Wares emerges as a beacon of modern luxury, harmoniously blending sleek architecture with everyday elegance. Sweeping views of the bustling district frame this residential haven, complete with wellness-inspired amenities like infinity pools, state-of-the-art gyms, lush gardens, and vibrant communal hubs. Azizi Wares transcends a mere address—it's a dynamic lifestyle for those craving the ideal fusion of sophistication, security, and strategic convenience.
Apartment Variety 
Studio : 
1 BHK Apartment
2 BHK Apartment
3 BHK Apartment
Studios
These units feature spacious layouts, ultra-modern interiors, panoramic windows, and smart home features for contemporary living. Retail spaces are also included on lower levels.
Price & Payment Plan
Starting Price: AED 550,000 onwards

Flexible Payment Plan: 10% downpayment

Estimated Completion: 2027

Prime Location — Jafza, Jabal Ali
Azizi Wares is located in Jebel Ali, Dubai. It is located at a highly sought-after location for people who love a good neighbourhood and live a peaceful life. One can follow the Azizi Wares location map to reach the site. Key landmarks and conveniences are just minutes away:
8 mins — Life Pharmacy Metro

8 mins — Expo City Dubai 

13 mins - Ibn Battuta Mall

18 mins — Dubai Marina and JBR

18 mins — AI Maktoum International Airport

Whether you want easy airport access or quick commutes, Azizi Wares offers them all.
____________

The Serene: Above The Rush, Beyond The Expected
In the dynamic heart of Sobha Central along Sheikh Zayed Road, where urban vitality meets serene sophistication, The Serene by Sobha Realty rises as an emblem of timeless elegance fused with forward-thinking design. Panoramic skyline views and creek-inspired tranquillity envelop this 65-story tower, boasting wellness-centric amenities such as infinity leisure pools, calisthenic gyms, lush sensory gardens, outdoor cinemas, and kids' play zones. The Serene transcends residency—it's a curated lifestyle for discerning individuals balancing luxury, connectivity, and holistic well-being.
Apartment Variety 
Studio : 
1 BHK Apartment
2 BHK Apartment
These residences emphasize modern functionality, high-quality finishes, and flexible spaces ideal for professionals, couples, or small families.
Price & Payment Plan
Starting Price: AED 1.83 Million onwards

Flexible Payment Plan: 20% downpayment

Estimated Completion: 2029
Prime Location — Sobha Central
The Sobha Serene is located at Sobha Central in Sheikh Zayed Road, Dubai. It offers easy access to major landmarks, including Dubai Marina, Business Bay & Downtown Dubai. Key landmarks and conveniences are just minutes away:
7 mins — Dubai Marina

9 mins — Bluewater Islands

13 mins - Saudi German Hospital

15 mins — Dubai Media City

18 mins — Canadian University Dubai

20 mins — Dubai Mall

20 mins — Expo City Dubai

27 mins — Dubai International Airport
Whether you want easy airport access or quick commutes, The Serene offers them all.
____________
The Eden: A Visual Symphony
In the thriving nucleus of Sobha Central on Sheikh Zayed Road, where skyline grandeur intersects with verdant serenity, The Eden by Sobha Realty ascends as a testament to refined urban harmony, merging cutting-edge architecture with nature-infused tranquility. Expansive views of Dubai's iconic horizon and elevated podium gardens envelop this G+71-floor tower, featuring premium amenities such as indoor theatres, fitness centers, spas, yoga decks, amphitheatres, and direct access to retail, cinemas, clinics, and green courtyards. The Eden redefines living— a sanctuary for those pursuing the seamless interplay of opulence, vitality, and effortless connectivity.

Apartment Variety 
Studio : 
1 BHK Apartment
2 BHK Apartment
These residences emphasize modern functionality, high-quality finishes, and flexible spaces ideal for professionals, couples, or small families.

Price & Payment Plan
Starting Price: AED 1.6 Million onwards

Flexible Payment Plan: 20% downpayment

Estimated Completion: 2029

Prime Location — Sobha Central
The Sobha Serene is located at Sobha Central on Sheikh Zayed Road, Dubai. It offers easy access to major landmarks, including Dubai Marina, Business Bay & Downtown Dubai. Key landmarks and conveniences are just minutes away:
7 mins — Dubai Marina

9 mins — Bluewaters Island

13 mins - Saudi German Hospital

15 mins — Dubai Media City

18 mins — Canadian University Dubai
Whether you want easy airport access or quick commutes, The Eden offers them all.`);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isScraping, setIsScraping] = useState(false);
  const [scrapedPagesCount, setScrapedPagesCount] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadedDocs, setUploadedDocs] = useState<string[]>([]);
  const [uploadSuccess, setUploadSuccess] = useState<string | null>(null);

  const handleScrape = async () => {
    if (!websiteUrl) return;
    setIsScraping(true);
    try {
      const response = await fetch('/api/scrape', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: websiteUrl }),
      });
      const data = await response.json();
      if (data.content) {
        setKnowledgeBase(prev => prev + "\n\n--- Scraped Content: " + websiteUrl + " ---\n\n" + data.content);
        if (data.pages) {
          setScrapedPagesCount(data.pages.length);
          setTimeout(() => setScrapedPagesCount(0), 5000);
        }
        if (websiteName === "Acme Corp" || websiteName === "WA Bridge") {
          try {
            const domain = new URL(websiteUrl).hostname.replace('www.', '');
            setWebsiteName(domain.charAt(0).toUpperCase() + domain.slice(1));
          } catch (e) {}
        }
        // Mark as scraped
        localStorage.setItem('has_auto_scraped', 'true');
      } else if (data.error) {
        console.error("Scrape error:", data.error);
      }
    } catch (error) {
      console.error("Scraping failed:", error);
    } finally {
      setIsScraping(false);
    }
  };

  useEffect(() => {
    const hasAutoScraped = localStorage.getItem('has_auto_scraped');
    if (!hasAutoScraped) {
      handleScrape();
    }
  }, []);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });
      const data = await response.json();
      if (data.content) {
        setKnowledgeBase(prev => prev + "\n\n--- Uploaded Document: " + file.name + " ---\n\n" + data.content);
        setUploadedDocs(prev => [...prev, file.name]);
        setUploadSuccess(`Successfully read ${file.name}`);
        setTimeout(() => setUploadSuccess(null), 3000);
      } else if (data.error) {
        alert(data.error);
      }
    } catch (error) {
      console.error("Upload failed:", error);
      alert("Failed to upload and process document.");
    } finally {
      setIsUploading(false);
    }
  };

  const handleDownload = () => {
    const blob = new Blob([knowledgeBase], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${websiteName.toLowerCase().replace(/\s+/g, '-')}-knowledge-base.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-surface-dark text-white selection:bg-brand-orange/20">
      {/* Navigation */}
      <nav className="flex justify-between items-center px-12 py-8 border-b border-white/5">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-[0_0_8px_rgba(249,168,37,0.4)]">
              <path d="M16 4L6 10V22L16 28L26 22V10L16 4Z" fill="#F9A825" />
              <path d="M16 10L11 13V19L16 22L21 19V13L16 10Z" fill="white" opacity="0.8" />
              <rect x="14" y="14" width="4" height="4" fill="#F9A825" />
            </svg>
            <div className="flex flex-col leading-none">
              <span className="font-display font-bold text-xl tracking-tight">ANQUES</span>
              <span className="font-sans text-[8px] uppercase tracking-[0.3em] text-white/40">Technolabs</span>
            </div>
          </div>
          <div className="h-4 w-[1px] bg-white/10 mx-4" />
        </div>
        <div className="flex items-center space-x-6">
          <button 
            onClick={() => setIsSettingsOpen(true)}
            className="flex items-center space-x-2 px-4 py-2 rounded-lg hover:bg-white/5 transition-all group"
          >
            <Settings size={16} className="text-white/40 group-hover:text-brand-orange transition-colors" />
            <span className="text-xs font-medium text-white/60 group-hover:text-white transition-colors uppercase tracking-widest">Configuration</span>
          </button>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-12 py-4 flex flex-col items-center justify-center min-h-[calc(100vh-200px)]">
        {/* Voice Agent Widget Centered */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="w-full justify-center"
        >
          <VoiceAgent websiteName={websiteName} knowledgeBase={knowledgeBase} />
        </motion.div>
      </main>

      {/* Settings Sidebar */}
      <AnimatePresence>
        {isSettingsOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSettingsOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-[#151619] border-l border-white/10 z-50 p-8 shadow-2xl"
            >
              <div className="flex justify-between items-center mb-12">
                <div className="flex items-center space-x-3">
                  <Settings size={20} className="text-white/40" />
                  <h2 className="text-xl font-sans font-medium tracking-tight">Agent Settings</h2>
                </div>
                <button 
                  onClick={() => setIsSettingsOpen(false)}
                  className="p-2 hover:bg-white/5 rounded-full transition-colors"
                >
                  <X size={20} className="text-white/60" />
                </button>
              </div>

              <div className="space-y-8">
                <div className="space-y-3">
                  <label className="text-[10px] font-mono uppercase tracking-widest text-white/40">Scrape Website</label>
                  <div className="flex space-x-2">
                    <div className="relative flex-1">
                      <Globe size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" />
                      <input 
                        type="url" 
                        value={websiteUrl}
                        onChange={(e) => setWebsiteUrl(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-sm focus:outline-none focus:border-white/20 transition-colors"
                        placeholder="https://example.com"
                      />
                    </div>
                    <button 
                      onClick={handleScrape}
                      disabled={isScraping || !websiteUrl}
                      className="bg-brand-orange text-black px-6 rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-brand-orange/90 disabled:opacity-50 transition-all shadow-[0_0_15px_rgba(249,168,37,0.2)]"
                    >
                      {isScraping ? 'Crawling...' : 'Deep Scrape'}
                    </button>
                  </div>
                  <AnimatePresence>
                    {isScraping && (
                      <motion.div 
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="text-[10px] font-mono text-white/40 italic"
                      >
                        Deep crawling website... this may take a moment.
                      </motion.div>
                    )}
                    {scrapedPagesCount > 0 && (
                      <motion.div 
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-2 flex items-center space-x-2"
                      >
                        <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                        <span className="text-[10px] font-mono text-blue-500 uppercase tracking-wider">Successfully scraped {scrapedPagesCount} pages</span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <div className="space-y-3">
                  {/* Upload Status/History */}
                  <AnimatePresence>
                    {uploadSuccess && (
                      <motion.div 
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="bg-green-500/10 border border-green-500/20 rounded-lg p-2 flex items-center space-x-2"
                      >
                        <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                        <span className="text-[10px] font-mono text-green-500 uppercase tracking-wider">{uploadSuccess}</span>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {uploadedDocs.length > 0 && (
                    <div className="space-y-2">
                      <span className="text-[9px] font-mono uppercase tracking-widest text-white/20">Processed Files</span>
                      <div className="flex flex-wrap gap-2">
                        {uploadedDocs.map((doc, i) => (
                          <div key={i} className="flex items-center space-x-2 bg-white/5 border border-white/10 rounded-full px-3 py-1">
                            <FileText size={10} className="text-white/40" />
                            <span className="text-[10px] text-white/60 truncate max-w-[120px]">{doc}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="space-y-3">
                  <label className="text-[10px] font-mono uppercase tracking-widest text-white/40">Agent Name</label>
                  <div className="relative">
                    <Settings size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" />
                    <input 
                      type="text" 
                      value={websiteName}
                      onChange={(e) => setWebsiteName(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-sm focus:outline-none focus:border-white/20 transition-colors"
                      placeholder="e.g. Acme Corp"
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center space-x-2">
                      <label className="text-[10px] font-mono uppercase tracking-widest text-white/40">Knowledge Base</label>
                      <span className="text-[9px] font-mono text-white/20 px-1.5 py-0.5 bg-white/5 rounded border border-white/5">
                        {knowledgeBase.length.toLocaleString()} chars
                      </span>
                    </div>
                    <div className="flex items-center space-x-4">
                      <button 
                        onClick={handleDownload}
                        className="flex items-center space-x-2 text-[10px] font-mono uppercase tracking-widest text-white/40 hover:text-white transition-colors"
                      >
                        <Download size={12} />
                        <span>Download</span>
                      </button>
                      <button 
                        onClick={() => {
                          if (confirm("Are you sure you want to clear the entire knowledge base?")) {
                            setKnowledgeBase("");
                            setUploadedDocs([]);
                          }
                        }}
                        className="flex items-center space-x-2 text-[10px] font-mono uppercase tracking-widest text-red-500/40 hover:text-red-500 transition-colors"
                      >
                        <X size={12} />
                        <span>Clear</span>
                      </button>
                    </div>
                  </div>
                  <div className="relative">
                    <BookOpen size={14} className="absolute left-4 top-4 text-white/20" />
                    <textarea 
                      value={knowledgeBase}
                      onChange={(e) => setKnowledgeBase(e.target.value)}
                      rows={8}
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-xs font-mono text-white/60 focus:outline-none focus:border-brand-orange/40 transition-colors resize-none leading-relaxed"
                      placeholder="Paste your website content or document text here..."
                    />
                  </div>
                  <p className="text-[10px] font-mono text-white/20 leading-relaxed">
                    The agent will use this information to answer user queries. 
                    Be specific and concise for best results.
                  </p>
                </div>

                <button 
                  onClick={() => setIsSettingsOpen(false)}
                  className="w-full bg-brand-orange text-black font-display font-bold py-4 rounded-xl hover:bg-brand-orange/90 transition-all flex items-center justify-center space-x-2 shadow-[0_0_20px_rgba(249,168,37,0.2)]"
                >
                  <span className="uppercase tracking-widest text-xs">Deploy Configuration</span>
                  <ChevronRight size={16} />
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}



