// Flat illustrated "photos" (from store/graphics/src/scenes.js) and faces.
// Every picture on the site is drawn: no real photos, no real people.
window.SCENES = {
  dogBeach: `
    <rect width="100" height="100" fill="#A9D8E3"/>
    <circle cx="78" cy="22" r="9" fill="#FCE3A0"/>
    <rect y="46" width="100" height="16" fill="#3E8FA6"/>
    <path d="M0 58 Q25 54 50 58 T100 58 V64 H0Z" fill="#E8F3F2"/>
    <rect y="60" width="100" height="40" fill="#EAC88E"/>
    <g fill="#9A5F38">
      <ellipse cx="46" cy="72" rx="15" ry="7.5"/>
      <rect x="34" y="73" width="4" height="13" rx="2"/>
      <rect x="40" y="74" width="4" height="12" rx="2"/>
      <rect x="51" y="74" width="4" height="12" rx="2"/>
      <rect x="56" y="73" width="4" height="13" rx="2"/>
      <path d="M31 70 Q22 62 26 56" stroke="#9A5F38" stroke-width="3.2" fill="none" stroke-linecap="round"/>
      <circle cx="62" cy="63" r="7.5"/>
      <ellipse cx="69" cy="66" rx="5" ry="3.6"/>
    </g>
    <ellipse cx="58" cy="62" rx="3" ry="5.5" fill="#6E3F22" transform="rotate(20 58 62)"/>
    <circle cx="64" cy="61" r="1.2" fill="#1d1d1d"/>
    <circle cx="73.2" cy="65.2" r="1.4" fill="#1d1d1d"/>
    <ellipse cx="46" cy="88" rx="18" ry="2" fill="#C9A56C"/>`,

  mountain: `
    <rect width="100" height="100" fill="#F3DDBF"/>
    <circle cx="30" cy="34" r="10" fill="#F6B26B"/>
    <path d="M-5 80 L32 38 L52 60 L70 42 L105 80Z" fill="#8FA3B5"/>
    <path d="M26 45 L32 38 L39 46 L35 44 L31 48Z" fill="#F7F7F2"/>
    <path d="M64 49 L70 42 L77 50 L72 48 L68 51Z" fill="#F7F7F2"/>
    <path d="M-5 100 L-5 72 L22 56 L48 76 L70 62 L105 82 L105 100Z" fill="#3E5D6E"/>
    <path d="M-5 100 V86 Q30 78 60 88 T105 86 V100Z" fill="#2A4553"/>`,

  cake: `
    <rect width="100" height="100" fill="#F4CFCF"/>
    <rect y="74" width="100" height="26" fill="#D9A27E"/>
    <ellipse cx="50" cy="76" rx="34" ry="5" fill="#F7F3EC"/>
    <rect x="24" y="52" width="52" height="22" rx="3" fill="#7A4A35"/>
    <rect x="24" y="44" width="52" height="12" rx="3" fill="#FFF6EA"/>
    <path d="M24 54 q4 6 8 0 q4 6 8 0 q4 6 8 0 q4 6 8 0 q4 6 8 0 q4 6 8 0 q2 3 4 0 V50 H24Z" fill="#FFF6EA"/>
    <rect x="24" y="64" width="52" height="3" fill="#E36E6E"/>
    <g fill="#F2C94C"><rect x="36" y="32" width="3" height="12" rx="1"/><rect x="48.5" y="30" width="3" height="14" rx="1"/><rect x="61" y="32" width="3" height="12" rx="1"/></g>
    <g fill="#F28C38"><path d="M37.5 25 q3 4 0 6 q-3 -2 0 -6Z"/><path d="M50 23 q3 4 0 6 q-3 -2 0 -6Z"/><path d="M62.5 25 q3 4 0 6 q-3 -2 0 -6Z"/></g>`,

  cityDusk: `
    <rect width="100" height="100" fill="#2E3A5C"/>
    <rect y="0" width="100" height="40" fill="#3A4670"/>
    <rect y="40" width="100" height="20" fill="#C66B5E"/>
    <rect y="50" width="100" height="15" fill="#EE9F6A"/>
    <circle cx="70" cy="58" r="8" fill="#FBD38D"/>
    <g fill="#1B2440">
      <rect x="2" y="40" width="16" height="60"/><rect x="20" y="52" width="12" height="48"/>
      <rect x="34" y="30" width="14" height="70"/><rect x="50" y="56" width="10" height="44"/>
      <rect x="78" y="44" width="18" height="56"/><rect x="62" y="64" width="16" height="36"/>
    </g>
    <g fill="#F7C873">
      <rect x="5" y="46" width="3" height="3"/><rect x="11" y="52" width="3" height="3"/><rect x="5" y="64" width="3" height="3"/>
      <rect x="38" y="36" width="3" height="3"/><rect x="43" y="44" width="3" height="3"/><rect x="38" y="58" width="3" height="3"/><rect x="43" y="72" width="3" height="3"/>
      <rect x="82" y="50" width="3" height="3"/><rect x="89" y="58" width="3" height="3"/><rect x="82" y="72" width="3" height="3"/>
      <rect x="23" y="60" width="3" height="3"/><rect x="66" y="70" width="3" height="3"/>
    </g>`,

  receipt: `
    <rect width="100" height="100" fill="#C79A6E"/>
    <path d="M0 20 H100 M0 52 H100 M0 84 H100" stroke="#B88A5F" stroke-width="1.2"/>
    <g transform="rotate(-7 50 50)">
      <path d="M28 6 H72 V88 l-4 4 l-4 -4 l-4 4 l-4 -4 l-4 4 l-4 -4 l-4 4 l-4 -4 l-4 4 l-4 -4 l-4 4 l-4 -4Z" fill="#FBFAF5"/>
      <rect x="40" y="13" width="20" height="4" rx="1" fill="#3A3A3A"/>
      <g fill="#A7A9AC"><rect x="34" y="26" width="18" height="2.4"/><rect x="58" y="26" width="8" height="2.4"/>
      <rect x="34" y="33" width="22" height="2.4"/><rect x="58" y="33" width="8" height="2.4"/>
      <rect x="34" y="40" width="14" height="2.4"/><rect x="58" y="40" width="8" height="2.4"/>
      <rect x="34" y="47" width="20" height="2.4"/><rect x="58" y="47" width="8" height="2.4"/></g>
      <rect x="34" y="56" width="32" height="0.8" fill="#3A3A3A"/>
      <rect x="34" y="61" width="12" height="3" fill="#3A3A3A"/><rect x="56" y="61" width="10" height="3" fill="#3A3A3A"/>
      <g fill="#3A3A3A"><rect x="36" y="72" width="1" height="8"/><rect x="38.5" y="72" width="2" height="8"/><rect x="42" y="72" width="1" height="8"/><rect x="44" y="72" width="3" height="8"/><rect x="48.5" y="72" width="1" height="8"/><rect x="51" y="72" width="2" height="8"/><rect x="54.5" y="72" width="1" height="8"/><rect x="57" y="72" width="3" height="8"/><rect x="61.5" y="72" width="1" height="8"/><rect x="63.5" y="72" width="1.5" height="8"/></g>
    </g>`,

  lake: `
    <rect width="100" height="100" fill="#DCEBD9"/>
    <rect y="55" width="100" height="45" fill="#5D9AA0"/>
    <g fill="#2F5E46">
      <path d="M8 58 L16 30 L24 58Z"/><path d="M20 58 L30 22 L40 58Z"/><path d="M70 58 L80 26 L90 58Z"/><path d="M84 58 L92 36 L100 58Z"/>
    </g>
    <g fill="#447A5C"><path d="M34 58 L42 36 L50 58Z"/><path d="M58 58 L66 38 L74 58Z"/></g>
    <g fill="#4C8790" opacity=".9"><path d="M20 58 L30 84 L40 58Z"/><path d="M70 58 L80 82 L90 58Z"/></g>
    <rect x="14" y="70" width="18" height="1.4" fill="#BFDCDD"/><rect x="58" y="78" width="26" height="1.4" fill="#BFDCDD"/>`,

  flowers: `
    <rect width="100" height="100" fill="#FAF0D7"/>
    <rect x="34" y="64" width="32" height="30" rx="3" fill="#C9653F"/>
    <rect x="31" y="60" width="38" height="8" rx="2" fill="#B5552F"/>
    <g stroke="#4D7A4A" stroke-width="2.4" fill="none"><path d="M50 60 V34"/><path d="M44 60 Q40 46 32 40"/><path d="M56 60 Q60 48 68 42"/></g>
    <ellipse cx="38" cy="50" rx="7" ry="3" fill="#6B9A5F" transform="rotate(30 38 50)"/>
    <ellipse cx="62" cy="52" rx="7" ry="3" fill="#6B9A5F" transform="rotate(-30 62 52)"/>
    <g fill="#F4C542"><circle cx="50" cy="26" r="5"/><circle cx="57" cy="31" r="5"/><circle cx="43" cy="31" r="5"/><circle cx="46" cy="38" r="5"/><circle cx="54" cy="38" r="5"/></g>
    <circle cx="50" cy="33" r="4" fill="#8A4F2A"/>
    <circle cx="31" cy="38" r="6" fill="#E57373"/><circle cx="31" cy="38" r="2.4" fill="#F9D3D3"/>
    <circle cx="69" cy="40" r="6" fill="#F6A96B"/><circle cx="69" cy="40" r="2.4" fill="#FCE1C4"/>`,

  cat: `
    <rect width="100" height="100" fill="#CFE0E6"/>
    <rect y="70" width="100" height="30" fill="#8C6E5A"/>
    <ellipse cx="52" cy="72" rx="26" ry="16" fill="#E8913E"/>
    <circle cx="34" cy="56" r="13" fill="#E8913E"/>
    <path d="M23 49 L24 36 L32 45Z" fill="#E8913E"/><path d="M36 44 L44 36 L45 49Z" fill="#E8913E"/>
    <path d="M78 74 Q90 70 86 56" stroke="#E8913E" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M28 56 q2.5 2 5 0 M37 56 q2.5 2 5 0" stroke="#3B2A1E" stroke-width="1.4" fill="none" stroke-linecap="round"/>
    <circle cx="35" cy="61" r="1.3" fill="#C4566B"/>
    <g stroke="#C46F27" stroke-width="2.2" stroke-linecap="round"><path d="M50 60 L54 68"/><path d="M58 59 L62 67"/><path d="M66 61 L69 68"/></g>`,

  snow: `
    <rect width="100" height="100" fill="#D6E4EE"/>
    <path d="M0 64 Q30 54 60 62 T100 58 V100 H0Z" fill="#F7FAFC"/>
    <rect x="22" y="40" width="34" height="22" fill="#B04A3A"/>
    <path d="M18 42 L39 26 L60 42Z" fill="#5C3B31"/>
    <path d="M18 42 L39 26 L60 42 L56 42 L39 30 L22 42Z" fill="#FFFFFF"/>
    <rect x="34" y="48" width="8" height="14" fill="#5C3B31"/>
    <rect x="46" y="47" width="6" height="6" fill="#F7C873"/>
    <g fill="#3C6B5B"><path d="M70 66 L78 40 L86 66Z"/><path d="M84 64 L90 46 L96 64Z"/></g>
    <g fill="#FFFFFF"><circle cx="10" cy="14" r="1.4"/><circle cx="30" cy="10" r="1.2"/><circle cx="62" cy="18" r="1.5"/><circle cx="84" cy="10" r="1.2"/><circle cx="74" cy="30" r="1.3"/><circle cx="12" cy="34" r="1.2"/></g>`,

  bike: `
    <rect width="100" height="100" fill="#F2E6C9"/>
    <rect y="74" width="100" height="26" fill="#B9B19A"/>
    <rect x="0" y="20" width="100" height="40" fill="#E5D4AE"/>
    <rect x="12" y="28" width="22" height="26" fill="#6F8FA6"/><rect x="66" y="28" width="22" height="26" fill="#6F8FA6"/>
    <g stroke="#1F3A4D" stroke-width="2.4" fill="none">
      <circle cx="30" cy="70" r="12"/><circle cx="70" cy="70" r="12"/>
      <path d="M30 70 L44 50 L64 50 L70 70 M44 50 L52 70 L64 50 M52 70 L30 70"/>
      <path d="M62 44 L66 44 M64 44 L64 50"/><path d="M42 46 L48 46"/>
    </g>
    <circle cx="52" cy="70" r="2" fill="#1F3A4D"/>`
  ,
  pizza: `
    <rect width="100" height="100" fill="#E7D3B3"/>
    <path d="M0 30 H100 M0 62 H100" stroke="#DCC59F" stroke-width="1.2"/>
    <circle cx="50" cy="52" r="36" fill="#D99A4E"/>
    <circle cx="50" cy="52" r="30" fill="#E8563F"/>
    <circle cx="50" cy="52" r="28" fill="#F6D27A"/>
    <g fill="#B8352B"><circle cx="38" cy="40" r="5"/><circle cx="60" cy="38" r="5"/><circle cx="52" cy="58" r="5"/><circle cx="34" cy="60" r="5"/><circle cx="66" cy="62" r="5"/></g>
    <g fill="#4D7A4A"><ellipse cx="46" cy="47" rx="3" ry="1.6" transform="rotate(30 46 47)"/><ellipse cx="62" cy="50" rx="3" ry="1.6"/><ellipse cx="42" cy="68" rx="3" ry="1.6" transform="rotate(-20 42 68)"/></g>
    <path d="M50 52 L50 16 M50 52 L81 70 M50 52 L19 70" stroke="#E3B864" stroke-width="1.2"/>`,

  note: `
    <rect width="100" height="100" fill="#B7C9D3"/>
    <rect x="8" y="10" width="84" height="80" rx="2" fill="#93A9BC"/>
    <g transform="rotate(-4 50 50)">
      <rect x="20" y="20" width="60" height="58" fill="#FCE79A"/>
      <rect x="20" y="20" width="60" height="7" fill="#F5D66C"/>
      <text x="25" y="41" font-family="Caveat, 'Comic Sans MS', cursive" font-size="10" fill="#2B3A55">WiFi password</text>
      <text x="25" y="56" font-family="Caveat, 'Comic Sans MS', cursive" font-size="10.5" fill="#2B3A55">sunflower42</text>
      <path d="M25 63 H62" stroke="#2B3A55" stroke-width="0.8"/>
      <text x="25" y="72" font-family="Caveat, 'Comic Sans MS', cursive" font-size="7" fill="#55677A">guest network</text>
    </g>`
};

// Tags the hero search matches against. Plain words a person would type.
window.SCENE_TAGS = {
  dogBeach: 'dog puppy pet animal beach sea ocean sand sunny summer holiday',
  mountain: 'mountain mountains sunset sunrise hills hike trek landscape sun snow peak',
  cake: 'birthday cake candles party dessert food celebration',
  cityDusk: 'city night skyline buildings sunset evening lights',
  receipt: 'receipt bill invoice shopping paper text total',
  lake: 'lake forest trees water nature camping river',
  flowers: 'flowers flower plant pot yellow garden sunflower',
  cat: 'cat kitten pet animal sleeping orange',
  snow: 'snow winter house cabin cold christmas',
  bike: 'bicycle bike cycle street ride',
  pizza: 'pizza food dinner cheese',
  note: 'note wifi password paper text handwriting sticky',
};

window.sceneSvg = function (name, extra = '') {
  return `<svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${SCENES[name]}${extra}</svg>`;
};

// Drawn faces for the People demo. Made-up people, simple shapes.
window.FACES = [
  { name: 'Asha', skin: '#C68B5E', hair: '#2B1D16', bg: '#F5B66B', style: 'long' },
  { name: 'Rohan', skin: '#A86B45', hair: '#1E1A18', bg: '#A9D8E3', style: 'short' },
  { name: 'Meera', skin: '#E0A982', hair: '#5A3420', bg: '#F4CFCF', style: 'bun' },
  { name: 'Dev', skin: '#8D5A3B', hair: '#151313', bg: '#DCEBD9', style: 'curly', glasses: true },
  { name: 'Nani', skin: '#D59C74', hair: '#D8D6D2', bg: '#FAF0D7', style: 'bun', glasses: true },
  { name: 'Kabir', skin: '#B97A52', hair: '#2E211A', bg: '#CFE0E6', style: 'short', beard: true },
];
window.faceSvg = function (f, tilt = 0) {
  const hair = {
    long: `<path d="M22 52 Q20 20 50 18 Q80 20 78 52 L80 88 H20Z" fill="${f.hair}"/>`,
    short: `<path d="M27 44 Q26 18 50 17 Q74 18 73 44 Q66 30 50 30 Q34 30 27 44Z" fill="${f.hair}"/>`,
    bun: `<circle cx="50" cy="15" r="10" fill="${f.hair}"/><path d="M27 46 Q25 20 50 20 Q75 20 73 46 Q64 31 50 31 Q36 31 27 46Z" fill="${f.hair}"/>`,
    curly: `<g fill="${f.hair}"><circle cx="34" cy="28" r="10"/><circle cx="50" cy="22" r="11"/><circle cx="66" cy="28" r="10"/><circle cx="28" cy="40" r="7"/><circle cx="72" cy="40" r="7"/></g>`,
  }[f.style];
  const glasses = f.glasses ? `<g fill="none" stroke="#12283E" stroke-width="2"><circle cx="41" cy="51" r="6.5"/><circle cx="59" cy="51" r="6.5"/><path d="M47.5 51 H52.5"/></g>` : '';
  const beard = f.beard ? `<path d="M34 58 Q36 78 50 79 Q64 78 66 58 Q60 68 50 68 Q40 68 34 58Z" fill="${f.hair}"/>` : '';
  return `<svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect width="100" height="100" fill="${f.bg}"/>
    <g transform="rotate(${tilt} 50 60)">
      ${f.style === 'long' ? hair : ''}
      <path d="M24 100 Q26 78 50 76 Q74 78 76 100Z" fill="#12283E" opacity=".85"/>
      <rect x="44" y="64" width="12" height="14" fill="${f.skin}"/>
      <ellipse cx="50" cy="50" rx="21" ry="24" fill="${f.skin}"/>
      ${f.style === 'long' ? '' : hair}${beard}
      <circle cx="42" cy="51" r="2" fill="#1B1B1B"/><circle cx="58" cy="51" r="2" fill="#1B1B1B"/>
      <path d="M44 63 Q50 67 56 63" stroke="#5A2E22" stroke-width="2" fill="none" stroke-linecap="round"/>
      ${glasses}
    </g></svg>`;
};

window.appIcon = function (size) {
  return `<img src="assets/icons/tessel.svg" width="${size}" height="${size}" alt="">`;
};
