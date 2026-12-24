// Case files. Everything stated as fact here was checked against a published source (see docs/SOURCES.md).
// The transmissions, the voice and Station Six are fiction and are labelled as such in the game.
export type Band = 'form' | 'colour' | 'language' | 'distance' | 'sound';
export const BANDS: { id: Band; name: string; what: string }[] = [
  { id: 'form', name: 'Form', what: 'Walls, streets and objects become solid' },
  { id: 'colour', name: 'Colour', what: 'Paint, light and weather return' },
  { id: 'language', name: 'Language', what: 'Signs and plates become readable' },
  { id: 'distance', name: 'Distance', what: 'The horizon comes back' },
  { id: 'sound', name: 'Sound', what: 'You can hear what was happening' },
];
export interface Ev {
  id: string;
  name: string;
  kind: 'sign' | 'object' | 'landscape' | 'audio' | 'message';
  obs: string;
  matters: string;
  archive: string;
  audio?: string;
  key: number;
  role: 'ground' | 'orbital';
}
export interface Deduction {
  id: string;
  needs: string[][];
  title: string;
  text: string;
  in?: string[];
  out?: string[];
  lat?: [number, number];
  trap?: boolean;
  w: number;
}
export interface Case {
  id: string;
  no: string;
  title: string;
  line: string;
  difficulty: string;
  place: string;
  lang: string;
  origin: { arch: string; veg: string; lang: string; climate: string };
  voice: Record<Band, { id: string; text: string }>;
  evidence: Ev[];
  deductions: Deduction[];
  hints: { text: string; cost: number; needs?: string }[];
  orbital: { id: string; name: string; obs: string }[];
  carriers: Record<Band, [number, number]>;
  report: { place: string; country: string; why: string; hard: string; context: string[]; key: string[] };
}
const EX_VENICE = ['IT', 'SI', 'HR', 'ME', 'AL', 'GR', 'CY'];
const LEFT = [
  'GB',
  'IE',
  'MT',
  'CY',
  'HK',
  'MO',
  'SG',
  'MY',
  'BN',
  'ID',
  'TH',
  'JP',
  'IN',
  'PK',
  'BD',
  'LK',
  'NP',
  'BT',
  'AU',
  'NZ',
  'FJ',
  'PG',
  'ZA',
  'NA',
  'BW',
  'ZW',
  'ZM',
  'MZ',
  'MW',
  'TZ',
  'KE',
  'UG',
  'JM',
  'TT',
  'BB',
  'GY',
  'SR',
  'BS',
  'LS',
  'SZ',
  'MU',
  'TL',
];
const PERMA = ['NO', 'RU', 'US', 'CA', 'GL'];

export const CASES: Case[] = [
  {
    id: 'rovinj',
    no: '00842',
    title: 'The Bells Were Still Ringing',
    line: 'The bells were still ringing when we left.',
    difficulty: 'First case',
    place: 'A stone square, open to water',
    lang: 'corrupted',
    origin: { arch: 'partially detected', veg: 'unknown', lang: 'corrupted', climate: 'possibly Mediterranean' },
    voice: {
      form: { id: 'v_r_form', text: 'There was a square. And it was named for a bridge that wasn’t there.' },
      colour: { id: 'v_r_colour', text: 'The shutters were green. I remember the light was going.' },
      language: { id: 'v_r_language', text: 'Everything was written twice.' },
      distance: { id: 'v_r_distance', text: 'From the quay, you could watch the sun go down into the water.' },
      sound: { id: 'v_r_sound', text: 'The bells were still ringing when we left.' },
    },
    evidence: [
      {
        id: 'plaque',
        name: 'Street plaque',
        kind: 'sign',
        role: 'ground',
        key: 3,
        obs: 'Enamel plate on the wall: TRG NA MOSTU, and under it PIAZZA DEL PONTE. Both mean “square at the bridge”. There is no bridge here.',
        matters:
          'A municipal sign shows which languages are official, not just which are spoken. The order tells you which one comes first.',
        archive:
          'Croatian and Italian are both official in Istria, the peninsula at the head of the Adriatic. Elsewhere on this sea, signs use one or the other.',
      },
      {
        id: 'menu',
        name: 'Chalkboard menu',
        kind: 'sign',
        role: 'ground',
        key: 2,
        obs: 'DANAS / OGGI. Crni rižot, fuži with truffles, grilled fish, malvazija. Croatian first, Italian underneath, prices in euro.',
        matters: 'A menu is written for the people who eat there. Letters such as ž and š don’t exist in Italian.',
        archive: 'Fuži pasta and Malvazija istarska wine are Istrian staples. Croatia has used the euro since 1 January 2023.',
      },
      {
        id: 'plate',
        name: 'Scooter plate',
        kind: 'object',
        role: 'ground',
        key: 3,
        obs: 'White plate, blue EU band marked HR, then PU, a red-and-white chequered shield, 842-SL.',
        matters: 'Registration plates carry the country in the band, and often the district in the first letters.',
        archive:
          'Croatian plates open with a two-letter city code, then the coat of arms. PU is Pula, and covers the towns of Istria: Poreč, Rovinj, Labin, Pazin, Umag and others.',
      },
      {
        id: 'tower',
        name: 'Bell tower',
        kind: 'landscape',
        role: 'ground',
        key: 3,
        obs: 'A square stone campanile on the hill: tall blind shaft, open belfry, pyramid spire, and a figure on top that seems to turn with the wind.',
        matters: 'That silhouette was copied all around one sea by one republic.',
        archive:
          'St Mark’s campanile in Venice was the model for bell towers along both shores of the Adriatic. This one is about 60 m tall, and the copper saint on top is a working weathervane.',
      },
      {
        id: 'sunset',
        name: 'Sun over the water',
        kind: 'landscape',
        role: 'ground',
        key: 3,
        obs: 'The church clock reads just past eight. The sun is 8° above open sea, bearing 296°, and going down.',
        matters: 'If the sun sets into the sea, the coast faces west. That rules out every shore that faces east.',
        archive:
          'In late June, at about 45° north, the sun bears 296° and stands 8° high roughly an hour before it sets. In the morning it would be on the other side.',
      },
      {
        id: 'boat',
        name: 'Painted boat',
        kind: 'object',
        role: 'ground',
        key: 2,
        obs: 'A small wooden boat with a flat bottom and a tan and yellow lugsail, named MARIJA.',
        matters: 'Flat bottoms suit shallow, rocky harbours. Working boats are local in a way that yachts are not.',
        archive:
          'The type is called a batana. One Adriatic town made it its emblem, and its boat museum joined UNESCO’s Register of Good Safeguarding Practices in 2016.',
      },
      {
        id: 'bells',
        name: 'Three bells',
        kind: 'audio',
        role: 'ground',
        key: 1,
        audio: 'bells',
        obs: 'Three bells, swung rather than struck, slightly out of step. They come from the hill, not from the square.',
        matters:
          'Swinging peals are common across Catholic southern and central Europe. It tells you about a culture, not a map reference.',
        archive: 'Free-swinging bells drift in and out of step with each other. This ring of three was cast in Innsbruck in 1994 and 1995.',
      },
    ],
    deductions: [
      {
        id: 'd1',
        needs: [['plaque', 'menu']],
        w: 1,
        title: 'Two official languages',
        text: 'City hall and the kitchen agree: Croatian first, Italian second. Croatian and Italian share official signs in Istria.',
        in: ['HR'],
      },
      {
        id: 'd2',
        needs: [
          ['tower', 'plaque'],
          ['tower', 'bells'],
        ],
        w: 1,
        title: 'Venice was here',
        text: 'The tower is a copy of St Mark’s. That narrows the coast to places the Venetian Republic once ruled.',
        in: EX_VENICE,
      },
      {
        id: 'd3',
        needs: [
          ['tower', 'sunset'],
          ['sunset', 'plaque'],
        ],
        w: 1,
        title: 'The wrong shore for Italy',
        text: 'Italy’s Adriatic coast faces east; the sun rises from that sea. Here it sets into it. You are on the opposite shore.',
        in: ['SI', 'HR', 'ME', 'AL'],
        out: ['IT'],
      },
      {
        id: 'd4',
        needs: [
          ['plate', 'plaque'],
          ['plate', 'menu'],
          ['plate', 'sunset'],
          ['plate', 'tower'],
        ],
        w: 1,
        title: 'PU is Pula',
        text: 'The plate was issued in the Pula district: the Istrian peninsula, on the Croatian side.',
        in: ['HR'],
      },
      {
        id: 'd5',
        needs: [['boat', 'plaque']],
        w: 1,
        title: 'An island that stopped being one',
        text: 'A bridge square with no water under it, and a boat that belongs to one town. One town on this coast was an island until its channel was filled in 1763.',
        in: ['HR'],
      },
      {
        id: 't1',
        needs: [
          ['tower', 'menu'],
          ['boat', 'menu'],
        ],
        w: 0,
        trap: true,
        title: 'It looks like Italy',
        text: 'Every surface says Italy. That is an impression, not evidence. Find something here that disagrees with it.',
        in: ['IT', 'SI', 'HR'],
      },
    ],
    hints: [
      { text: 'You are somewhere on the Adriatic.', cost: 1 },
      { text: 'Look at which way the sea faces, and compare that with Italy’s side.', cost: 1, needs: 'sunset' },
      { text: 'The scooter was registered in Istria. The town used to be an island.', cost: 2, needs: 'plate' },
    ],
    orbital: [
      {
        id: 'o_coast',
        name: 'Coastline',
        obs: 'West-facing shore. A blunt peninsula, 22 islets offshore, and a deep narrow inlet to the north.',
      },
      { id: 'o_sun', name: 'Sun track', obs: 'Transmission time gives a sun bearing of 296° at 8° elevation. Midsummer, near 45° north.' },
      { id: 'o_relief', name: 'Relief', obs: 'Low limestone plateau with red soil. No mountains anywhere near the coast.' },
      {
        id: 'o_history',
        name: 'Shoreline change',
        obs: 'Old charts show a channel cutting this headland off from the mainland. Modern imagery does not.',
      },
    ],
    carriers: { form: [0.34, 0.22], colour: [0.61, 0.48], language: [0.47, 0.71], distance: [0.78, 0.36], sound: [0.25, 0.6] },
    report: {
      place: 'Rovinj',
      country: 'Croatia',
      why: 'A Venetian tower, two official languages and a sun that sets into the sea leave one stretch of coast. The PU plate names the district, and the bridge square names the town.',
      hard: 'Nearly everyone answers Italy. The architecture, half the signs and the food all point there; only the direction of the sunset and the scooter’s plate refuse to.',
      context: [
        'Venice ruled Rovinj from 1283 to 1797.',
        'The town stood on an island until the channel was filled in 1763.',
        'Both of its names, Rovinj and Rovigno, are official.',
      ],
      key: ['plaque', 'plate', 'sunset', 'tower'],
    },
  },
  {
    id: 'hongkong',
    no: '00917',
    title: 'Every Sign Was Lit',
    line: 'Every sign was lit. And none of them were for us.',
    difficulty: 'Second case',
    place: 'A narrow street in heavy rain',
    lang: 'multiple scripts',
    origin: { arch: 'dense, vertical', veg: 'none', lang: 'multiple scripts', climate: 'humid, warm rain' },
    voice: {
      form: { id: 'v_h_form', text: 'It rained the whole night. We stood under the signs and waited.' },
      colour: { id: 'v_h_colour', text: 'The taxis were red. All of them.' },
      language: { id: 'v_h_language', text: 'Every sign was lit. And none of them were for us.' },
      distance: { id: 'v_h_distance', text: 'I looked right, like it told me to. I should have looked up.' },
      sound: { id: 'v_h_sound', text: 'Count the ticking. When it runs, you run.' },
    },
    evidence: [
      {
        id: 'temple',
        name: 'Street name plate',
        kind: 'sign',
        role: 'ground',
        key: 3,
        obs: 'Black on white: Temple Street, and below it 廟街. The first character is 廟, the full traditional form, not 庙.',
        matters:
          'Two official languages again. And the choice between traditional and simplified characters splits the Chinese-writing world.',
        archive: 'There is more than one Temple Street. Hong Kong has one in Yau Ma Tei; Singapore has one in its Chinatown.',
      },
      {
        id: 'taxi',
        name: 'Red taxi',
        kind: 'object',
        role: 'ground',
        key: 2,
        obs: 'Red body, silver roof, a lit TAXI 的士 box. The rear plate is yellow. It is stopped on the left side of the road.',
        matters: 'Taxi liveries are set by cities. And look at which side of the road it is waiting on.',
        archive:
          'One Asian city licenses taxis in three colours, by district. Green serves its northern countryside, blue its largest island, and red the urban core.',
      },
      {
        id: 'look',
        name: 'Painted warning',
        kind: 'sign',
        role: 'ground',
        key: 3,
        obs: '望右 LOOK RIGHT, painted at the kerb, with an arrow.',
        matters: 'A pedestrian only needs to look right first where traffic keeps left.',
        archive: 'Road signs that follow the British pattern with traditional Chinese added are a leftover of British rule.',
      },
      {
        id: 'pawn',
        name: 'Pawnshop neon',
        kind: 'sign',
        role: 'ground',
        key: 2,
        obs: 'Green tubing in the shape of an upside-down bat holding a coin, with 押 in red.',
        matters: 'The shape is a trade sign, readable without reading. It belongs to the Cantonese south.',
        archive:
          'In Cantonese, “bat” sounds like “fortune”, and “upside down” sounds like “arrived”. Pawnshops have used the shape for generations.',
      },
      {
        id: 'mahjong',
        name: 'Mahjong parlour',
        kind: 'sign',
        role: 'ground',
        key: 2,
        obs: 'Two storeys of red neon: 麻雀. Literally, “sparrow”.',
        matters: 'Most of the Chinese-speaking world writes 麻將. 麻雀 is how Cantonese writes the game.',
        archive: 'The sparrow spelling is the older one. It survives in Cantonese, and in Japanese.',
      },
      {
        id: 'tea',
        name: 'Herbal tea sign',
        kind: 'sign',
        role: 'ground',
        key: 1,
        obs: '涼茶: “cooling tea”, a bitter herbal drink sold by the bowl.',
        matters: 'A regional habit. It points to Guangdong, Hong Kong and Macau.',
        archive: 'Fewer hand-bent signs like these are left each year. Some estimates put this city’s surviving neon in the hundreds.',
      },
      {
        id: 'ticks',
        name: 'Crossing signal',
        kind: 'audio',
        role: 'ground',
        key: 2,
        audio: 'ticks',
        obs: 'A slow knock while the red figure shows, then a fast run of ticks. It comes from a yellow box on the pole.',
        matters: 'It tells people who can’t see the light when to walk. Cities choose their own sound.',
        archive:
          'One city finished fitting electronic audible units across its territory in late 2004, and began renewing about 13,000 of them in 2025.',
      },
    ],
    deductions: [
      {
        id: 'd1',
        needs: [
          ['look', 'taxi'],
          ['look', 'ticks'],
        ],
        w: 1,
        title: 'Traffic keeps left',
        text: 'The taxi waits on the left and the kerb says look right. That removes most of the world, mainland China and Taiwan included.',
        in: LEFT,
        out: ['CN', 'TW'],
      },
      {
        id: 'd2',
        needs: [
          ['temple', 'pawn'],
          ['temple', 'mahjong'],
          ['temple', 'tea'],
        ],
        w: 1,
        title: 'English and traditional characters',
        text: 'English sits beside traditional Chinese on an official plate. Macau pairs Chinese with Portuguese. Singapore writes simplified.',
        in: ['HK'],
      },
      {
        id: 'd3',
        needs: [
          ['mahjong', 'tea'],
          ['mahjong', 'pawn'],
          ['pawn', 'tea'],
        ],
        w: 1,
        title: 'The signs speak Cantonese',
        text: '麻雀, 涼茶 and the bat with its coin are Cantonese words and habits. This is the Pearl River delta.',
        in: ['HK', 'MO', 'CN'],
      },
      {
        id: 'd4',
        needs: [
          ['taxi', 'temple'],
          ['taxi', 'pawn'],
          ['taxi', 'mahjong'],
        ],
        w: 1,
        title: 'Red means urban',
        text: 'Green taxis work the New Territories and blue ones Lantau. A red cab puts you in the urban area: Kowloon or the Island.',
        in: ['HK'],
      },
      {
        id: 'd5',
        needs: [
          ['ticks', 'temple'],
          ['ticks', 'taxi'],
        ],
        w: 1,
        title: 'A city that crosses by ear',
        text: 'Audible boxes at every signalised crossing, in a dense street called Temple. That puts you in Kowloon.',
        in: ['HK'],
      },
      {
        id: 't1',
        needs: [['temple', 'look']],
        w: 0,
        trap: true,
        title: 'There are two Temple Streets',
        text: 'Singapore has one as well, also in a Chinatown, also with traffic on the left. The name alone doesn’t settle it. Look at how the characters are written.',
        in: ['HK', 'SG'],
      },
    ],
    hints: [
      { text: 'Work out which side of the road the taxi is on.', cost: 1, needs: 'taxi' },
      { text: 'Compare 廟 on the plate with the simplified form, 庙.', cost: 1, needs: 'temple' },
      { text: 'Kowloon. The red cabs and the pawnshop sign both say so.', cost: 2 },
    ],
    orbital: [
      { id: 'o_coast', name: 'Coastline', obs: 'A blunt peninsula facing a deep, narrow harbour with a steep island on the far side.' },
      {
        id: 'o_density',
        name: 'Density',
        obs: 'Continuous high-rise blocks on a tight north–south grid. Green, empty hills start a few kilometres north.',
      },
      {
        id: 'o_climate',
        name: 'Climate',
        obs: 'Just inside the tropics: the Tropic of Cancer passes about 125 km to the north. Warm rain, very humid.',
      },
      { id: 'o_flow', name: 'Traffic flow', obs: 'Headlight trails run on the left-hand side of every road in view.' },
    ],
    carriers: { form: [0.55, 0.3], colour: [0.29, 0.64], language: [0.72, 0.52], distance: [0.41, 0.27], sound: [0.66, 0.75] },
    report: {
      place: 'Temple Street, Yau Ma Tei',
      country: 'Hong Kong',
      why: 'Traffic on the left removes most of the Chinese-writing world. Traditional characters beside English remove Singapore and Macau. Red taxis put you in the urban area.',
      hard: 'Neon and Chinese characters suggest a dozen cities, and Singapore really does have its own Temple Street. The answer is in how one character is written.',
      context: [
        'Temple Street has been a night market for decades and lies in Yau Ma Tei, Kowloon.',
        'The Buildings Department has ordered thousands of old signboards removed since 2010, neon included.',
        'In Cantonese an upside-down bat sounds like “fortune has arrived”.',
      ],
      key: ['temple', 'look', 'taxi', 'pawn'],
    },
  },
  {
    id: 'longyearbyen',
    no: '01103',
    title: 'No Sun Since October',
    line: 'We have not seen the sun since October.',
    difficulty: 'Third case',
    place: 'Coloured houses in deep snow',
    lang: 'partly buried',
    origin: { arch: 'timber, raised', veg: 'none', lang: 'partly buried', climate: 'polar' },
    voice: {
      form: { id: 'v_l_form', text: 'The houses don’t touch the ground here.' },
      colour: { id: 'v_l_colour', text: 'It was noon. I know it was noon. I checked twice.' },
      language: { id: 'v_l_language', text: 'The sign says it applies to everywhere.' },
      distance: { id: 'v_l_distance', text: 'The sky was red. It should have been green.' },
      sound: { id: 'v_l_sound', text: 'We have not seen the sun since October.' },
    },
    evidence: [
      {
        id: 'message',
        name: 'The last line',
        kind: 'message',
        role: 'ground',
        key: 3,
        obs: '“We have not seen the sun since October.”',
        matters: 'It is a measurement. The date the sun disappears depends only on latitude.',
        archive: 'In Tromsø the sun leaves in the last days of November. At the North Cape it is about 20 November.',
      },
      {
        id: 'bear',
        name: 'Warning sign',
        kind: 'sign',
        role: 'ground',
        key: 3,
        obs: 'A red triangle, black inside, with a white bear. Below it: “Gjelder hele…”. Snow covers the rest.',
        matters: 'Norwegian for “applies to all of…”. Somewhere that needs one bear sign for everything.',
        archive: 'Norwegian warning signs use black symbols on white. One sign reverses that, and it is used in only one place.',
      },
      {
        id: 'plate',
        name: 'Snowmobile plate',
        kind: 'object',
        role: 'ground',
        key: 3,
        obs: 'ZN 1103, in yellow on black.',
        matters: 'Two letters give the district. Yellow on black is for vehicles outside the normal tax rules.',
        archive:
          'Norwegian series for the far north: ZC to ZL Tromsø, ZT to ZW Alta, ZX Hammerfest, ZS Kirkenes, ZZ Lakselv, ZP and ZR Vadsø, ZN Svalbard.',
      },
      {
        id: 'stilts',
        name: 'Houses on piles',
        kind: 'object',
        role: 'ground',
        key: 2,
        obs: 'Every house stands on timber piles, with air moving underneath.',
        matters: 'If a warm house sat on frozen ground it would melt it, and sink.',
        archive: 'Building on piles keeps heated floors away from permafrost. As the ground thaws, the piles start to move.',
      },
      {
        id: 'clock',
        name: 'Clock on the wall',
        kind: 'object',
        role: 'ground',
        key: 3,
        obs: 'Eight minutes past twelve. Stars overhead, moon up.',
        matters: 'Twelve what? The shop lights are on and there are people’s boots at the door. This is noon.',
        archive: 'At 78° north it is completely dark around the clock from late November to late January.',
      },
      {
        id: 'trestle',
        name: 'Timber trestles',
        kind: 'object',
        role: 'ground',
        key: 2,
        obs: 'A-frames marching up the valley with cables strung between them. A plate reads TAUBANE, KULL TIL HAVNA.',
        matters: '“Cableway: coal to the harbour.” A town with a reason to be somewhere this difficult.',
        archive: 'About 200 trestles like this survive around one Arctic town. Coal travelled on them until 1987.',
      },
      {
        id: 'aurora',
        name: 'Red aurora',
        kind: 'landscape',
        role: 'ground',
        key: 2,
        obs: 'Tall crimson curtains with a thin green hem, straight overhead.',
        matters: 'Night aurora is mostly green. The daytime kind is higher, softer and red.',
        archive: 'Around midday the auroral oval sits near 78° north on the day side. To see it you have to be under it, and in the dark.',
      },
      {
        id: 'huskies',
        name: 'Dogs in the valley',
        kind: 'audio',
        role: 'ground',
        key: 1,
        audio: 'huskies',
        obs: 'A chain of howls, one dog setting off the next, some way out of town.',
        matters: 'Working sled dogs, kept outdoors in numbers. It fits; it doesn’t prove.',
        archive: 'Dog yards are usually kept outside Arctic towns, because a yard of eighty huskies is never quiet.',
      },
    ],
    deductions: [
      {
        id: 'd1',
        needs: [['clock', 'message']],
        w: 1,
        title: 'Too far north for Norway’s coast',
        text: 'It is dark at noon and has been since October. That needs a latitude above about 76°. The North Cape is only 71°.',
        lat: [76.5, 90],
        in: ['NO', 'RU', 'CA', 'GL'],
      },
      {
        id: 'd2',
        needs: [['aurora', 'clock']],
        w: 1,
        title: 'Red light at midday',
        text: 'This is dayside aurora. Very few inhabited places are both under it and dark at noon.',
        lat: [74, 83],
        in: ['NO', 'GL', 'RU', 'CA'],
      },
      {
        id: 'd3',
        needs: [
          ['bear', 'plate'],
          ['bear', 'trestle'],
        ],
        w: 1,
        title: 'Norwegian, with bears',
        text: 'The language is Norwegian, and the bears are close enough to need a road sign. Mainland Norway has no white ones.',
        in: ['NO'],
      },
      {
        id: 'd4',
        needs: [
          ['plate', 'stilts'],
          ['plate', 'message'],
          ['plate', 'clock'],
          ['plate', 'trestle'],
        ],
        w: 1,
        title: 'ZN, yellow on black',
        text: 'The ZN series is issued for one archipelago, which has its own tax rules and so its own plates.',
        in: ['NO'],
        lat: [74, 81],
      },
      {
        id: 'd5',
        needs: [['stilts', 'trestle']],
        w: 1,
        title: 'A coal town on frozen ground',
        text: 'Permafrost under the houses and a coal cableway overhead. Few settlements have both.',
        in: PERMA,
      },
      {
        id: 't1',
        needs: [
          ['bear', 'stilts'],
          ['bear', 'huskies'],
        ],
        w: 0,
        trap: true,
        title: 'It could be Greenland',
        text: 'Coloured timber houses, snow and bears fit Greenland as well. The sign isn’t written in Danish or Greenlandic, though.',
        in: ['GL', 'NO', 'CA'],
      },
    ],
    hints: [
      { text: 'Treat the October line as a measurement of latitude.', cost: 1 },
      { text: 'Look up which district issues ZN plates.', cost: 1, needs: 'plate' },
      { text: 'An archipelago halfway between Norway and the Pole.', cost: 2 },
    ],
    orbital: [
      {
        id: 'o_coast',
        name: 'Coastline',
        obs: 'A town at the mouth of a glacial valley, on the south side of a wide fjord that opens west.',
      },
      { id: 'o_sun', name: 'Sun track', obs: 'Zero direct sun over this position since 26 October. It returns in mid-February.' },
      {
        id: 'o_relief',
        name: 'Relief',
        obs: 'Flat-topped mountains to about 450 m on both sides of the valley. More than half of the archipelago is under ice.',
      },
      { id: 'o_oval', name: 'Auroral oval', obs: 'At 12:00 local time the dayside oval passes directly overhead.' },
    ],
    carriers: { form: [0.42, 0.55], colour: [0.7, 0.33], language: [0.27, 0.45], distance: [0.58, 0.68], sound: [0.81, 0.24] },
    report: {
      place: 'Longyearbyen, Svalbard',
      country: 'Norway',
      why: 'The sun has been gone since October, which only happens above 76° north. The plate, the bear sign and the coal cableway narrow that to one valley.',
      hard: 'The signs are Norwegian, so most people pin the mainland. But the mainland’s northern tip still has sun in early November.',
      context: [
        'The sun stays below the horizon here from 26 October to mid-February.',
        'Daytime aurora is mostly red, and Svalbard is one of the few towns placed to see it.',
        'The colours of the houses follow a plan designed in the early 1980s from tones found in the landscape.',
      ],
      key: ['message', 'clock', 'plate', 'bear'],
    },
  },
];
export const caseById = (id: string) => CASES.find(c => c.id === id)!;
/** what a pair of cards yields, if anything */
export function deduce(c: Case, a: string, b: string): Deduction | null {
  return c.deductions.find(d => d.needs.some(n => n.includes(a) && n.includes(b))) ?? null;
}
export const FINALE = [
  { id: 'v_f1', text: 'Three places. Three bearings. Draw the lines.' },
  { id: 'v_f2', text: 'They don’t cross where the signal was sent. They cross where it was heard.' },
  { id: 'v_f3', text: 'This is your voice, Investigator. You recorded it. You just haven’t left yet.' },
];
export const RANKS = [
  [0, 'The Observer'],
  [6000, 'Signal Tracker'],
  [14000, 'Cartographer'],
  [24000, 'The Analyst'],
  [36000, 'World Detective'],
  [52000, 'Master Investigator'],
] as [number, string][];
export const ACH: { id: string; name: string; what: string; icon: string }[] = [
  { id: 'first', name: 'Signal acquired', what: 'Lock your first carrier', icon: 'wave' },
  { id: 'case', name: 'Case closed', what: 'Solve any case within 25 km', icon: 'pin' },
  { id: 'nohint', name: 'Unassisted', what: 'Solve a case without buying a hint', icon: 'eye' },
  { id: 'full', name: 'Full board', what: 'Find all five deductions in one case', icon: 'web' },
  { id: 'trap', name: 'Second look', what: 'Meet a false lead and still solve the case', icon: 'turn' },
  { id: 'ear', name: 'By ear', what: 'Lock a carrier with the match above 99%', icon: 'ear' },
  { id: 'pair', name: 'Two sides', what: 'Finish a case with a partner', icon: 'pair' },
  { id: 'daily', name: 'On frequency', what: 'Play the daily signal three days running', icon: 'day' },
  { id: 'chain', name: 'The missing frequency', what: 'Close all three cases', icon: 'chain' },
  { id: 'blackbox', name: 'Black box', what: 'Solve a case with every aid switched off', icon: 'box' },
];
