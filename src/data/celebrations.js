/**
 * Single source of truth for all celebration collections and occasions.
 * Pages import from here — no content duplication.
 */

export const collections = [
  {
    slug:        'welcoming-life',
    href:        '/celebrations/welcoming-life',
    eyebrow:     'Welcoming Life',
    title:       'The beauty of a new beginning.',
    description: 'Gentle, meaningful celebrations for the moments when a family\'s story grows.',
    seoTitle:    'Welcoming Life Celebrations in Bengaluru | Eevagga',
    seoDesc:     'Thoughtful planning for baby showers, naming ceremonies and annaprashan in Bengaluru.',
    occasions:   ['baby-showers', 'naming-ceremonies', 'annaprashan-first-feeding'],
  },
  {
    slug:        'growing-together',
    href:        '/celebrations/growing-together',
    eyebrow:     'Growing Together',
    title:       'The years go by. The memories stay.',
    description: 'From the wonder of turning one to milestones that deserve a room full of love.',
    seoTitle:    'Growing Together Celebrations in Bengaluru | Eevagga',
    seoDesc:     'Thoughtful planning for first birthdays, kids birthdays and milestone birthdays in Bengaluru.',
    occasions:   ['first-birthdays', 'kids-birthdays', 'milestone-birthdays', 'adult-birthdays'],
  },
  {
    slug:        'faith-traditions',
    href:        '/celebrations/faith-traditions',
    eyebrow:     'Faith & Traditions',
    title:       'Rooted in meaning. Remembered with love.',
    description: 'We honour the spirit of each tradition while thoughtfully shaping the celebration around your family.',
    seoTitle:    'Faith & Traditions Celebrations in Bengaluru | Eevagga',
    seoDesc:     'Thoughtful planning for baptisms, holy communion and half saree ceremonies in Bengaluru.',
    occasions:   ['baptisms', 'holy-communion', 'half-saree-ceremonies', 'cultural-milestones'],
  },
  {
    slug:        'new-chapters',
    href:        '/celebrations/new-chapters',
    eyebrow:     'New Chapters',
    title:       'A new chapter deserves a beautiful beginning.',
    description: 'We bring warmth, detail and thoughtful hospitality to occasions that open the door to what comes next.',
    seoTitle:    'New Chapters Celebrations in Bengaluru | Eevagga',
    seoDesc:     'Thoughtful planning for engagements, housewarmings and new beginnings in Bengaluru.',
    occasions:   ['engagements', 'housewarmings', 'new-beginnings'],
  },
  {
    slug:        'forever-moments',
    href:        '/celebrations/forever-moments',
    eyebrow:     'Forever Moments',
    title:       'For love in every season.',
    description: 'From the promise of a wedding to the beauty of growing together, we shape celebrations that honour your story.',
    seoTitle:    'Forever Moments Celebrations in Bengaluru | Eevagga',
    seoDesc:     'Thoughtful planning for weddings, anniversaries and vow renewals in Bengaluru.',
    occasions:   ['weddings', 'wedding-anniversaries', 'vow-renewals'],
  },
];

export const occasions = {
  'baby-showers': {
    href:        '/baby-showers',
    title:       'Baby Showers',
    description: 'Celebrate the anticipation, the family and the little life about to change everything.',
    collection:  'welcoming-life',
  },
  'naming-ceremonies': {
    href:        '/naming-ceremonies',
    title:       'Naming Ceremonies',
    description: 'A thoughtful gathering to introduce your little one to the people who will love them through every chapter.',
    collection:  'welcoming-life',
  },
  'annaprashan-first-feeding': {
    href:        '/annaprashan-first-feeding',
    title:       'Annaprashan & First Feeding',
    description: 'Honour this beautiful first milestone with a celebration that brings family, tradition and gentle joy together.',
    collection:  'welcoming-life',
  },
  'first-birthdays': {
    href:        '/first-birthdays',
    title:       'First Birthdays',
    description: 'The first birthday is as much a celebration of your family\'s journey as your little one\'s first year.',
    collection:  'growing-together',
  },
  'kids-birthdays': {
    href:        '/kids-birthdays',
    title:       'Kids\' Birthdays',
    description: 'From their favourite worlds to entirely new ones, we make room for delight in every detail.',
    collection:  'growing-together',
  },
  'milestone-birthdays': {
    href:        '/milestone-birthdays',
    title:       'Milestone Birthdays',
    description: 'Five, ten, eighteen, thirty, fifty and beyond. Celebrate the year that means more than a number.',
    collection:  'growing-together',
  },
  'adult-birthdays': {
    href:        '/adult-birthdays',
    title:       'Adult Birthdays',
    description: 'From intimate elegance to an evening full of energy, an adult birthday can be as individual as the person at its heart.',
    collection:  'growing-together',
  },
  'baptisms': {
    href:        '/baptisms',
    title:       'Baptisms',
    description: 'Bring family together to honour a meaningful spiritual milestone with a gathering that feels personal and reverent.',
    collection:  'faith-traditions',
  },
  'holy-communion': {
    href:        '/holy-communion',
    title:       'Holy Communion',
    description: 'Celebrate this meaningful milestone with the warmth of family, thoughtful details and a gathering shaped around your traditions.',
    collection:  'faith-traditions',
  },
  'half-saree-ceremonies': {
    href:        '/half-saree-ceremonies',
    title:       'Half Saree Ceremonies',
    description: 'A graceful coming-of-age celebration rooted in tradition, shaped around your family and community.',
    collection:  'faith-traditions',
  },
  'cultural-milestones': {
    href:        '/cultural-milestones',
    title:       'Cultural Milestones',
    description: 'For ceremonies where meaning takes precedence, we listen carefully to your customs and create an atmosphere that respects the occasion.',
    collection:  'faith-traditions',
  },
  'engagements': {
    href:        '/engagements',
    title:       'Engagements',
    description: 'A promise made beautifully. A gathering that celebrates the love story at its very beginning.',
    collection:  'new-chapters',
  },
  'housewarmings': {
    href:        '/housewarmings',
    title:       'Housewarmings',
    description: 'Welcome the future with a gathering that feels distinctly yours — warm, considered and full of meaning.',
    collection:  'new-chapters',
  },
  'new-beginnings': {
    href:        '/new-beginnings',
    title:       'Other New Beginnings',
    description: 'Life\'s meaningful turning points deserve to be gathered for. We help you celebrate what comes next.',
    collection:  'new-chapters',
  },
  'weddings': {
    href:        '/weddings',
    title:       'Weddings',
    description: 'Some promises deserve to be made and remembered beautifully. We shape weddings approached with care.',
    collection:  'forever-moments',
  },
  'wedding-anniversaries': {
    href:        '/wedding-anniversaries',
    title:       'Wedding Anniversaries',
    description: 'Years of love, celebrated with the same intention as the day it began.',
    collection:  'forever-moments',
  },
  'vow-renewals': {
    href:        '/vow-renewals',
    title:       'Vow Renewals',
    description: 'For couples who want to celebrate the journey and reaffirm the promise that started it all.',
    collection:  'forever-moments',
  },
};

/**
 * Per-occasion rich page content.
 * Merged with occasions[slug] in OccasionPage at render time.
 */
export const occasionDetails = {
  'baby-showers': {
    eyebrow: 'Welcoming Life',
    seoTitle: 'Baby Shower Planning in Bengaluru | Eevagga',
    seoDesc: 'Beautifully planned baby showers in Bengaluru — florals, decor, catering and complete coordination by Eevagga.',
    body: [
      "A baby shower is one of the warmest gatherings a family shares — a moment before everything changes, full of anticipation and love. We approach it with that same feeling: gentle, considered, and shaped around the people in the room.",
      "From the florals and table setting to the take-home gifts and every detail in between, we plan it completely so the family hosting can be fully present.",
    ],
    includes: ['Concept & theme design', 'Floral arrangements & decor', 'Table settings & styling', 'Return gifts & keepsakes', 'On-site coordination', 'Catering coordination'],
    faqs: [
      { q: 'How many guests do baby showers typically cater for?', a: 'Baby showers can range from an intimate gathering of 20 to a larger family celebration of 80–100 guests. We plan for any size, adjusting the scope accordingly.' },
      { q: 'Can the celebration happen at home or a venue?', a: 'Both work beautifully. We plan in-home gatherings and venue-based celebrations across Bengaluru.' },
    ],
  },
  'naming-ceremonies': {
    eyebrow: 'Welcoming Life',
    seoTitle: 'Naming Ceremony Planning in Bengaluru | Eevagga',
    seoDesc: 'Thoughtful naming ceremony planning in Bengaluru — traditional, personal and beautifully coordinated by Eevagga.',
    body: [
      "A naming ceremony introduces a new life to the family and community that will shape them. We plan it with the same thoughtfulness — attentive to your tradition, careful with every detail, and focused on the warmth of the gathering itself.",
      "Whether the ceremony is rooted in a specific tradition or shaped by your own family customs, we work respectfully within that framework and elevate everything around it.",
    ],
    includes: ['Ceremony setup & decor', 'Traditional element coordination', 'Floral mandap or staging', 'Catering coordination', 'Photography coordination', 'On-site team'],
    faqs: [
      { q: 'Do you work with specific religious or cultural naming traditions?', a: 'Yes. We plan naming ceremonies across Hindu, Christian, Muslim and other traditions. We learn your specific customs in the first conversation.' },
      { q: 'Can photography and catering be included?', a: 'Yes — we coordinate preferred photographers and catering partners as part of the full service.' },
    ],
  },
  'annaprashan-first-feeding': {
    eyebrow: 'Welcoming Life',
    seoTitle: 'Annaprashan & First Feeding Ceremony in Bengaluru | Eevagga',
    seoDesc: 'Beautiful annaprashan and first feeding ceremony planning in Bengaluru, by Eevagga.',
    body: [
      "The annaprashan — a baby's first solid food — is one of the most joyful milestones in a family's early years. It calls for colour, sweetness and the people who love the child most gathered in one room.",
      "We plan it with the warmth it deserves: florals, traditional elements, a beautiful table, and coordination that lets the family celebrate freely.",
    ],
    includes: ['Traditional ceremony setup', 'Colourful floral decor', 'Custom table styling', 'Catering coordination', 'Return gifts', 'On-site coordination'],
    faqs: [
      { q: 'Is annaprashan typically done at home or at a venue?', a: 'Most families prefer an intimate home celebration. We plan beautifully for both settings.' },
      { q: 'How much in advance should we book?', a: 'Three to four weeks ahead is ideal to secure your preferred date and allow time for custom elements.' },
    ],
  },
  'first-birthdays': {
    eyebrow: 'Growing Together',
    seoTitle: 'First Birthday Planning in Bengaluru | Eevagga',
    seoDesc: 'Beautifully planned first birthday parties in Bengaluru — themes, decor, catering and complete coordination by Eevagga.',
    body: [
      "A first birthday is as much a celebration of your family's first year as your child's. It is emotional, joyful and full of meaning — and it deserves to be planned accordingly.",
      "We work with you on a theme and aesthetic that reflects your taste, then handle every element so the day feels effortless for the family.",
    ],
    includes: ['Theme concept & design', 'Custom cake coordination', 'Balloon art & florals', 'Photo station setup', 'Return gifts & favours', 'On-site coordination'],
    faqs: [
      { q: 'How elaborate do first birthday parties typically get?', a: 'Entirely up to you. Some families prefer a simple, intimate gathering; others want a full themed production. We plan for both with equal care.' },
      { q: "Do you help with choosing a theme?", a: "Yes. If you have one in mind, we build on it. If you're undecided, we share options suited to your aesthetic after the first conversation." },
    ],
  },
  'kids-birthdays': {
    eyebrow: 'Growing Together',
    seoTitle: "Kids' Birthday Party Planning in Bengaluru | Eevagga",
    seoDesc: "Themed kids' birthday parties in Bengaluru — planned end to end by Eevagga with decor, entertainment and catering.",
    body: [
      "A child's birthday party should feel magical — from the moment guests walk in to the moment they go home with their return gift. We build the whole experience around what your child loves.",
      "From immersive themed decor to entertainment, food and the smallest details, we coordinate everything so the parents can be present for every moment.",
    ],
    includes: ['Themed decor & setup', 'Entertainment coordination', 'Activity planning', 'Cake coordination', 'Food & catering', 'Return gifts & favours'],
    faqs: [
      { q: 'What themes do you work with?', a: "Any theme — from favourite characters and movies to colours, nature, sports or completely custom concepts. We build it from scratch." },
      { q: 'Is outdoor birthday planning available?', a: 'Yes. We plan in homes, venues, resorts and outdoor spaces across Bengaluru.' },
    ],
  },
  'milestone-birthdays': {
    eyebrow: 'Growing Together',
    seoTitle: 'Milestone Birthday Planning in Bengaluru | Eevagga',
    seoDesc: '18th, 30th, 50th and other milestone birthday celebrations in Bengaluru — planned with intention and style by Eevagga.',
    body: [
      "Some birthdays are more than just a year. They mark a chapter — an achievement, a turning point, a moment the family will talk about for years. We plan them accordingly.",
      "The result is a celebration that feels personal and elevated: not a standard party, but a gathering shaped around the person at its heart.",
    ],
    includes: ['Concept & aesthetic direction', 'Venue sourcing & styling', 'Custom decor & florals', 'Catering & bar coordination', 'Entertainment coordination', 'On-site management'],
    faqs: [
      { q: 'What milestone birthdays do you typically plan?', a: 'We plan 18th, 21st, 30th, 40th, 50th, 60th and 75th birthday celebrations. The scope and style adapt to the age and personality.' },
      { q: 'Can you plan a surprise celebration?', a: 'Yes. We coordinate surprise parties regularly — including logistics, guest management and the moment itself.' },
    ],
  },
  'adult-birthdays': {
    eyebrow: 'Growing Together',
    seoTitle: 'Adult Birthday Planning in Bengaluru | Eevagga',
    seoDesc: 'Elegant and personalised adult birthday celebrations in Bengaluru, planned end to end by Eevagga.',
    body: [
      "An adult birthday can be almost anything — an intimate dinner, a gathering of old friends, a party that runs until late, or a weekend experience. We help you decide what yours should be and then make it happen.",
      "The focus is always the same: a celebration that feels like you, executed without anything left to chance.",
    ],
    includes: ['Concept development', 'Venue sourcing & styling', 'Custom decor', 'Catering & bar', 'Entertainment', 'On-site coordination'],
    faqs: [
      { q: 'Is there a minimum guest count for adult birthdays?', a: 'No. We plan intimate dinners for 10 and large parties for 300+. The approach adapts to the size.' },
      { q: 'Can you help plan a birthday trip or experience?', a: 'For experience-based celebrations, speak to our team. We can coordinate curated experiences alongside or instead of a traditional party.' },
    ],
  },
  'baptisms': {
    eyebrow: 'Faith & Traditions',
    seoTitle: 'Baptism Party Planning in Bengaluru | Eevagga',
    seoDesc: 'Beautifully planned baptism celebrations and reception parties in Bengaluru by Eevagga.',
    body: [
      "A baptism is a profound spiritual milestone — one that calls for a gathering marked by grace, warmth and care. We plan the celebration with the same reverence you bring to the ceremony itself.",
      "From the reception styling to the food and the small details guests notice, everything is handled thoughtfully and with the family's traditions in mind.",
    ],
    includes: ['Reception decor & styling', 'Floral arrangements', 'Table settings', 'Catering coordination', 'Cake coordination', 'On-site management'],
    faqs: [
      { q: 'Do you coordinate with the church or ceremony venue?', a: 'Yes. We liaise with the ceremony venue as needed and plan the reception separately or as part of the same space.' },
      { q: 'Is a home reception or venue reception better?', a: 'Both work. The right choice depends on guest count, your preference and the character you want for the gathering. We advise after understanding your brief.' },
    ],
  },
  'holy-communion': {
    eyebrow: 'Faith & Traditions',
    seoTitle: 'Holy Communion Celebration Planning in Bengaluru | Eevagga',
    seoDesc: 'Thoughtful holy communion reception planning in Bengaluru — elegant, personal and coordinated by Eevagga.',
    body: [
      "A first holy communion is a milestone of faith and family. The gathering that follows should feel as meaningful as the ceremony — warm, considered and full of the people who matter.",
      "We plan the reception with attention to both the spiritual significance of the occasion and the joy of celebrating together.",
    ],
    includes: ['Reception setup & decor', 'Floral styling', 'Catering coordination', 'Custom cake', 'Return gifts', 'On-site coordination'],
    faqs: [
      { q: 'How large are holy communion receptions typically?', a: 'Most range from 30 to 100 guests. We plan for any size with the same level of care.' },
      { q: 'Can the reception be at the same venue as the ceremony?', a: 'Often yes. We coordinate setup within or adjacent to the church venue where permitted.' },
    ],
  },
  'half-saree-ceremonies': {
    eyebrow: 'Faith & Traditions',
    seoTitle: 'Half Saree Ceremony Planning in Bengaluru | Eevagga',
    seoDesc: 'Traditional and beautifully planned half saree ceremonies in Bengaluru by Eevagga.',
    body: [
      "The half saree ceremony is a graceful coming-of-age milestone, rooted in tradition and celebrated with the warmth of family and community. We plan it with deep respect for the customs involved and the family's specific heritage.",
      "The result is a gathering that feels both traditional and personal — a celebration that honours where you come from and the young woman at its heart.",
    ],
    includes: ['Traditional ceremony decor', 'Floral mandap or stage', 'Custom table styling', 'Traditional music coordination', 'Catering', 'On-site coordination'],
    faqs: [
      { q: 'Do you work across different regional traditions for the half saree ceremony?', a: 'Yes. We plan Langa Voni ceremonies for South Indian families across different communities and customs. We learn yours in the first call.' },
      { q: 'Can photography be coordinated as part of the planning?', a: 'Yes. We work with photographers familiar with traditional ceremony documentation.' },
    ],
  },
  'cultural-milestones': {
    eyebrow: 'Faith & Traditions',
    seoTitle: 'Cultural Milestone Celebration Planning in Bengaluru | Eevagga',
    seoDesc: 'Respectful and beautiful cultural milestone ceremony planning in Bengaluru by Eevagga.',
    body: [
      "Life carries many moments of meaning that do not fit neatly into a single category — ceremonies of faith, tradition and community that hold deep significance for a family.",
      "We approach each one by listening first. We learn the specific customs, the expectations and the feeling you want in the room, and then we build a gathering that honours all of it.",
    ],
    includes: ['Consultation & brief', 'Ceremony setup & decor', 'Traditional element coordination', 'Catering', 'Photography coordination', 'On-site management'],
    faqs: [
      { q: 'What kinds of cultural milestones do you plan?', a: 'We plan a wide range including Upanayanam, Seemantham, ear piercing ceremonies and other regional and cultural milestones. Speak to our team about your specific occasion.' },
      { q: 'How do you approach unfamiliar traditions?', a: 'We ask. Every engagement begins with learning your specific customs and expectations before we propose anything.' },
    ],
  },
  'engagements': {
    eyebrow: 'New Chapters',
    seoTitle: 'Engagement Ceremony Planning in Bengaluru | Eevagga',
    seoDesc: 'Elegant engagement ceremony and party planning in Bengaluru — by Eevagga.',
    body: [
      "An engagement is the beginning of a love story becoming a shared future. It deserves a gathering as considered as the promise itself — beautiful, warm and shaped around the two people at its heart.",
      "We plan the full engagement — from the ceremony styling to the reception, the food and every detail — so the families can simply celebrate.",
    ],
    includes: ['Ceremony decor & florals', 'Stage or seating design', 'Reception styling', 'Catering coordination', 'Photography coordination', 'On-site management'],
    faqs: [
      { q: 'Do you plan both the ring ceremony and the reception?', a: 'Yes. We plan the full engagement — ceremony and reception — as one coordinated event.' },
      { q: 'What is the typical guest count for an engagement?', a: 'Most engagements in Bengaluru range from 50 to 200 guests. We plan for any size.' },
    ],
  },
  'housewarmings': {
    eyebrow: 'New Chapters',
    seoTitle: 'Housewarming Celebration Planning in Bengaluru | Eevagga',
    seoDesc: 'Premium housewarming planning in Bengaluru — traditional ceremony and reception by Eevagga.',
    body: [
      "A housewarming marks a new chapter — a home welcomed into the family, a future beginning. We help you open the door beautifully: with the right florals, the right ceremony details and a gathering that feels warm and genuinely welcoming.",
      "From the traditional grahapravesham elements to the reception and food, we coordinate everything so the family can receive their guests with ease.",
    ],
    includes: ['Traditional ceremony coordination', 'Entrance & decor styling', 'Floral arrangements', 'Catering coordination', 'Return gifts', 'On-site management'],
    faqs: [
      { q: 'Do you coordinate the grahapravesham ritual as well?', a: 'We coordinate the ceremony setup and elements that frame the ritual. The priest and specific ritual items are managed separately by the family.' },
      { q: 'Is catering usually inside or outside the home?', a: 'Both are common. We advise on logistics based on guest count and the layout of the new home.' },
    ],
  },
  'new-beginnings': {
    eyebrow: 'New Chapters',
    seoTitle: 'New Beginnings Celebration Planning in Bengaluru | Eevagga',
    seoDesc: 'Celebrate meaningful new beginnings in Bengaluru — planned thoughtfully by Eevagga.',
    body: [
      "Life offers many moments that call for a gathering: a new business, a graduation, a retirement, a return. These occasions matter — and they deserve to be marked with intention and care.",
      "Tell us about your new beginning and we will help you decide what kind of celebration fits it best.",
    ],
    includes: ['Concept consultation', 'Decor & styling', 'Catering coordination', 'Photography coordination', 'Return gifts', 'On-site coordination'],
    faqs: [
      { q: 'What kinds of new beginnings do you plan celebrations for?', a: 'Business launches, store openings, graduations, retirements, farewell gatherings and more. If it matters, it deserves to be celebrated.' },
      { q: "Can you plan a celebration with less than three weeks' notice?", a: "Sometimes yes, depending on scope and date. Contact us and we will tell you honestly what's possible." },
    ],
  },
  'weddings': {
    eyebrow: 'Forever Moments',
    seoTitle: 'Wedding Planning in Bengaluru | Eevagga',
    seoDesc: 'Thoughtful and beautifully designed wedding planning in Bengaluru by Eevagga.',
    body: [
      "A wedding is one of the most significant celebrations a family shares. We approach it with the seriousness and care it deserves — listening carefully, designing precisely, and coordinating every element so the day unfolds beautifully.",
      "We work across all communities and wedding styles — from intimate ceremonies to multi-day celebrations — with equal attention to tradition and beauty.",
    ],
    includes: ['Full wedding coordination', 'Venue sourcing & styling', 'Floral design & decor', 'Catering & hospitality', 'Photography & videography coordination', 'On-site team'],
    faqs: [
      { q: 'How far in advance should wedding planning begin?', a: 'For the best venues, vendors and design outcomes, 6–12 months ahead is ideal. We do also plan weddings with shorter timelines — speak to our team.' },
      { q: 'Do you plan multi-day wedding events?', a: 'Yes. We coordinate the full wedding programme across multiple events — mehendi, sangeet, ceremony and reception.' },
    ],
  },
  'wedding-anniversaries': {
    eyebrow: 'Forever Moments',
    seoTitle: 'Wedding Anniversary Celebration Planning in Bengaluru | Eevagga',
    seoDesc: 'Beautifully planned wedding anniversary celebrations in Bengaluru — intimate or large, by Eevagga.',
    body: [
      "Years of love deserve to be celebrated with the same intention as the day they began. Whether it is a first anniversary dinner or a silver jubilee party, we plan it to feel as special as the occasion itself.",
      "We work with the couple and their family to design something that reflects the relationship — not a template, but a gathering shaped around their story.",
    ],
    includes: ['Concept & aesthetic', 'Decor & florals', 'Venue styling', 'Catering coordination', 'Custom gifts & keepsakes', 'On-site coordination'],
    faqs: [
      { q: 'What anniversary milestones do you typically plan celebrations for?', a: '1st, 5th, 10th, 25th and 50th are most common. We plan for any anniversary worth celebrating.' },
      { q: 'Can the celebration be a surprise?', a: 'Yes. We plan surprise anniversary celebrations regularly — coordinating guests, logistics and the reveal moment.' },
    ],
  },
  'vow-renewals': {
    eyebrow: 'Forever Moments',
    seoTitle: 'Vow Renewal Ceremony Planning in Bengaluru | Eevagga',
    seoDesc: 'Beautiful and intimate vow renewal ceremonies in Bengaluru, planned by Eevagga.',
    body: [
      "A vow renewal is a deeply personal act — a couple choosing to celebrate the journey and reaffirm the promise that started everything. We plan it with the same beauty and care as a wedding, but with the warmth of a story already well lived.",
      "The result is a gathering that feels both intimate and celebratory — a moment the whole family shares in the promise being renewed.",
    ],
    includes: ['Ceremony decor & florals', 'Intimate venue styling', 'Catering coordination', 'Photography coordination', 'Custom keepsakes', 'On-site coordination'],
    faqs: [
      { q: 'Is a vow renewal as elaborate as a wedding?', a: "It can be — or it can be entirely intimate. The scale is entirely yours to decide. We plan beautifully for both." },
      { q: 'Can children and grandchildren be included in the ceremony?', a: 'Absolutely. Many families make the vow renewal a multigenerational celebration. We build the gathering around whatever the couple envisions.' },
    ],
  },
};

export const sharedFAQs = [
  {
    q: 'How early should we begin planning?',
    a: 'For a considered celebration, contacting us several weeks in advance offers more room to explore venues, design options and preferred partners. Availability depends on date, scope and location.',
  },
  {
    q: 'Can Eevagga manage only selected services?',
    a: 'Tell us whether you need complete coordination or support with specific elements. We will explain the services available for your celebration before proposing a scope.',
  },
  {
    q: 'How is pricing determined?',
    a: 'Each proposal is shaped by guest count, venue, design, menu, logistics and the level of production involved. We share a defined scope and commercial proposal after understanding your brief.',
  },
  {
    q: 'Do you serve areas outside Bengaluru?',
    a: 'Bengaluru is our primary base. For enquiries outside our current service area, please reach out and we will let you know what is possible.',
  },
];
