export const SITE = {
  name: 'Buttery Nails',
  fullName: 'Buttery Nails by Tinal',
  tagline: 'Beauty in every detail',
  bioQuote: 'Because your nails deserve the best.',
  location: 'Vadodara, Gujarat, India',
  phoneDisplay: '+91 99749 06421',
  phoneHref: 'tel:+919974906421',
  whatsappNumber: '919974906421',
  instagramHandle: '@buttery_nails',
  instagramUrl: 'https://www.instagram.com/buttery_nails/',
  artistHandle: '@tinal_2304',
  artistUrl: 'https://www.instagram.com/tinal_2304/',
} as const;

export const NAV_LINKS = [
  { href: '/#styles', label: 'Styles' },
  { href: '/#press-ons', label: 'Press-Ons' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/#services', label: 'Services' },
  { href: '/#reviews', label: 'Reviews' },
] as const;

export const SIGNATURE_STYLES = [
  {
    title: '3D Floral & Foil',
    description:
      'Soft pink and lavender cat-eye shimmer layered with delicate white 3D florals and gold foil tips.',
    image: '/images/finish-1.jpg',
    alt: 'Soft pink and lavender glitter cat-eye almond nails with white 3D floral accents and gold foil tips',
    tag: 'Studio & Press-On',
  },
  {
    title: 'Chrome & Cat-Eye',
    description:
      'Iridescent magnetic cat-eye and chrome pigment sealed to a smooth, high-shine mirror finish.',
    image: '/images/finish-2.jpg',
    alt: 'Short rounded nails with iridescent rosy-green and mauve magnetic cat-eye chrome shimmer',
    tag: 'Signature Gloss',
  },
  {
    title: 'Milky & Pearl',
    description:
      'Milky white and pearlescent finishes with subtle pastel shimmer for clean everyday or bridal wear.',
    image: '/images/finish-3.jpg',
    alt: 'Long coffin milky white pearlescent press-on nails with subtle pastel shimmer in a display case',
    tag: 'Bestseller',
  },
  {
    title: 'Festive Lotus',
    description:
      'Hand-painted lotus motifs, fine gold polka dots, and metallic French tips crafted for Navratri and weddings.',
    image: '/images/finish-4.jpg',
    alt: 'Milky white press-on nails with magenta lotus motifs, tiny gold dots and metallic gold French tips',
    tag: 'Festive Edit',
  },
  {
    title: 'Minimalist Swirl',
    description:
      'Pastel ice-blue almond sets detailed with fine gold line-art swirls and delicate bead accents.',
    image: '/images/finish-5.jpg',
    alt: 'Soft pastel ice-blue almond nails with minimalist gold line-art swirls and tiny gold bead accents',
    tag: 'Fine Line Art',
  },
  {
    title: 'Caramel & Gold',
    description:
      'Warm caramel, creamy off-white, and gold glitter framed with minimalist metallic wire-line borders.',
    image: '/images/finish-6.jpg',
    alt: 'Warm caramel, gold glitter and creamy off-white nails with minimalist gold wire border detail',
    tag: 'Warm Neutrals',
  },
] as const;

export const PRESS_ON_HIGHLIGHTS = [
  'Custom-fitted to your exact nail sizes and preferred shape',
  'Hand-painted cat-eye, chrome, 3D florals, or festive motifs',
  'Packaged on our signature card inside a protective display case',
  'Reusable for multiple occasions with gentle care',
] as const;

export const GALLERY_ITEMS = [
  {
    image: '/images/artist-2.jpg',
    alt: 'Rose-gold cat-eye shimmer and cream nails with bronze floral and leaf art',
    caption: 'Rose-Gold Cat-Eye & Florals',
  },
  {
    image: '/images/layers.jpg',
    alt: 'Sheer champagne glitter nails with emerald French tips and floral accent',
    caption: 'Champagne Shimmer & Emerald Tips',
  },
  {
    image: '/images/artist-3.jpg',
    alt: 'Happy client holding a clear box of pink and black patterned press-on nails',
    caption: 'Ahmedabad Pop-Up · Press-On Box',
  },
  {
    image: '/images/artist-4.jpg',
    alt: 'Pink and orange leheriya Navratri collection shoot featuring custom nails by Buttery Nails',
    caption: 'Navratri Editorial Collab',
  },
  {
    image: '/images/file.jpg',
    alt: 'Yellow floral and kodi-inspired almond nails by Buttery Nails',
    caption: 'Festive Floral & Kodi Set',
  },
  {
    image: '/images/artist-1.jpg',
    alt: 'Buttery Nails by Tinal official monogram',
    caption: 'Buttery Nails by Tinal',
  },
] as const;

export const SERVICE_GROUPS = [
  {
    title: 'Studio Sets',
    subtitle: 'One-on-one appointments in Vadodara',
    items: [
      'Gel polish & natural nail care',
      'Soft-gel & acrylic extensions',
      'Magnetic cat-eye & chrome finish',
      '3D florals, gold foil & fine line art',
      'Refill & safe soak-off removal',
    ],
  },
  {
    title: 'Custom Press-Ons',
    subtitle: 'Made to order · Reusable',
    items: [
      'Custom-sized everyday & glossy sets',
      'Festive & Navratri collection boxes',
      'Outfit-matched colour & motif design',
      'Protective display case packaging',
      'Order anytime via WhatsApp or DM',
    ],
  },
  {
    title: 'Bridal & Events',
    subtitle: 'Tailored to your celebration',
    items: [
      'Indian bridal & wedding-season sets',
      'Subtle pearl, shimmer & French looks',
      'Bridal party & family bookings',
      'Navratri & festive pop-up collections',
      'Custom quotes based on art & length',
    ],
  },
] as const;

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Prep',
    detail: 'Clean cuticle care and gentle surface prep so every set sits flush and comfortable.',
  },
  {
    step: '02',
    title: 'Shape',
    detail: 'Structured builder or custom-fitted tips shaped to almond, coffin, or natural squoval.',
  },
  {
    step: '03',
    title: 'Art & Colour',
    detail: 'Layered cat-eye, chrome, 3D florals, gold foil, or bridal details painted by hand.',
  },
  {
    step: '04',
    title: 'Seal',
    detail: 'Finished with a high-gloss protective top coat for lasting shine and smooth edges.',
  },
] as const;

export const FAQS = [
  {
    q: 'How do I book an appointment?',
    a: 'Use the booking form below to open WhatsApp with your details pre-filled, message +91 99749 06421, or send a DM to @buttery_nails on Instagram.',
  },
  {
    q: 'How do custom press-on nails work?',
    a: 'Share your nail sizes, preferred shape and length, and design inspiration. Each set is custom-painted by Tinal and packaged in a clear case so you can wear and reuse it.',
  },
  {
    q: 'Can I match my nails to an outfit or reference photo?',
    a: 'Yes. Send your outfit photo or inspiration picture on WhatsApp or Instagram DM so we can match colours, motifs, and finishes.',
  },
  {
    q: 'Where are you located?',
    a: 'We are based in Vadodara, Gujarat, and also showcase our festive press-on collections at pop-ups in Vadodara and Ahmedabad.',
  },
  {
    q: 'How is pricing calculated?',
    a: 'Pricing depends on nail length, shape, and the level of custom art or 3D detailing. Message us with your inspiration for an exact quote.',
  },
] as const;
