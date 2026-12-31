/* DOROCY — content data
   Copy: 비첸자 2027 디자인팀 전달자료 v01. Pieces: 261229 제품정보 통합, numbers 1–31 only (25 and 30 excluded). cards/rNN = retouched cut of number NN.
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
    sendUrl: 'https://script.google.com/macros/s/AKfycbwZFWSWXMVyxBVsnNDlUwJh_adz2mHy3ZgxFOZVtp5Jq2F-ShF0ujuVaZ6jikixt8ap/exec',   // Google Apps Script web app address (ends in /exec). Empty: Send opens the visitor's mail app instead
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
      thumb: IMG + 'line-weave-v4.jpg',
      sub: 'A single thread of gold is woven into rhythm, and rhythm becomes structure.',
      // Home feature: each set cut and the pieces it shows, in the order they roll in the small box
      sets: [
        ['set-weave-3-v2.jpg', ['Weave Turquoise Bracelet', 'Weave Turquoise Pendant', 'Weave Turquoise Earrings', 'Weave Turquoise Ring']],
        ['set-weave-1-v2.jpg', ['Weave Marquise Halo Ring', 'Weave Marquise Ring, Large', 'Weave Huggie Earrings, Medium', 'Weave Line Necklace', 'Weave Line Bracelet']]
      ],
      hero: IMG + 'hero-weave-organza.jpg',
      heroX: '80%',   // keep the gold fold (right of centre) in frame when the photo is cropped tall
      tagline: 'A single thread of gold is woven into rhythm,<br>and rhythm becomes structure.',
      body: 'Weave begins with a single thread of gold. Drawn, crossed and interlaced, the strands build a rhythm that becomes structure. Up close, the gold reads like fine fabric, and where a band of diamonds interrupts the weave, the light gathers.',
      more: 'The collection runs from rings and earrings to pendants, necklaces and bracelets. At its heart, the turquoise set places smooth turquoise cabochons on woven gold, setting textured metal against clear color. The marquise pieces take the same rhythm in a lighter hand with lab-grown diamonds. Each is designed to feel complete on its own or layered with others.'
    },
    yooyoung: {
      name: 'Yooyoung',
      lead: 'Color in Motion',
      thumb: IMG + 'line-yooyoung-v2.jpg',
      sub: 'Colors meet and drift freely, never settling in one place.',
      sets: [
        ['set-yooyoung-2-v2.jpg', ['Yooyoung Diamond Necklace', 'Yooyoung Diamond Earrings', 'Yooyoung Diamond Ring']],
        ['set-yooyoung-1-v2.jpg', ['Yooyoung Opal & Pink Sapphire Earrings', 'Yooyoung Opal & Pink Sapphire Ring']]
      ],
      hero: IMG + 'hero-yooyoung-v2.jpg',
      tagline: 'Colors meet and drift freely,<br>never settling in one place.',
      body: 'Yooyoung means to swim freely. Colors meet and carry on without a fixed place, creating a free-flowing movement within each piece. Set close together, small stones form a field of color around the center stone.',
      more: 'The main Yooyoung set captures the flow of light in diamond clusters. Pieces in opal and pink sapphire, pearl and blue sapphire, and ruby and sapphire carry the same movement through different pairings of color. Rings, earrings, necklaces and tennis bracelets come together in one story of color.'
    },
    impasto: {
      name: 'Impasto',
      lead: 'Brushstrokes in Gold',
      thumb: IMG + 'line-impasto-v2.jpg',
      sub: 'The brushwork of Van\u00a0Gogh’s The Starry Night becomes layered texture in gold.',
      sets: [
        ['set-impasto-1-v2.jpg', ['Impasto Bold Necklace', 'Impasto Bold Bracelet', 'Impasto Bold Pendant', 'Impasto Bold Earrings']]
      ],
      hero: IMG + 'hero-impasto-v2.jpg',
      tagline: 'The brushwork of Van\u00a0Gogh’s The Starry Night<br>becomes layered texture in gold.',
      body: 'Impasto takes its cue from the rough brushwork of Van\u00a0Gogh’s The Starry Night. The thick texture of paint is translated into gold, layer upon layer. Links meet at pavé joints, and each form changes its expression with the direction of light.',
      more: 'At the center of Impasto is the Bold set. Necklace, pendant, bracelet and earrings spread the texture across generous proportions, so a single piece makes a clear presence. On the half-tennis bracelets, textured links run into a line of diamonds, made to be worn alongside the Bold set.'
    }
  },
  order: ['weave', 'impasto', 'yooyoung'],
  /* [name, short line, metal, stones, image key in cards/ (or 'placeholder'), main piece] */
  pieces: {
    weave: [
      ['Weave Turquoise Ring', 'An oval turquoise set on gold textured like drawn, interlaced thread. Diamond bands on either side bring light into the rhythm of the gold.', K18, TURQ, 'r01', true],
      ['Weave Turquoise Earrings', 'Earrings that pair the woven gold of the Weave line with oval turquoise and diamonds.', K18, TURQ, 'r02', true],
      ['Weave Turquoise Pendant', 'A pendant of oval turquoise and diamonds, set in the woven gold of the Weave line.', K18, TURQ, 'r03', true],
      ['Weave Turquoise Bracelet', 'The rhythm of crossing gold threads follows the wrist, with oval turquoise and diamonds set along the way.', K18, TURQ, 'r04', true],
      ['Weave Marquise Ring, Large', 'A ring with a marquise-shaped diamond motif on gold textured like woven thread.', K14, LAB, 'r12'],
      ['Weave Marquise Ring, Small', 'The smaller Weave Marquise Ring, with the same marquise-shaped diamond motif on woven gold.', K14, LAB, 'r13'],
      ['Weave Marquise Halo Ring', 'A marquise-cut diamond rises above the woven gold of the band, surrounded by smaller diamonds.', K18, LAB, 'r14'],
      ['Weave Marquise Halo Necklace', 'A marquise-cut diamond surrounded by smaller diamonds, on a gold chain.', K18, LAB, 'r15'],
      ['Weave Ring, Large', 'A ring that wraps the finger in gold textured like woven thread, with bands of diamonds bringing light into its rhythm.', K14, LAB, 'placeholder'],
      ['Weave Huggie Earrings, Medium', 'Huggie earrings in woven gold, crossed by bands of diamonds that gather light where the rhythm pauses.', K14, LAB, 'r17'],
      ['Weave Line Necklace', 'The rhythm of a single gold thread, woven along the neckline, with bands of diamonds bringing light to the front.', K14, LAB, 'r18'],
      ['Weave Line Bracelet', 'The bracelet version of the Weave Line Necklace, with bands of diamonds set between the woven gold.', K14, LAB, 'r19']
    ],
    impasto: [
      ['Impasto Bold Necklace', 'The thick, layered brushstroke of impasto, translated into a bold gold chain. Two loops interlock at the center, joined by pavé diamonds.', K18, NAT, 'r05', true],
      ['Impasto Bold Pendant', 'A pendant that holds the brushstroke of impasto in a single loop of gold, accented with diamonds.', K18, NAT, 'r06', true],
      ['Impasto Bold Bracelet', 'The bracelet version of the Impasto Bold Necklace. Two loops interlock at the center, changing with the direction of light.', K18, NAT, 'r07', true],
      ['Impasto Bold Earrings', 'Earrings in the same design as the Impasto Bold Pendant: gold that flows like a brushstroke, accented with diamonds.', K18, NAT, 'r08', true],
      ['Impasto Half-Tennis Bracelet, 3.5 mm', 'An Impasto chain, textured like a brushstroke, joined with a diamond tennis chain in one bracelet.', K14, LAB, 'r20'],
      ['Impasto Half-Tennis Bracelet, 2.7 mm', 'The slimmer version of the bracelet that joins an Impasto chain with a diamond tennis chain.', K14, LAB, 'r21']
    ],
    yooyoung: [
      ['Yooyoung Diamond Ring', 'Yooyoung means to swim freely, a movement drawn here in the wave of the band. Diamonds gather into a round at the center.', K18, NAT, 'r09', true],
      ['Yooyoung Diamond Earrings', 'Earrings in the same motif as the Yooyoung Diamond Ring. The round of diamonds recalls light resting on water.', K18, NAT, 'r10', true],
      ['Yooyoung Diamond Necklace', 'A necklace in the same motif as the Yooyoung Diamond Ring. Its round diamond pendant carries the free movement of the line.', K18, NAT, 'r11', true],
      ['Yooyoung Opal & Pink Sapphire Ring', 'Colors meet without fixed places, as if swimming freely. Beside an opal, pink sapphires and diamonds form a field of color.', K18, 'Opal, pink sapphire, natural diamond (lab-grown diamond)', 'r22'],
      ['Yooyoung Opal & Pink Sapphire Earrings', 'Earrings in the same motif as the Opal & Pink Sapphire Ring. Pink sapphires and diamonds flow toward an opal.', K18, 'Opal, pink sapphire, natural diamond (lab-grown diamond)', 'r23'],
      ['Yooyoung Pearl & Blue Sapphire Ring', 'Blue sapphires and diamonds move freely beside a gray pearl, their small stones forming a field of color like water.', K18, 'Pearl, blue sapphire, natural diamond (lab-grown diamond)', 'r24'],
      ['Oval Ruby Tennis Bracelet', 'A tennis bracelet of alternating oval rubies and diamonds, a continuous flow of red and light around the wrist.', K18, 'Natural ruby, natural diamond (lab-grown diamond)', 'r26'],
      ['Oval Sapphire Tennis Bracelet', 'A tennis bracelet of alternating oval sapphires and diamonds, a continuous flow of blue and light around the wrist.', K18, 'Natural sapphire, natural diamond (lab-grown diamond)', 'r27'],
      ['Oval Sapphire Ring', 'A ring with alternating oval sapphires and diamonds, blue and light following one another.', K18, 'Sapphire, natural diamond (lab-grown diamond)', 'r28'],
      ['Oval Ruby Ring', 'A ring with alternating oval rubies and diamonds, red and light following one another.', K18, 'Ruby, natural diamond (lab-grown diamond)', 'r29'],
      ['Oval Diamond Tennis Bracelet', 'A tennis bracelet led by oval diamonds. The clasp is also set with diamonds, carrying the line of light through.', K18, LAB, 'r31'],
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
        metal: p[2],
        stones: p[3],
        // Which line of the photo stays put when a frame crops it: under the pendant for necklaces,
        // the shared floor line for rings, earrings and bracelets, the centre for the round flat-lay bracelets.
        pos: /necklace|pendant/i.test(p[0]) ? '50% 81%' : /half-tennis|marquise halo ring/i.test(p[0]) ? '50% 50%' : '50% 67%',
        img: CARD + (p[4] === 'placeholder' ? 'placeholder.svg' : p[4] + '.jpg'),   // no photo yet: a plain colour tile
        main: !!p[5],
        cats: cats(p[0])
      };
      D.all.push(piece);
      return piece;
    });
  }
  D.byId = Object.fromEntries(D.all.map((p) => [p.id, p]));
})();
