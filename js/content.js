// All homepage text, links and photos live here. Edit this file to change the page.
// In headings, words inside {curly brackets} are shown in the accent colour.
const SITE = 'https://www.bhutanyudruk.bt/';
// inner pages are shown by page.html, using the text in js/pages.js
const PAGE = 'page.html?p=';
window.CONTENT = {
  brand: 'Yu-Druk Tours & Treks',
  phone: '+975 1744 4917',
  email: 'info@bhutanyudruk.bt',
  address: 'PO Box 140, Thimphu, Bhutan',
  // news bar at the very top, three items separated by | . Use [] to hide the bar
  notices: [
    { text: 'Important notice: Goods & Services Tax (GST) applies in Bhutan from 2026', href: PAGE + 'important-notice-implementation-of-goods-services-tax-gst-in-bhutan-effective-2026/' },
    { text: 'Festival tours: plan your visit around the masked dances', href: PAGE + 'tour-packages/festival-tours/' },
    { text: 'Bicycles and accessories at the Yu-Druk Bicycle Showroom', href: PAGE + 'yu-druk-bicycle-showroom/bicycle/' },
  ],
  cta: { label: 'Contact us', href: '#contact' },

  // same menu as the previous website
  nav: [
    { label: 'Home', href: '#main' },
    { label: 'About Us', href: PAGE + 'about-us/' },
    { label: 'Bhutan', href: PAGE + 'bhutan/' },
    { label: 'Travel Info', items: [
      ['Getting to Bhutan', PAGE + 'travel-info/getting-to-bhutan/'],
      ['Bhutan Visa', PAGE + 'travel-info/bhutan-visa/'],
      ['Bank Details', PAGE + 'travel-info/bank-details/'],
      ['Frequently Asked Questions', PAGE + 'travel-info/frequently-asked-questions/'],
      ['Transportation', PAGE + 'travel-info/transportation/'],
      ['Cultural Etiquette', PAGE + 'travel-info/cultural-etiquette/'],
      ['Safety and Health Advice', PAGE + 'travel-info/safety-and-health-advice/'],
      ['Best Times to Visit', PAGE + 'travel-info/best-times-to-visit/'],
      ['Communication', PAGE + 'travel-info/communication/'],
      ['Currency and Payment Options', PAGE + 'travel-info/currency-and-payment-options/'],
      ['Local Cuisine and Food Tips', PAGE + 'travel-info/local-cuisine-and-food-tips/'],
      ['Recommended Attractions and Destinations', PAGE + 'travel-info/recommended-attractions-and-destinations/'],
      ['Clothing and Packing Suggestions (by Season)', PAGE + 'travel-info/clothing-and-packing-suggestions-by-season/'],
      ['Photography and Drone Regulations', PAGE + 'travel-info/photography-and-drone-regulations/'],
      ['Environmental and Sustainability Tips', PAGE + 'travel-info/environmental-and-sustainability-tips/'],
      ['A Brief Guide to Trekking in Bhutan', PAGE + 'travel-info/a-brief-guide-to-trekking-in-bhutan/'],
    ] },
    { label: 'Tour Packages', items: [
      ['Cultural Tours', PAGE + 'tour-packages/cultural-tours/'],
      ['Festival Tours', PAGE + 'tour-packages/festival-tours/'],
      ['Motorbike Tour', PAGE + 'tour-packages/motorbike-tour/'],
      ['Bicycle Tours', PAGE + 'tour-packages/bicycle-tours/'],
      ['Trekking Tours', PAGE + 'tour-packages/trekking-tours/'],
      ['Honeymoon', PAGE + 'tour-packages/honeymoon/'],
    ] },
    { label: 'Yu Druk Bicycle Showroom', items: [
      ['Yu-Druk Bicycles', PAGE + 'yu-druk-bicycles/'],
      ['Yu-Druk Bicycles GMC', PAGE + 'yu-druk-bicycles-gmc/'],
    ] },
    // the old site has no blog page, so this opens its "Latest News" posts. Change the link if the blog gets its own page
    { label: 'Blog', href: PAGE + 'category/latest-news/' },
    { label: 'Contact Us', href: PAGE + 'contact-us/' },
  ],

  // the banner slider: one entry per slide, shown in this order. "label" is the name on the tab below. Add intro: '...' to a slide if you want a sentence under its heading
  hero: {
    seconds: 7, // time each slide stays on screen
    slides: [
      {
        label: 'About Us', eyebrow: 'Welcome to Yu-Druk', title: ['About', '{Yu-Druk}'],
        cta: { label: 'Read about us', href: PAGE + 'about-us/' },
        image: { src: 'img/hero.jpg', alt: "Tiger's Nest monastery on a cliff above pine forest", place: "Tiger's Nest, Paro", by: 'Rama Krushna Behera', focus: '62% 50%' },
      },
      {
        label: 'Festival Tours', eyebrow: 'Tour packages', title: ['Festival', '{Tours}'],
        cta: { label: 'See festival tours', href: PAGE + 'tour-packages/festival-tours/' },
        image: { src: 'img/slide-festival.jpg', alt: 'A masked dancer in red robes at a Bhutanese festival' },
      },
      {
        label: 'Trekking Tours', eyebrow: 'Tour packages', title: ['Trekking', '{Tours}'],
        cta: { label: 'See trekking tours', href: PAGE + 'tour-packages/trekking-tours/' },
        image: { src: 'img/slide-trekking.jpg', alt: 'A trekker beside a turquoise lake below snowy mountains' },
      },
      {
        label: 'Motorbike Tour', eyebrow: 'Tour packages', title: ['Motorbike', '{Tour}'],
        cta: { label: 'See the motorbike tour', href: PAGE + 'tour-packages/motorbike-tour/' },
        image: { src: 'img/slide-motorbike.jpg', alt: 'Two motorcyclists riding along a winding mountain road' },
      },
      {
        label: 'Yu-Druk Bicycles', eyebrow: 'Bicycle showroom', title: ['Yu-Druk', '{Bicycles}'],
        cta: { label: 'Visit the showroom', href: PAGE + 'yu-druk-bicycle-showroom/bicycle/' },
        image: { src: 'img/slide-bicycles.jpg', alt: 'A group of cyclists with their bicycles in front of a dzong' },
      },
    ],
  },

  // pages that are not written yet: each shows its logo and "Coming soon"
  comingSoon: {
    'yu-druk-bicycles/': { title: 'Yu-Druk Bicycles', logo: 'img/logo/brand/Yu-Druk-Bicycles-B-black.svg', photo: 'img/slide-bicycles.jpg' },
    'yu-druk-bicycles-gmc/': { title: 'Yu-Druk Bicycles GMC', logo: 'img/logo/brand/Yu-Druk-Bicycles-GMC-black.svg', photo: 'img/j-220.jpg' },
  },

  // the About us page. {curly brackets} colour words
  about: {
    title: 'Bhutan, shown by people who {call it home}',
    lead: 'Yu-Druk has been licensed to run tours since 1985, one of the first operators in the country. We are based in Thimphu and arrange every journey privately.',
    photos: ['monk', 'slide-festival', 'j-216'],
    story: [
      { year: '1985', title: 'Licensed by the Government', photo: 'punakha', text: 'Yu-Druk received its licence to operate, among the first companies allowed to welcome travellers to the Kingdom of Bhutan.' },
      { year: '1999', title: 'Tourism opens up', photo: 'haa', text: 'Until this year the State controlled tourism and allowed only 33 operators. Today there are more than 1,400, and less than 30% work with a valid licence.' },
      { year: '2002', title: 'Yu-Druk Bicycles opens', photo: 'slide-bicycles', text: 'We opened our bicycle shop, and have since grown it into a showroom for bicycles, accessories and repairs.' },
    ],
    statement: { photo: 'j-506', title: 'Large enough for good rates. Small enough to talk to.', text: 'The Lonely Planet guidebook has recommended mid-sized Bhutanese companies since its first edition in 1998. Yu-Druk is exactly that: we can get you strong discounts on flights and hotels, and you can still reach us to shape your trip.' },
    doors: [
      { title: 'Cultural tours', photo: 'j-189', path: 'tour-packages/cultural-tours/' },
      { title: 'Trekking tours', photo: 'slide-trekking', path: 'tour-packages/trekking-tours/' },
      { title: 'Bicycles', photo: 'bicycle', path: 'yu-druk-bicycle-showroom/' },
    ],
    gallery: ['paro', 'courtyard', 'phobjikha', 'slide-motorbike', 'thimphu', 'j-224', 'monks', 'trongsa', 'j-220'],
  },

  // line under the Why choose us photos
  seal: { name: 'Yudruk Tours and Treks', text: 'Your travel partner since 1985' },
  why: {
    eyebrow: 'Why choose us',
    title: 'Your Bhutan, {your pace}',
    paragraphs: [
      'No two travellers want the same Bhutan. Some come for the masked dances, some for a long walk under Jomolhari, others for quiet mornings in a farmhouse. We begin with what you care about and build the days around it.',
      'We are a mid-sized operator by choice: large enough to secure good rates on flights and hotels, small enough that you can reach the people planning your trip.',
    ],
    cta: { label: 'Plan your journey', href: '#contact' },
    badge: ['Private journeys', 'Tailor made'],
    large: { src: 'img/monk.jpg', alt: 'A monk in red robes crossing a suspension bridge', place: 'Bhutan', by: 'Unma Desai' },
    small: { src: 'img/courtyard.jpg', alt: 'Carved and painted timber balconies around a courtyard' },
  },

  travel: {
    eyebrow: 'Where we operate',
    title: 'Where we {travel}',
    paragraphs: [
      'Bhutan unfolds valley by valley, each with its own dzong, dialect and weather.',
      'Most journeys start in Paro and move east over high passes. How far you go is up to you.',
    ],
    regions: [
      { name: 'Paro', src: 'img/paro.jpg' },
      { name: 'Thimphu', src: 'img/thimphu.jpg' },
      { name: 'Punakha', src: 'img/punakha.jpg' },
      { name: 'Bumthang', src: 'img/bumthang.jpg' },
      { name: 'Phobjikha', src: 'img/phobjikha.jpg' },
      // Placeholder scenery: replace with real photos of Haa and Trongsa
      { name: 'Haa', src: 'img/haa.jpg' },
      { name: 'Trongsa', src: 'img/trongsa.jpg' },
    ],
  },

  testimonial: {
    quote: 'Staff is {very polite} and {nice}.',
    name: 'Soumitra P',
    role: 'Guest, Google review',
    image: { src: 'img/monks.jpg', alt: 'Two monks walking along a painted row of prayer wheels', place: 'Dzong gallery', by: 'Unma Desai' },
  },

  journeys: {
    eyebrow: 'Featured journeys',
    title: 'Journeys to {begin with}',
    // the same names and links as the "Tour Packages" menu
    list: [
      { title: 'Cultural Tours', summary: 'Dzongs, temples and village life across the valleys.', image: 'img/punakha.jpg', focus: '68% 50%', href: PAGE + 'tour-packages/cultural-tours/' },
      { title: 'Festival Tours', summary: 'Plan your visit around the masked dances.', image: 'img/slide-festival.jpg', focus: '55% 50%', href: PAGE + 'tour-packages/festival-tours/' },
      { title: 'Motorbike Tour', summary: 'Ride the mountain passes between valley towns.', image: 'img/slide-motorbike.jpg', focus: '48% 50%', href: PAGE + 'tour-packages/motorbike-tour/' },
      { title: 'Bicycle Tours', summary: 'See the valleys from the saddle.', image: 'img/bicycle.jpg', focus: '50% 50%', href: PAGE + 'tour-packages/bicycle-tours/' },
      { title: 'Trekking Tours', summary: 'Walk the high country, past lakes and snow peaks.', image: 'img/slide-trekking.jpg', focus: '82% 50%', href: PAGE + 'tour-packages/trekking-tours/' },
      { title: 'Honeymoon', summary: 'A private journey for two, at your own pace.', image: 'img/phobjikha.jpg', focus: '70% 50%', href: PAGE + 'tour-packages/honeymoon/' },
    ],
  },

  // Yu-Druk Bicycles section, under the tour packages
  showroom: {
    logo: 'img/logo/brand/Yu-Druk-Bicycles-B-black.svg',
    title: 'Ride Bhutan with {Yu-Druk Bicycles}',
    text: 'Our bicycle showroom sits alongside the tour company. Come to us for a bicycle, the gear that goes with it, or an e-bike for the hills.',
    image: { src: 'img/slide-bicycles.jpg', alt: 'A group of cyclists with their bicycles in front of a dzong' },
    items: [
      ['Bicycles', PAGE + 'yu-druk-bicycle-showroom/bicycle/'],
      ['Accessories', PAGE + 'yu-druk-bicycle-showroom/accessories/'],
      ['E-bikes', PAGE + 'yu-druk-bicycle-showroom/e-bikes/'],
    ],
    cta: { label: 'Visit the showroom', href: PAGE + 'yu-druk-bicycle-showroom/' },
  },

  // the travel guides on the current website, grouped by when a traveller needs them
  planner: {
    eyebrow: 'Travel info',
    title: 'Trip {planner}',
    groups: [
      { stage: 'Before you book', items: [
        { title: 'Frequently asked questions', summary: 'Answers to what travellers ask us first.', image: SITE + 'wp-content/uploads/2023/07/minimum-daily-package-1024x683.jpg', href: PAGE + 'travel-info/frequently-asked-questions/' },
        { title: 'Best times to visit', summary: 'Choose your season.', image: SITE + 'wp-content/uploads/2025/08/Punakha_dzong-1024x683.jpg', href: PAGE + 'travel-info/best-times-to-visit/' },
        { title: 'Bhutan visa', summary: 'Entry rules and the Sustainable Development Fee.', image: SITE + 'wp-content/uploads/2023/07/bhutan-visa-1024x512.jpg', href: PAGE + 'travel-info/bhutan-visa/' },
        { title: 'Currency and payments', summary: 'What to pay with, and how.', image: SITE + 'wp-content/uploads/2025/08/money.jpg', href: PAGE + 'travel-info/currency-and-payment-options/' },
        { title: 'Bank details', summary: 'How payment for your trip works.', image: SITE + 'wp-content/uploads/2023/07/bank-details.jpg', href: PAGE + 'travel-info/bank-details/' },
        { title: 'Attractions and destinations', summary: 'Places worth building a route around.', image: SITE + 'wp-content/uploads/2025/08/Paro_valley-1024x573.jpg', href: PAGE + 'travel-info/recommended-attractions-and-destinations/' },
      ] },
      { stage: 'Before you fly', items: [
        { title: 'Getting to Bhutan', summary: 'Travel by air and by land.', image: SITE + 'wp-content/uploads/2023/10/getting-in-bhutan-1024x533.jpg', href: PAGE + 'travel-info/getting-to-bhutan/' },
        { title: 'Clothing and packing', summary: 'What to bring in each season.', image: SITE + 'wp-content/uploads/2025/08/Thimphu-1024x683.jpg', href: PAGE + 'travel-info/clothing-and-packing-suggestions-by-season/' },
        { title: 'Safety and health', summary: 'Look after yourself at altitude and on the road.', image: SITE + 'wp-content/uploads/2025/08/mountains2-1024x604.jpg', href: PAGE + 'travel-info/safety-and-health-advice/' },
        { title: 'Communication', summary: 'Staying in touch while you travel.', image: SITE + 'wp-content/uploads/2025/08/telecom.jpg', href: PAGE + 'travel-info/communication/' },
        { title: 'Trekking guide', summary: 'Permits, seasons and popular treks.', image: SITE + 'wp-content/uploads/2025/08/trekking-1024x683.jpg', href: PAGE + 'travel-info/a-brief-guide-to-trekking-in-bhutan/' },
      ] },
      { stage: 'While you are there', items: [
        { title: 'Transportation', summary: 'Getting around the valleys.', image: SITE + 'wp-content/uploads/2025/08/airport-1024x594.jpg', href: PAGE + 'travel-info/transportation/' },
        { title: 'Cultural etiquette', summary: 'Manners for temples, dzongs and homes.', image: SITE + 'wp-content/uploads/2025/08/cultural-1024x683.jpg', href: PAGE + 'travel-info/cultural-etiquette/' },
        { title: 'Food and cuisine', summary: 'What you will find on the table.', image: SITE + 'wp-content/uploads/2025/08/bhutanese_cuisine-1024x682.jpg', href: PAGE + 'travel-info/local-cuisine-and-food-tips/' },
        { title: 'Photography and drones', summary: 'Where cameras and drones are allowed.', image: SITE + 'wp-content/uploads/2025/08/photo.jpg', href: PAGE + 'travel-info/photography-and-drone-regulations/' },
        { title: 'Travelling sustainably', summary: 'Tread lightly in the mountains.', image: SITE + 'wp-content/uploads/2025/08/sustainable-1024x553.jpg', href: PAGE + 'travel-info/environmental-and-sustainability-tips/' },
      ] },
    ],
  },

  process: {
    eyebrow: 'How it works',
    title: 'From first hello to {homeward flight}',
    steps: [
      ['Initial consultation', 'Tell us when you can travel, who is coming and what you hope to see. We reply with a draft route and a clear price, then adjust it with you until it fits.'],
      ['Preparing for departure', 'Once you confirm, we apply for your visa and Sustainable Development Fee, reserve hotels and brief you on flights, packing and temple etiquette.'],
      ['During the journey', 'Your guide and driver meet you on arrival and stay with you. Plans can bend for weather, a village festival or a slower morning.'],
    ],
    image: { src: 'img/courtyard.jpg', alt: 'Carved and painted timber balconies around a courtyard', place: 'Dzong courtyard', by: 'Raul Taciu' },
    texture: 'img/mountains.jpg',
  },

  approach: {
    eyebrow: 'Our approach',
    title: 'Personal, private & {authentic}',
    text: 'Your journey is private: your own guide, your own vehicle and your own timing. We have welcomed travellers to Bhutan since 1985 and still plan each trip one at a time.',
    cta: { label: 'Start planning', href: '#contact' },
    background: 'img/j-506.jpg',
  },

  blog: {
    title: 'From our {blog}',
    // the page reads the latest posts from the current website; the two below show only if it can't be reached
    feed: SITE + 'wp-json/wp/v2/posts?per_page=100&_embed=wp:featuredmedia,wp:term',
    skip: 'Testimonials', // posts in this category are guest reviews, not articles
    count: 3, // how many of the newest articles to show
    all: { label: 'Read all blogs' },
    // articles published as pages rather than posts, so the feed doesn't list them
    extra: [
      { title: 'A Brief Guide to Trekking in Bhutan', date: '2025-08-28', summary: 'Permits, the best trekking seasons and popular treks, to help you prepare.', image: SITE + 'wp-content/uploads/2025/08/trekking.jpg', href: PAGE + 'travel-info/a-brief-guide-to-trekking-in-bhutan/' },
    ],
    posts: [
      { title: 'Goods & Services Tax (GST) in Bhutan from 2026', date: '2025-11-28', summary: 'The Royal Government of Bhutan is introducing a 5% Goods and Services Tax on tourism-related services.', image: SITE + 'wp-content/uploads/2025/08/airport-scaled.jpg', href: PAGE + 'important-notice-implementation-of-goods-services-tax-gst-in-bhutan-effective-2026/' },
      { title: 'Welcome to Bhutan', date: '2023-07-20', summary: 'The Kingdom of Bhutan is a landlocked nation at the eastern end of the Himalaya Mountains.', image: SITE + 'wp-content/uploads/2023/07/Bumthang.jpg', href: PAGE + 'welcome-to-bhutan/' },
    ],
  },

  // size evens out how big each logo looks. wide: true is for long logos
  partners: {
    title: 'Partners and {affiliates}',
    logos: [
      { src: 'img/logo/brand/1.png', alt: 'Drukair, Royal Bhutan Airlines', size: 1 },
      { src: 'img/logo/brand/3.png', alt: 'Bhutan Airlines', size: 1.05 },
      { src: 'img/logo/brand/2.png', alt: 'Bhutan Believe', size: 1.2 },
      { src: 'img/logo/brand/5.png', alt: 'Guide Association of Bhutan', size: 1 },
      { src: 'img/logo/brand/Yu-Druk-Bicycles-B-black.svg', alt: 'Yu-Druk Bicycles', size: 1, wide: true },
      { src: 'img/logo/brand/Yu-Druk-Bicycles-GMC-black.svg', alt: 'Yu-Druk Bicycles GMC', size: 1, wide: true },
    ],
  },

  footer: {
    // who built the website. Shown beside the copyright once a name is filled in; href is optional
    credit: { label: 'Website designed and developed by', name: 'aBIt Private Limited', href: 'https://abit.bt' },
    // the banner above the footer: one entry per line, the words in {curly brackets} are coloured
    banner: ['Tell us your {travel dates}.', 'We’ll plan the {journey}.'],
    photo: 'img/slide-festival.jpg',
    tagline: 'Tailor-made journeys in the Land of the Thunder Dragon since 1985.',
    social: [['Facebook', 'https://www.facebook.com/yudrukbhutan'], ['Instagram', 'https://www.instagram.com/yu_druk_tours_and_treks/']],
    columns: [
      ['Explore', [['Destinations', '#travel'], ['Tour packages', '#journeys'], ['Trip planner', '#planner'], ['Our process', '#process'], ['Blog', '#blog']]],
      ['Company', [['About us', PAGE + 'about-us/'], ['Contact', PAGE + 'contact-us/'], ['Bicycle showroom', PAGE + 'yu-druk-bicycle-showroom/']]],
      ['Travel info', [['Visa', PAGE + 'travel-info/bhutan-visa/'], ['Getting there', PAGE + 'travel-info/getting-to-bhutan/'], ['FAQ', PAGE + 'travel-info/frequently-asked-questions/']]],
    ],
  },
};
