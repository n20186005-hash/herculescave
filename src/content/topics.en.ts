import type { TopicContent } from './topic-types';

/** English editions of all 35 topic pages. Shared slug registry: ../../data/topics.ts */
export const enTopics: Record<string, TopicContent> = {
  tickets: {
    title: 'Hercules Caves Tickets & Prices | Official Admission Categories',
    description: 'Hercules Caves admission: the ministry platform’s four price categories, possible free-entry cases, where to buy, and why a tour price is not the entry tariff. Checked 4 November 2026.',
    h1: 'Hercules Caves tickets and prices',
    lead: 'The Moroccan ministry ticket platform publishes four admission categories for Hercules Caves (Grottes d’Hercule). This guide reproduces that table with its check date and links to the official source; it is an independent guide and does not sell tickets.',
    sections: [
      { heading: 'Official admission categories', paragraphs: ['The amounts below are in Moroccan dirhams (DH) and cover admission only. They were checked on the ministry’s e-services page on 4 November 2026; confirm your category and the current total before paying.'], bullets: ['Moroccan citizen or resident adult: 30 DH', 'Moroccan citizen or resident child aged 7–13: 10 DH', 'Foreign adult: 80 DH', 'Foreign child aged 7–13: 40 DH'] },
      { heading: 'Free entry has conditions', paragraphs: ['The English notice mentions free entry for visitors with reduced mobility and for Moroccan nationals on Fridays and the first day of national or religious holidays. The French notice mentions only the Moroccan-national provision. Because the two notices differ, confirm eligibility, documents and applicable dates on the official platform. We do not infer a rule for children under seven, students or seniors, which the published categories do not state clearly.'] },
      { heading: 'A tour price is not the entry tariff', paragraphs: ['Commercial excursions and transfers are separate purchases that may bundle transport, guiding or other services. Their headline price should not be read as the cave admission fee. This guide has no booking form, ticket allocation or payment processing, and is not affiliated with the site operator.'] }
    ],
    faqs: [
      ['How much is a Hercules Caves ticket?', 'The official platform lists 30 DH for a Moroccan or resident adult, 10 DH for a Moroccan or resident child aged 7–13, 80 DH for a foreign adult and 40 DH for a foreign child aged 7–13. Checked 4 November 2026; prices can change, so confirm on the ministry platform.'],
      ['Where can I buy tickets?', 'Use the Ministry of Youth, Culture and Communication e-services page for the Grottes d’Hercule. This guide links to that platform but is not an official seller. We have not verified on-site payment methods or whether a same-day ticket desk always operates.'],
      ['Do children under seven enter free?', 'The published categories begin at age seven and do not clearly state a rule for younger children. We do not claim free entry for them; ask the official platform before travelling.']
    ]
  },
  'opening-hours': {
    title: 'Hercules Caves Opening Hours | Published 09:00–17:00',
    description: 'The official ticket platform lists 09:00–17:00 for Hercules Caves. Learn why a dated Google Maps snapshot differs, and what to check for Ramadan, holidays and last entry.',
    h1: 'Hercules Caves opening hours',
    lead: 'The ministry ticket platform currently publishes visiting hours of 09:00–17:00 for Hercules Caves. A dated third-party map listing differs, so this page separates the published schedule from unverified assumptions.',
    sections: [
      { heading: 'What the official platform publishes', paragraphs: ['The ministry’s e-services page lists 09:00–17:00, checked 4 November 2026. It does not clearly publish a last-entry time, a weekly closing day or a complete holiday calendar. We therefore do not claim the caves are open every day of the year, and we do not state a final admission time. Ramadan, public holidays and temporary events may change on-site arrangements.'] },
      { heading: 'Why other listings differ', paragraphs: ['A Google Maps snapshot checked on 29 October 2026 showed an 11:00 opening. Third-party listings, blogs and tour descriptions can lag behind the operator’s schedule. Use the official platform as the reference; if the two still disagree on the day, ask the site staff or check with your driver before paying for the trip.'] },
      { heading: 'Sunset is not a closing time', paragraphs: ['The caves sit on the Atlantic coast near Cap Spartel, and visitors often combine them with a coastal sunset. A late sunset does not imply extended cave opening hours. Plan the cave visit inside the published window and treat any viewpoint stop as a separate part of the day.'] }
    ],
    faqs: [
      ['What time do Hercules Caves open?', 'The official ticket platform publishes 09:00–17:00 (checked 4 November 2026). A Google Maps snapshot from 29 October 2026 showed 11:00 instead. Confirm on the official platform before travelling rather than relying on either third-party listing.'],
      ['Are the caves open every day, including holidays?', 'The official page we checked does not clearly set out holiday, Ramadan or weekly arrangements. We do not claim year-round daily opening; check the platform and on-site notices for your date.'],
      ['Is there a published last-entry time?', 'Not in the information we checked. We do not invent one. Arrive with a comfortable margin before 17:00 and confirm the cut-off with the operator.']
    ]
  },
  'visit-duration': {
    title: 'How Long to Spend at Hercules Caves | A Realistic Time Budget',
    description: 'A practical, editorial time budget for Hercules Caves: about 45–60 minutes for the visit itself, plus transport, queues and any Cap Spartel stop. Not an official limit.',
    h1: 'How long should you spend at Hercules Caves?',
    lead: 'As a planning suggestion from this independent guide, allow roughly 45–60 minutes for the cave visit itself. That is not an official duration or a guaranteed time inside any particular section.',
    sections: [
      { heading: 'Build the day from three parts', paragraphs: ['The visit, the journey out and back, and any waiting time are separate. The ministry describes the caves as part of the Cap Spartel massif about 14 km from Tangier; that is a location description, not a verified driving time. Leave a generous margin for the return trip, especially if you have a train, ferry or flight later.'] },
      { heading: 'What can change the timing', paragraphs: ['Queues at the entrance, how long you spend at the ocean-facing opening, photography, and the pace of the people you travel with all affect the total. We have not verified a fixed route length, a guided-tour duration or a one-way visiting system, so we do not publish one.'] },
      { heading: 'If you add nearby stops', paragraphs: ['A Cap Spartel or Achakkar coast stop turns the outing into a half-day plan. Each stop has its own access conditions and is not included in the cave admission; verify opening status and travel times on the day.'] }
    ],
    faqs: [
      ['Is one hour enough for Hercules Caves?', 'For many visitors, roughly 45–60 minutes of guide-suggested time covers a straightforward cave visit. Add transport from Tangier, waiting time and any coastal stop separately; this is not an official allowance.'],
      ['Is there a time limit on the ticket?', 'We did not find a published visit limit on the official page we checked. Do not assume one either way; ask the operator if you need a specific duration.'],
      ['Can I combine the caves with Cap Spartel in half a day?', 'That is a common plan, but we do not verify travel times or the opening arrangements of either site. Check both on the day and keep the cave inside its published 09:00–17:00 window.']
    ]
  },
  'is-it-worth-visiting': {
    title: 'Is Hercules Caves Worth Visiting? | An Honest Assessment',
    description: 'A balanced look at whether Hercules Caves near Tangier suits your trip: what official sources describe, what is unverified, and when a different plan may be better.',
    h1: 'Is Hercules Caves worth visiting?',
    lead: 'Whether the caves are worth the trip depends on what you want from a half day near Tangier. This page sets out what official sources actually describe, so you can decide without relying on invented superlatives.',
    sections: [
      { heading: 'What the official description supports', paragraphs: ['The ministry ticket platform describes dark, humid limestone caverns with an opening towards the ocean, on the Cap Spartel massif about 14 km from Tangier. The Moroccan National Tourist Office presents the cave and the surrounding coast as part of Tangier’s natural and cultural appeal. Those are the firm claims available to us.'] },
      { heading: 'What we cannot promise', paragraphs: ['We have not verified lighting, a step-free route, exact interior access, waiting areas or parking capacity. We also do not publish documentary photographs of the caves: the only graphic on this guide is an original abstract illustration, clearly labelled as such. If you need a fully accessible attraction or a photo-verified itinerary, verify those points directly with the operator first.'] },
      { heading: 'When the trip makes most sense', paragraphs: ['The caves work best as one stop in a Cap Spartel coast outing, combined with published opening hours and a planned return to Tangier. If you only have an hour in the city, or if the official platform shows the site closed for your date, a city-focused plan may serve you better.'] }
    ],
    faqs: [
      ['Is Hercules Caves a natural cave or a built attraction?', 'Official sources describe limestone caverns shaped by natural coastal processes, plus a long cultural association with the Hercules myth. The legend is not an account of how the cave formed.'],
      ['Will I see the famous Africa-shaped opening?', 'The sea-facing opening is widely described in tourism material. We have not verified the exact outline from a documentary image on this site, and we do not guarantee that every part of the cave is open during a visit.'],
      ['Is it suitable for a short layover?', 'The site is about 14 km from Tangier according to the official platform, but we do not publish a verified journey time. With a tight connection, confirm opening hours and return transport before committing.']
    ]
  },
  'first-time-visit': {
    title: 'First-Time Visitor Guide to Hercules Caves | Tangier Checklist',
    description: 'A first-visit checklist for Hercules Caves: confirm hours and ticket category, plan the return trip, choose footwear for damp surfaces, and keep expectations about photos realistic.',
    h1: 'Your first visit to Hercules Caves',
    lead: 'A short checklist for a first visit, focused on the decisions that actually affect the day: when to go, which ticket category applies, how to get back and what remains unverified.',
    sections: [
      { heading: 'Before you leave', paragraphs: ['Check the official ticket platform for the current hours and your admission category. The published window is 09:00–17:00 (checked 4 November 2026), and the four categories distinguish Moroccan/resident and foreign visitors, adults and children aged 7–13. A dated Google Maps listing differs on opening time, so give the official page priority.'] },
      { heading: 'Getting there and back', paragraphs: ['The caves are on the Atlantic coast near Cap Spartel, about 14 km from Tangier. Agree the route, price and return arrangement with your driver before setting out; a one-way drop-off can leave you looking for a ride back. We do not publish fixed taxi fares, bus numbers or timetables because we have not verified them.'] },
      { heading: 'On site', paragraphs: ['The official description mentions dark, humid caverns, so choose footwear with grip and keep a light layer for the coast. Confirm with staff which areas are open. Do not infer facilities such as step-free access, toilets or a guaranteed parking space from a ticket category or a photograph.'] }
    ],
    faqs: [
      ['What should I check first?', 'Confirm the current opening hours and your ticket category on the official ministry platform, then arrange transport that includes the return to Tangier.'],
      ['Should I book a tour?', 'That depends on your plans. A commercial tour price can include transport and other services and is not the admission tariff. Independent visits and packages are separate purchases; compare what is actually included.'],
      ['Are there real photos of the caves on this guide?', 'No. We publish one original abstract illustration and label it clearly as an illustration, not a documentary photograph or a site plan.']
    ]
  },
  'entrance-facilities': {
    title: 'Hercules Caves Entrance & Visitor Facilities | What Is Verified',
    description: 'What is actually confirmed about the Hercules Caves entrance, toilets, lighting, steps and parking — and which facilities this independent guide has not verified.',
    h1: 'Entrance and visitor facilities at Hercules Caves',
    lead: 'Visitors often ask about toilets, steps, lighting and parking before setting out. This page lists only what official sources state, and marks the rest as unverified instead of guessing from photographs.',
    sections: [
      { heading: 'Confirmed from official material', paragraphs: ['The ministry platform publishes admission categories, a 09:00–17:00 visiting window and a location on the Cap Spartel massif about 14 km from Tangier. Its description mentions dark, humid limestone caverns with an opening to the ocean. Those points support choosing suitable footwear and allowing time for the visit.'] },
      { heading: 'Not verified by this guide', paragraphs: ['We have not verified the presence, location or accessibility of toilets, the number of steps, handrails, interior lighting conditions, a cloakroom, a waiting area, drinking water on site, or parking capacity and charges. We do not claim the entrance is step-free, and we do not assume a parking space is included in admission.'] },
      { heading: 'How to check on the day', paragraphs: ['Ask the site operator or your driver about the exact drop-off point, the route you need and the facilities you rely on. The Google Maps point and Plus Code Q356+X8C help with navigation, but a map listing does not confirm current on-site services.'] }
    ],
    faqs: [
      ['Are there toilets at Hercules Caves?', 'We have not verified toilets or their accessibility. Ask the operator before travelling if this affects your visit rather than relying on third-party listings.'],
      ['Is there a step-free entrance?', 'Not confirmed. A reduced-mobility ticket exemption appears in one official notice, but that does not demonstrate a continuous step-free route. Ask the site about the exact access you need.'],
      ['Is parking included in the ticket?', 'We have not verified parking capacity, charges or a drop-off point, and we do not assume parking is included in admission. Follow on-site signs and confirm with your driver.']
    ]
  },
  faq: {
    title: 'Hercules Caves Visitor FAQ | Tickets, Hours, Access & Photos',
    description: 'Straight answers to the most common Hercules Caves questions: admission prices, published hours, the Maps discrepancy, transport, accessibility and the images on this guide.',
    h1: 'Hercules Caves visitor FAQ',
    lead: 'A consolidated set of short answers for trip planning. Every factual statement here is tied to an official source or labelled as unverified; longer explanations are on the dedicated pages.',
    sections: [
      { heading: 'Money and timing', paragraphs: ['The ministry platform lists four admission categories in dirhams and a 09:00–17:00 visiting window, checked 4 November 2026. A dated Google Maps snapshot shows an 11:00 opening; where sources disagree, use the official platform. We do not publish a last-entry time or a holiday calendar that we have not seen.'] },
      { heading: 'Getting there', paragraphs: ['The official platform places the caves on the Cap Spartel massif about 14 km from Tangier. A sightseeing bus operator publishes a route serving the Cap Spartel area, but seasonal operation and timetables must be checked for your date. We do not publish fares, local bus numbers or fixed journey times.'] },
      { heading: 'Access and images', paragraphs: ['Steps, lighting, toilets, parking and wheelchair access are not verified by this guide. The single graphic on this site is an original abstract illustration, not a documentary photograph, plan or view of the real opening. The Hercules story is presented as mythology, not as a historical account of the cave’s formation.'] }
    ],
    faqs: [
      ['How much is admission?', '30 DH Moroccan/resident adult, 10 DH Moroccan/resident child 7–13, 80 DH foreign adult, 40 DH foreign child 7–13, per the official platform checked 4 November 2026. Confirm before paying.'],
      ['What are the opening hours?', 'The official platform publishes 09:00–17:00. A Google Maps snapshot from 29 October 2026 showed 11:00. Check the official page for your date; holiday and Ramadan arrangements are not clearly published.'],
      ['Is this an official website?', 'No. This is an independent, non-profit visitor guide. It is not cave management, does not sell tickets and is not affiliated with government bodies.'],
      ['Can I see photos of the caves here?', 'This guide has no documentary photographs. Its one image is an original abstract illustration, clearly labelled. Use official sources or your own visit for actual views.']
    ]
  },
  'how-to-get-there': {
    title: 'How to Get to Hercules Caves from Tangier | Routes & Return Trip',
    description: 'How to reach Hercules Caves from Tangier: what the official 14 km location means, taxi and self-drive options, the sightseeing bus reference, and how to plan the return.',
    h1: 'How to get to Hercules Caves',
    lead: 'The caves lie on the Atlantic coast in the Cap Spartel area, about 14 km from Tangier according to the ministry platform. This page compares realistic ways to make the trip without inventing fares or timetables.',
    sections: [
      { heading: 'Choose the shape of the trip first', paragraphs: ['Decide whether you want a simple return transfer to the caves, or a half-day coastal outing with Cap Spartel and the Achakkar area. The official distance is a location description, not a verified driving distance or journey time. Traffic, season and stops change the total.'] },
      { heading: 'Options to check', paragraphs: ['A pre-arranged taxi or private driver is the most straightforward option for visitors who want a fixed return. Tangier City Tour publishes a sightseeing route serving the Cap Spartel area and the caves; confirm seasonal operation, stops and timetable with the operator for your date. Self-drive visitors can navigate to the Google Maps point or Plus Code Q356+X8C, but parking conditions are not verified here.'], bullets: ['Agree the price, waiting time and return pickup before departure', 'Confirm whether the fare is one-way or return', 'Keep the cave visit inside the published 09:00–17:00 window', 'Verify any bus timetable directly with the operator'] },
      { heading: 'Plan the return before you leave', paragraphs: ['The return leg is often harder than the outward trip. A one-way drop-off is not a guarantee that a ride will be waiting. Arrange the pickup point and time with your driver, or check the last available service of any scheduled option before you enter the caves.'] }
    ],
    faqs: [
      ['How far are Hercules Caves from Tangier?', 'The ministry platform says about 14 km. That is not a guaranteed road distance or travel time; check a live map for your route on the day.'],
      ['Is there a public bus to the caves?', 'A sightseeing bus operator publishes a Cape Spartel route that serves the area. We do not verify local bus numbers, standard fares or year-round timetables; check the operator for your travel date.'],
      ['Can I rely on finding a taxi back?', 'We do not verify taxi availability at the site. Arrange a return pickup or waiting driver in advance, especially outside peak visiting hours.']
    ]
  },
  'from-tangier-center': {
    title: 'Tangier City Centre to Hercules Caves | Practical Transfer Guide',
    description: 'Travelling from central Tangier to Hercules Caves: what to agree with a driver, how to combine the Cap Spartel coast, and how to organise the return to the city.',
    h1: 'From Tangier city centre to Hercules Caves',
    lead: 'Most visits start in central Tangier and head west to the Cap Spartel coast. This page focuses on the practical arrangement of that trip rather than on unverified fares or schedules.',
    sections: [
      { heading: 'Set the plan before departure', paragraphs: ['Tell your driver whether you want a direct return or a coastal loop with Cap Spartel. The ministry platform places the caves about 14 km from Tangier, but that figure does not confirm the road distance from your hotel or a journey time. Agree the price, the waiting arrangement and the pickup point in writing or through your accommodation if possible.'] },
      { heading: 'Options and their trade-offs', paragraphs: ['A pre-arranged taxi or private transfer gives you a clear return. A sightseeing bus route published by Tangier City Tour serves the Cap Spartel area, but its seasonal timetable must be checked. Independent travellers sometimes split the outing into a city-to-coast leg and a coastal walk; we do not verify walking routes or roadside conditions.'], bullets: ['Direct return: simplest, but fix the waiting time', 'Cape Spartel loop: more stops, separate access conditions', 'Scheduled sightseeing bus: confirm timetable and last service'] },
      { heading: 'Returning to Tangier', paragraphs: ['Keep the published 09:00–17:00 cave window in mind and leave a margin for the drive back, particularly if you plan a sunset at the cape afterwards. Any additional city visit should be planned as a separate part of the day; we do not confirm opening hours for other attractions.'] }
    ],
    faqs: [
      ['What is the easiest way from central Tangier?', 'A pre-arranged taxi or private transfer with an agreed return is the simplest option to verify locally. We do not publish a fixed fare because we have not confirmed one.'],
      ['How long does the trip take?', 'We do not publish a verified journey time. The official source states about 14 km from Tangier, which is a location description rather than a timetable.'],
      ['Can I visit the caves and Cap Spartel in one trip?', 'Yes as a plan, but each site has its own access conditions. Confirm opening status and travel times on the day, and do not assume one ticket covers both.']
    ]
  },
  'from-tangier-airport': {
    title: 'Tangier Airport to Hercules Caves | Planning the Two Legs',
    description: 'Travelling from Tangier Ibn Battuta Airport to Hercules Caves: why the airport and the Cap Spartel coast are separate legs, and what to confirm before a layover visit.',
    h1: 'From Tangier airport to Hercules Caves',
    lead: 'The airport and Hercules Caves are on different sides of a Tangier itinerary. This page treats them as two separate legs and avoids the fixed fares and journey times that we have not verified.',
    sections: [
      { heading: 'Split the journey into two decisions', paragraphs: ['First arrange the airport-to-city or airport-to-hotel transfer, then the coast trip to the caves. The ministry platform places the caves on the Cap Spartel massif about 14 km from Tangier; it does not describe an airport connection, and we do not publish a distance or time from the terminal.'] },
      { heading: 'If you are on a layover', paragraphs: ['Check the published 09:00–17:00 visiting window against your arrival and re-entry time, and keep a generous buffer for both transfers and any queue. Confirm that the site is open for your date before leaving the airport. A pre-arranged driver covering both legs is the arrangement to negotiate explicitly, including waiting time and the return to the terminal.'] },
      { heading: 'What we do not verify', paragraphs: ['We do not publish airport taxi tariffs, shuttle schedules, luggage storage, or a direct public transport link to the caves. If you need any of these, confirm them with the airport information desk, your accommodation or the operator on the day.'] }
    ],
    faqs: [
      ['Is there a direct bus from Tangier airport to the caves?', 'We have not verified a direct airport service. Check current airport transport options and the sightseeing bus operator separately before relying on a connection.'],
      ['Can I visit the caves between flights?', 'Only if the published hours and your transfer times leave a safe margin. We do not verify journey times, so confirm locally and keep a large buffer.'],
      ['Where can I leave luggage?', 'We have not verified luggage storage at the caves or at the airport for this itinerary. Ask your airline, accommodation or driver before travelling.']
    ]
  },
  'from-tangier-ville-station': {
    title: 'Tangier Ville Station to Hercules Caves | Rail-to-Coast Transfer',
    description: 'Arriving by train at Tangier Ville? How to plan the onward trip to Hercules Caves, what to confirm about the return, and why fixed fares are not published here.',
    h1: 'From Tangier Ville station to Hercules Caves',
    lead: 'Tangier Ville is the city’s rail station. From there, the caves are a separate coastal trip; this page covers the transfer decisions without claiming unverified bus lines or fares.',
    sections: [
      { heading: 'From the platform to the coast', paragraphs: ['Arrange an onward taxi or pre-booked transfer from the station to the Cap Spartel area. The official platform places the caves about 14 km from Tangier; it does not give a station-to-cave distance or travel time. Confirm the price and whether the driver will wait for the return before setting out.'] },
      { heading: 'If you have a connecting train', paragraphs: ['Work backwards from your departure time. Allow for the published 09:00–17:00 visiting window, a guide-suggested 45–60 minutes at the caves, the two transfers and any queue. We do not verify journey times, so keep a generous buffer rather than a tight connection.'], bullets: ['Confirm the cave’s opening status for your date', 'Agree a return pickup point at the station or in town', 'Keep ticket purchases and transport as separate costs'] },
      { heading: 'Scheduled alternatives', paragraphs: ['A sightseeing bus operator publishes a route serving the Cap Spartel area, but its timetable, season and stop locations must be checked with the operator. We do not state local bus numbers, standard fares or a guaranteed frequency.'] }
    ],
    faqs: [
      ['Is there a direct train or tram to the caves?', 'No rail service to the caves is described in the sources we checked. The trip requires a road transfer from the city.'],
      ['How much is a taxi from the station?', 'We do not publish a fare because we have not verified current rates. Agree the price and return arrangement before departure.'],
      ['Can I do the caves before an evening train?', 'It can be planned, but check the published hours, allow for both transfers and keep a large time buffer. We do not guarantee journey times.']
    ]
  },
  'taxi-guide': {
    title: 'Taxi to Hercules Caves | Agree the Fare and the Return',
    description: 'Using a taxi for Hercules Caves: how to agree a price, waiting time and return pickup, what a tour price is not, and the questions to ask before leaving Tangier.',
    h1: 'Taking a taxi to Hercules Caves',
    lead: 'A taxi or private transfer is the simplest way for many visitors to reach the caves. The important part is not a published fare — we do not verify one — but agreeing the whole arrangement before departure.',
    sections: [
      { heading: 'Agree five things before you go', paragraphs: ['Confirm the total price, whether it is one-way or return, how long the driver waits, where the pickup point is, and what stops are included. A low headline price may cover only a drop-off. If you want Cap Spartel or the Achakkar coast as well, say so before setting out.'], bullets: ['Total price and currency', 'Waiting time and any extra charge', 'Return pickup point and time', 'Additional coastal stops', 'Whether admission is included (it usually is not)'] },
      { heading: 'Admission stays separate', paragraphs: ['The official admission categories are 30/10 DH for Moroccan or resident adults/children and 80/40 DH for foreign adults/children aged 7–13, checked 4 November 2026. A commercial transfer or excursion price is not this tariff. Pay the entry fee through the official channel and keep the two costs separate.'] },
      { heading: 'On the way back', paragraphs: ['Do not assume a taxi will be waiting outside the site. Arrange your return with the same driver, or check the last available scheduled service if you use one. Keep the cave visit within the published 09:00–17:00 window and allow time for the drive back to Tangier.'] }
    ],
    faqs: [
      ['How much is a taxi from Tangier to the caves?', 'We do not publish a fare because we have not verified current rates. Ask your accommodation for a reference price and agree the total, including waiting and return, before departure.'],
      ['Should the driver wait?', 'Many visitors prefer it because return availability at the site is not verified. Agree the waiting time and any extra charge explicitly.'],
      ['Does a taxi price include the entrance ticket?', 'Do not assume so. The official admission categories are charged separately from commercial transport or tour packages.']
    ]
  },
  'public-transport': {
    title: 'Bus & Public Transport to Hercules Caves | What to Verify',
    description: 'Public transport options for Hercules Caves: the published Tangier sightseeing bus route to Cap Spartel, seasonal timetable checks, and why we do not list local bus numbers or fares.',
    h1: 'Public transport to Hercules Caves',
    lead: 'The only scheduled service we can point to is the sightseeing bus route published by Tangier City Tour, which serves the Cap Spartel area and the caves. Its current operation must be checked with the operator.',
    sections: [
      { heading: 'The published sightseeing route', paragraphs: ['Tangier City Tour publishes a route and map/schedule covering the Cap Spartel area, including Hercules Caves. Use the operator’s own page to confirm whether it runs on your date, where the nearest stop is, the first and last services and the current fare. Seasonal operation can change.'] },
      { heading: 'What we deliberately omit', paragraphs: ['We do not publish local bus numbers, standard city-bus fares, stop names beyond the operator’s own information, or a year-round timetable. These are exactly the details that change most often and that we have not independently verified on the ground.'], bullets: ['Check the operator’s route map and timetable for your date', 'Confirm the last return service before entering the caves', 'Keep a taxi or driver as a fallback for the return leg'] },
      { heading: 'Fit transport to the published hours', paragraphs: ['The ministry platform publishes 09:00–17:00 for the cave visit. Choose a service that gets you there with a margin, and confirm the return before you go in. If the timetable no longer suits, a pre-arranged transfer is the more predictable option.'] }
    ],
    faqs: [
      ['Is there a city bus to Hercules Caves?', 'A sightseeing bus operator publishes a Cap Spartel route serving the caves. We do not verify ordinary city bus numbers or fares; check the operator’s current schedule.'],
      ['Does the sightseeing bus run all year?', 'We have not verified seasonality. Check the operator’s timetable for your travel date rather than assuming daily year-round service.'],
      ['What if I miss the last bus back?', 'Arrange a fallback taxi or private transfer in advance. We do not verify taxi availability at the site.']
    ]
  },
  'driving-parking': {
    title: 'Driving & Parking at Hercules Caves | Navigation Notes',
    description: 'Driving to Hercules Caves: the Google Maps point and Plus Code Q356+X8C, the official 14 km location note, and the parking details you still need to confirm on site.',
    h1: 'Driving and parking at Hercules Caves',
    lead: 'The caves are on the Cap Spartel massif on the Atlantic coast, about 14 km from Tangier according to the ministry platform. For navigation, use the published Google Maps point; for parking, plan to check on arrival.',
    sections: [
      { heading: 'Navigation references', paragraphs: ['Use the Google Maps point linked on this guide or the Plus Code Q356+X8C, Tangier. The coordinates behind our map frame are 35.7599335, -5.9392319. The official 14 km figure describes the site’s location relative to Tangier, not a verified road distance from your starting point.'] },
      { heading: 'Parking is not verified', paragraphs: ['We have not confirmed parking capacity, charges, opening times, a drop-off point or whether a space is included in admission. Follow on-site signage and ask the operator or your accommodation for current conditions. Do not treat a map thumbnail or a photograph as proof of available parking.'] },
      { heading: 'Plan the coastal loop carefully', paragraphs: ['Many drivers combine the caves with Cap Spartel and the Achakkar coast. Each stop has separate access conditions. Keep the cave visit within the published 09:00–17:00 window, and verify road or access changes locally before relying on a sunset stop.'] }
    ],
    faqs: [
      ['Is there parking at Hercules Caves?', 'We have not verified capacity, fees or a designated car park. Follow signs on arrival and ask the site operator; do not assume parking is included in the admission price.'],
      ['What should I put in the navigation app?', 'Use the Google Maps point linked on this guide, or the Plus Code Q356+X8C, Tangier, and check the live route before leaving.'],
      ['Can I drive on to Cap Spartel afterwards?', 'That is a common coastal plan, but we do not verify current road access or opening conditions at other stops. Check locally on the day.']
    ]
  },
  history: {
    title: 'History of Hercules Caves | Fact, Legend and Heritage',
    description: 'A careful history of Hercules Caves: the limestone coastal setting, the Hercules myth as legend, Tangier’s cultural traditions and what archaeology does and does not establish.',
    h1: 'The history of Hercules Caves',
    lead: 'The story of this site has several layers that should not be mixed: a natural limestone cave, a Greek myth attached to the place, long human use of the Tangier coast, and its modern role as a visited attraction.',
    sections: [
      { heading: 'The natural setting', paragraphs: ['The ministry ticket platform describes dark, humid limestone caverns on the Cap Spartel massif, with an opening towards the Atlantic. That geological and coastal setting is the physical starting point; it is not evidence for any specific date of formation, which we do not publish.'] },
      { heading: 'Myth is not a chronology', paragraphs: ['Moroccan tourism material mentions the Greek myth in which Hercules rested here and opened the Strait of Gibraltar. We present this as legend, not as a historical event or a geological explanation. The name of the caves and much of their popular imagery come from that tradition.'] },
      { heading: 'Human presence and the modern visit', paragraphs: ['The wider Tangier and Cap Spartel coast has a long documented human history, and official tourism material treats the caves as part of the region’s natural and cultural heritage. We do not assign excavation dates, precise archaeological findings or named inhabitants to the cave without a source in front of us. Today the site is managed as a ticketed attraction with published hours and admission categories.'] }
    ],
    faqs: [
      ['Did Hercules really create the caves?', 'No historical or geological source supports that. The story belongs to Greek mythology, which official tourism material also describes as myth.'],
      ['How old are the caves?', 'We do not publish an age because the sources we checked describe limestone caverns without a dated geological study. Refer to a specialist geological source for that question.'],
      ['Is the site protected?', 'The ministry platform presents the caves as a protected site and manages admission through its e-services page. We do not claim a specific legal designation or date.']
    ]
  },
  'hercules-legend': {
    title: 'The Legend of Hercules at the Caves | Myth vs History',
    description: 'Why Hercules is linked to the caves near Tangier: the Greek myth of rest and the opening of the Strait of Gibraltar, told clearly as legend rather than history.',
    h1: 'The legend of Hercules at the caves',
    lead: 'Moroccan tourism material connects the caves with the Greek hero Hercules. This page retells that association as a legend and keeps it separate from the site’s geology and documented history.',
    sections: [
      { heading: 'The story as it is told', paragraphs: ['In the tradition cited by the Moroccan National Tourist Office, Hercules is said to have rested in the caves near Tangier, and the opening of the Strait of Gibraltar is attributed to his strength. Related traditions place his labours at the western edge of the ancient Mediterranean world. These are mythological narratives, not dated events.'] },
      { heading: 'Why the name matters for visitors', paragraphs: ['The legend explains the name Hercules Caves / Grottes d’Hercule / مغارة هرقل and shapes the way the site is described in guidebooks. It does not explain how the limestone caverns formed, and it should not be used to date the site.'] },
      { heading: 'How to read popular claims', paragraphs: ['Statements that the hero slept here, split a mountain, or shaped a continent-shaped opening are part of the story tradition. Official sources describe a coastal limestone cave with an opening to the ocean. When a claim cannot be checked, this guide labels it as tradition rather than fact.'] }
    ],
    faqs: [
      ['Is the Hercules story true?', 'It is a Greek myth associated with the place, not a verified historical event or a geological explanation.'],
      ['Did Hercules open the Strait of Gibraltar?', 'That is part of the mythological tradition cited in tourism material. The strait’s formation is a geological question outside the scope of this guide.'],
      ['Why are the caves named after Hercules?', 'The name comes from the long-standing mythological association with the region. It does not establish who discovered, used or named the cave historically.']
    ]
  },
  'africa-shaped-opening': {
    title: 'The Africa-Shaped Cave Opening at Hercules Caves',
    description: 'The famous sea-facing opening at Hercules Caves is often described as resembling the map of Africa. What official sources say, and what this guide cannot confirm with its own photos.',
    h1: 'The sea-facing opening of Hercules Caves',
    lead: 'The caves are widely associated with an opening towards the Atlantic whose outline is often compared with the shape of Africa. This page describes the feature without claiming a documentary image we do not have.',
    sections: [
      { heading: 'What official sources describe', paragraphs: ['The ministry ticket platform describes limestone caverns that are dark and humid, with an opening towards the ocean. Tourism writing about the site commonly refers to the outline of that opening as resembling Africa. We report that as a widely repeated description, not as a measurement or a verified silhouette.'] },
      { heading: 'What we cannot show or guarantee', paragraphs: ['This guide publishes no documentary photographs of the caves. Its single original illustration is abstract and is explicitly not a view of the real opening. We also do not guarantee that every interior area or viewpoint is accessible during a visit; check with staff which sections are open.'] },
      { heading: 'Seeing it on your visit', paragraphs: ['Ask on arrival which part of the cave looks towards the ocean and whether that viewpoint is included in the current visiting route. Interior lighting, wet surfaces and visitor flow can affect what you can see and photograph, so keep expectations flexible.'] }
    ],
    faqs: [
      ['Does the cave opening really look like Africa?', 'That is a common description in tourism writing. We have not verified the outline from a documentary photograph on this site and do not present the illustration as proof.'],
      ['Can I photograph the opening?', 'Many visitors do, but we have not verified photography rules, tripod use or access to every viewpoint. Ask staff on site and follow their instructions.'],
      ['Is the opening visible from outside the caves?', 'We do not publish a verified exterior viewpoint. Official sources describe an opening towards the ocean; check the current route with the operator.']
    ]
  },
  'photo-guide': {
    title: 'Hercules Caves Photos | What This Guide Actually Publishes',
    description: 'An honest guide to Hercules Caves images: the original abstract illustration on this site, why it is not a documentary photo, and how to read image search results responsibly.',
    h1: 'Hercules Caves photos and the images on this guide',
    lead: 'If you arrived from an image search for صور مغارة هرقل or “Hercules Caves photos”, this page explains exactly what this independent guide publishes — and what it does not.',
    sections: [
      { heading: 'No documentary photos here', paragraphs: ['This guide does not publish photographs of the caves. Its only scenic graphic is an original abstract composition of sea and stone-like shapes, labelled in every language as an illustration. It is not a photograph, a floor plan, a depiction of the real opening, or evidence of current access conditions. We do not relabel it to match a photo search query.'] },
      { heading: 'How to use photo search results', paragraphs: ['Images in search results come from many sites and may be old, retouched, taken from private tours or captioned inaccurately. Compare the description with the official site information before planning around a picture. A caption claiming a specific viewpoint or facility is not verification of it.'], bullets: ['Check whether an image is a photo, an illustration or a rendering', 'Prefer captions that name the location and date', 'Do not infer step-free access, lighting or parking from a photo', 'Use official sources for current opening conditions'] },
      { heading: 'Where the trustworthy descriptions are', paragraphs: ['The ministry platform describes the limestone caverns and the ocean-facing opening; the Moroccan National Tourist Office presents the site within the Tangier coast. For current visual conditions, your own visit or a dated, attributed photograph is more reliable than an unlabelled image. Our photography page covers practical on-site considerations.'] }
    ],
    faqs: [
      ['Does this site have real photos of Hercules Caves?', 'No. It has one original abstract illustration, clearly labelled as such in all four languages. We do not present it as a documentary photograph.'],
      ['Can I reuse the illustration?', 'This guide makes no claim about licensing for reuse. Please contact us before republishing any site asset.'],
      ['Why do image results show an Africa-shaped opening?', 'The sea-facing opening is often described in those terms. We have no documentary image of our own to verify the outline; see the dedicated page for what official sources say.']
    ]
  },
  'photography-spots': {
    title: 'Best Photography Spots at Hercules Caves | Light and Angles',
    description: 'Practical photography planning for Hercules Caves: interior versus exterior light, the ocean-facing opening, crowds and timing — without unverified viewpoint or tripod claims.',
    h1: 'Photography at Hercules Caves',
    lead: 'This page helps you plan what to photograph on a visit. It does not claim named viewpoints we have not verified, and it does not use the site’s abstract illustration as if it were a real photo.',
    sections: [
      { heading: 'Work with the light you get', paragraphs: ['The official description mentions dark, humid caverns with an opening to the ocean. That strong contrast between interior shadow and Atlantic daylight is the main photographic challenge. Give your eyes time to adjust, keep equipment dry, and check whether flash or tripods are permitted before using them — we have not verified those rules.'] },
      { heading: 'Timing and crowds', paragraphs: ['The published visiting window is 09:00–17:00. Earlier slots within that window may be quieter, but we do not promise crowd levels. Coastal weather changes quickly at Cap Spartel; overcast conditions can soften the contrast at the opening while rain can affect outdoor paths. Confirm the site is open in poor weather before travelling.'] },
      { heading: 'Interiors, exteriors and captions', paragraphs: ['Keep interior and coastal shots separate in your notes, and avoid describing a cave image as the famous ocean opening unless you can see it. If you photograph people, ask first. For honest captions, name the location, the date and whether the shot is from inside or outside the cave.'] }
    ],
    faqs: [
      ['Is tripod or flash photography allowed?', 'We have not verified the site’s photography rules. Ask staff on arrival and follow their instructions.'],
      ['What is the best time of day for photos?', 'We do not publish a verified best hour. The published visiting window is 09:00–17:00; light and crowds vary with weather and season.'],
      ['Are the caves photogenic in rain?', 'Rain may change outdoor paths and coastal light, and we do not assume the site stays open in bad weather. Check the official platform and on-site notices.']
    ]
  },
  geology: {
    title: 'Geology of Hercules Caves | Limestone and the Atlantic Coast',
    description: 'What official sources say about the geology of Hercules Caves: limestone caverns on the Cap Spartel massif, an ocean-facing opening, and where the geology stops and legend begins.',
    h1: 'The geology of Hercules Caves',
    lead: 'The physical story of the caves begins with limestone and the Atlantic coast of Cap Spartel. This page keeps geological description separate from the Hercules legend.',
    sections: [
      { heading: 'The described rock and setting', paragraphs: ['The ministry ticket platform describes dark, humid limestone caverns with an opening towards the ocean, on the Cap Spartel massif about 14 km from Tangier. Limestone is soluble in slightly acidic water, and coastal cave systems are shaped by the interaction of rock, water and marine erosion over long periods. That general context is consistent with the official description; we do not publish a specific age or formation date.'] },
      { heading: 'What the description does not settle', paragraphs: ['We have not verified a speleological survey, precise chamber dimensions, the depth of the caverns, or a chronology of formation. Claims about exactly when or how the ocean-facing opening took its present shape require a specialist source, so we do not make them here.'] },
      { heading: 'Conditions visitors notice', paragraphs: ['Dark and humid interiors are the practical consequence of this environment. Choose footwear with grip, protect equipment from moisture, and expect the light to change sharply near the ocean opening. Surface conditions and which sections are open should be confirmed on site.'] }
    ],
    faqs: [
      ['Are Hercules Caves natural or man-made?', 'Official sources describe natural limestone caverns with an opening to the ocean. Cultural traditions and modern visitor infrastructure are separate from that natural setting.'],
      ['How were the caves formed?', 'The official description supports a limestone coastal cave context shaped by water and marine processes. We do not publish a dated formation history without a specialist source.'],
      ['Is the Africa-shaped opening a geological feature?', 'The opening towards the ocean is described by official sources; the comparison with the map of Africa is a popular description, not a geological classification.']
    ]
  },
  'inside-the-caves': {
    title: 'What to See Inside Hercules Caves | A Source-Based Description',
    description: 'What official sources say you will find inside Hercules Caves: dark humid limestone chambers, the ocean-facing opening, and the interior details that remain unverified.',
    h1: 'What is inside Hercules Caves?',
    lead: 'Based on the published official description, a visit means limestone caverns, high humidity and a view towards the Atlantic. Here is what that supports — and the many interior details we do not claim to know.',
    sections: [
      { heading: 'The described interior', paragraphs: ['The ministry ticket platform describes dark, humid limestone caverns with an opening to the ocean on the Cap Spartel massif. That combination of enclosed rock and Atlantic light is the core of the visit. Tourism material also discusses the often-repeated comparison between the sea-facing opening and the outline of Africa.'] },
      { heading: 'Details we deliberately leave open', paragraphs: ['We have not verified the number of chambers, a fixed walking route, handrails, lighting design, signage, the presence of water pools, or how far visitors may go. We do not claim a step-free interior or specify which viewpoint is open on a given day. Ask staff which sections are accessible when you arrive.'] },
      { heading: 'Practical expectations', paragraphs: ['Wear shoes with grip for damp surfaces and keep a layer for the coastal air. Allow roughly 45–60 minutes as a guide suggestion, not an official limit. Photography rules, tripods and flash are not verified here; check on site.'] }
    ],
    faqs: [
      ['Is it dark inside the caves?', 'Yes, the official description mentions dark, humid caverns. We do not verify the current lighting installation, so allow time for your eyes to adjust.'],
      ['Is there a set route through the cave?', 'We have not verified a one-way route or a fixed itinerary. Follow staff directions and on-site signage.'],
      ['Can you reach the ocean opening?', 'Official sources describe an ocean-facing opening, but access to particular viewpoints may change. Confirm the open sections on arrival.']
    ]
  },
  'with-kids': {
    title: 'Visiting Hercules Caves with Children | Family Planning',
    description: 'A family guide to Hercules Caves: ticket categories for ages 7–13, damp dark surfaces, unverified stroller access, and how to arrange transport and breaks.',
    h1: 'Visiting Hercules Caves with children',
    lead: 'Families usually want three answers before setting out: what the children pay, whether the route is manageable, and where to take a break. Here is what we can confirm and what needs a local check.',
    sections: [
      { heading: 'Tickets for children', paragraphs: ['The official platform lists a child category for ages 7–13: 10 DH for Moroccan or resident children and 40 DH for foreign children. Adults are 30 DH and 80 DH respectively. The published categories do not clearly state a rule for children under seven, so we do not claim free entry for them; check the platform.'] },
      { heading: 'Surfaces and supervision', paragraphs: ['The official description mentions dark, humid limestone caverns. Choose shoes with grip, keep children close near the ocean-facing opening and bring water. We have not verified handrails, step counts, lighting or stroller access, so do not assume a pram-friendly route; ask the operator about the access your family needs.'] },
      { heading: 'Transport and breaks', paragraphs: ['Arrange a return trip in advance so you are not negotiating a ride with tired children. We do not verify nearby play areas, baby-changing facilities, restaurants or seasonal stalls. If you plan a Cap Spartel stop, treat it as a separate part of the day and confirm its own conditions.'] }
    ],
    faqs: [
      ['What do children pay?', 'The official child category covers ages 7–13: 10 DH for Moroccan or resident children, 40 DH for foreign children, checked 4 November 2026. Confirm on the platform before paying.'],
      ['Are babies and toddlers free?', 'The published categories do not clearly state a rule for under-sevens. We do not infer one; ask the official platform.'],
      ['Can I take a stroller inside?', 'We have not verified step-free or stroller access. The official description mentions dark, humid caverns; ask the site about the route before arriving with a pram.']
    ]
  },
  accessibility: {
    title: 'Hercules Caves Accessibility Guide | What Is Not Verified',
    description: 'An honest accessibility guide to Hercules Caves: a reduced-mobility ticket exemption is not proof of step-free access, and ramps, toilets and assistance remain unverified.',
    h1: 'Accessibility at Hercules Caves',
    lead: 'This guide will not claim that the caves are fully accessible. Official material mentions a free-entry provision for visitors with reduced mobility, but that is a ticket condition, not evidence about the physical route.',
    sections: [
      { heading: 'What the ticket notice says', paragraphs: ['The English notice on the ministry platform mentions free entry for people with reduced mobility; the French notice does not mention the same provision. We therefore describe the two notices as they are and ask you to confirm eligibility and required documents with the official platform.'] },
      { heading: 'What a ticket exemption does not prove', paragraphs: ['A free-entry category does not establish a step-free path, ramps, handrails, accessible toilets, suitable lighting, a drop-off point, parking or staff assistance. We have not verified any of these. The official site description mentions dark, humid limestone caverns, which can make surfaces challenging.'] },
      { heading: 'How to plan a visit', paragraphs: ['Contact the operator with the specific access you need: the route from the drop-off point, steps, handrails, toilets and whether assistance is available. Confirm the current opening window as well. If those answers are not available in advance, keep a companion and a flexible plan, and do not rely on a third-party photo as evidence of accessibility.'] }
    ],
    faqs: [
      ['Is Hercules Caves wheelchair accessible?', 'Not verified. A reduced-mobility free-entry provision appears in one official notice, but that does not confirm a step-free route. Ask the operator about the exact access you need.'],
      ['Are there accessible toilets or parking?', 'We have not verified either. Do not infer facilities from a ticket category; confirm with the site before travelling.'],
      ['Is entry free for visitors with reduced mobility?', 'The English official notice mentions free entry, while the French notice differs. Confirm eligibility, documents and conditions on the ministry platform.']
    ]
  },
  'for-seniors': {
    title: 'Hercules Caves for Seniors | Pace, Surfaces and Transport',
    description: 'Planning a Hercules Caves visit for older travellers: pacing, footwear for damp limestone, seating and step counts that are unverified, and arranging a reliable return.',
    h1: 'Hercules Caves for older visitors',
    lead: 'A comfortable visit depends more on pacing and transport than on the length of the cave itself. This page focuses on those practical choices without claiming facilities we have not verified.',
    sections: [
      { heading: 'Set an unhurried pace', paragraphs: ['Allow roughly 45–60 minutes as a guide suggestion for the cave and add transport, waiting and any coastal stop separately. The official description mentions dark, humid limestone caverns, so footwear with grip and time for eyes to adjust matter more than speed. We do not publish a verified step count or route length.'] },
      { heading: 'Facilities to confirm', paragraphs: ['We have not verified seating areas, handrails, toilets, a step-free route, a nearby drop-off point or the availability of assistance. Ask the operator about the specific support you need before travelling. Do not assume that a free-entry provision for reduced mobility implies physical accessibility.'] },
      { heading: 'Choose the right transport', paragraphs: ['A pre-arranged taxi or private transfer with an agreed waiting time and pickup point reduces the amount of walking and uncertainty. Keep the visit inside the published 09:00–17:00 window and avoid a tight connection afterwards; we do not verify journey times.'] }
    ],
    faqs: [
      ['Are there many steps inside the caves?', 'We have not verified the number of steps or a step-free alternative. Ask the operator about the current route before you travel.'],
      ['Is there somewhere to sit or rest?', 'We have not verified seating or rest areas. Plan a flexible pace and confirm with the site on arrival.'],
      ['Is a half-day trip too long?', 'That depends on your pace and transport. The cave itself can be a short visit; the Cap Spartel additions are optional and should be decided on the day.']
    ]
  },
  'rainy-day': {
    title: 'Hercules Caves in Rain | What to Check Before You Go',
    description: 'Visiting Hercules Caves on a rainy day: cave interiors versus outdoor coastal paths, and why we do not assume the site stays open in bad weather.',
    h1: 'Visiting Hercules Caves in the rain',
    lead: 'A cave can look like an obvious wet-weather choice, but a coastal visit still involves outdoor paths, transport and an operator’s decision about opening. Here is how to plan without false guarantees.',
    sections: [
      { heading: 'Separate the interior from the approach', paragraphs: ['The official description mentions dark, humid limestone caverns, so damp conditions are part of the site in any weather. The approach, drop-off area, any steps and the coastal surroundings are outdoors and can be affected by rain and Atlantic wind. We have not verified covered waiting areas or surface treatments.'] },
      { heading: 'Do not assume the caves stay open', paragraphs: ['The ministry platform publishes 09:00–17:00 but does not clearly set out severe-weather, Ramadan or holiday arrangements. We do not claim the site always operates in bad weather. Check the official platform and on-site notices on the day, and confirm your driver is still available if conditions change.'] },
      { heading: 'Practical kit', paragraphs: ['Wear shoes with grip, protect cameras and phones from moisture, and keep a layer for the coastal wind. Indoor shadow and bright ocean light create a strong contrast, so allow time for your eyes to adjust. If heavy rain is forecast, consider keeping the trip flexible rather than booking a fixed excursion.'] }
    ],
    faqs: [
      ['Are the caves open when it rains?', 'We do not guarantee it. The published window is 09:00–17:00; check the official platform and on-site notices for your date and weather conditions.'],
      ['Is the cave slippery inside?', 'Official sources describe dark, humid caverns. Damp surfaces are plausible, but we have not verified current floor conditions; use footwear with grip and follow staff guidance.'],
      ['Is a rainy day a good time for photos?', 'Coastal light changes and the interior contrast can be interesting, but we do not verify photography rules or safe viewpoints in bad weather. Ask on site.']
    ]
  },
  'solo-travel': {
    title: 'Solo Travel to Hercules Caves | Independent Visit Planning',
    description: 'A solo traveller’s guide to Hercules Caves: arranging a return ride, keeping the visit within published hours, sharing costs, and the facilities not verified here.',
    h1: 'Visiting Hercules Caves solo',
    lead: 'Travelling alone makes the return arrangement and the on-site logistics more important. This page covers those decisions without pretending to verify local services.',
    sections: [
      { heading: 'Fix the return first', paragraphs: ['Arrange a round trip or a waiting driver before leaving Tangier, and confirm the price, waiting time and pickup point. We do not verify taxi availability at the caves or a fixed fare. If you use a scheduled sightseeing service, check the operator’s last return service for your date.'] },
      { heading: 'Keep the day simple', paragraphs: ['Check the official 09:00–17:00 window, your admission category and your transport budget before you go. Allow roughly 45–60 minutes at the site as a guide suggestion. Solo travellers sometimes pair up with other visitors to share a coastal transfer; agree the cost and the route clearly before starting.'] },
      { heading: 'What is not verified', paragraphs: ['We have not verified lockers, luggage storage, guided group availability, mobile signal, an on-site café or waiting areas. Carry only what you need, keep valuables with you and ask the operator about any service you rely on.'] }
    ],
    faqs: [
      ['Is it easy to get a taxi back alone?', 'We do not verify taxi availability at the site. Arrange a return pickup or check the last scheduled service before entering.'],
      ['Can I join a guided group on arrival?', 'We have not verified on-site guiding services. If a guide matters to you, confirm with a licensed operator in Tangier in advance.'],
      ['Is there luggage storage?', 'Not verified. Travel light or arrange storage through your accommodation before heading to the coast.']
    ]
  },
  'budget-visit': {
    title: 'Hercules Caves on a Budget | Costs You Can Actually Check',
    description: 'Budget planning for Hercules Caves: the four official admission categories, separating transport from entry, and the costs this guide does not invent.',
    h1: 'Visiting Hercules Caves on a budget',
    lead: 'The admission price is published; most other costs are not. This page helps you keep the two apart and avoid comparing a tour package with an entry ticket.',
    sections: [
      { heading: 'Start with the published tariff', paragraphs: ['The official platform lists 30 DH for a Moroccan or resident adult, 10 DH for a Moroccan or resident child aged 7–13, 80 DH for a foreign adult and 40 DH for a foreign child aged 7–13 (checked 4 November 2026). Conditional free-entry provisions exist; confirm eligibility on the platform. No rule is inferred for under-sevens, students or seniors.'] },
      { heading: 'The variable part is transport', paragraphs: ['Getting from Tangier to the Cap Spartel coast and back is usually the larger and less predictable cost. We do not publish taxi fares, bus fares or timetables because we have not verified them. Ask your accommodation for a current reference price, agree a total that includes waiting and return, and compare scheduled options only against the operator’s own timetable.'] },
      { heading: 'Avoid false comparisons', paragraphs: ['A commercial excursion may include transport, guiding, meals or other stops; its headline price is not the admission tariff. Water, food and any additional attraction are separate purchases. Use the official platform for the ticket and keep the rest of the budget flexible.'] }
    ],
    faqs: [
      ['What is the cheapest confirmed cost?', 'The lowest published admission category is 10 DH for a Moroccan or resident child aged 7–13. For foreign adults the listed admission is 80 DH, checked 4 November 2026.'],
      ['Is a tour cheaper than going independently?', 'We do not verify tour prices, so we cannot compare. Check what a package includes and keep it separate from the official admission tariff.'],
      ['Are there extra fees on site?', 'We have not verified parking charges, guiding fees or other on-site costs. Ask the operator before paying for anything beyond admission.']
    ]
  },
  'cap-spartel-route': {
    title: 'Hercules Caves & Cap Spartel | Two-Stop Coastal Route',
    description: 'Plan a Hercules Caves and Cap Spartel route: an order of stops, separate tickets and conditions, and the travel times and opening status you must verify locally.',
    h1: 'Hercules Caves and Cap Spartel in one trip',
    lead: 'The caves sit on the Cap Spartel massif on the Atlantic coast, so combining the two is the most natural half-day plan near Tangier. This page sets out a route without inventing driving times or shared tickets.',
    sections: [
      { heading: 'A suggested order', paragraphs: ['Start with the caves inside their published 09:00–17:00 window, then continue to the Cap Spartel coastal area. The Moroccan National Tourist Office presents the caves, the cape and the surrounding Atlantic coast together as Tangier’s natural attractions. Reverse the order only if you have confirmed the cave’s opening status for the later part of the day.'], bullets: ['Hercules Caves: check hours and admission category first', 'Cap Spartel coastal viewpoints: separate access conditions', 'Return to Tangier: agree the pickup before setting out'] },
      { heading: 'What is not included', paragraphs: ['The cave admission does not automatically cover any other stop. We have not verified a combined ticket, a shuttle between the two, exact driving times, parking arrangements or the opening conditions of other facilities at the cape. Confirm each element locally.'] },
      { heading: 'Make it a half day', paragraphs: ['With an agreed driver, a guide-suggested 45–60 minutes at the caves and an unhurried coastal stop make a reasonable half-day shape. Keep sunset as a separate coastal plan; a late sunset does not extend the cave’s published hours.'] }
    ],
    faqs: [
      ['Can I walk between the caves and Cap Spartel?', 'We do not verify a safe walking route or its distance. Arrange transport and check local conditions on the day.'],
      ['Does one ticket cover both sites?', 'We have not verified a combined ticket. The official admission categories on the ministry platform are for the caves; treat other stops separately.'],
      ['What is the best order?', 'We suggest the caves first within the published hours, then the cape coastline, then the return to Tangier. Confirm opening status and travel times locally.']
    ]
  },
  'half-day-trip': {
    title: 'Half-Day Trip from Tangier to Hercules Caves | Suggested Plan',
    description: 'A half-day itinerary built around Hercules Caves: caves, Achakkar coast and Cap Spartel, with clear notes on what is a guide suggestion rather than a verified timetable.',
    h1: 'A half-day trip to Hercules Caves',
    lead: 'This is an editorial route shape, not a booked tour: one main cave visit, a short coastal extension and a planned return to Tangier. Times are suggestions; confirm all operating details on the day.',
    sections: [
      { heading: 'Step 1 — the caves', paragraphs: ['Check the official 09:00–17:00 window and your admission category before leaving. Allow roughly 45–60 minutes as a guide suggestion for the caverns and the ocean-facing opening, plus any queue. Dark, humid limestone surfaces call for shoes with grip.'] },
      { heading: 'Step 2 — the Achakkar and Cap Spartel coast', paragraphs: ['Continue along the Atlantic coast towards the Achakkar area and Cap Spartel, which official tourism material presents alongside the caves. Each stop has its own access conditions and is not included in the cave ticket. We do not verify driving times, beach access, viewpoints or parking.'] },
      { heading: 'Step 3 — return to Tangier', paragraphs: ['Agree the pickup point and time with your driver before you enter the caves, and leave a margin for traffic and any extra stop. If you use a scheduled sightseeing service, confirm its last departure with the operator. A sunset at the cape is a separate plan and does not extend the cave’s published hours.'] }
    ],
    faqs: [
      ['Is half a day enough?', 'For a straightforward cave visit plus one coastal stop, yes as a plan. We do not verify travel times, so keep the schedule flexible and confirm the return transport.'],
      ['Do I need a tour for this route?', 'No. Independent transfers are possible, but we do not publish fares or timetables. Compare any package with the official admission categories and what is actually included.'],
      ['Can I add other Tangier sights?', 'You can, but each has its own hours and access conditions. We do not confirm schedules for other attractions; plan them as a separate part of the day.']
    ]
  },
  'one-day-tangier': {
    title: 'One Day in Tangier with Hercules Caves | A Cave-First Itinerary',
    description: 'A one-day Tangier plan that keeps Hercules Caves as the anchor: a morning coastal trip, an afternoon in the city, and the checks needed before committing.',
    h1: 'One day in Tangier centred on Hercules Caves',
    lead: 'If the caves are the reason for your day in Tangier, build the rest of the itinerary around their published hours and the return trip rather than the other way round.',
    sections: [
      { heading: 'Morning: the coast', paragraphs: ['Confirm the official platform’s 09:00–17:00 window and your admission category, then travel out to the Cap Spartel massif. Allow roughly 45–60 minutes of guide-suggested time at the caves and add the Achakkar coast or Cap Spartel if conditions allow. We do not verify travel times or the opening status of other stops.'] },
      { heading: 'Afternoon: back in the city', paragraphs: ['Return to Tangier with a pre-arranged pickup point and keep the afternoon flexible. The Moroccan National Tourist Office presents the city’s cultural quarters and coastal setting as separate attractions; we do not publish their opening hours, ticket rules or a timed walking route here.'] },
      { heading: 'Keep the anchor clear', paragraphs: ['This guide is about Hercules Caves, not a general city portal. Avoid scheduling a fixed city activity immediately after the coast leg; leave a buffer for traffic, queues and the return journey. A late coastal sunset is a separate decision that does not extend the cave’s published hours.'] }
    ],
    faqs: [
      ['Can I fit the caves and the city centre in one day?', 'Yes as a loose plan, but we do not verify journey times or other attractions’ hours. Put the caves inside their published window and keep the afternoon flexible.'],
      ['Should I start early?', 'An earlier start within the published 09:00–17:00 window leaves more margin. We do not promise shorter queues at any particular hour.'],
      ['Is a full-day tour necessary?', 'Not necessarily. Arrange your own return transport or compare a package against the official admission categories and what it actually includes.']
    ]
  },
  'achakkar-beach': {
    title: 'Hercules Caves & Achakkar Beach | Coastal Stop Guide',
    description: 'Combining Hercules Caves with the Achakkar beach area: what official tourism sources say about the coast, and the access, swimming and parking details to confirm locally.',
    h1: 'Hercules Caves and the Achakkar coast',
    lead: 'The caves, the Achakkar area and Cap Spartel are usually mentioned together in descriptions of Tangier’s Atlantic coast. This page keeps that geography clear without claiming beach facilities we have not verified.',
    sections: [
      { heading: 'The coastal setting', paragraphs: ['The ministry platform places the caves on the Cap Spartel massif about 14 km from Tangier, and the Moroccan National Tourist Office presents the surrounding coast as part of the same natural area. Achakkar is commonly used as a coastal reference point near the caves; we do not publish a verified walking distance between them.'] },
      { heading: 'Do not assume beach services', paragraphs: ['We have not verified current beach access points, swimming conditions, lifeguards, seasonal closures, parking, toilets or named beach establishments. Atlantic conditions can change quickly. Check local notices and your driver’s advice before treating a beach stop as a guaranteed part of the day.'] },
      { heading: 'A sensible order', paragraphs: ['Visit the caves within the published 09:00–17:00 window, then decide on the coastal stop based on weather, daylight and your return arrangement. Cave admission, transport and anything at the beach are separate purchases and separate sets of conditions.'] }
    ],
    faqs: [
      ['Is Achakkar beach next to Hercules Caves?', 'Both are referenced in the Cap Spartel coastal area, but we do not publish a verified distance or walking route. Use a live map and local advice.'],
      ['Can I swim there?', 'We have not verified swimming conditions, lifeguard cover or water quality. Follow local signage and notices on the day.'],
      ['Is the beach included in the cave ticket?', 'No published source suggests that. The official admission categories cover the caves; treat any coastal stop separately.']
    ]
  },
  'nearby-attractions': {
    title: 'Nearby Attractions to Hercules Caves | Cape Spartel Area',
    description: 'What to combine with Hercules Caves: the Cap Spartel coast, Achakkar, Atlantic viewpoints and Tangier itself, with clear limits on unverified opening details.',
    h1: 'Places near Hercules Caves',
    lead: 'This is not a general Tangier directory. Every place here is included because it fits naturally into a visit that starts at, or centres on, Hercules Caves.',
    sections: [
      { heading: 'The Cap Spartel massif', paragraphs: ['Official sources place the caves on this Atlantic coastal massif about 14 km from Tangier. The cape’s viewpoints and coastline are the most common addition to a cave visit; their access, parking and any facilities are separate and not verified by this guide.'] },
      { heading: 'The Achakkar coast', paragraphs: ['The nearby Atlantic coastline is presented by the Moroccan National Tourist Office as part of Tangier’s natural appeal. Beach access, swimming conditions and seasonal services are not confirmed here; check local notices on the day.'] },
      { heading: 'Back in Tangier', paragraphs: ['The city’s cultural quarters and waterfront can form a separate afternoon. We do not publish opening hours, ticket prices or a timed city route. Keep a buffer after the coastal leg and confirm any timed booking independently.'] }
    ],
    faqs: [
      ['What is closest to the caves?', 'The Cap Spartel coastal area is the immediate setting described by official sources. We do not publish a verified distance to any specific viewpoint.'],
      ['Are nearby sites included in the cave ticket?', 'The official admission categories cover the caves. We have not verified any combined ticket; treat other stops separately.'],
      ['Can I visit everything in one day?', 'Choose a small number of stops. We do not verify travel times or other sites’ opening conditions, so keep the plan flexible.']
    ]
  },
  'nearby-restaurants': {
    title: 'Restaurants Near Hercules Caves | Planning a Meal Stop',
    description: 'Where to eat around Hercules Caves: why this independent guide does not name venues or prices, and how to plan food and water around a coastal half-day.',
    h1: 'Food and drink near Hercules Caves',
    lead: 'Visitors often ask for a restaurant next to the caves. We do not publish named venues, menus or prices that we have not verified; instead, here is how to plan a meal stop honestly.',
    sections: [
      { heading: 'Why there is no list of venues', paragraphs: ['Seasonal stalls, temporary closures and changing opening hours make an unverified restaurant list misleading. We also do not want to imply that a commercial establishment is endorsed by, or connected to, the site. Confirm any place you choose with a current listing or with your driver on the day.'] },
      { heading: 'Plan the practical parts', paragraphs: ['Bring drinking water, especially in warm weather, and decide whether you will eat before or after the cave visit. The published cave window is 09:00–17:00, but we have not verified the hours of any food outlet nearby, nor whether food is available at the site itself.'] },
      { heading: 'Keep costs separate', paragraphs: ['Admission, transport, meals and commercial excursions are separate purchases. A tour that advertises lunch is not describing the official admission tariff, and a cave ticket does not include a meal.'] }
    ],
    faqs: [
      ['Is there a café at the caves?', 'We have not verified any on-site café, stall or seasonal food service. Bring water and confirm locally.'],
      ['Which restaurant do you recommend?', 'We do not name or recommend unverified businesses. Check a current local listing and confirm opening times before travelling.'],
      ['Can I bring my own food?', 'We have not verified the site’s rules on food and drink inside the caves. Follow on-site signage and take any litter away with you.']
    ]
  },
  'where-to-stay': {
    title: 'Where to Stay for Hercules Caves | Choosing an Area',
    description: 'Choosing where to stay for a Hercules Caves visit: central Tangier versus the Cap Spartel coast, with no invented hotel names, prices or transfer guarantees.',
    h1: 'Where to stay when visiting Hercules Caves',
    lead: 'This guide does not list or rank hotels. The useful decision is which part of Tangier to base yourself in, given that the caves are on the Atlantic coast about 14 km from the city.',
    sections: [
      { heading: 'Staying in central Tangier', paragraphs: ['The city centre puts rail, ferry and most urban services within reach, and gives you more choice for arranging a coastal transfer. The trade-off is that every cave visit involves an out-and-back trip. We do not verify transfer times or specific transport connections from any district.'] },
      { heading: 'Staying towards the coast', paragraphs: ['Accommodation nearer the Cap Spartel side may shorten the coastal leg, but we have not verified which properties exist, their current operation, or their distance to the caves. Check a live map and confirm with the property whether they arrange transport to the site.'] },
      { heading: 'Questions to ask before booking', paragraphs: ['Ask how you would reach the caves and return, whether a driver can be arranged, and what the check-out or luggage arrangement is on your cave day. Confirm the official 09:00–17:00 window for the date you plan to visit rather than building an itinerary around an assumed schedule.'] }
    ],
    faqs: [
      ['Which area is best for the caves?', 'Central Tangier offers the widest transport options; the Cap Spartel side is closer to the coast. We do not verify specific properties or transfer times, so compare using a live map.'],
      ['Do hotels include cave transport?', 'We have not verified any hotel transfer. Ask the property directly before booking.'],
      ['Can I go straight from the airport to the caves?', 'It is possible to plan, but we do not verify airport transport, luggage storage or journey times. Split the trip into two legs and confirm locally.']
    ]
  },
  'coastal-route': {
    title: 'Cap Spartel Coastal Route from Hercules Caves',
    description: 'A scenic coastal route starting at Hercules Caves: the Cap Spartel massif, Achakkar coastline and viewpoints, with road, parking and access details marked as unverified.',
    h1: 'The Cap Spartel coastal route from Hercules Caves',
    lead: 'For visitors with a car or a pre-arranged driver, the coastline around the caves is the natural extension of the visit. This is a route idea, not a verified road guide or a timetable.',
    sections: [
      { heading: 'The shape of the route', paragraphs: ['Begin at the caves on the Cap Spartel massif, then follow the Atlantic coast towards the Achakkar area and the cape viewpoints before returning to Tangier. The Moroccan National Tourist Office presents this coast as one of Tangier’s natural landscapes. We do not publish a road-by-road description, distances or driving times.'], bullets: ['Caves first, inside the published 09:00–17:00 window', 'Coastal viewpoints as optional, separately managed stops', 'Return to Tangier agreed before departure'] },
      { heading: 'Verify before relying on it', paragraphs: ['We have not verified current road access, parking areas, viewpoint opening conditions, seasonal closures or pedestrian paths. Coastal weather and wind can change conditions quickly. Confirm locally, and do not assume a cave ticket covers any other stop along the route.'] },
      { heading: 'For photographers', paragraphs: ['Strong Atlantic light and the contrast with the cave interior shape most photos on this coast. Keep captions accurate about where each shot was taken, and do not use this guide’s abstract illustration as a depiction of a real viewpoint.'] }
    ],
    faqs: [
      ['Is the coastal route suitable for self-drive?', 'It can be planned, but we do not verify current road conditions, signage or parking. Check a live map and local advice on the day.'],
      ['How long is the route?', 'We do not publish verified distances or driving times. Treat it as a flexible half-day shape and agree the return with your driver.'],
      ['Are the viewpoints open at sunset?', 'We have not verified opening conditions for other stops. A late sunset does not extend the caves’ published 09:00–17:00 window.']
    ]
  }
};
