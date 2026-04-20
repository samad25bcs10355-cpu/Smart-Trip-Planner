export const DESTS = [
  { id:1, name:'Santorini',    country:'Greece',    img:'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=600&q=75&auto=format&fit=crop',  landmark:'https://images.unsplash.com/photo-1555993539-1732b0258235?w=120&q=70&auto=format&fit=crop', lname:'Parthenon',        tags:['Beach','Romantic','Island'],    rating:4.9, price:233800, temp:'26°C', season:'Jun–Sep', desc:'Whitewashed villages perched on volcanic cliffs above the sapphire Aegean.', accent:'#f06292' },
  { id:2, name:'Kyoto',        country:'Japan',     img:'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=600&q=75&auto=format&fit=crop',  landmark:'https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=120&q=70&auto=format&fit=crop', lname:'Fushimi Inari',    tags:['Culture','Temples','Food'],     rating:4.8, price:175350, temp:'18°C', season:'Mar–May', desc:'Ancient temples, geisha districts, and cherry blossoms in perfect harmony.', accent:'#26c6b0' },
  { id:3, name:'Patagonia',    country:'Argentina', img:'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=600&q=75&auto=format&fit=crop',  landmark:'https://images.unsplash.com/photo-1574184864703-3487b13f0edd?w=120&q=70&auto=format&fit=crop', lname:'Torres del Paine', tags:['Adventure','Nature','Trekking'], rating:4.7, price:133600, temp:'8°C',  season:'Nov–Mar', desc:'Jagged granite peaks, turquoise lakes and glaciers at the end of the world.', accent:'#4caf7d' },
  { id:4, name:'Marrakech',    country:'Morocco',   img:'https://images.unsplash.com/photo-1539020140153-e479b8e04100?w=600&q=75&auto=format&fit=crop',  landmark:'https://images.unsplash.com/photo-1548018560-c7196548e84d?w=120&q=70&auto=format&fit=crop', lname:'Koutoubia Mosque', tags:['Culture','Markets','Exotic'],   rating:4.6, price:75150,  temp:'22°C', season:'Mar–May', desc:'Labyrinthine souks, riads and the intoxicating colours of the medina.', accent:'#ffb347' },
  { id:5, name:'Bali',         country:'Indonesia', img:'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&q=75&auto=format&fit=crop',  landmark:'https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?w=120&q=70&auto=format&fit=crop', lname:'Tanah Lot Temple', tags:['Beach','Spiritual','Wellness'], rating:4.8, price:91850,  temp:'29°C', season:'Apr–Oct', desc:'Sacred temples, lush rice terraces and world-class surf meet spiritual calm.', accent:'#a855f7' },
  { id:6, name:'Amalfi Coast', country:'Italy',     img:'https://images.unsplash.com/photo-1534445867742-43195f401b6c?w=600&q=75&auto=format&fit=crop',  landmark:'https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=120&q=70&auto=format&fit=crop', lname:'Colosseum',        tags:['Scenic','Food','Coastal'],      rating:4.9, price:267200, temp:'24°C', season:'May–Sep', desc:'Dramatic cliffs, pastel villages and luminous Mediterranean waters.', accent:'#ff9f43' },
  { id:7, name:'Dubai',        country:'UAE',       img:'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&q=75&auto=format&fit=crop',  landmark:'https://images.unsplash.com/photo-1518684079-3c830dcef090?w=120&q=70&auto=format&fit=crop', lname:'Burj Khalifa',     tags:['Luxury','Skyline','Shopping'],  rating:4.7, price:208750, temp:'30°C', season:'Oct–Apr', desc:'Futuristic skylines, desert dunes and ultra-luxury experiences all in one city.', accent:'#feca57' },
  { id:8, name:'Goa',          country:'India',     img:'https://images.unsplash.com/photo-1614082242765-7c98ca0f3df3?w=600&q=75&auto=format&fit=crop',  landmark:'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=120&q=70&auto=format&fit=crop', lname:'Taj Mahal',        tags:['Beach','Nightlife','Culture'],  rating:4.5, price:41750,  temp:'31°C', season:'Nov–Feb', desc:'Sun-kissed beaches, Portuguese heritage and legendary sunsets on India\'s coast.', accent:'#f06292' },
  { id:9, name:'Maldives',     country:'Maldives',  img:'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=600&q=75&auto=format&fit=crop',  landmark:'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=120&q=70&auto=format&fit=crop', lname:'Water Villas',     tags:['Beach','Luxury','Romantic'],   rating:5.0, price:375750, temp:'28°C', season:'Nov–Apr', desc:'Crystal lagoons, overwater villas, and the most vivid coral reefs on Earth.', accent:'#26c6b0' },
]

export const ROUTES = {
  'BOM-DXB':{ al:['Air India','IndiGo','Emirates'],                         dur:3.2,  base:8500  },
  'BOM-SIN':{ al:['Air India','Singapore Airlines','IndiGo'],               dur:5.5,  base:14000 },
  'BOM-LHR':{ al:['Air India','British Airways','Lufthansa'],               dur:9.5,  base:38000 },
  'BOM-JFK':{ al:['Air India','Delta','United'],                            dur:16.5, base:55000 },
  'BOM-KIX':{ al:['Air India','Japan Airlines','ANA'],                      dur:8.5,  base:28000 },
  'BOM-ATH':{ al:['Air India','Emirates','Qatar Airways'],                  dur:8,    base:25000 },
  'BOM-CDG':{ al:['Air India','Air France','Lufthansa'],                    dur:9,    base:34000 },
  'BOM-DPS':{ al:['Air India','Garuda Indonesia','Singapore Airlines'],     dur:8.5,  base:22000 },
  'BOM-MLE':{ al:['Air India','Maldivian','SriLankan Airlines'],            dur:2.5,  base:12000 },
  'BOM-GOI':{ al:['IndiGo','Air India','SpiceJet'],                         dur:1.2,  base:3200  },
  'DEL-DXB':{ al:['Air India','IndiGo','Emirates'],                         dur:3.5,  base:7800  },
  'DEL-LHR':{ al:['Air India','British Airways','Virgin Atlantic'],         dur:9,    base:36000 },
  'DEL-SIN':{ al:['Air India','Singapore Airlines','Vistara'],              dur:5.5,  base:13000 },
  'DEL-JFK':{ al:['Air India','Delta','United'],                            dur:15,   base:52000 },
  'DEL-CDG':{ al:['Air India','Air France','Lufthansa'],                    dur:8.5,  base:32000 },
  'BLR-DXB':{ al:['IndiGo','Air India','Emirates'],                         dur:4,    base:9000  },
  'BLR-SIN':{ al:['IndiGo','Singapore Airlines','Air India'],               dur:5,    base:13500 },
  'MAA-DXB':{ al:['Air India','IndiGo','Emirates'],                         dur:4,    base:8800  },
  'HYD-DXB':{ al:['Air India','IndiGo','Emirates'],                         dur:4.2,  base:9200  },
}

export const IATA = {
  BOM:'Mumbai', DEL:'Delhi', BLR:'Bengaluru', MAA:'Chennai', CCU:'Kolkata',
  HYD:'Hyderabad', COK:'Kochi', AMD:'Ahmedabad', GOI:'Goa',
  DXB:'Dubai', SIN:'Singapore', LHR:'London', JFK:'New York', CDG:'Paris',
  ATH:'Athens', KIX:'Osaka/Kyoto', DPS:'Bali', MLE:'Maldives', NRT:'Tokyo',
  BKK:'Bangkok', KUL:'Kuala Lumpur',
}

export const AIRLINE_COLORS = {
  'Air India':'#FF6600', 'IndiGo':'#2D2D72', 'Emirates':'#C8102E',
  'Singapore Airlines':'#006EC7', 'British Airways':'#003F87', 'Lufthansa':'#05164D',
  'Japan Airlines':'#BC002D', 'Vistara':'#4A2E83', 'Delta':'#003DA5',
  'United':'#005DAA', 'Qatar Airways':'#5C0632', 'Garuda Indonesia':'#00704A',
  'Maldivian':'#007DC5', 'SriLankan Airlines':'#A50034',
}

export const TABS = [
  { id:'discover', label:'🗺 Discover' },
  { id:'plan',     label:'✨ AI Planner' },
  { id:'flights',  label:'✈ Flights' },
  { id:'budget',   label:'💰 Budget' },
  { id:'weather',  label:'🌤 Weather' },
  { id:'saved',    label:'♥ Saved' },
]

export const ORIGINS = ['BOM','DEL','BLR','MAA','CCU','HYD','COK','AMD']
export const POP_D   = ['DXB','SIN','LHR','JFK','CDG','ATH','KIX','DPS','MLE','GOI','BKK','NRT']
