-- Sample data for PrinceTravels. Idempotent: rows are matched on slug / name.

insert into public.destinations (slug, name, country, region, description, image_url, featured) values
('goa', 'Goa', 'India', 'Asia', 'Golden beaches, Portuguese-era churches, spice farms and lively night markets on India''s west coast.', 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=80', true),
('kerala', 'Kerala', 'India', 'Asia', 'Houseboats on palm-fringed backwaters, misty tea estates in Munnar and Ayurvedic retreats.', 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=80', true),
('rajasthan', 'Rajasthan', 'India', 'Asia', 'Palaces, desert forts and colourful bazaars across Jaipur, Jodhpur, Udaipur and Jaisalmer.', 'https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1200&q=80', true),
('ladakh', 'Ladakh', 'India', 'Asia', 'High mountain passes, turquoise lakes and ancient monasteries in the Himalayan rain shadow.', 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1200&q=80', true),
('bali', 'Bali', 'Indonesia', 'Asia', 'Rice terraces, cliff-top temples, surf beaches and a laid-back island rhythm.', 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80', true),
('dubai', 'Dubai', 'UAE', 'Middle East', 'Skyline icons, desert safaris, gold souks and world-class shopping.', 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80', true),
('maldives', 'Maldives', 'Maldives', 'Asia', 'Overwater villas, coral reefs and some of the clearest water on the planet.', 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1200&q=80', true),
('switzerland', 'Switzerland', 'Switzerland', 'Europe', 'Alpine villages, scenic rail journeys and snow-capped peaks year-round.', 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1200&q=80', true),
('thailand', 'Thailand', 'Thailand', 'Asia', 'Street food, island hopping, golden temples and buzzing Bangkok nights.', 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=1200&q=80', false),
('paris', 'Paris', 'France', 'Europe', 'Boulevards, museums, cafés and river cruises in the City of Light.', 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=80', false)
on conflict (slug) do nothing;

insert into public.tours
  (slug, title, destination_id, category, summary, description, duration_days, price, old_price, group_size, difficulty, rating, reviews_count, image_url, gallery, highlights, includes, excludes, itinerary, featured)
values
('goa-beach-escape', 'Goa Beach & Heritage Escape', (select id from public.destinations where slug = 'goa'), 'beach',
 'Five easy days of beaches, old Goa churches, a spice farm lunch and a sunset river cruise.',
 'Split your time between the quieter beaches of South Goa and the heritage lanes of Panjim. Stay in a boutique beach resort, explore UNESCO-listed churches, and end each day with a sunset by the sea.',
 5, 18999, 22999, 14, 'Easy', 4.7, 128,
 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1400&q=80',
 array['https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80','https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1200&q=80'],
 array['Sunset cruise on the Mandovi river','Old Goa churches walking tour','Spice plantation lunch','Free day at Palolem beach'],
 array['4 nights beach resort','Daily breakfast','Airport transfers','Guided heritage walk','River cruise tickets'],
 array['Flights','Lunch and dinner unless stated','Personal expenses'],
 '[{"day":1,"title":"Arrive in Goa","details":"Airport pickup, check in and an evening at leisure on the beach."},{"day":2,"title":"Old Goa & Panjim","details":"Guided walk through Old Goa churches and the Fontainhas Latin quarter."},{"day":3,"title":"Spice farm","details":"Visit a spice plantation with a traditional lunch, evening river cruise."},{"day":4,"title":"South Goa beaches","details":"Free day at Palolem and Agonda beaches."},{"day":5,"title":"Departure","details":"Breakfast and transfer to the airport."}]'::jsonb,
 true),
('kerala-backwaters', 'Kerala Backwaters & Hills', (select id from public.destinations where slug = 'kerala'), 'nature',
 'Tea gardens in Munnar, a private houseboat night in Alleppey and the beaches of Kovalam.',
 'A classic Kerala loop that moves from cool hill country to slow-paced backwaters. Includes a private houseboat with an onboard chef.',
 6, 27499, 31999, 12, 'Easy', 4.8, 214,
 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1400&q=80',
 array['https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=1200&q=80'],
 array['Overnight private houseboat','Munnar tea estate tour','Kathakali performance','Kovalam beach day'],
 array['5 nights stay incl. houseboat','Breakfast daily, all meals on houseboat','Private cab with driver','Sightseeing as per itinerary'],
 array['Flights','Entry tickets not mentioned','Tips'],
 '[{"day":1,"title":"Kochi","details":"Arrive in Kochi, Fort Kochi walk and Kathakali show."},{"day":2,"title":"Munnar","details":"Drive to Munnar via waterfalls and spice gardens."},{"day":3,"title":"Munnar sightseeing","details":"Tea museum, Eravikulam National Park, Mattupetty dam."},{"day":4,"title":"Alleppey houseboat","details":"Board a private houseboat and cruise the backwaters overnight."},{"day":5,"title":"Kovalam","details":"Drive to Kovalam, evening on the beach."},{"day":6,"title":"Departure","details":"Transfer to Trivandrum airport."}]'::jsonb,
 true),
('royal-rajasthan', 'Royal Rajasthan Circuit', (select id from public.destinations where slug = 'rajasthan'), 'heritage',
 'Jaipur, Jodhpur, Jaisalmer and Udaipur: forts, palaces, a desert camp and lake sunsets.',
 'Our signature heritage journey through the land of kings. Stay in heritage hotels, ride a camel in the Thar desert, and cruise Lake Pichola at sunset.',
 8, 42999, 49999, 16, 'Moderate', 4.9, 302,
 'https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1400&q=80',
 array['https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1200&q=80'],
 array['Amber Fort and City Palace','Night in a Thar desert camp','Mehrangarh Fort, Jodhpur','Lake Pichola sunset boat ride'],
 array['7 nights heritage hotels and desert camp','Breakfast daily, dinner at camp','AC vehicle throughout','English-speaking guides'],
 array['Flights and trains','Monument camera fees','Personal expenses'],
 '[{"day":1,"title":"Jaipur","details":"Arrive in the Pink City, evening bazaar walk."},{"day":2,"title":"Jaipur sightseeing","details":"Amber Fort, City Palace, Hawa Mahal and Jantar Mantar."},{"day":3,"title":"Jodhpur","details":"Drive to the Blue City, evening at the clock tower market."},{"day":4,"title":"Mehrangarh","details":"Mehrangarh Fort and Jaswant Thada, then onward to Jaisalmer."},{"day":5,"title":"Desert camp","details":"Golden Fort visit, camel ride and night in a desert camp."},{"day":6,"title":"To Udaipur","details":"Long scenic drive to the City of Lakes."},{"day":7,"title":"Udaipur","details":"City Palace and sunset boat on Lake Pichola."},{"day":8,"title":"Departure","details":"Transfer to Udaipur airport."}]'::jsonb,
 true),
('ladakh-high-passes', 'Ladakh High Passes Adventure', (select id from public.destinations where slug = 'ladakh'), 'adventure',
 'Leh, Nubra Valley and Pangong Lake, with time to acclimatise and cross Khardung La.',
 'A road adventure across some of the highest motorable passes in the world, with monastery visits and nights by the lakes.',
 7, 34999, null, 10, 'Challenging', 4.8, 167,
 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1400&q=80',
 array[]::text[],
 array['Khardung La pass','Double-humped camels in Nubra','Overnight at Pangong Lake','Thiksey monastery at dawn'],
 array['6 nights hotels and camps','Breakfast and dinner','Inner line permits','SUV with experienced driver','Oxygen cylinder on board'],
 array['Flights to Leh','Lunch','Bike rentals'],
 '[{"day":1,"title":"Arrive Leh","details":"Rest and acclimatise."},{"day":2,"title":"Leh local","details":"Shanti Stupa, Leh Palace, Hall of Fame."},{"day":3,"title":"Nubra Valley","details":"Cross Khardung La to Nubra, sand dunes at Hunder."},{"day":4,"title":"Pangong Lake","details":"Drive via Shyok river to Pangong."},{"day":5,"title":"Back to Leh","details":"Sunrise at the lake, return via Chang La."},{"day":6,"title":"Monasteries","details":"Thiksey, Hemis and Shey."},{"day":7,"title":"Departure","details":"Transfer to Leh airport."}]'::jsonb,
 true),
('bali-island-bliss', 'Bali Island Bliss', (select id from public.destinations where slug = 'bali'), 'honeymoon',
 'Ubud jungle villa with a private pool, Nusa Penida day trip and Uluwatu cliff sunset.',
 'Perfect for couples: a mix of jungle calm in Ubud and beach evenings in Seminyak, with a floating breakfast and a candle-lit dinner.',
 6, 54999, 61999, 2, 'Easy', 4.9, 189,
 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1400&q=80',
 array[]::text[],
 array['Private pool villa in Ubud','Nusa Penida day cruise','Uluwatu Kecak fire dance','Candle-lit beach dinner'],
 array['5 nights villa and resort','Daily breakfast','Private transfers','Two full-day tours'],
 array['International flights','Visa on arrival fee','Travel insurance'],
 '[{"day":1,"title":"Welcome to Bali","details":"Transfer to Ubud villa."},{"day":2,"title":"Ubud","details":"Rice terraces, Monkey Forest and art market."},{"day":3,"title":"Nusa Penida","details":"Day cruise to Kelingking and Crystal Bay."},{"day":4,"title":"Seminyak","details":"Move to the beach, evening at leisure."},{"day":5,"title":"Uluwatu","details":"Temple visit, Kecak dance and candle-lit dinner."},{"day":6,"title":"Departure","details":"Transfer to the airport."}]'::jsonb,
 true),
('dubai-city-desert', 'Dubai City & Desert', (select id from public.destinations where slug = 'dubai'), 'city',
 'Burj Khalifa at the top, a dune-bashing desert safari, a dhow dinner cruise and Abu Dhabi day trip.',
 'A packed city break mixing skyline views, old Dubai souks and a night under the desert stars.',
 5, 46999, 52999, 20, 'Easy', 4.6, 241,
 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1400&q=80',
 array[]::text[],
 array['Burj Khalifa observation deck','Desert safari with BBQ dinner','Marina dhow cruise','Abu Dhabi grand mosque'],
 array['4 nights 4-star hotel','Daily breakfast','Tours with transfers','UAE tourist visa'],
 array['Flights','Tourism Dirham fee','Lunches'],
 '[{"day":1,"title":"Arrival","details":"Transfer to hotel, evening dhow cruise."},{"day":2,"title":"City tour","details":"Old Dubai, souks and Burj Khalifa."},{"day":3,"title":"Desert safari","details":"Dune bashing, camel ride and BBQ dinner."},{"day":4,"title":"Abu Dhabi","details":"Grand mosque and Louvre Abu Dhabi."},{"day":5,"title":"Departure","details":"Transfer to the airport."}]'::jsonb,
 false),
('maldives-overwater', 'Maldives Overwater Retreat', (select id from public.destinations where slug = 'maldives'), 'honeymoon',
 'Four nights in an overwater villa with all meals, a snorkel safari and a sunset dolphin cruise.',
 'Slow down completely: a seaplane transfer, a villa above the lagoon and a reef just steps away.',
 5, 124999, 139999, 2, 'Easy', 5.0, 96,
 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1400&q=80',
 array[]::text[],
 array['Overwater villa','Seaplane transfers','Snorkel safari','Sunset dolphin cruise'],
 array['4 nights overwater villa','Full board meals','Seaplane transfers','Two excursions'],
 array['International flights','Green tax','Spa treatments'],
 '[{"day":1,"title":"Seaplane to paradise","details":"Arrive in Male and fly to the resort."},{"day":2,"title":"Snorkel safari","details":"Guided reef snorkel."},{"day":3,"title":"Free day","details":"Spa, kayak or simply relax."},{"day":4,"title":"Dolphin cruise","details":"Sunset cruise to spot dolphins."},{"day":5,"title":"Departure","details":"Seaplane back to Male."}]'::jsonb,
 true),
('swiss-alps-explorer', 'Swiss Alps Explorer', (select id from public.destinations where slug = 'switzerland'), 'adventure',
 'Zurich, Lucerne, Interlaken and Jungfraujoch with a Swiss Travel Pass included.',
 'Ride panoramic trains between lakes and peaks, with free time to hike, paraglide or simply enjoy the views.',
 7, 189999, 209999, 16, 'Moderate', 4.8, 77,
 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1400&q=80',
 array[]::text[],
 array['Jungfraujoch – Top of Europe','Mt. Titlis cable car','Lake Lucerne cruise','Swiss Travel Pass'],
 array['6 nights hotels','Daily breakfast','8-day Swiss Travel Pass','Jungfraujoch excursion'],
 array['International flights','Schengen visa fee','Lunches and dinners'],
 '[{"day":1,"title":"Zurich","details":"Arrive and explore the old town."},{"day":2,"title":"Lucerne","details":"Chapel Bridge and lake cruise."},{"day":3,"title":"Mt. Titlis","details":"Rotating cable car and glacier park."},{"day":4,"title":"Interlaken","details":"Scenic Golden Pass train."},{"day":5,"title":"Jungfraujoch","details":"Train to the Top of Europe."},{"day":6,"title":"Free day","details":"Optional paragliding or Grindelwald hike."},{"day":7,"title":"Departure","details":"Train to Zurich airport."}]'::jsonb,
 true),
('thailand-islands', 'Thailand Islands & Bangkok', (select id from public.destinations where slug = 'thailand'), 'beach',
 'Bangkok temples, Phuket beaches and a Phi Phi island speedboat tour.',
 'A lively combination of big-city energy and island lazing, ideal for first-time visitors.',
 6, 39999, 44999, 18, 'Easy', 4.6, 156,
 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=1400&q=80',
 array[]::text[],
 array['Grand Palace & Wat Arun','Phi Phi speedboat tour','Phuket old town','Bangkok river dinner cruise'],
 array['5 nights hotels','Breakfast daily','Domestic flight Bangkok–Phuket','Tours with transfers'],
 array['International flights','Visa if applicable','Personal expenses'],
 '[{"day":1,"title":"Bangkok","details":"Arrive, evening river dinner cruise."},{"day":2,"title":"Temples","details":"Grand Palace, Wat Pho and Wat Arun."},{"day":3,"title":"Fly to Phuket","details":"Afternoon on Kata beach."},{"day":4,"title":"Phi Phi","details":"Speedboat tour to Maya Bay and Phi Phi."},{"day":5,"title":"Phuket","details":"Old town and Big Buddha."},{"day":6,"title":"Departure","details":"Transfer to the airport."}]'::jsonb,
 false),
('paris-romance', 'Paris in Five Days', (select id from public.destinations where slug = 'paris'), 'city',
 'Eiffel Tower summit, Louvre highlights, a Seine cruise and a day trip to Versailles.',
 'An unhurried first look at Paris with skip-the-line tickets and a central hotel.',
 5, 129999, null, 16, 'Easy', 4.7, 88,
 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1400&q=80',
 array[]::text[],
 array['Eiffel Tower summit','Louvre guided highlights','Versailles palace','Seine river cruise'],
 array['4 nights central hotel','Breakfast daily','Skip-the-line tickets','Airport transfers'],
 array['International flights','Schengen visa fee','Lunches and dinners'],
 '[{"day":1,"title":"Bonjour Paris","details":"Check in, evening Seine cruise."},{"day":2,"title":"Icons","details":"Eiffel Tower and Champs-Élysées."},{"day":3,"title":"Art","details":"Louvre highlights and Montmartre."},{"day":4,"title":"Versailles","details":"Palace and gardens day trip."},{"day":5,"title":"Au revoir","details":"Transfer to the airport."}]'::jsonb,
 false)
on conflict (slug) do nothing;

insert into public.testimonials (name, location, quote, rating, avatar_url)
select * from (values
  ('Ananya Sharma', 'Bengaluru', 'The Rajasthan circuit was beautifully planned. Every hotel felt special and our guide in Jodhpur was brilliant.', 5, 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80'),
  ('Rohan Mehta', 'Pune', 'Ladakh was a dream. They handled permits, acclimatisation and the oxygen kit — we just had to enjoy the views.', 5, 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80'),
  ('Priya & Karan', 'Delhi', 'Our Bali honeymoon was perfect from the first transfer to the last dinner. Quick replies on WhatsApp the whole trip.', 5, 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80')
) as v(name, location, quote, rating, avatar_url)
where not exists (select 1 from public.testimonials t where t.name = v.name);

insert into public.posts (slug, title, excerpt, content, cover_url, author, published_at) values
('best-time-to-visit-ladakh', 'The best time to visit Ladakh', 'Roads, weather and festivals month by month, so you can choose the right window.',
 'Ladakh is open to road travellers roughly from late May to early October, when Khardung La and Chang La are clear of snow.

June and July bring the warmest days and the Hemis festival. August can see some rain on the Manali side, while September offers crisp air, golden poplars and thinner crowds.

Winter trips are possible by air for the Chadar trek or snow leopard spotting, but many hotels close and temperatures fall well below zero.

Whenever you go, plan at least two full days in Leh to acclimatise before heading higher.',
 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1200&q=80', 'Aditi Rao', now() - interval '6 days'),
('packing-list-for-a-beach-holiday', 'A simple packing list for a beach holiday', 'Everything you need for Goa, Bali or the Maldives — and what to leave at home.',
 'Pack light, breathable clothes and one smarter outfit for dinners. Reef-safe sunscreen, a wide hat and polarised sunglasses are worth the space.

A dry bag keeps phones safe on boat trips, and a light scarf covers shoulders for temple visits.

Leave heavy jeans and extra shoes at home: sandals and one pair of walking shoes are usually enough.',
 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80', 'PrinceTravels Team', now() - interval '14 days'),
('first-time-in-rajasthan', 'First time in Rajasthan? Read this first', 'How to split your days between Jaipur, Jodhpur, Jaisalmer and Udaipur without rushing.',
 'Rajasthan is big, and drives between cities often take five to six hours. Eight days is a comfortable minimum for the four classic cities.

October to March is the best season. Book heritage hotels early for Diwali and the Pushkar fair.

Hire a local guide at the major forts: the stories behind the walls make the visit.',
 'https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1200&q=80', 'Vikram Singh', now() - interval '21 days')
on conflict (slug) do nothing;
