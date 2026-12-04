export type Category =
  | 'Stress Relief & Calm'
  | 'Deep Sleep & Night Rituals'
  | 'Meditation & Grounding'
  | 'Warm Massage Oil Candles'
  | 'Focus & Energy'
  | 'Signature Home & Festive';

export type Candle = {
  name: string;
  category: Category;
  notes: { top: string; heart: string; base: string };
  specs: string;
  vessel: string;
  image: string;
  badge?: string;
  bestseller?: boolean;
};

export const CATEGORIES: Category[] = [
  'Stress Relief & Calm',
  'Deep Sleep & Night Rituals',
  'Meditation & Grounding',
  'Warm Massage Oil Candles',
  'Focus & Energy',
  'Signature Home & Festive',
];

export const CANDLES: Candle[] = [
  // Stress Relief & Calm
  {
    name: 'Bergamot & French Lavender',
    category: 'Stress Relief & Calm',
    notes: { top: 'Bergamot Peel', heart: 'French Lavender', base: 'Cedar Whisper' },
    specs: '200g • 45 Hrs',
    vessel: 'Amber Apothecary',
    image: 'https://images.pexels.com/photos/9898734/pexels-photo-9898734.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&fit=crop',
    bestseller: true,
  },
  {
    name: 'Chamomile & Sweet Orange',
    category: 'Stress Relief & Calm',
    notes: { top: 'Sweet Orange', heart: 'Chamomile Blossom', base: 'Soft Honey' },
    specs: '200g • 45 Hrs',
    vessel: 'Frosted Glass',
    image: 'https://images.pexels.com/photos/7614770/pexels-photo-7614770.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&fit=crop',
  },
  // Deep Sleep & Night Rituals
  {
    name: 'Valerian, Cedarwood & Vetiver',
    category: 'Deep Sleep & Night Rituals',
    notes: { top: 'Vetiver Root', heart: 'Valerian', base: 'Aged Cedarwood' },
    specs: '220g • 50 Hrs',
    vessel: 'Amber Apothecary',
    image: 'https://images.pexels.com/photos/28868183/pexels-photo-28868183.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&fit=crop',
    bestseller: true,
  },
  {
    name: 'Ylang Ylang & Warm Vanilla',
    category: 'Deep Sleep & Night Rituals',
    notes: { top: 'Warm Vanilla', heart: 'Ylang Ylang Petal', base: 'Tonka Bean' },
    specs: '200g • 45 Hrs',
    vessel: 'Frosted Glass',
    image: 'https://images.pexels.com/photos/7445096/pexels-photo-7445096.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&fit=crop',
  },
  // Meditation & Grounding
  {
    name: 'Sacred Frankincense & Myrrh',
    category: 'Meditation & Grounding',
    notes: { top: 'Frankincense Smoke', heart: 'Myrrh Resin', base: 'Sandalwood' },
    specs: '220g • 50 Hrs',
    vessel: 'Ceramic',
    image: 'https://images.pexels.com/photos/6643407/pexels-photo-6643407.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&fit=crop',
    bestseller: true,
  },
  {
    name: 'Santal, Oud & Cardamom',
    category: 'Meditation & Grounding',
    notes: { top: 'Green Cardamom', heart: 'Santal & Oud', base: 'Amber Musk' },
    specs: '220g • 50 Hrs',
    vessel: 'Ceramic',
    image: 'https://images.pexels.com/photos/7005932/pexels-photo-7005932.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&fit=crop',
  },
  // Warm Massage Oil Candles
  {
    name: 'Sweet Almond & Neroli',
    category: 'Warm Massage Oil Candles',
    notes: { top: 'Neroli Blossom', heart: 'Sweet Almond Oil', base: 'Jojoba Butter' },
    specs: '180g • 40 Hrs',
    vessel: 'Frosted Glass',
    image: 'https://images.pexels.com/photos/6628485/pexels-photo-6628485.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&fit=crop',
    badge: 'Melts into warm skin-nourishing massage oil',
    bestseller: true,
  },
  {
    name: 'Rosehip & Geranium',
    category: 'Warm Massage Oil Candles',
    notes: { top: 'Rose Geranium', heart: 'Rosehip Seed Oil', base: 'Shea Blend' },
    specs: '180g • 40 Hrs',
    vessel: 'Frosted Glass',
    image: 'https://images.pexels.com/photos/3865773/pexels-photo-3865773.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&fit=crop',
    badge: 'Melts into warm skin-nourishing massage oil',
  },
  // Focus & Energy
  {
    name: 'Rosemary, Eucalyptus & Peppermint',
    category: 'Focus & Energy',
    notes: { top: 'Peppermint Leaf', heart: 'Eucalyptus', base: 'Rosemary Stem' },
    specs: '200g • 45 Hrs',
    vessel: 'Amber Apothecary',
    image: 'https://images.pexels.com/photos/14890517/pexels-photo-14890517.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&fit=crop',
  },
  {
    name: 'Lemongrass & Ginger',
    category: 'Focus & Energy',
    notes: { top: 'Lemongrass', heart: 'Fresh Ginger', base: 'Citrus Zest' },
    specs: '200g • 45 Hrs',
    vessel: 'Amber Apothecary',
    image: 'https://images.pexels.com/photos/6755747/pexels-photo-6755747.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&fit=crop',
  },
  // Signature Home & Festive
  {
    name: 'Smoked Fig & Amber',
    category: 'Signature Home & Festive',
    notes: { top: 'Fig Nectar', heart: 'Smoked Woods', base: 'Warm Amber' },
    specs: '220g • 50 Hrs',
    vessel: 'Ceramic',
    image: 'https://images.pexels.com/photos/16039532/pexels-photo-16039532.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&fit=crop',
    bestseller: true,
  },
  {
    name: 'Damask Rose & Saffron',
    category: 'Signature Home & Festive',
    notes: { top: 'Saffron Thread', heart: 'Damask Rose', base: 'Oud Undertone' },
    specs: '220g • 50 Hrs',
    vessel: 'Ceramic',
    image: 'https://images.pexels.com/photos/6102391/pexels-photo-6102391.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&fit=crop',
  },
];

export const JOURNAL_IMAGES = [
  'https://images.pexels.com/photos/5933683/pexels-photo-5933683.jpeg?auto=compress&cs=tinysrgb&w=600&h=600&fit=crop',
  'https://images.pexels.com/photos/7234523/pexels-photo-7234523.jpeg?auto=compress&cs=tinysrgb&w=600&h=600&fit=crop',
  'https://images.pexels.com/photos/6755747/pexels-photo-6755747.jpeg?auto=compress&cs=tinysrgb&w=600&h=600&fit=crop',
  'https://images.pexels.com/photos/32342130/pexels-photo-32342130.jpeg?auto=compress&cs=tinysrgb&w=600&h=600&fit=crop',
];

export const POUR_IMAGES = {
  hero: 'https://images.pexels.com/photos/7234515/pexels-photo-7234515.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop',
  pour: 'https://images.pexels.com/photos/7234535/pexels-photo-7234535.jpeg?auto=compress&cs=tinysrgb&w=900&h=1100&fit=crop',
  workshop: 'https://images.pexels.com/photos/6755615/pexels-photo-6755615.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop',
  wick: 'https://images.pexels.com/photos/8271814/pexels-photo-8271814.jpeg?auto=compress&cs=tinysrgb&w=900&h=1100&fit=crop',
};

export const GIFTING_IMAGES = {
  hero: 'https://images.pexels.com/photos/30263632/pexels-photo-30263632.jpeg?auto=compress&cs=tinysrgb&w=1400&h=900&fit=crop',
  favors: 'https://images.pexels.com/photos/7233939/pexels-photo-7233939.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&fit=crop',
  hampers: 'https://images.pexels.com/photos/6074047/pexels-photo-6074047.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&fit=crop',
  festive: 'https://images.pexels.com/photos/6102108/pexels-photo-6102108.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&fit=crop',
};
