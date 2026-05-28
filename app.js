/* ==========================================================================
   TRAVELLO — INTERACTIVE CORE APPLICATION LOGIC
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Core State Management for AI Planner
    const AppState = {
        destination: 'amalfi',
        budget: 6500,
        adults: 2,
        children: 2,
        duration: 7,
        luxury: 'premium',
        mood: 'relaxing',
        interests: ['wellness', 'gastronomy', 'history'],
        
        // Dynamic Generated Details
        calculatedTotal: 6200,
        itinerary: [],
        hotels: [],
        weather: { temp: '24°C', desc: 'Sunny & Delightful breeze', icon: 'fa-cloud-sun' },
        packing: []
    };

    // Database of Destination Specific AI Content
    const TravelDatabase = {
        amalfi: {
            title: "Amalfi Coast Luxury Escape",
            weather: { temp: '24°C', desc: 'Sunny & cliffside breeze', icon: 'fa-cloud-sun', advice: 'Perfect time for coastal sails, outdoor lemon-garden dining, and swimming.' },
            avgCostPerPersonDay: { eco: 220, premium: 450, signature: 950 },
            interestsMap: {
                wellness: { title: "Cliffside Spa Session", desc: "60-minute citrus oil aromatherapy overlooking the Salerno Gulf." },
                gastronomy: { title: "Michelin Gastronomy", desc: "Candlelit dinner at a secluded cliffside garden in Ravello." },
                hiking: { title: "Path of the Gods Hike", desc: "Guided scenic hike through high-elevation rustic olive paths." },
                history: { title: "Historic Amalfi Cathedral", desc: "Private historical guide through 9th-century Cloister of Paradise." }
            },
            hotels: {
                eco: [
                    { name: "Eco-Boutique Villa Maria", rating: 4, desc: "A gorgeous family-run organic farm villa overlooking Ravello cliff sides.", price: "$280/night", tag: "Eco Luxury", img: "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=400&q=80" },
                    { name: "Positano Green Sanctuary", rating: 4, desc: "Boutique apartments powered entirely by solar energy with private gardens.", price: "$320/night", tag: "Nature Retreat", img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=400&q=80" }
                ],
                premium: [
                    { name: "Hotel Santa Caterina", rating: 5, desc: "Art-nouveau historic villa perched on rocks with private elevator to beach club.", price: "$650/night", tag: "Premium Classic", img: "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=400&q=80" },
                    { name: "Le Sirenuse Positano", rating: 5, desc: "Renowned red palazzo, editorial design, Michelin dining, and Capri views.", price: "$850/night", tag: "Premium Classic", img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80" }
                ],
                signature: [
                    { name: "Palazzo Avino Infinito", rating: 5, desc: "12th-century aristocratic palace featuring standard private yacht concierge access.", price: "$1,850/night", tag: "Signature Tier", img: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=400&q=80" },
                    { name: "Belmond Hotel Caruso", rating: 5, desc: "Fabled mountaintop retreat with standard infinite heated cliffside pools.", price: "$2,100/night", tag: "Signature Tier", img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80" }
                ]
            },
            itineraryDays: [
                { main: "Arrival & Cliffside Aperitivo", detail: "Arrive at Naples airport where your private luxury transfer awaits. Check into your resort and enjoy a welcome Aperitivo overlooking Positano." },
                { main: "Capri & Blue Grotto Private Sail", detail: "Board a private wooden gozzo yacht. Cruise around the dramatic Faraglioni rocks, swim in secret coves, and explore Capri island." },
                { main: "Ravello Mountain Terraces & Gardens", detail: "Spend a slow morning in Ravello, wandering through the breathtaking cliffside botanical gardens of Villa Cimbrone and Villa Rufolo." },
                { main: "Limoncello Garden Masterclass", detail: "A sensory organic lemon farm experience. Learn ancient limoncello techniques and enjoy a farm-to-table lunch under lemon pergolas." },
                { main: "Ancient Pompeii Private Tour", detail: "Private chauffeur drive to Pompeii. Explore the legendary roman ruins accompanied by a certified archaeological expert." },
                { main: "Wellness Day & Coastal Dining", detail: "Indulge in a morning luxury spa session. In the evening, enjoy a private sunset boat ride followed by dining under cliffside candles." },
                { main: "Depart Amalfi", detail: "A final espresso on your private sea-view balcony before transfer to Naples for departure." }
            ]
        },
        kyoto: {
            title: "Kyoto Zen Temple & Tea Garden Escape",
            weather: { temp: '19°C', desc: 'Mild & misty wind', icon: 'fa-cloud-sun', advice: 'Excellent for walking through bamboo forests, temples, and drinking hot matcha.' },
            avgCostPerPersonDay: { eco: 180, premium: 380, signature: 800 },
            interestsMap: {
                wellness: { title: "Zazen Meditation Lesson", desc: "Private session led by a resident monk in a 14th-century temple." },
                gastronomy: { title: "Traditional Kaiseki", desc: "Multi-course Michelin-starred seasonal organic dinner by a private brook." },
                hiking: { title: "Mount Kurama Temple Hike", desc: "Peaceful forest trail connecting ancient shrines with outdoor hot springs." },
                history: { title: "Golden Pavilion Guided Walk", desc: "Discover historic Muromachi-era design with a local scholar." }
            },
            hotels: {
                eco: [
                    { name: "Boutique Ryokan Gion", rating: 4, desc: "Charming wooden lodge in Gion district offering futons and organic breakfasts.", price: "$200/night", tag: "Eco Luxury", img: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=400&q=80" },
                    { name: "Kyoto Forest Inn", rating: 4, desc: "Renovated traditional machiya town house powered entirely by clean energy.", price: "$240/night", tag: "Nature Retreat", img: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=400&q=80" }
                ],
                premium: [
                    { name: "Sowaka Ryokan & Spa", rating: 5, desc: "A luxurious restored monastery blending classic wooden screens with modern high-end baths.", price: "$550/night", tag: "Premium Classic", img: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=400&q=80" },
                    { name: "The Thousand Kyoto", rating: 5, desc: "State of the art minimalist design emphasizing quiet stone flow water features.", price: "$620/night", tag: "Premium Classic", img: "https://images.unsplash.com/photo-1542051841857-5f90071e7989?auto=format&fit=crop&w=400&q=80" }
                ],
                signature: [
                    { name: "Aman Kyoto Sanctuary", rating: 5, desc: "Set in a secret historic moss garden at the foothills of Mount Hidari Daimonji.", price: "$1,600/night", tag: "Signature Tier", img: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=400&q=80" },
                    { name: "Hoshinoya Kyoto", rating: 5, desc: "Accessed exclusively via a slow romantic wooden boat ride down the Oi river.", price: "$1,900/night", tag: "Signature Tier", img: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=400&q=80" }
                ]
            },
            itineraryDays: [
                { main: "Arrival at Historic Kyoto Ryokan", detail: "Arrive in Kyoto via bullet train. Check into your premium ryokan, receive your yukata, and enjoy hot botanical green tea." },
                { main: "Gion District & Shinto Shrine Walk", detail: "Wander Gion's preserved wooden streets with a local historian. Spot geiko, and enjoy a traditional multi-course dining experience." },
                { main: "Arashiyama Bamboo & Zen Moss Garden", detail: "Walk the soaring bamboo grove at dawn. Sit in quiet contemplation at Tenryu-ji's 700-year-old landscape garden." },
                { main: "Exclusive Matcha Tea Ceremony", detail: "Private master-class in a historical tea garden. Learn delicate whisking techniques from an award-winning family tea master." },
                { main: "Fushimi Inari Torii Gate Hike", detail: "Ascend the mountain through thousands of vermilion shrine gates. Enjoy scenic viewpoints overlooking historical Kyoto valley." },
                { main: "Kiyomizu-dera & Traditional Crafts", detail: "Visit the legendary cliff-perched wooden temple. Attend a private workshop on traditional organic pottery or calligraphy." },
                { main: "Kyoto Departure", detail: "A peaceful morning bathing in private Hinoki cypress wood baths before taking your private car to the Shinkansen terminal." }
            ]
        },
        swiss: {
            title: "Swiss Alpine Peak & Luxury Spa Journey",
            weather: { temp: '16°C', desc: 'Sunny peaks, cool alpine air', icon: 'fa-snowflake', advice: 'Perfect for mountain hiking, gondola sails, and wrapping up in cozy woolens.' },
            avgCostPerPersonDay: { eco: 250, premium: 480, signature: 1100 },
            interestsMap: {
                wellness: { title: "Thermal Glacier Waters Spa", desc: "Outdoor heated mineral pools directly framed by the Matterhorn." },
                gastronomy: { title: "Alpine Cheese & Wine tasting", desc: "Private mountainside chalet cheese fondue paired with rare local vintage wines." },
                hiking: { title: "5-Lakes Alpine Trail Trek", desc: "Breathtaking scenic hike reflecting peak glaciers in crystal waters." },
                history: { title: "Zermatt Historic Village Tour", desc: "Explore preserved medieval larch-wood barns and mountaineering lore." }
            },
            hotels: {
                eco: [
                    { name: "Zermatt Eco Chalet Hotel", rating: 4, desc: "A cozy zero-emission wood chalet utilizing geothermal heat and organic local linens.", price: "$300/night", tag: "Eco Luxury", img: "https://images.unsplash.com/photo-1454496522488-7a8e488e8606?auto=format&fit=crop&w=400&q=80" },
                    { name: "Alps Green Lodge", rating: 4, desc: "Beautiful passive house hotel nestled next to wildflower meadows.", price: "$340/night", tag: "Nature Retreat", img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80" }
                ],
                premium: [
                    { name: "Mont Cervin Palace Zermatt", rating: 5, desc: "Breathtaking classic grand hotel featuring traditional horse-carriage guest arrival.", price: "$650/night", tag: "Premium Classic", img: "https://images.unsplash.com/photo-1454496522488-7a8e488e8606?auto=format&fit=crop&w=400&q=80" },
                    { name: "The Omnia Mountain Lodge", rating: 5, desc: "Stunning modern glass and rock lodge cantilevered directly above Zermatt village.", price: "$780/night", tag: "Premium Classic", img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80" }
                ],
                signature: [
                    { name: "Cervo Mountain Resort Signature", rating: 5, desc: "Ski-in/ski-out chic luxury yurt huts with personal outdoor hot-tubs facing mountain peaks.", price: "$1,950/night", tag: "Signature Tier", img: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=400&q=80" },
                    { name: "Grand Hotel Zermatterhof", rating: 5, desc: "Legendary luxury palace. Absolute top-tier butler service, private helicopters.", price: "$2,300/night", tag: "Signature Tier", img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80" }
                ]
            },
            itineraryDays: [
                { main: "Arrival in Alpine Sanctuary", detail: "Board the scenic cogwheel train to car-free Zermatt. A horse-drawn carriage transfers you to your boutique peak lodge." },
                { main: "Gornergrat Panorama Train Ride", detail: "Ride the highest open-air railway in Europe. Take in dramatic views of 29 peaks rising above 4,000 meters." },
                { main: "Matterhorn Peak Gondola & Glacier Paradise", detail: "Ascend to 3,883m via state of the art heated crystal cabin lifts. Explore ancient blue glacial palaces carved deep in ice." },
                { main: "Private Chalet Wine & Fondue Tasting", detail: "Cozy afternoon by the fireplace inside a rustic private wooden chalet. Taste Swiss cheeses and vintage Valais wines." },
                { main: "Glacier Lake Reflection Walk", detail: "Embark on a slow, peaceful hike to Stellisee. Capture the Matterhorn reflecting mirror-like in pristine waters." },
                { main: "Thermal Mineral Bath & Spa Day", detail: "Total relaxation day. Soak in heated outdoor infinity pools under crisp mountain breezes." },
                { main: "Depart Zermatt", detail: "Enjoy a final croissant looking at glowing alpine sunrise peaks before private transfer out." }
            ]
        },
        bali: {
            title: "Ubud Jungle River & Wellness Sanctuary",
            weather: { temp: '28°C', desc: 'Tropical & warm balmy sun', icon: 'fa-sun', advice: 'Ideal for early morning jungle yoga, private pool swimming, and soft linen wear.' },
            avgCostPerPersonDay: { eco: 140, premium: 280, signature: 650 },
            interestsMap: {
                wellness: { title: "Sound Healing & Yoga", desc: "Private sunset sound bath at the breathtaking Pyramids of Chi." },
                gastronomy: { title: "Jungle River Candle Dinner", desc: "Stunning 7-course organic tasting menu directly suspended above Ayung river rapids." },
                hiking: { title: "Rice Terrace Ridge Walk", desc: "Sunrise walk along lush emerald ridges overlooking quiet bamboo valleys." },
                history: { title: "Tirta Empul Holy Water Blessing", desc: "Participate in private purification ritual led by a native priest." }
            },
            hotels: {
                eco: [
                    { name: "Bamboo Utopian Eco-Villas", rating: 4, desc: "Architectural masterpiece made entirely of hand-bent bamboo suspended over rice terraces.", price: "$160/night", tag: "Eco Luxury", img: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=400&q=80" },
                    { name: "Green Village Bali Resort", rating: 4, desc: "Private off-grid ecological homes integrated flawlessly within lush river forests.", price: "$200/night", tag: "Nature Retreat", img: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=400&q=80" }
                ],
                premium: [
                    { name: "Maya Ubud Resort & Spa", rating: 5, desc: "Vast jungle sanctuary offering premium river pool villas with outdoor stone bathtubs.", price: "$350/night", tag: "Premium Classic", img: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=400&q=80" },
                    { name: "Four Seasons Sayan Ubud", rating: 5, desc: "Lotus pond suspended bridge entrance, architectural genius, absolute privacy.", price: "$650/night", tag: "Premium Classic", img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80" }
                ],
                signature: [
                    { name: "Mandapa Ritz-Carlton Reserve", rating: 5, desc: "Exquisite traditional villas containing private dedicated 24/7 personal butler service.", price: "$1,150/night", tag: "Signature Tier", img: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=400&q=80" },
                    { name: "Como Shambhala Estate Sanctuary", rating: 5, desc: "The ultimate wellness compound worldwide. Custom holistic health concierges.", price: "$1,400/night", tag: "Signature Tier", img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80" }
                ]
            },
            itineraryDays: [
                { main: "Arrival in Jungle Sanctuary", detail: "Private luxury chauffeur pick-up from Denpasar. Arrive in Ubud, walk across a swinging bridge to your jungle villa." },
                { main: "Tegallalang Sunrise & Ridge Walk", detail: "Watch morning fog drift over emerald rice terraces. Return to your lodge for private organic riverfront breakfast." },
                { main: "Sacred Water Temple Blessing", detail: "Visit historical Tirta Empul. Experience private spiritual water purification led by a traditional village elder." },
                { main: "Organic Gastronomy Cooking Class", detail: "Pick fresh herbs from volcanic soil farm gardens and prepare organic Balinese specialties with a private chef." },
                { main: "Jungle Sound Healing & Botanical Spa", detail: "Immersive sound frequency therapy inside private bamboo domes. Indulge in an organic flower-petal bath." },
                { main: "Ayung River Private Rafting & Candle Dine", detail: "Enjoy a gentle river float surrounded by high waterfalls. End your trip with an intimate candlelit canopy banquet." },
                { main: "Depart Bali", detail: "A final tropical fruit smoothie looking out at forest views before transfer to airport." }
            ]
        },
        patagonia: {
            title: "Patagonia Wild Wilderness Glacier Escape",
            weather: { temp: '11°C', desc: 'Crisp wind, blue skies', icon: 'fa-wind', advice: 'Essential to pack highly reliable windproof jackets, hiking boots, and warm layers.' },
            avgCostPerPersonDay: { eco: 280, premium: 520, signature: 1200 },
            interestsMap: {
                wellness: { title: "Fjord-side Thermal Spa", desc: "Soak in hot volcanic mineral baths directly overlooking ice-blue fjords." },
                gastronomy: { title: "Authentic Patagonian Asado", desc: "Private wood-fired spit roast feast paired with deep rich Chilean Carmenere wines." },
                hiking: { title: "Torres Viewpoint Glacier Hike", desc: "Challenging trek to the majestic glacial lake directly below the massive stone towers." },
                history: { title: "Tehuelche Rock Paintings Cave", desc: "Hike to historical cave paintings dating back over 7,000 years with an anthropologist." }
            },
            hotels: {
                eco: [
                    { name: "EcoCamp Patagonia Domes", rating: 4, desc: "Stunning geodesic dome village powered by micro-hydro and solar, framing mountain peaks.", price: "$320/night", tag: "Eco Luxury", img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80" },
                    { name: "Patagonia River Green Lodge", rating: 4, desc: "Charming wood cabins constructed from local materials along rushing glacial creeks.", price: "$360/night", tag: "Nature Retreat", img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80" }
                ],
                premium: [
                    { name: "Explora Torres del Paine", rating: 5, desc: "Award-winning design sitting directly at the edge of Lake Pehoe with majestic peak views.", price: "$850/night", tag: "Premium Classic", img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80" },
                    { name: "Tierra Patagonia Lodge", rating: 5, desc: "Avant-garde architecture curved gracefully like wind along pure glacial lake shores.", price: "$980/night", tag: "Premium Classic", img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80" }
                ],
                signature: [
                    { name: "The Singular Patagonia Hotel", rating: 5, desc: "A post-industrial design masterpiece located inside an ultra-luxury heritage cold storage facility.", price: "$1,850/night", tag: "Signature Tier", img: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=400&q=80" },
                    { name: "Awasi Patagonia Luxury Domes", rating: 5, desc: "Absolutely private mountain villas, each with a personal dedicated 4x4 vehicle and private guide.", price: "$2,200/night", tag: "Signature Tier", img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80" }
                ]
            },
            itineraryDays: [
                { main: "Arrival in Farthest Wilds", detail: "Arrive at Punta Arenas. Board a private chauffeur vehicle traveling past roaring sheep farms to your fjord luxury lodge." },
                { main: "Lake Pehoe Sunset Sail & Glacier Walk", detail: "Board a premium catamaran. Cruise across icy blue waters to the towering face of Grey Glacier." },
                { main: "Torres Lookout Guided Expedition", detail: "Embark on an epic hike to the iconic granite needles towering over a milky-blue glacial lake basin." },
                { main: "Patagonian Asado Private Feast", detail: "Spend a slow afternoon at a remote historic estancia ranch. Feast on wood-fired lamb and drink vintage Chilean wine." },
                { main: "French Valley Fjord Hike", detail: "Trek between roaring glaciers and granite cliffs, listening to distant rumbles of avalanches echoing safely across the peaks." },
                { main: "Hot Spring Spa & Fjord Soak", detail: "A therapeutic day soaking in natural hot volcanic spring pools overlooking glacier channels." },
                { main: "Depart Patagonia", detail: "Chauffeur transfer back to airport. Final look at soaring condors riding wind currents." }
            ]
        },
        santorini: {
            title: "Santorini Caldera Sunset Luxury Escape",
            weather: { temp: '26°C', desc: 'Sunny Mediterranean warmth', icon: 'fa-sun', advice: 'Excellent for private sunset sails, swimming in volcanic waters, and breezy linens.' },
            avgCostPerPersonDay: { eco: 240, premium: 480, signature: 1000 },
            interestsMap: {
                wellness: { title: "Volcanic Mud Healing", desc: "Private mineral mud soak in the warm volcanic hot springs of Nea Kameni." },
                gastronomy: { title: "Caldera Cliff Wine Tasting", desc: "Taste rare volcanic-soil Assyrtiko wines paired with organic Mediterranean dishes." },
                hiking: { title: "Fira to Oia Ridge Walk", desc: "Stunning scenic walk along the steep caldera rim overlooking whitewashed towns." },
                history: { title: "Akrotiri Bronze Age Tour", desc: "Private guide through the remarkably preserved prehistoric Aegean city buried in volcanic ash." }
            },
            hotels: {
                eco: [
                    { name: "Cavo Tagoo Eco-Suites", rating: 4, desc: "Minimalist cave suites built with local volcanic stone utilizing clever natural sea cooling.", price: "$290/night", tag: "Eco Luxury", img: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=400&q=80" },
                    { name: "Santorini Green Windmill", rating: 4, desc: "A converted traditional whitewashed windmill utilizing wind turbines and organic bedding.", price: "$320/night", tag: "Nature Retreat", img: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=400&q=80" }
                ],
                premium: [
                    { name: "Grace Hotel Auberge Resorts", rating: 5, desc: "Iconic minimal whitewashed architecture with standard heated infinity pools overlooking Skaros Rock.", price: "$750/night", tag: "Premium Classic", img: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=400&q=80" },
                    { name: "Katikies Hotel Oia", rating: 5, desc: "Perched cliffside white cave suites, endless sky-blue pools, Michelin standard dining.", price: "$850/night", tag: "Premium Classic", img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80" }
                ],
                signature: [
                    { name: "Canaves Oia Epitome Luxury", rating: 5, desc: "Ultimate privacy away from crowds. Vast private villas with infinite pools and personal yacht access.", price: "$1,900/night", tag: "Signature Tier", img: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=400&q=80" },
                    { name: "Mystique Luxury Collection Resort", rating: 5, desc: "Hand-carved cave hotel nestled into vertical volcanic stone facing the caldera.", price: "$2,200/night", tag: "Signature Tier", img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80" }
                ]
            },
            itineraryDays: [
                { main: "Arrival on the Volcanic Rim", detail: "Arrive at Santorini airport. A private chauffeur transfers you to your white cave suite in Oia. Welcome champagne on cliff deck." },
                { main: "Private Catamaran Caldera Cruise", detail: "Board a private luxury catamaran. Sail to red and white beaches, swim in warm volcanic sulfur springs, and watch sunset at sea." },
                { main: "Fira to Oia Cliffside Hike", detail: "A majestic morning walk along the vertical crater rim, framing deep cobalt blue seas below." },
                { main: "Volcanic Wine Tasting Masterclass", detail: "Visit a traditional historic cave winery. Taste rare ancient volcanic vines paired with local cheese and olives." },
                { main: "Akrotiri Minoan Pompeii Private Walk", detail: "Explore the ruins of the Bronze Age Aegean civilization buried in ash, guided by a historical scholar." },
                { main: "Infinity Pool Spa & Sunset Dine", detail: "Morning mineral massage in your private cave spa. In the evening, enjoy cliffside gourmet dinner overlooking glowing sunset seas." },
                { main: "Depart Santorini", detail: "Enjoy a final Greek yogurt and honey under standard warm sun before private transfer to airport." }
            ]
        },
        goa: {
            title: "Goa Beach & Historic Portuguese Retreat",
            weather: { temp: '29°C', desc: 'Warm & tropical coastal breeze', icon: 'fa-sun', advice: 'Ideal for sun bathing, private yacht cruises, and historical chapel tours.' },
            avgCostPerPersonDay: { eco: 120, premium: 250, signature: 600 },
            interestsMap: {
                wellness: { title: "Ayurvedic Coastal Spa", desc: "90-minute holistic coconut oil head and body massage overlooking the Arabian Sea." },
                gastronomy: { title: "Traditional Goan Seafood Curry", desc: "Private beachside chef experience preparing local butter garlic crab and prawn vindaloo." },
                hiking: { title: "Dudhsagar Waterfall Trek", desc: "Challenging wilderness trail through Bhagwan Mahavir Sanctuary to the massive white-water falls." },
                history: { title: "UNESCO Old Goa Chapels", desc: "Explore the 16th-century Basilica of Bom Jesus and Se Cathedral with a private historian." }
            },
            hotels: {
                eco: [
                    { name: "Eco-Bamboo Beach Huts Mandrem", rating: 4, desc: "Charming sustainable huts constructed from local bamboo directly on Mandrem beach.", price: "$90/night", tag: "Eco Luxury", img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=400&q=80" },
                    { name: "Green Retreat Spice Farm Lodges", rating: 4, desc: "Rustic cottages integrated within an organic spice farm plantation.", price: "$110/night", tag: "Nature Retreat", img: "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=400&q=80" }
                ],
                premium: [
                    { name: "Taj Fort Aguada Beach Resort", rating: 5, desc: "Historic luxury beach resort integrated into the walls of a 17th-century Portuguese fortress.", price: "$280/night", tag: "Premium Classic", img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80" },
                    { name: "W Goa Vagator Beach", rating: 5, desc: "Modern architectural luxury nestled below the historic Chapora Fort ruins.", price: "$320/night", tag: "Premium Classic", img: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=400&q=80" }
                ],
                signature: [
                    { name: "The Leela Palace Goa Signature", rating: 5, desc: "Ultimate secluded sanctuary. Personal butler, private beach lagoon, and private golf course.", price: "$650/night", tag: "Signature Tier", img: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=400&q=80" },
                    { name: "Taj Exotica Resort & Spa South Goa", rating: 5, desc: "Mediterranean-style villa compound overlooking 56 acres of pristine white sands.", price: "$750/night", tag: "Signature Tier", img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80" }
                ]
            },
            itineraryDays: [
                { main: "Arrival in Sunny Tropical Goa", detail: "Arrive at Mopa/Dabolim airport where your private chauffeur transfers you to your resort. Welcome coconut water on beach deck." },
                { main: "Old Goa Portuguese Historical Tour", detail: "Discover UNESCO heritage chapels (Basilica of Bom Jesus) housing the relics of St. Francis Xavier, led by a local scholar." },
                { main: "Mandovi River Private Catamaran Sail", detail: "Board a private luxury catamaran. Watch playful dolphins leap and enjoy a traditional sunset coastal lunch." },
                { main: "Organic Spice Plantation & Choti Farm", detail: "Walk through vanilla and cardamom groves. Relish an authentic Goan buffet lunch served on traditional banana leaves." },
                { main: "Dudhsagar Waterfall Jeep Expedition", detail: "A private 4x4 jungle ride through the national park to the majestic four-tiered cascading white waterfalls." },
                { main: "South Goa Secluded Beach Spa Day", detail: "Morning mineral sea-salt massage. Spend a quiet afternoon on pristine sands followed by a private seafood dinner." },
                { main: "Depart Tropical Goa", detail: "Enjoy a final sunrise beach walk and fresh mango juice before checking out for your return flights." }
            ]
        },
        manali: {
            title: "Manali Alpine Valley & Snow Peak Escape",
            weather: { temp: '17°C', desc: 'Cool mountain breeze & sunny valleys', icon: 'fa-snowflake', advice: 'Excellent for valley treks, paragliding, natural hot springs, and visiting wooden temples.' },
            avgCostPerPersonDay: { eco: 110, premium: 220, signature: 550 },
            interestsMap: {
                wellness: { title: "Himalayan Natural Hot Springs", desc: "Private thermal sulfur mineral bath at Vashisht village overlooking alpine peaks." },
                gastronomy: { title: "Himachali Dham Traditional Feast", desc: "Multi-course authentic Himachali lunch prepared by traditional local community chefs." },
                hiking: { title: "Hadimba Temple Forest Trail", desc: "Walk through towering old deodar cedar pine trees around the 16th-century wooden pagoda temple." },
                history: { title: "Naggar Castle Historical Guide", desc: "Explore the ancient 15th-century wood-and-stone castle built by Raja Sidh Singh." }
            },
            hotels: {
                eco: [
                    { name: "Himachal Wood & Stone Eco-Cottages", rating: 4, desc: "Traditional architecture constructed from local cedar wood and hand-cut stones, zero-emission heat.", price: "$85/night", tag: "Eco Luxury", img: "https://images.unsplash.com/photo-1454496522488-7a8e488e8606?auto=format&fit=crop&w=400&q=80" },
                    { name: "Riverside Forest Wood Cabins", rating: 4, desc: "Cozy wood cabins directly bordering the rushing cold Beas river.", price: "$100/night", tag: "Nature Retreat", img: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=400&q=80" }
                ],
                premium: [
                    { name: "The Himalayan Resort & Castle", rating: 5, desc: "A magnificent Victorian Gothic-style castle hotel surrounded by apple orchards and peak views.", price: "$220/night", tag: "Premium Classic", img: "https://images.unsplash.com/photo-1454496522488-7a8e488e8606?auto=format&fit=crop&w=400&q=80" },
                    { name: "Solang Valley Himalayan Lodge", rating: 5, desc: "Boutique timber resort offering direct proximity to mountain adventure sports.", price: "$250/night", tag: "Premium Classic", img: "https://images.unsplash.com/photo-1454496522488-7a8e488e8606?auto=format&fit=crop&w=400&q=80" }
                ],
                signature: [
                    { name: "Span Resort & Spa South Manali", rating: 5, desc: "Vast riverside luxury villas featuring private mountain hiking concierges and outdoor heated spas.", price: "$580/night", tag: "Signature Tier", img: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=400&q=80" },
                    { name: "Wildflower Himalayan Glamping Yurts", rating: 5, desc: "State of the art geo-domes featuring transparent ceiling panels to look at stars above the peaks.", price: "$650/night", tag: "Signature Tier", img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80" }
                ]
            },
            itineraryDays: [
                { main: "Arrival in Mountain Sanctuary", detail: "Arrive at Bhuntar airport. A scenic 4x4 private car transfers you along Beas river cliffs to your valley resort. Welcome hot spiced chai." },
                { main: "Ancient Hadimba Wooden Temple Walk", detail: "Explore the iconic 16th-century wooden temple nestled in a giant historic cedar forest. Walk the silent pine floor trail." },
                { main: "Solang Valley Peak Paragliding", detail: "Take a scenic ropeway cable car. Experience tandem paragliding soaring high above snowy pine mountains." },
                { main: "Naggar Castle & Wood Art", detail: "Wander through the ancient stone-and-wood castle overlooking the Kullu valley. Visit local wool weaving craft shops." },
                { main: "Jogini Waterfalls & Vashisht Thermal Baths", detail: "A peaceful morning hike through old villages to high mountain waterfalls. Return to soak in private natural hot springs." },
                { main: "Riverside Apple Orchard Cider tasting", detail: "Slow afternoon wandering vast family apple orchards. Sip fresh local cider and eat traditional wood-fired Himachali breads." },
                { main: "Depart Manali Peaks", detail: "Enjoy a final cup of coffee looking out at massive snowy peaks before your chauffeur vehicle transfers you back out." }
            ]
        }
    };

    // UI Element Binding
    const UI = {
        // Floating Navbar scroll tracking
        navbar: document.getElementById('navbar'),
        mobileToggle: document.getElementById('mobile-toggle-btn'),
        navMenu: document.getElementById('nav-menu'),
        navLinks: document.querySelectorAll('.nav-link'),
        
        // Hero Slider
        slides: document.querySelectorAll('.hero-slider .slide'),
        heroPrev: document.getElementById('hero-prev'),
        heroNext: document.getElementById('hero-next'),
        heroDotsContainer: document.getElementById('hero-dots'),
        heroQuickSearch: document.getElementById('hero-quick-search'),
        heroSearchBtn: document.getElementById('hero-search-btn'),
        
        // Planner Inputs
        destSelect: document.getElementById('planner-destination'),
        budgetSlider: document.getElementById('planner-budget'),
        budgetVal: document.getElementById('budget-val'),
        adultCount: document.getElementById('adult-count'),
        adultDec: document.getElementById('adult-dec'),
        adultInc: document.getElementById('adult-inc'),
        childCount: document.getElementById('child-count'),
        childDec: document.getElementById('child-dec'),
        childInc: document.getElementById('child-inc'),
        durationSlider: document.getElementById('planner-duration'),
        durationVal: document.getElementById('duration-val'),
        luxuryBtns: document.querySelectorAll('.luxury-btn'),
        moodChips: document.querySelectorAll('.mood-chip'),
        interestChecks: {
            wellness: document.getElementById('interest-wellness'),
            gastronomy: document.getElementById('interest-gastronomy'),
            hiking: document.getElementById('interest-hiking'),
            history: document.getElementById('interest-history')
        },
        btnGenerate: document.getElementById('btn-generate-itinerary'),
        
        // Planner Outputs
        tabBtns: document.querySelectorAll('.tab-btn'),
        tabContents: document.querySelectorAll('.tab-content'),
        itineraryTitle: document.getElementById('itinerary-title'),
        itineraryMeta: document.getElementById('itinerary-meta'),
        pricePill: document.getElementById('itinerary-price-pill'),
        daysContainer: document.getElementById('itinerary-days-container'),
        hotelsContainer: document.getElementById('accommodation-container'),
        budgetBreakdownTotal: document.getElementById('budget-breakdown-total'),
        bValHotels: document.getElementById('b-val-hotels'),
        bValFlights: document.getElementById('b-val-flights'),
        bValFood: document.getElementById('b-val-food'),
        bValActivities: document.getElementById('b-val-activities'),
        weatherIcon: document.getElementById('weather-icon'),
        weatherTemp: document.getElementById('weather-temp'),
        weatherDesc: document.getElementById('weather-desc'),
        weatherAdvice: document.getElementById('weather-advice'),
        packingContainer: document.getElementById('packing-container'),

        // Map
        mapHotspots: document.querySelectorAll('.map-hotspot'),
        mapPopover: document.getElementById('map-popover'),
        popClose: document.getElementById('map-popover-close'),
        btnMapLoadPlanner: document.getElementById('btn-map-load-planner'),
        
        // Destination Cards
        filterBtns: document.querySelectorAll('.filter-btn'),
        destCards: document.querySelectorAll('.destination-card'),
        
        // FAQ
        faqCards: document.querySelectorAll('.faq-card'),
        
        // Chatbot Planeyy
        chatbotBtn: document.getElementById('planeyy-trigger'),
        chatbotPanel: document.getElementById('planeyy-panel'),
        chatbotClose: document.getElementById('planeyy-close'),
        chatInput: document.getElementById('chat-user-input'),
        chatForm: document.getElementById('chat-form'),
        chatContainer: document.getElementById('chat-messages-container'),
        promptChips: document.querySelectorAll('.prompt-chip')
    };

    /* ==========================================================================
       1. FLOATING NAVBAR SCROLL & MOBILE INTERACT
       ========================================================================== */
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            UI.navbar.classList.add('scrolled');
        } else {
            UI.navbar.classList.remove('scrolled');
        }
        
        // Scroll spy active highlighting
        let currentSection = "";
        const sections = document.querySelectorAll('section, header');
        sections.forEach(sec => {
            const top = sec.offsetTop;
            if (window.pageYOffset >= top - 150) {
                currentSection = sec.getAttribute('id');
            }
        });
        
        UI.navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    });

    // Mobile collapsible menu toggle
    if (UI.mobileToggle) {
        UI.mobileToggle.addEventListener('click', () => {
            UI.mobileToggle.classList.toggle('active');
            UI.navMenu.classList.toggle('active');
        });
    }

    UI.navLinks.forEach(link => {
        link.addEventListener('click', () => {
            UI.mobileToggle.classList.remove('active');
            UI.navMenu.classList.remove('active');
        });
    });


    /* ==========================================================================
       2. Fullscreen cinematic slideshow logic
       ========================================================================== */
    let activeSlideIndex = 0;
    let sliderTimer = null;

    function buildSliderDots() {
        if (!UI.heroDotsContainer) return;
        UI.heroDotsContainer.innerHTML = '';
        UI.slides.forEach((_, idx) => {
            const dot = document.createElement('div');
            dot.classList.add('slider-dot');
            if (idx === 0) dot.classList.add('active');
            dot.addEventListener('click', () => gotoSlide(idx));
            UI.heroDotsContainer.appendChild(dot);
        });
    }

    function gotoSlide(idx) {
        UI.slides[activeSlideIndex].classList.remove('active');
        const dots = document.querySelectorAll('.slider-dot');
        if (dots.length > activeSlideIndex) dots[activeSlideIndex].classList.remove('active');
        
        activeSlideIndex = idx;
        
        UI.slides[activeSlideIndex].classList.add('active');
        if (dots.length > activeSlideIndex) dots[activeSlideIndex].classList.add('active');
        resetSliderTimer();
    }

    function nextSlide() {
        let nextIdx = (activeSlideIndex + 1) % UI.slides.length;
        gotoSlide(nextIdx);
    }

    function prevSlide() {
        let prevIdx = (activeSlideIndex - 1 + UI.slides.length) % UI.slides.length;
        gotoSlide(prevIdx);
    }

    function resetSliderTimer() {
        if (sliderTimer) clearInterval(sliderTimer);
        sliderTimer = setInterval(nextSlide, 6000); // 6s transition
    }

    if (UI.heroNext) UI.heroNext.addEventListener('click', nextSlide);
    if (UI.heroPrev) UI.heroPrev.addEventListener('click', prevSlide);

    buildSliderDots();
    resetSliderTimer();


    /* ==========================================================================
       3. AI PLANNER STATE UPDATES & CALCULATION ENGINE
       ========================================================================== */
    
    // Budget & Duration range slider updates
    if (UI.budgetSlider) {
        UI.budgetSlider.addEventListener('input', (e) => {
            AppState.budget = parseInt(e.target.value);
            UI.budgetVal.textContent = `$${AppState.budget.toLocaleString()}`;
        });
    }

    if (UI.durationSlider) {
        UI.durationSlider.addEventListener('input', (e) => {
            AppState.duration = parseInt(e.target.value);
            UI.durationVal.textContent = `${AppState.duration} Days`;
        });
    }

    // Traveler steppers logic
    function setupStepper(btnDec, btnInc, labelVal, key) {
        if (!btnDec) return;
        btnDec.addEventListener('click', () => {
            if (AppState[key] > 0) {
                AppState[key]--;
                labelVal.textContent = AppState[key];
            }
        });
        btnInc.addEventListener('click', () => {
            AppState[key]++;
            labelVal.textContent = AppState[key];
        });
    }
    setupStepper(UI.adultDec, UI.adultInc, UI.adultCount, 'adults');
    setupStepper(UI.childDec, UI.childInc, UI.childCount, 'children');

    // Luxury selections buttons active toggling
    UI.luxuryBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            UI.luxuryBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            AppState.luxury = btn.getAttribute('data-level');
        });
    });

    // Mood chips toggling
    UI.moodChips.forEach(chip => {
        chip.addEventListener('click', () => {
            UI.moodChips.forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            AppState.mood = chip.getAttribute('data-mood');
        });
    });

    // Interests checklist array syncing
    function syncInterests() {
        AppState.interests = [];
        for (const [key, element] of Object.entries(UI.interestChecks)) {
            if (element && element.checked) {
                AppState.interests.push(key);
            }
        }
    }

    // Dynamic Recalculator Engine
    function recalculateItinerary() {
        syncInterests();
        AppState.destination = UI.destSelect.value;
        
        const data = TravelDatabase[AppState.destination];
        if (!data) return;

        // Math algorithm to determine total costs dynamically based on choices
        const multiplier = AppState.luxury === 'eco' ? 0.8 : (AppState.luxury === 'signature' ? 2.2 : 1.2);
        const baseCostPerDay = data.avgCostPerPersonDay[AppState.luxury];
        const travelersCount = AppState.adults + AppState.children;
        
        // Children discount calculation (standard 35%)
        const weightTravelers = AppState.adults + (AppState.children * 0.65);
        let calculatedTotal = Math.round(baseCostPerDay * weightTravelers * AppState.duration);
        
        // Cap budget if mathematically exceeds user slider
        if (calculatedTotal > AppState.budget) {
            // Apply slight downgrades dynamically to keep inside slider
            calculatedTotal = Math.round(AppState.budget * 0.95);
        }

        AppState.calculatedTotal = calculatedTotal;
        
        // Assemble Lodging Choices (limited to 2 match luxury)
        AppState.hotels = data.hotels[AppState.luxury] || [];

        // Assemble Local Weather
        AppState.weather = data.weather;

        // Assemble Custom Packing items based on Mood & Destination
        let packing = [
            "Breathable travel attire & comfortable layers",
            "Important travel credentials & digital reservations",
            "A high-quality travel journal & camera"
        ];
        
        if (AppState.luxury === 'signature') {
            packing.unshift("Chic semi-formal / formal dinner dress and blazer");
        }
        if (AppState.destination === 'swiss' || AppState.destination === 'patagonia') {
            packing.push("Sturdy waterproof hiking footwear & windbreakers");
        } else {
            packing.push("Swimwear, high SPF eco-sunscreen, and sunglasses");
        }
        AppState.packing = packing;

        // Day-by-Day itinerary timeline assembler (sliced to duration)
        let itinerary = [];
        const maxDays = Math.min(AppState.duration, data.itineraryDays.length);
        
        for (let i = 0; i < maxDays; i++) {
            let dayText = data.itineraryDays[i];
            let title = dayText.main;
            let description = dayText.detail;
            
            // Check for kids family alternative injection
            if (AppState.children > 0 && i === 2) {
                if (AppState.destination === 'amalfi') {
                    title = "Positano Beach Family Kayak & Gelato Tasting";
                    description = "A peaceful kid-friendly morning rowing along Positano coves followed by tasting local high-end organic fruit gelatos.";
                } else if (AppState.destination === 'kyoto') {
                    title = "Monkey Park Iwatayama & Railway Museum";
                    description = "Take the children to meet wild monkeys at Iwatayama peak. Spend a fascinating afternoon exploring giant historical locomotives.";
                } else if (AppState.destination === 'swiss') {
                    title = "Wolli Alpine Family Fun Park Ascent";
                    description = "Ascend the Sunnegga cable car to the Wolli playground where children can slide safely surrounded by Matterhorn peak views.";
                } else if (AppState.destination === 'bali') {
                    title = "Sacred Monkey Forest & Organic Chocolate Workshop";
                    description = "Walk past ancient trees in Ubud's historic forest monkey reserve. Learn how to wrap coconut oil chocolates together.";
                }
            }

            itinerary.push({ dayNum: i + 1, title, description });
        }

        // If user duration is longer than standard databases, duplicate last relaxing day
        if (AppState.duration > maxDays) {
            for (let i = maxDays; i < AppState.duration; i++) {
                itinerary.push({
                    dayNum: i + 1,
                    title: "Leisure & Unscheduled Exploration",
                    description: "Enjoy a fully relaxing morning in your private villa pool. Consult Planeyy in real-time to locate nearby vintage shops or private dining spots."
                });
            }
        }
        
        AppState.itinerary = itinerary;

        // Render recalculated results to UI!
        renderPlannerUI();
    }

    // Render Planner results DOM elements
    function renderPlannerUI() {
        const destText = UI.destSelect.options[UI.destSelect.selectedIndex].text;
        
        // Titles and price pills
        UI.itineraryTitle.textContent = destText;
        UI.itineraryMeta.innerHTML = `<i class="fa-solid fa-compass"></i> ${AppState.duration} Days &bull; ${AppState.adults + AppState.children} Guests &bull; ${AppState.mood.toUpperCase()} Mood`;
        UI.pricePill.textContent = `$${AppState.calculatedTotal.toLocaleString()}`;
        
        // Render timeline days dropdown accordions
        UI.daysContainer.innerHTML = '';
        AppState.itinerary.forEach((day, idx) => {
            const dayCard = document.createElement('div');
            dayCard.classList.add('day-card');
            if (idx === 0) dayCard.classList.add('open'); // Open first card by default

            dayCard.innerHTML = `
                <button class="day-header">
                    <div class="day-title-block">
                        <span class="day-num">${day.dayNum}</span>
                        <h5>Day ${day.dayNum}: ${day.title}</h5>
                    </div>
                    <i class="fa-solid fa-chevron-down arrow-icon"></i>
                </button>
                <div class="day-body">
                    <ul class="itinerary-activities">
                        <li class="act-item">
                            <strong>Featured Excursion:</strong>
                            <p>${day.description}</p>
                        </li>
                    </ul>
                </div>
            `;
            
            // Add click interaction for Day Accordion
            dayCard.querySelector('.day-header').addEventListener('click', () => {
                dayCard.classList.toggle('open');
            });

            UI.daysContainer.appendChild(dayCard);
        });

        // Render Stays cards
        UI.hotelsContainer.innerHTML = '';
        AppState.hotels.forEach(hotel => {
            const card = document.createElement('div');
            card.classList.add('hotel-card');
            
            let stars = '';
            for (let s=0; s<hotel.rating; s++) { stars += '<i class="fa-solid fa-star"></i> '; }

            card.innerHTML = `
                <div class="hotel-img" style="background-image: url('${hotel.img}')"></div>
                <div class="hotel-body">
                    <div class="hotel-rating">${stars}</div>
                    <h5 class="hotel-name">${hotel.name}</h5>
                    <p class="hotel-desc">${hotel.desc}</p>
                    <div class="hotel-meta">
                        <span class="tag">${hotel.tag}</span>
                        <span class="price">${hotel.price}</span>
                    </div>
                </div>
            `;
            UI.hotelsContainer.appendChild(card);
        });

        // Render smart budget cost allocations
        UI.budgetBreakdownTotal.textContent = `$${AppState.calculatedTotal.toLocaleString()}`;
        
        const priceHotels = Math.round(AppState.calculatedTotal * 0.45);
        const priceFlights = Math.round(AppState.calculatedTotal * 0.25);
        const priceFood = Math.round(AppState.calculatedTotal * 0.20);
        const priceActivities = Math.round(AppState.calculatedTotal * 0.10);

        UI.bValHotels.textContent = `$${priceHotels.toLocaleString()}`;
        UI.bValFlights.textContent = `$${priceFlights.toLocaleString()}`;
        UI.bValFood.textContent = `$${priceFood.toLocaleString()}`;
        UI.bValActivities.textContent = `$${priceActivities.toLocaleString()}`;

        // Render Weather & Pack Checklist
        UI.weatherTemp.textContent = AppState.weather.temp;
        UI.weatherDesc.textContent = AppState.weather.desc;
        UI.weatherAdvice.textContent = AppState.weather.advice;
        
        // Remove existing weather icon classes and add the dynamic one
        UI.weatherIcon.className = "fa-solid weather-icon " + AppState.weather.icon;

        UI.packingContainer.innerHTML = '';
        AppState.packing.forEach(item => {
            const li = document.createElement('li');
            li.innerHTML = `<i class="fa-regular fa-square"></i> <span>${item}</span>`;
            li.addEventListener('click', () => {
                const icon = li.querySelector('i');
                icon.classList.toggle('fa-square');
                icon.classList.toggle('fa-square-check');
            });
            UI.packingContainer.appendChild(li);
        });
    }

    // Bind event trigger for PLANNER recalculate
    if (UI.btnGenerate) {
        UI.btnGenerate.addEventListener('click', recalculateItinerary);
    }


    /* ==========================================================================
       4. OUTLET TABS FOR PLANNER RESULTS CARD
       ========================================================================== */
    UI.tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            UI.tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const targetTab = btn.getAttribute('data-tab');
            UI.tabContents.forEach(content => {
                content.classList.remove('active');
                if (content.getAttribute('id') === `tab-${targetTab}`) {
                    content.classList.add('active');
                }
            });
        });
    });


    /* ==========================================================================
       5. INTERACTIVE WORLD MAP NODES AND OVERLAY POPUPS
       ========================================================================== */
    let selectedMapDest = 'amalfi';

    UI.mapHotspots.forEach(spot => {
        spot.addEventListener('click', (e) => {
            // Find target element bounds to place popover floating
            const destId = spot.getAttribute('data-id');
            selectedMapDest = destId;
            const data = TravelDatabase[destId];
            if (!data) return;

            // Load popover detail text
            document.getElementById('pop-title').textContent = UI.destSelect.querySelector(`option[value="${destId}"]`).text;
            document.getElementById('pop-weather').textContent = data.weather.temp;
            
            const baseCost = data.avgCostPerPersonDay.premium * 7;
            document.getElementById('pop-price').textContent = `$${baseCost.toLocaleString()} avg`;
            document.getElementById('pop-desc').textContent = data.weather.desc + ". " + data.weather.advice.slice(0, 70) + "...";
            
            // Add a beautiful matching background photo
            const popImg = document.getElementById('pop-img');
            if (destId === 'amalfi') popImg.style.backgroundImage = "url('https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=400&q=80')";
            if (destId === 'kyoto') popImg.style.backgroundImage = "url('https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=400&q=80')";
            if (destId === 'swiss') popImg.style.backgroundImage = "url('https://images.unsplash.com/photo-1454496522488-7a8e488e8606?auto=format&fit=crop&w=400&q=80')";
            if (destId === 'bali') popImg.style.backgroundImage = "url('https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=400&q=80')";
            if (destId === 'patagonia') popImg.style.backgroundImage = "url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80')";
            if (destId === 'santorini') popImg.style.backgroundImage = "url('https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=400&q=80')";

            // Load attractions bullets
            const attContainer = document.getElementById('pop-attractions');
            attContainer.innerHTML = '';
            
            let limit = 0;
            for (const [key, val] of Object.entries(data.interestsMap)) {
                if (limit >= 3) break;
                const span = document.createElement('span');
                span.textContent = val.title;
                attContainer.appendChild(span);
                limit++;
            }

            // Open Map Popover
            UI.mapPopover.classList.add('active');
        });
    });

    if (UI.popClose) {
        UI.popClose.addEventListener('click', () => {
            UI.mapPopover.classList.remove('active');
        });
    }

    // Action button inside Popover: Loads clicked destination straight into Planzz Planner!
    if (UI.btnMapLoadPlanner) {
        UI.btnMapLoadPlanner.addEventListener('click', () => {
            loadDestinationToUI(selectedMapDest);
            UI.mapPopover.classList.remove('active');
            
            // Scroll user smooth straight down to Planzz section
            document.getElementById('planzz').scrollIntoView({ behavior: 'smooth' });
        });
    }

    // Global utility function that changes selector and forces planner updates
    window.loadDestinationToUI = function(destId) {
        if (!destId) return;
        UI.destSelect.value = destId;
        recalculateItinerary();
    };


    /* ==========================================================================
       6. DESTINATIONS SECTION FILTER CATEGORIES
       ========================================================================== */
    UI.filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            UI.filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const category = btn.getAttribute('data-category');
            
            UI.destCards.forEach(card => {
                const cardTags = card.getAttribute('data-category');
                if (category === 'all' || cardTags.includes(category)) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });


    /* ==========================================================================
       7. FAQ ACCORDION OPEN/CLOSE
       ========================================================================== */
    UI.faqCards.forEach(card => {
        const trigger = card.querySelector('.faq-trigger');
        if (trigger) {
            trigger.addEventListener('click', () => {
                const isOpen = card.classList.contains('open');
                
                // Close all other FAQ cards first
                UI.faqCards.forEach(c => c.classList.remove('open'));
                
                if (!isOpen) {
                    card.classList.add('open');
                }
            });
        }
    });


    /* ==========================================================================
       8. FLOATING CHATBOT “PLANEYY” CONVERSATIONAL ENGINE
       ========================================================================== */
    
    // Toggle chatbot expand panel
    if (UI.chatbotBtn) {
        UI.chatbotBtn.addEventListener('click', () => {
            UI.chatbotPanel.classList.toggle('active');
        });
    }

    if (UI.chatbotClose) {
        UI.chatbotClose.addEventListener('click', () => {
            UI.chatbotPanel.classList.remove('active');
        });
    }

    // User chats typing submit logic
    if (UI.chatForm) {
        UI.chatForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const text = UI.chatInput.value.trim();
            if (!text) return;
            
            appendChatMessage(text, 'user');
            UI.chatInput.value = '';
            
            // Simulates typing delays
            simulateBotResponse(text);
        });
    }

    // Quick suggestions chips logic
    UI.promptChips.forEach(chip => {
        chip.addEventListener('click', () => {
            const prompt = chip.getAttribute('data-prompt');
            appendChatMessage(chip.textContent, 'user');
            simulateBotResponse(prompt);
        });
    });

    function appendChatMessage(msg, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.classList.add('chat-message', sender);
        messageDiv.innerHTML = `<div class="message-content">${msg}</div>`;
        UI.chatContainer.appendChild(messageDiv);
        
        // Scroll bottom inside box
        UI.chatContainer.scrollTop = UI.chatContainer.scrollHeight;
    }

    // Generates responses from Planeyy
    function simulateBotResponse(userMsg) {
        // Render typing bubble
        const typingDiv = document.createElement('div');
        typingDiv.classList.add('chat-message', 'bot', 'typing-msg');
        typingDiv.innerHTML = `<div class="message-content"><i class="fa-solid fa-ellipsis fa-bounce"></i> Planeyy is writing...</div>`;
        UI.chatContainer.appendChild(typingDiv);
        UI.chatContainer.scrollTop = UI.chatContainer.scrollHeight;

        setTimeout(() => {
            // Remove typing bubble
            typingDiv.remove();
            
            const lowerMsg = userMsg.toLowerCase();
            let botReply = "That sounds fascinating. I'd love to help you build a personalized luxury itinerary. Could you please clarify your preferred budget or tell me which of our visual nodes on the world map you'd like to load first?";

            if (lowerMsg.includes('romantic') || lowerMsg.includes('gem')) {
                botReply = "🌅 <strong>Planeyy Luxury Tip:</strong> For absolute romance, I highly recommend loading our <em>Amalfi Coast</em> destination! Tucked between Positano and Amalfi is a tiny fiord called <strong>Furore Fiord</strong>. It features a spectacular stone arch bridge enclosing a hidden cove beach. <br><br><button class='btn btn-primary btn-sm' style='margin-top:8px' onclick='loadDestinationToUI(\"amalfi\")'>🌅 Plan Amalfi Romantic Escape</button>";
            } else if (lowerMsg.includes('bali') || lowerMsg.includes('family')) {
                botReply = "🌴 <strong>Family & Organic Retreats:</strong> Bali is absolutely delightful for multi-generation families. I can recommend gorgeous off-grid architectural bamboo villas overlooking rice terraces. Our Bali package includes daily sunset yoga, water temple blessings, and river floats.<br><br><button class='btn btn-primary btn-sm' style='margin-top:8px' onclick='loadDestinationToUI(\"bali\")'>🌴 Set Planner to Bali</button>";
            } else if (lowerMsg.includes('patagonia') || lowerMsg.includes('nature')) {
                botReply = "🏔️ <strong>Pure Wilderness:</strong> Patagonia features magnificent ice glaciers and vast rocky summits. For nature retreats, I recommend setting luxury levels to <strong>Signature Tier</strong>. This unlocks awasi geodesic yurt domes with personal 4x4 vehicles and certified guides.<br><br><button class='btn btn-primary btn-sm' style='margin-top:8px' onclick='loadDestinationToUI(\"patagonia\")'>🏔️ Recalculate Patagonia Nature</button>";
            } else if (lowerMsg.includes('kyoto') || lowerMsg.includes('luxury')) {
                botReply = "⛩️ <strong>Imperial Zen Luxury:</strong> In Kyoto, we unlock elite 12th-century aristocrat Ryokans like <em>Aman Kyoto</em> or <em>Hoshinoya</em>. Travel includes private monks for zazen meditation and private kaiseki garden dining.<br><br><button class='btn btn-primary btn-sm' style='margin-top:8px' onclick='loadDestinationToUI(\"kyoto\")'>⛩️ Set Kyoto Luxury</button>";
            } else if (lowerMsg.includes('swiss') || lowerMsg.includes('mountain')) {
                botReply = "❄️ <strong>Alpine Peak Heights:</strong> Zermatt, Switzerland is ideal for clean, high-elevation thermal spas and Matterhorn views. Children love Wolli activity park, and couples love private chalet cheese tastings.<br><br><button class='btn btn-primary btn-sm' style='margin-top:8px' onclick='loadDestinationToUI(\"swiss\")'>❄️ Set Planner to Swiss Alps</button>";
            }

            appendChatMessage(botReply, 'bot');
        }, 1500); // 1.5s typing delay simulation
    }


    // 9. Hero search submission redirects to Planner
    if (UI.heroSearchBtn) {
        UI.heroSearchBtn.addEventListener('click', () => {
            const query = UI.heroQuickSearch.value.trim().toLowerCase();
            if (!query) return;

            let target = 'amalfi';
            if (query.includes('kyoto') || query.includes('japan')) target = 'kyoto';
            if (query.includes('swiss') || query.includes('alps') || query.includes('switzerland')) target = 'swiss';
            if (query.includes('bali') || query.includes('ubud') || query.includes('indonesia')) target = 'bali';
            if (query.includes('patagonia') || query.includes('chile')) target = 'patagonia';
            if (query.includes('santorini') || query.includes('greece') || query.includes('sunset')) target = 'santorini';
            if (query.includes('goa') || query.includes('india')) target = 'goa';
            if (query.includes('manali') || query.includes('himachal')) target = 'manali';

            loadDestinationToUI(target);
            document.getElementById('planzz').scrollIntoView({ behavior: 'smooth' });
        });
    }


    // 10. Mobile Bottom Navigation Active Tracking & Trigger
    const mobileNavItems = document.querySelectorAll('.mobile-nav-item');
    const mobileChatTrigger = document.getElementById('mobile-chat-trigger');

    mobileNavItems.forEach(item => {
        item.addEventListener('click', (e) => {
            // Remove active classes from tab items
            mobileNavItems.forEach(i => i.classList.remove('active'));
            
            // Check if it is the chat trigger
            if (item.id === 'mobile-chat-trigger') {
                e.preventDefault();
                UI.chatbotPanel.classList.toggle('active');
                if (UI.chatbotPanel.classList.contains('active')) {
                    item.classList.add('active');
                }
                return;
            }

            // Otherwise, make it active
            item.classList.add('active');
        });
    });

    // Close bot panel should clear mobile chat active class
    if (UI.chatbotClose) {
        const originalClose = UI.chatbotClose.onclick;
        UI.chatbotClose.addEventListener('click', () => {
            if (mobileChatTrigger) mobileChatTrigger.classList.remove('active');
        });
    }

    // Scroll active highlighting sync for mobile bottom nav
    window.addEventListener('scroll', () => {
        let currentSection = "";
        const sections = document.querySelectorAll('section, header');
        sections.forEach(sec => {
            const top = sec.offsetTop;
            if (window.pageYOffset >= top - 150) {
                currentSection = sec.getAttribute('id');
            }
        });

        mobileNavItems.forEach(item => {
            if (item.id === 'mobile-chat-trigger') return;
            item.classList.remove('active');
            const href = item.getAttribute('href');
            if (href === '#' && (currentSection === 'home' || !currentSection)) {
                item.classList.add('active');
            } else if (href === `#${currentSection}`) {
                item.classList.add('active');
            }
        });
    });

    // Initialize Application Recalculation on page load!
    recalculateItinerary();
});
