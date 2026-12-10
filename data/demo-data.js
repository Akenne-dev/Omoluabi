/* Every person, business, event and opportunity below is FICTIONAL sample content. */

export const members = [
  ['m1', 'Adaeze Okonkwo', 'London', 'United Kingdom', 'Finance', ['Networking', 'Mentorship'], 'Analyst who likes helping newcomers make sense of City careers.'],
  ['m2', 'Tunde Bakare', 'Manchester', 'United Kingdom', 'Technology', ['Tech', 'Business'], 'Backend developer building a side project for market traders.'],
  ['m3', 'Hauwa Sani', 'Birmingham', 'United Kingdom', 'Healthcare', ['Student life', 'Wellbeing'], 'Nursing student, happy to swap placement survival tips.'],
  ['m4', 'Chinedu Eze', 'Toronto', 'Canada', 'Business', ['Business', 'Food'], 'Running a weekend pop-up and learning as I go.'],
  ['m5', 'Folasade Ogunleye', 'Dublin', 'Ireland', 'Education', ['Culture', 'Volunteering'], 'Teacher who runs informal Yoruba story hours for children.'],
  ['m6', 'Ibrahim Musa', 'Abuja', 'Nigeria', 'Technology', ['Tech', 'Mentorship'], 'Product designer open to mentoring early-career designers.'],
  ['m7', 'Efosa Igbinedion', 'New York', 'United States', 'Creative industries', ['Arts & music', 'Culture'], 'Filmmaker documenting Edo bronze casting stories.'],
  ['m8', 'Ekaette Bassey', 'Lagos', 'Nigeria', 'Creative industries', ['Arts & music', 'Business'], 'Illustrator and print maker inspired by Calabar carnival colour.'],
  ['m9', 'Tamara Briggs', 'London', 'United Kingdom', 'Healthcare', ['Wellbeing', 'Networking'], 'Pharmacist who organises a monthly walking group.'],
  ['m10', 'Yusuf Aliyu', 'Manchester', 'United Kingdom', 'Education', ['Student life', 'Volunteering'], 'PhD researcher, always up for a study-session coffee.'],
  ['m11', 'Ngozi Nwosu', 'New York', 'United States', 'Finance', ['Mentorship', 'Business'], 'Second-generation Nigerian reconnecting with Igbo language and roots.'],
  ['m12', 'Kelechi Obi', 'Lagos', 'Nigeria', 'Business', ['Business', 'Networking'], 'Operations lead interested in diaspora trade partnerships.'],
  ['m13', 'Damilola Ajayi', 'Toronto', 'Canada', 'Technology', ['Tech', 'Food'], 'Data engineer on a quest for the best suya in the city.'],
  ['m14', 'Zainab Bello', 'London', 'United Kingdom', 'Creative industries', ['Arts & music', 'Culture'], 'Textile designer working between Kano patterns and London streetwear.'],
  ['m15', 'Oghenekaro Ovie', 'Birmingham', 'United Kingdom', 'Other', ['Volunteering', 'Networking'], 'Community organiser who connects new arrivals with local groups.'],
  ['m16', 'Ayibatari Douglas', 'Dublin', 'Ireland', 'Other', ['Wellbeing', 'Student life'], 'Environmental science graduate from Yenagoa, new in town.'],
].map(([id, name, city, country, profession, interests, intro]) => ({ id, name, city, country, profession, interests, intro }));

const biz = (id, name, category, city, country, image, blurb, about, services, hours) =>
  ({ id, name, category, city, country, image, blurb, about, services, hours });

export const businesses = [
  biz('b1', 'Iya Bisi’s Kitchen', 'Food and Restaurants', 'London', 'United Kingdom', 'amala', 'Àmàlà, ewédú, gbẹ̀gìrì and party jollof.', 'A sample neighbourhood restaurant serving home-style Nigerian plates, with a long table for groups.', ['Dine in', 'Takeaway', 'Group bookings'], 'Tue–Sun, 12:00–22:00'),
  biz('b2', 'Adire & Co. Studio', 'Fashion and Beauty', 'Lagos', 'Nigeria', 'aso-oke-portrait', 'Made-to-measure pieces in hand-dyed fabric.', 'A sample tailoring studio blending adire and ankara with clean modern cuts. Remote measurements for diaspora orders.', ['Bespoke tailoring', 'Aso ebi coordination', 'International shipping'], 'Mon–Sat, 09:00–18:00'),
  biz('b3', 'Golden Pot Catering', 'Catering', 'Manchester', 'United Kingdom', 'pounded-yam', 'Full buffet catering for naming days to weddings.', 'A sample catering team that plans menus around your guest list, from small chops to full buffets.', ['Buffet service', 'Small chops', 'Event staff'], 'Enquiries daily, 09:00–19:00'),
  biz('b4', 'Frame by Femi', 'Photography', 'London', 'United Kingdom', 'gele-smile', 'Portraits, graduations and traditional weddings.', 'A sample photography practice with a relaxed, documentary approach to family occasions.', ['Portraits', 'Weddings', 'Graduations'], 'By appointment'),
  biz('b5', 'Kora Digital', 'Technology', 'Abuja', 'Nigeria', 'agbada-men', 'Websites and booking tools for small businesses.', 'A sample software studio helping independent brands get online and take enquiries.', ['Web design', 'Online stores', 'Support plans'], 'Mon–Fri, 09:00–17:00'),
  biz('b6', 'Bridgewell Advisory', 'Professional Services', 'Birmingham', 'United Kingdom', 'agbada-men', 'Business planning and bookkeeping for founders.', 'A sample consultancy supporting first-time founders with plans, records and cash-flow basics.', ['Business planning', 'Bookkeeping', 'Workshops'], 'Mon–Fri, 09:30–17:30'),
  biz('b7', 'Talking Drum Events', 'Events and Entertainment', 'Birmingham', 'United Kingdom', 'drummers-trio', 'Live drummers, DJs and MCs for celebrations.', 'A sample entertainment collective bringing live percussion and hosting to parties and festivals.', ['Live drummers', 'DJ sets', 'Compering'], 'Weekends and by booking'),
  biz('b8', 'Oja Fresh Market', 'Retail and Groceries', 'Manchester', 'United Kingdom', 'amala', 'Peppers, yam, palm oil and pantry staples.', 'A sample grocer stocking the ingredients that make soup taste like home.', ['In-store shopping', 'Local delivery', 'Bulk orders'], 'Mon–Sat, 08:00–20:00'),
  biz('b9', 'Homeward Journeys', 'Travel and Hospitality', 'Lagos', 'Nigeria', 'city-lagos', 'Heritage trips and airport pickup planning.', 'A sample travel planner for second-generation Nigerians and friends visiting for the first time.', ['Itineraries', 'Airport transfers', 'Local guides'], 'Mon–Sat, 08:00–18:00'),
  biz('b10', 'Sheen by Amara', 'Fashion and Beauty', 'Abuja', 'Nigeria', 'green-gele', 'Bridal make-up, gele tying and skin consultations.', 'A sample beauty studio specialising in occasion looks across a full range of skin tones.', ['Make-up', 'Gele tying', 'Bridal packages'], 'Tue–Sat, 10:00–19:00'),
  biz('b11', 'Buka on Eko', 'Food and Restaurants', 'Lagos', 'Nigeria', 'pounded-yam', 'Iyán, ẹ̀gúsí and honest portions.', 'A sample buka where the pot starts early and regulars know to arrive before it finishes.', ['Dine in', 'Office lunches'], 'Mon–Sat, 11:00–18:00'),
];

const ev = (id, title, category, date, time, venue, city, country, image, blurb) =>
  ({ id, title, category, date, time, venue, city, country, image, blurb });

export const events = [
  ev('e1', 'Nigerian Professionals Networking Night', 'Networking', '2027-01-22', '18:30', 'Riverside Hall (sample venue)', 'London', 'United Kingdom', 'red-celebration', 'An easy evening of introductions across tech, finance, health and the creative industries.'),
  ev('e2', 'New Arrivals Welcome Social', 'Social Gatherings', '2027-02-13', '15:00', 'The Commons Room (sample venue)', 'Manchester', 'United Kingdom', 'red-aso-oke-women', 'Tea, small chops and practical tips for people who have recently moved.'),
  ev('e3', 'African Food and Culture Experience', 'Food Festivals', '2027-04-17', '12:00', 'Market Square (sample venue)', 'Birmingham', 'United Kingdom', 'pounded-yam', 'Cooking demonstrations, tasting tables and music from across the continent.'),
  ev('e4', 'Study Abroad Q&A for Students', 'Educational Events', '2027-03-06', '11:00', 'City Library Room (sample venue)', 'Dublin', 'Ireland', 'friends-london', 'Current students answer questions on budgeting, housing and settling into coursework.'),
  ev('e5', 'Diaspora Founders Conference', 'Professional Conferences', '2027-05-21', '09:00', 'Harbour Centre (sample venue)', 'Toronto', 'Canada', 'red-aso-oke-women', 'Talks and working sessions on building businesses between Nigeria and abroad.'),
  ev('e6', 'Yoruba Heritage and Culture Festival', 'Cultural Events', '2027-08-14', '11:00', 'Heritage Gardens (sample venue)', 'London', 'United Kingdom', 'sekere-green', 'Drumming, storytelling, dress and food celebrating Yoruba heritage. Everyone is welcome.'),
  ev('e7', 'Nigerian Independence Celebration', 'Cultural Events', '2027-10-02', '16:00', 'Grand Pavilion (sample venue)', 'New York', 'United States', 'drummers-trio', 'An evening marking 1 October with performances from Nigeria’s many traditions.'),
  ev('e8', 'Lagos Creatives Meet-up', 'Networking', '2027-02-27', '17:00', 'Studio Courtyard (sample venue)', 'Lagos', 'Nigeria', 'gele-smile', 'Designers, photographers and writers share work in progress and find collaborators.'),
  ev('e9', 'Abuja Family Games Afternoon', 'Social Gatherings', '2027-03-20', '14:00', 'Park Terrace (sample venue)', 'Abuja', 'Nigeria', 'royal-family', 'Ayo, table games and conversation for families and friends.'),
];

const op = (id, title, provider, category, location, deadline, blurb, detail) =>
  ({ id, title, provider, category, location, deadline, blurb, detail });

export const opportunities = [
  op('o1', 'First 90 Days Mentoring Circle', 'Omoluabi Mentors (sample)', 'Mentorship', 'Online', '2027-02-15', 'Small-group mentoring for people starting a new job abroad.', 'Six fortnightly sessions covering workplace culture, feedback and building a support network.'),
  op('o2', 'CV and Interview Clinic', 'Pathway Collective (sample)', 'Career development', 'London, United Kingdom', '2027-01-30', 'One-to-one feedback on CVs and mock interviews.', 'Bring your current CV and a role description. Volunteers give practical, kind feedback.'),
  op('o3', 'Junior Front-End Developer', 'Kora Digital (sample)', 'Job opportunities', 'Abuja or remote', '2027-02-28', 'Entry-level web role with a mentoring plan.', 'An illustrative vacancy showing how a role would appear. It is not a real job and cannot be applied for.'),
  op('o4', 'Community Care Coordinator', 'Greenway Support (sample)', 'Job opportunities', 'Manchester, United Kingdom', '2027-03-10', 'Coordinate volunteer visits and local referrals.', 'An illustrative vacancy showing how a role would appear. It is not a real job and cannot be applied for.'),
  op('o5', 'Diaspora Business Breakfast', 'Bridgewell Advisory (sample)', 'Business networking', 'Birmingham, United Kingdom', '', 'A monthly table for founders and freelancers.', 'Short introductions, one shared challenge and time to swap useful contacts.'),
  op('o6', 'Idea to First Customer Programme', 'Seedbed Lab (sample)', 'Entrepreneurship', 'Online', '2027-03-31', 'An eight-week programme to test a business idea.', 'Weekly tasks on customer interviews, pricing and a simple launch.'),
  op('o7', 'Study Skills and Funding Search Workshop', 'Learning Bridge (sample)', 'Scholarships and educational resources', 'Online', '2027-02-05', 'Learn how to search for funding and avoid scams.', 'Covers reading eligibility rules, planning applications and spotting requests for suspicious fees. No scholarship is awarded.'),
  op('o8', 'Nigerians in Health Circle', 'Peer network (sample)', 'Professional communities', 'Toronto, Canada', '', 'Peer support for nurses, pharmacists and allied professionals.', 'A monthly meet-up to talk about registration journeys, wellbeing and career moves.'),
  op('o9', 'Women in Tech Study Group', 'Peer network (sample)', 'Professional communities', 'Dublin, Ireland', '', 'Learn together and review each other’s projects.', 'Beginner-friendly sessions every second Saturday.'),
];

export const mentors = [
  ['t1', 'Ibrahim Musa', 'Product design lead', 'Abuja, Nigeria', ['Portfolios', 'Design careers']],
  ['t2', 'Adaeze Okonkwo', 'Finance analyst', 'London, United Kingdom', ['Graduate roles', 'Interviews']],
  ['t3', 'Ngozi Nwosu', 'Banking manager', 'New York, United States', ['Leadership', 'Career changes']],
  ['t4', 'Tunde Bakare', 'Software engineer', 'Manchester, United Kingdom', ['Coding', 'Side projects']],
  ['t5', 'Folasade Ogunleye', 'Secondary school teacher', 'Dublin, Ireland', ['Teaching', 'Volunteering']],
  ['t6', 'Kelechi Obi', 'Operations lead', 'Lagos, Nigeria', ['Small business', 'Trade']],
].map(([id, name, role, location, topics]) => ({ id, name, role, location, topics }));

export const POST_CATEGORIES = ['Introductions', 'Advice', 'Opportunities', 'Community Support', 'Business', 'Culture', 'Questions'];

/* `ago` is hours before the demo is first opened. */
export const seedPosts = [
  { id: 'p1', name: 'Hauwa Sani', location: 'Birmingham, United Kingdom', category: 'Introductions', ago: 2, likes: 12, text: 'Hello everyone! I moved to Birmingham for my nursing degree in September. Looking for study buddies and anyone who knows where to find good kuli-kuli.', comments: [{ name: 'Oghenekaro Ovie', text: 'Welcome! There is a student meet-up next month, I will send the details here.' }] },
  { id: 'p2', name: 'Tunde Bakare', location: 'Manchester, United Kingdom', category: 'Advice', ago: 7, likes: 24, text: 'Tip for new arrivals: register with a GP early, before you need one. It saved me a lot of stress in my first winter.', comments: [] },
  { id: 'p3', name: 'Ekaette Bassey', location: 'Lagos, Nigeria', category: 'Culture', ago: 20, likes: 41, image: 'assets/images/sekere-green.jpg', text: 'Nothing resets my spirit like live drumming. Which festival from your hometown do you wish more people knew about?', comments: [{ name: 'Efosa Igbinedion', text: 'Igue festival in Benin. Worth planning a trip around.' }, { name: 'Ibrahim Musa', text: 'Durbar. The horses alone!' }] },
  { id: 'p4', name: 'Chinedu Eze', location: 'Toronto, Canada', category: 'Business', ago: 30, likes: 18, text: 'My weekend pop-up sold out of puff-puff in two hours. Any food founders here willing to share what they learned about permits?', comments: [] },
  { id: 'p5', name: 'Ngozi Nwosu', location: 'New York, United States', category: 'Questions', ago: 52, likes: 15, text: 'I grew up abroad and I am learning Igbo as an adult. What actually helped you: classes, apps or family calls?', comments: [{ name: 'Kelechi Obi', text: 'Weekly calls with an older relative. Be patient with yourself.' }] },
  { id: 'p6', name: 'Oghenekaro Ovie', location: 'Birmingham, United Kingdom', category: 'Community Support', ago: 75, likes: 33, text: 'Spare winter coats? I am collecting a few for students who arrived this term. Comment if you can help.', comments: [] },
  { id: 'p7', name: 'Ibrahim Musa', location: 'Abuja, Nigeria', category: 'Opportunities', ago: 100, likes: 9, text: 'I have two free hours a month for portfolio reviews. Early-career designers, the mentoring section is the place to ask.', comments: [] },
];

/* Established Yoruba proverbs, used for the daily inspiration. */
export const proverbs = [
  { yo: 'Ìwà l’ẹwà.', en: 'Character is beauty.', note: 'A person’s true beauty shows in how they behave.' },
  { yo: 'Àjò kì í dùn, kí onílé má re’lé.', en: 'However sweet the journey, the traveller still returns home.', note: 'Wherever we go, home keeps a place in us.' },
  { yo: 'Sùúrù ni baba ìwà.', en: 'Patience is the father of character.', note: 'Good conduct grows out of patience.' },
  { yo: 'Àgbájọ ọwọ́ la fi ń sọ̀yà.', en: 'It is with the whole hand together that one beats the chest.', note: 'We achieve what matters when we act together.' },
  { yo: 'Àjèjé ọwọ́ kan kò gbẹ́rù dórí.', en: 'One hand alone cannot lift a load onto the head.', note: 'Asking for help and giving it are both part of community.' },
  { yo: 'Àgbà kì í wà lọ́jà, kí orí ọmọ titun wọ́.', en: 'An elder does not stand by in the market while a newborn’s head tilts out of place.', note: 'Experienced people have a duty to guide and protect the young.' },
];

export const todaysProverb = () => proverbs[Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0)) / 864e5) % proverbs.length];
