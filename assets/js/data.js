/* DOROCY — content data (from Figma "2027 시안 1") */
const IMG = 'assets/img/';
const CARD = IMG + 'cards/';
const G = '14K · 18K gold';

window.DOROCY = {
  contact: {
    email: 'dorocyshop@gmail.com',
    whatsapp: '+82 10 8402 2520',
    whatsappHref: 'https://wa.me/821084022520'
  },
  lines: {
    weave: {
      name: 'Weave',
      lead: 'The rhythm of gold',
      thumb: IMG + 'line-weave.jpg',
      sub: 'A single thread, woven, becomes the grain of gold.',
      feature: ['weave-feature-2.jpg', 'weave-feature-0.jpg', 'weave-feature-1.jpg'].map((f) => IMG + f),
      ring: IMG + 'weave-ring.jpg',
      hero: IMG + 'collection-hero.jpg',
      tagline: 'A single thread, woven,<br>becomes the grain of gold.',
      body: 'Weave begins with a single gold thread. Pulled and crossed, it becomes rhythm, and rhythm becomes structure: the supple grain of textile in solid metal, made to rest easily at the fingertip and neckline.'
    },
    yooyoung: {
      name: 'Yooyoung',
      lead: 'Color in motion',
      thumb: IMG + 'line-yooyoung.jpg',
      sub: 'Color never stays still; it moves freely.',
      feature: [IMG + 'yooyoung-feature.jpg'],
      ring: CARD + 'yooyoung-02.jpg',
      hero: IMG + 'collection-hero.jpg',
      tagline: 'Color never stays still;<br>it moves freely.',
      body: 'Yooyoung means to swim freely. Different colors meet and flow on without a fixed place, creating free movement within the jewel.'
    },
    impasto: {
      name: 'Impasto',
      lead: 'Brushstrokes on gold',
      thumb: IMG + 'line-impasto.jpg',
      sub: 'From the brushstrokes of The Starry Night.',
      feature: [IMG + 'impasto-feature.jpg'],
      ring: CARD + 'impasto-03.jpg',
      hero: IMG + 'collection-hero.jpg',
      tagline: 'From the brushstrokes<br>of The Starry Night.',
      body: 'Van Gogh’s raw brushstrokes become the texture of thickly layered gold. Overlapping links meet at the clasp, and each form changes its expression with the direction of the light.'
    }
  },
  order: ['weave', 'yooyoung', 'impasto'],
  pieces: {
    weave: [
      ['Weave Bangle Bracelet (L)', 'Woven gold, shaped into a bold bangle.', G],
      ['Weave Bangle Bracelet (S)', 'The same woven grain in a slimmer line.', G],
      ['Weave Dot Bangle Bracelet', 'Woven gold dotted with diamonds.', G + ' · lab-grown diamond'],
      ['Weave Band for Men', 'One diamond on a woven band, for him.', G + ' · lab-grown diamond'],
      ['Weave Band for Women', 'One diamond on a woven band, for her.', G + ' · lab-grown diamond'],
      ['Weave Dot Band for Women', 'Diamond dots set along a woven band.', G + ' · lab-grown diamond'],
      ['Weave Emerald-cut Ring', 'An emerald cut framed in baguettes.', G + ' · emerald-cut diamond'],
      ['Weave Marquise Halo Ring', 'Woven gold cradles a marquise halo.', G + ' · marquise-cut diamond'],
      ['Weave Marquise Halo Necklace', 'A marquise halo suspended on a fine chain.', G + ' · marquise-cut diamond'],
      ['Weave Round Ring (3 ct)', 'A round solitaire raised on woven gold.', G + ' · round brilliant diamond'],
      ['Weave Oval Ring (3 ct)', 'An oval solitaire raised on woven gold.', G + ' · oval diamond'],
      ['Weave Mini Set Necklace', 'A woven line, worn alone or layered.', G + ' · diamond points'],
      ['Weave Mini Set Bracelet', 'Woven links punctuated with diamonds.', G + ' · diamond points'],
      ['Weave One-touch Earrings', 'Two lines of light cross a woven hoop.', G + ' · diamond band'],
      ['Weave Marquise Ring (L)', 'A marquise stone set on woven gold.', G + ' · marquise-cut diamond'],
      ['Weave Marquise Ring (S)', 'The same rhythm in a finer scale.', G + ' · marquise-cut diamond'],
      ['Weave Ring & Earrings Set', 'A cabochon centre between woven gold.', G + ' · cabochon stone · diamond'],
      ['Weave Pendant & Earrings Set', 'A pendant and earrings in matching weave.', G + ' · diamond', 'placeholder'],
      ['Weave Set Bracelet', 'The cabochon motif, carried to the wrist.', G + ' · cabochon stone · diamond']
    ],
    impasto: [
      ['Impasto Gradient Chain Necklace', 'Textured links that taper in scale.', G + ' · lab-grown diamond'],
      ['Impasto Chain Necklace', 'Layered links with a brushstroke texture.', G + ' · lab-grown diamond'],
      ['Impasto Chain Bracelet (L)', 'Brushstroke links, closed with a pavé clasp.', G + ' · lab-grown diamond'],
      ['Impasto Chain Bracelet (M)', 'The same chain in a medium weight.', G + ' · lab-grown diamond'],
      ['Impasto Chain Bracelet (S)', 'The same chain in a finer weight.', G + ' · lab-grown diamond'],
      ['Impasto Half Tennis Bracelet (3.5 mm)', 'Textured links flow into a diamond line.', G + ' · lab-grown diamond'],
      ['Impasto Half Tennis Bracelet (2.7 mm)', 'The same pairing in a finer line.', G + ' · lab-grown diamond'],
      ['Impasto Bold Necklace', 'Entwined links drawn at a bold scale.', G + ' · diamond pavé'],
      ['Impasto Bold Pendant', 'A sculpted link hung on a fine chain.', G + ' · diamond pavé'],
      ['Impasto Bold Bracelet', 'Bold links that wrap the wrist.', G + ' · diamond pavé'],
      ['Impasto Bold Earrings', 'A sculptural drop finished in pavé.', G + ' · diamond pavé']
    ],
    yooyoung: [
      ['Yooyoung Emerald Halo Ring', 'An oval emerald in a ring of diamonds.', G + ' · emerald · diamond'],
      ['Yooyoung Emerald Cluster Ring', 'Diamonds bloom around a deep emerald.', G + ' · emerald · diamond'],
      ['Yooyoung Diamond Guard Ring', 'Made to stack with the emerald ring.', G + ' · diamond'],
      ['Yooyoung Emerald Halo Necklace', 'An emerald halo set on a cable chain.', G + ' · emerald · diamond'],
      ['Yooyoung Ruby Line Bracelet', 'An unbroken line of rubies.', G + ' · ruby'],
      ['Yooyoung Sapphire Line Bracelet', 'The same line, told in sapphire.', G + ' · sapphire', 'placeholder'],
      ['Yooyoung Opal Pink Sapphire Ring', 'An opal resting on a field of pink sapphire.', G + ' · opal · pink sapphire'],
      ['Yooyoung Opal Pink Sapphire Earrings', 'The ring’s pairing, drawn into drops.', G + ' · opal · pink sapphire'],
      ['Yooyoung Pearl Blue Sapphire Ring', 'A pearl set on blue sapphire pavé.', G + ' · pearl · blue sapphire'],
      ['Yooyoung Fancy-cut Ring', 'Mixed cuts and colors in one flowing line.', G + ' · fancy-cut stones'],
      ['Yooyoung Cluster Ring', 'A round diamond cluster with a soft glow.', G + ' · diamond cluster'],
      ['Yooyoung Cluster Drop Earrings', 'Two clusters falling one below the other.', G + ' · diamond cluster'],
      ['Yooyoung Cluster Pendant Necklace', 'A cluster hung from a pavé bar.', G + ' · diamond cluster'],
      ['Yooyoung Sapphire Half Eternity Ring', 'Oval sapphires set in a gentle row.', G + ' · sapphire · diamond'],
      ['Yooyoung Ruby Half Eternity Ring', 'The same row, set in ruby.', G + ' · ruby · diamond', 'placeholder'],
      ['Yooyoung Diamond Half Eternity Ring', 'The same row, in lab-grown diamond.', G + ' · lab-grown diamond', 'placeholder']
    ]
  }
};

/* Normalise pieces into objects with id, image and categories */
(function () {
  const D = window.DOROCY;
  const cats = (name) => {
    const n = name.toLowerCase();
    const c = [];
    if (/ring\b|band/.test(n)) c.push('rings');
    if (/earring/.test(n)) c.push('earrings');
    if (/necklace|pendant/.test(n)) c.push('necklaces');
    if (/bracelet|bangle/.test(n)) c.push('bracelets');
    return c;
  };
  D.all = [];
  for (const line of D.order) {
    D.pieces[line] = D.pieces[line].map((p, i) => {
      const num = String(i + 1).padStart(2, '0');
      const piece = {
        id: line + '-' + num,
        line,
        name: p[0],
        desc: p[1],
        material: p[2],
        img: p[3] === 'placeholder' ? CARD + 'placeholder.jpg' : CARD + line + '-' + num + '.jpg',
        cats: cats(p[0])
      };
      D.all.push(piece);
      return piece;
    });
  }
  D.byId = Object.fromEntries(D.all.map((p) => [p.id, p]));
})();
