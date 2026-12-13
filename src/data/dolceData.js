window.Dolce = window.Dolce || {};

window.Dolce.formatINR = function formatINR(amount) {
  return '₹' + Number(amount).toLocaleString('en-IN');
};

window.Dolce.BASE_SLICE_INR = 495;

window.Dolce.FLAVORS = [
  {
    id: 'classic',
    num: '01',
    name: 'Classic Tiramisu',
    shortName: 'Classic',
    subtitle: 'Milano Heritage Recipe',
    glowColor: 'rgba(200, 155, 84, 0.34)',
    ringColor: '#C89B54',
    accentBg: 'rgba(200, 155, 84, 0.14)',
    notes: '24-Hr Cold Arabica • Venetian Mascarpone • 68% Valrhona Cocoa',
    description:
      'Our timeless flagship. Twenty-four hour cold-steeped Arabica soaked into airy Savoiardi sponge, layered under whipped Venetian mascarpone and crowned with mocha rosettes.',
    intensity: 'Bold & Velvety',
    pairing: 'Single Espresso or Aged Amaro',
    priceDelta: 0,
  },
  {
    id: 'oreo',
    num: '02',
    name: 'Oreo Tiramisu',
    shortName: 'Oreo',
    subtitle: 'Cookies & Cream Noir',
    glowColor: 'rgba(215, 208, 198, 0.28)',
    ringColor: '#D6CFC7',
    accentBg: 'rgba(215, 208, 198, 0.12)',
    notes: 'Crushed Dark Oreo Crust • Vanilla Bean Mascarpone • Cocoa Crumble',
    description:
      'Dark Dutch-cocoa Oreo biscuit base layered beneath espresso-kissed chocolate sponge, sweet Madagascar vanilla mascarpone cream, and hand-piped cookies-and-cream rosettes.',
    intensity: 'Creamy & Crunchy',
    pairing: 'Iced Latte or Cold Brew Tonic',
    priceDelta: 50,
  },
  {
    id: 'biscoff',
    num: '03',
    name: 'Biscoff Tiramisu',
    shortName: 'Biscoff',
    subtitle: 'Caramelized Lotus Edition',
    glowColor: 'rgba(208, 128, 56, 0.34)',
    ringColor: '#D6863E',
    accentBg: 'rgba(208, 128, 56, 0.14)',
    notes: 'Lotus Biscoff Cookie Butter • Spiced Speculoos • Espresso Caramel',
    description:
      'Warm spiced speculoos biscuit foundation swirled with molten Lotus Biscoff cookie butter, folded into silky caramelized mascarpone and finished with golden Biscoff crumb.',
    intensity: 'Spiced & Caramelized',
    pairing: 'Flat White or Spiced Rum',
    priceDelta: 80,
  },
  {
    id: 'pistachio',
    num: '04',
    name: 'Pistachio Tiramisu',
    shortName: 'Pistachio',
    subtitle: 'Sicilian Bronte Emerald',
    glowColor: 'rgba(130, 178, 86, 0.30)',
    ringColor: '#90C264',
    accentBg: 'rgba(130, 178, 86, 0.14)',
    notes: 'Roasted Bronte Pistachio • Praline Cream • White Cocoa Silk',
    description:
      'Slow-roasted Mount Etna pistachios stone-milled into velvety emerald praline cream, folded through chilled mascarpone zabaglione over espresso-soaked Savoiardi.',
    intensity: 'Nutty & Silky',
    pairing: 'Moscato d’Asti or Matcha',
    priceDelta: 100,
  },
];

window.Dolce.BOX_SIZES = [
  {
    id: 'solo',
    name: 'Solo Slice',
    servings: '1 Artisanal Cut • 180g',
    price: 495,
    tag: 'Single Tasting',
    detail: 'Individually boxed in brushed-gold foil wrap with a keepsake brass tasting spoon.',
  },
  {
    id: 'duo',
    name: 'Signature Duo',
    servings: '2 Artisanal Cuts • 360g',
    price: 950,
    tag: 'Most Popular',
    detail: 'Curated for late-evening sharing inside our insulated espresso-lacquered gift coffret.',
  },
  {
    id: 'festa',
    name: 'La Festa Box of 4',
    servings: '4 Artisanal Cuts • 720g',
    price: 1795,
    tag: 'Tasting Flight',
    detail: 'Mix all four editions—Classic, Oreo, Biscoff & Pistachio—chilled at 4°C.',
  },
  {
    id: 'whole',
    name: 'Whole 8-inch Cake',
    servings: 'Serves 8–10 • 1.5kg',
    price: 3250,
    tag: 'Grand Table',
    detail: 'Hand-piped whole celebration tiramisu dusted tableside with a mini Valrhona cocoa sifter.',
  },
];
