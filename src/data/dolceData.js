window.Dolce = window.Dolce || {};

window.Dolce.formatINR = function formatINR(amount) {
  return '₹' + Number(amount).toLocaleString('en-IN');
};

window.Dolce.BASE_SLICE_INR = 495;

window.Dolce.ANATOMY_LAYERS = [
  {
    id: 'crown',
    index: '01',
    tag: 'TOP CROWN',
    title: 'Hand-Piped Espresso Mocha Rosettes',
    description: 'Whipped mascarpone folded with single-origin dark espresso reduction, piped by hand every morning in delicate star rosettes.',
    anchorX: 50,
    anchorY: 24,
    cardSide: 'right',
    cardTop: '14%',
  },
  {
    id: 'dusting',
    index: '02',
    tag: 'DUSTING',
    title: 'Velvety Valrhona Dark Cocoa Powder',
    description: 'Stone-ground 68% Dutch-process dark cocoa sifted to order for a bittersweet, melt-on-contact canopy.',
    anchorX: 66,
    anchorY: 36,
    cardSide: 'left',
    cardTop: '24%',
  },
  {
    id: 'cream',
    index: '03',
    tag: 'CREAM LAYER',
    title: 'Air-Whipped 100% Italian Mascarpone Zabaglione',
    description: 'Cloud-light Lombardy mascarpone aerated with slow-cooked golden Marsala zabaglione for a silk-ribbon finish.',
    anchorX: 56,
    anchorY: 48,
    cardSide: 'right',
    cardTop: '44%',
  },
  {
    id: 'core',
    index: '04',
    tag: 'ESPRESSO CORE',
    title: 'Savoiardi Sponge Soaked in 24-Hour Single-Origin Arabica Espresso',
    description: 'Artisanal ladyfinger sponge steeped gently in cold-extracted Ethiopian & Chikmagalur Arabica — aromatic depth, zero bitterness.',
    anchorX: 40,
    anchorY: 60,
    cardSide: 'left',
    cardTop: '58%',
  },
  {
    id: 'foundation',
    index: '05',
    tag: 'FOUNDATION',
    title: 'Crisp Golden Artisanal Biscuit Base',
    description: 'Brown-butter caramelized speculoos & almond shortcrust crumb providing a warm, structured crunch beneath the silk.',
    anchorX: 54,
    anchorY: 78,
    cardSide: 'right',
    cardTop: '72%',
  },
];

window.Dolce.FLAVORS = [
  {
    id: 'classico',
    num: '01',
    name: 'Classico Espresso',
    subtitle: 'Milano Heritage Recipe',
    image: 'assets/tiramisu-classico.png',
    glowColor: 'rgba(200, 155, 84, 0.34)',
    ringColor: '#C89B54',
    accentBg: 'rgba(200, 155, 84, 0.14)',
    notes: 'Roasted Arabica • Lombardy Mascarpone • 68% Valrhona Cocoa',
    description: 'Our iconic flagship slice. Twenty-four hour cold-steeped espresso soaked into airy savoiardi, layered under whipped Venetian mascarpone and crowned with mocha rosettes.',
    intensity: 'Bold & Velvety',
    pairing: 'Aged Amaro or Single Espresso',
    priceDelta: 0,
  },
  {
    id: 'pistacchio',
    num: '02',
    name: 'Pistacchio di Bronte',
    subtitle: 'Sicilian Emerald Edition',
    image: 'assets/tiramisu-pistacchio.png',
    glowColor: 'rgba(130, 175, 92, 0.30)',
    ringColor: '#98C379',
    accentBg: 'rgba(130, 175, 92, 0.14)',
    notes: 'Volcanic Bronte Pistachio • Roasted Praline • White Cocoa Silk',
    description: 'Slow-roasted Mount Etna green pistachios stone-milled into velvety praline cream, folded through mascarpone zabaglione over espresso-kissed sponge.',
    intensity: 'Nutty & Silky',
    pairing: 'Chilled Moscato d’Asti',
    priceDelta: 100,
  },
  {
    id: 'nocciola',
    num: '03',
    name: 'Nocciola & Hazelnut Praline',
    subtitle: 'Piedmont Gianduja Edition',
    image: 'assets/tiramisu-nocciola.png',
    glowColor: 'rgba(196, 124, 62, 0.34)',
    ringColor: '#D48A49',
    accentBg: 'rgba(196, 124, 62, 0.14)',
    notes: 'IGP Piedmont Hazelnut • Caramelized Gianduja • Brown Butter Crumb',
    description: 'Toasted Langhe hazelnuts caramelized into crisp praline shards and swirled with whipped gianduja ganache atop a golden hazelnut biscuit foundation.',
    intensity: 'Rich & Caramelized',
    pairing: 'Double Ristretto or Tawny Port',
    priceDelta: 100,
  },
  {
    id: 'matcha',
    num: '04',
    name: 'Matcha Ceremoniale',
    subtitle: 'Uji First-Harvest Edition',
    image: 'assets/tiramisu-matcha.png',
    glowColor: 'rgba(84, 158, 118, 0.30)',
    ringColor: '#67B88B',
    accentBg: 'rgba(84, 158, 118, 0.14)',
    notes: 'First-Harvest Uji Matcha • Sweet Cream Mascarpone • Vanilla Bean',
    description: 'Shade-grown Kyoto ceremonial matcha whisked to emerald velvet, balancing the delicate sweetness of whipped Madagascar vanilla mascarpone.',
    intensity: 'Umami & Delicate',
    pairing: 'Roasted Hojicha or Champagne',
    priceDelta: 150,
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
    detail: 'Mix any signature editions or quadruple down on Classico Espresso, chilled at 4°C.',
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

window.Dolce.MENU_PAIRINGS = [
  {
    id: 'espresso-tonic',
    name: '24-Hr Cold Brew Espresso Shot',
    note: 'Ethiopian Yirgacheffe & Chikmagalur Estate • 60ml Glass Vial',
    price: 220,
  },
  {
    id: 'valrhona-sifter',
    name: 'Mini Brass Valrhona Cocoa Sifter',
    note: '68% Dutch-Process Reserve Tin • 30g Tableside Refill',
    price: 340,
  },
];

window.Dolce.REVIEWS = [
  {
    quote: '“The mascarpone holds an impossible lightness—like warm velvet that vanishes the moment espresso hits the palate.”',
    author: 'Elena Marchetti',
    role: 'Culinary Critic, La Cucina Italiana',
    edition: 'Classico Espresso',
  },
  {
    quote: '“Every layer is calibrated with architectural precision. That crisp brown-butter biscuit base changes everything.”',
    author: 'Rohan Malhotra',
    role: 'Sommelier & Gastronome, Mumbai',
    edition: 'Nocciola Praline',
  },
  {
    quote: '“Opening the chilled gold-foiled box feels like unboxing fine horology—except far more decadent and gone in five minutes.”',
    author: 'Sophia Laurent',
    role: 'Editor-in-Chief, Atelier Gastronomy',
    edition: 'La Festa Box of 4',
  },
];
