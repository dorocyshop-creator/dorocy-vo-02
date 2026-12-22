/* DOROCY — content data
   Copy and product list: 비첸자 2027 디자인팀 전달자료 v01 (2026-12-22).
   English is public, US spelling, no prices. Product names are provisional. */
const IMG = 'assets/img/';
const CARD = IMG + 'cards/';

// Stone lines follow the brief: the stone first, the alternative in brackets
const K14 = '14K gold';
const K18 = '18K gold';
const LAB = 'Lab-grown diamond (natural diamond)';
const NAT = 'Natural diamond (lab-grown diamond)';
const TURQ = 'Turquoise, natural diamond (lab-grown diamond)';

window.DOROCY = {
  contact: {
    email: 'dorocyshop@gmail.com',
    whatsapp: '+82 10 8402 2520',
    whatsappHref: 'https://wa.me/821084022520'
  },
  brand: {
    title: 'Where Light Takes Shape',
    body: 'In Seoul since 2003, DOROCY has designed fine jewelry in gold and diamonds. Inspired by light, the Maison creates jewels whose beauty endures across generations.'
  },
  lines: {
    weave: {
      name: 'Weave',
      lead: 'The Rhythm of Gold',
      thumb: IMG + 'line-weave.jpg',
      sub: 'A single thread of gold is woven into rhythm, and rhythm becomes structure.',
      feature: ['weave-feature-2.jpg', 'weave-feature-0.jpg', 'weave-feature-1.jpg'].map((f) => IMG + f),
      ring: IMG + 'weave-ring.jpg',
      hero: IMG + 'collection-hero.jpg',
      tagline: 'A single thread of gold is woven into rhythm,<br>and rhythm becomes structure.',
      body: 'Weave begins with a single thread of gold. Drawn, crossed and interlaced, the strands build a rhythm that becomes structure. Up close, the gold reads like fine fabric, and where a band of diamonds interrupts the weave, the light gathers.'
    },
    yooyoung: {
      name: 'Yooyoung',
      lead: 'Color in Motion',
      thumb: IMG + 'line-yooyoung.jpg',
      sub: 'Colors meet and drift freely, never settling in one place.',
      feature: [IMG + 'yooyoung-feature.jpg'],
      ring: CARD + 'yooyoung-05.jpg',
      hero: IMG + 'collection-hero.jpg',
      tagline: 'Colors meet and drift freely,<br>never settling in one place.',
      body: 'Yooyoung means to swim freely. Colors meet and carry on without a fixed place, creating a free-flowing movement within each piece. Set close together, small stones form a field of color around the center stone.'
    },
    impasto: {
      name: 'Impasto',
      lead: 'Brushstrokes in Gold',
      thumb: IMG + 'line-impasto.jpg',
      sub: 'The brushwork of Van Gogh’s The Starry Night becomes layered texture in gold.',
      feature: [IMG + 'impasto-feature.jpg'],
      ring: CARD + 'impasto-06.jpg',
      hero: IMG + 'collection-hero.jpg',
      tagline: 'The brushwork of Van Gogh’s The Starry Night<br>becomes layered texture in gold.',
      body: 'Impasto takes its cue from the rough brushwork of Van Gogh’s The Starry Night. The thick texture of paint is translated into gold, layer upon layer. Links meet at pavé joints, and each form changes its expression with the direction of light.'
    }
  },
  order: ['weave', 'yooyoung', 'impasto'],
  /* [name, short line, metal, stones, image key in cards/ (or 'placeholder'), main piece] */
  pieces: {
    weave: [
      ['Weave Turquoise Ring', 'A turquoise cabochon framed in woven gold.', K18, TURQ, 'weave-17', true],
      ['Weave Turquoise Earrings', 'Turquoise and diamonds set in woven gold.', K18, TURQ, 'placeholder', true],
      ['Weave Turquoise Pendant', 'A turquoise pendant in matching weave.', K18, TURQ, 'placeholder', true],
      ['Weave Turquoise Bracelet', 'The turquoise motif, carried to the wrist.', K18, TURQ, 'weave-19', true],
      ['Weave Marquise Ring, Large', 'A marquise stone set on woven gold.', K14, LAB, 'weave-15'],
      ['Weave Marquise Ring, Small', 'The same rhythm in a finer scale.', K14, LAB, 'weave-16'],
      ['Weave Marquise Halo Ring', 'Woven gold cradles a marquise halo.', K18, LAB, 'weave-08'],
      ['Weave Marquise Halo Necklace', 'A marquise halo suspended on a fine chain.', K18, LAB, 'weave-09'],
      ['Weave Huggie Earrings', 'Two lines of light cross a woven hoop.', K14, LAB, 'weave-14'],
      ['Weave Line Necklace', 'A woven line, worn alone or layered.', K14, LAB, 'weave-12'],
      ['Weave Bracelet', 'Woven links punctuated with diamonds.', K14, LAB, 'weave-13']
    ],
    impasto: [
      ['Impasto Bold Necklace', 'Entwined links drawn at a bold scale.', K18, NAT, 'impasto-08', true],
      ['Impasto Bold Pendant', 'A sculpted link hung on a fine chain.', K18, NAT, 'impasto-09', true],
      ['Impasto Bold Bracelet', 'Bold links that wrap the wrist.', K18, NAT, 'impasto-10', true],
      ['Impasto Bold Earrings', 'A sculptural drop finished in pavé.', K18, NAT, 'impasto-11', true],
      ['Impasto Half-Tennis Bracelet, 3.5 mm', 'Textured links flow into a diamond line.', K14, LAB, 'impasto-06'],
      ['Impasto Half-Tennis Bracelet, 2.7 mm', 'The same pairing in a finer line.', K14, LAB, 'impasto-07']
    ],
    yooyoung: [
      ['Yooyoung Diamond Ring', 'Small diamonds gather into a field of light.', K18, NAT, 'yooyoung-11', true],
      ['Yooyoung Diamond Earrings', 'Two clusters falling one below the other.', K18, NAT, 'yooyoung-12', true],
      ['Yooyoung Diamond Necklace', 'A cluster hung from a pavé bar.', K18, NAT, 'yooyoung-13', true],
      ['Yooyoung Opal & Pink Sapphire Ring', 'An opal resting on a field of pink sapphire.', K18, 'Opal, pink sapphire, natural diamond (lab-grown diamond)', 'yooyoung-07'],
      ['Yooyoung Opal & Pink Sapphire Earrings', 'The ring’s pairing, drawn into drops.', K18, 'Opal, pink sapphire, natural diamond (lab-grown diamond)', 'yooyoung-08'],
      ['Yooyoung Pearl & Blue Sapphire Ring', 'A pearl set on blue sapphire pavé.', K18, 'Pearl, blue sapphire, natural diamond (lab-grown diamond)', 'yooyoung-09'],
      ['Yooyoung Fancy-Cut Ring', 'Mixed cuts and colors in one flowing line.', K18, '', 'yooyoung-10'],
      ['Yooyoung Ruby Line Bracelet', 'An unbroken line of rubies.', K18, 'Natural ruby, natural diamond (lab-grown diamond)', 'yooyoung-05'],
      ['Yooyoung Sapphire Line Bracelet', 'The same line, told in sapphire.', K18, 'Natural sapphire, natural diamond (lab-grown diamond)', 'placeholder'],
      ['Yooyoung Sapphire Ring', 'Sapphires set in a gentle row.', K18, 'Sapphire, natural diamond (lab-grown diamond)', 'yooyoung-14'],
      ['Yooyoung Ruby Ring', 'The same row, set in ruby.', K18, 'Ruby, natural diamond (lab-grown diamond)', 'placeholder'],
      ['Yooyoung Lab-Grown Diamond Ring', 'The same row, in lab-grown diamond.', K18, LAB, 'placeholder']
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
  const slug = (s) => s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  D.all = [];
  for (const line of D.order) {
    D.pieces[line] = D.pieces[line].map((p) => {
      const piece = {
        id: slug(p[0]),
        line,
        name: p[0],
        desc: p[1],
        material: p[3] ? p[2] + ' · ' + p[3] : p[2],
        img: CARD + (p[4] === 'placeholder' ? 'placeholder' : p[4]) + '.jpg',
        main: !!p[5],
        cats: cats(p[0])
      };
      D.all.push(piece);
      return piece;
    });
  }
  D.byId = Object.fromEntries(D.all.map((p) => [p.id, p]));
})();
