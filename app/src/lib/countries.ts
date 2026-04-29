export interface Country {
  code: string;
  name: string;
  dial: string;
  mask: string;
  flag: string;
}

const f = (children: string) =>
  `<svg viewBox="0 0 18 13" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">${children}</svg>`;

const stripes3h = (a: string, b: string, c: string) =>
  f(
    `<rect width="18" height="4.333" y="0" fill="${a}"/><rect width="18" height="4.333" y="4.333" fill="${b}"/><rect width="18" height="4.334" y="8.666" fill="${c}"/>`,
  );

const stripes3v = (a: string, b: string, c: string) =>
  f(
    `<rect width="6" height="13" x="0" fill="${a}"/><rect width="6" height="13" x="6" fill="${b}"/><rect width="6" height="13" x="12" fill="${c}"/>`,
  );

export const countries: Country[] = [
  {
    code: 'RU',
    name: 'Россия',
    dial: '+7',
    mask: '(000) 000-00-00',
    flag: stripes3h('#ffffff', '#0039a6', '#d52b1e'),
  },
  {
    code: 'KZ',
    name: 'Казахстан',
    dial: '+7',
    mask: '(000) 000-00-00',
    flag: f(
      `<rect width="18" height="13" fill="#00abc2"/><circle cx="9" cy="6.5" r="2.2" fill="#fec50c"/><path d="M9 4.3 L9.4 5.5 L10.7 5.5 L9.7 6.3 L10.1 7.5 L9 6.8 L7.9 7.5 L8.3 6.3 L7.3 5.5 L8.6 5.5 Z" fill="#fec50c"/>`,
    ),
  },
  {
    code: 'BY',
    name: 'Беларусь',
    dial: '+375',
    mask: '(00) 000-00-00',
    flag: f(
      `<rect width="18" height="8.5" fill="#c8313e"/><rect y="8.5" width="18" height="4.5" fill="#7bb143"/><rect width="2" height="13" fill="#ffffff"/>`,
    ),
  },
  {
    code: 'UA',
    name: 'Украина',
    dial: '+380',
    mask: '(00) 000-00-00',
    flag: f(
      `<rect width="18" height="6.5" fill="#0057b7"/><rect y="6.5" width="18" height="6.5" fill="#ffd700"/>`,
    ),
  },
  {
    code: 'UZ',
    name: 'Узбекистан',
    dial: '+998',
    mask: '(00) 000-00-00',
    flag: f(
      `<rect width="18" height="4.333" fill="#0099b5"/><rect y="4.333" width="18" height="4.333" fill="#ffffff"/><rect y="8.666" width="18" height="4.334" fill="#1eb53a"/><rect y="4.1" width="18" height="0.3" fill="#ce1126"/><rect y="8.5" width="18" height="0.3" fill="#ce1126"/>`,
    ),
  },
  {
    code: 'KG',
    name: 'Киргизия',
    dial: '+996',
    mask: '(000) 000-000',
    flag: f(
      `<rect width="18" height="13" fill="#e8112d"/><circle cx="9" cy="6.5" r="2.4" fill="#ffd800"/>`,
    ),
  },
  {
    code: 'AM',
    name: 'Армения',
    dial: '+374',
    mask: '(00) 000-000',
    flag: stripes3h('#d90012', '#0033a0', '#f2a800'),
  },
  {
    code: 'AZ',
    name: 'Азербайджан',
    dial: '+994',
    mask: '(00) 000-00-00',
    flag: stripes3h('#00b9e4', '#ef3340', '#509e2f'),
  },
  {
    code: 'GE',
    name: 'Грузия',
    dial: '+995',
    mask: '(000) 00-00-00',
    flag: f(
      `<rect width="18" height="13" fill="#ffffff"/><rect x="7.5" width="3" height="13" fill="#ff0000"/><rect y="5" width="18" height="3" fill="#ff0000"/>`,
    ),
  },
  {
    code: 'TJ',
    name: 'Таджикистан',
    dial: '+992',
    mask: '(00) 000-0000',
    flag: f(
      `<rect width="18" height="3.25" fill="#cc0000"/><rect y="3.25" width="18" height="6.5" fill="#ffffff"/><rect y="9.75" width="18" height="3.25" fill="#006600"/>`,
    ),
  },
  {
    code: 'TM',
    name: 'Туркменистан',
    dial: '+993',
    mask: '(00) 00-00-00',
    flag: f(
      `<rect width="18" height="13" fill="#00843d"/><rect x="1" width="2.4" height="13" fill="#b02a30"/>`,
    ),
  },
  {
    code: 'MD',
    name: 'Молдова',
    dial: '+373',
    mask: '(00) 000-000',
    flag: stripes3v('#0046ae', '#ffd500', '#cc092f'),
  },
  {
    code: 'US',
    name: 'США',
    dial: '+1',
    mask: '(000) 000-0000',
    flag: f(
      `<rect width="18" height="13" fill="#ffffff"/>${Array.from({ length: 7 })
        .map(
          (_, i) =>
            `<rect y="${i * 2}" width="18" height="1" fill="#b22234"/>`,
        )
        .join('')}<rect width="7" height="7" fill="#3c3b6e"/>`,
    ),
  },
  {
    code: 'GB',
    name: 'Великобритания',
    dial: '+44',
    mask: '0000 000000',
    flag: f(
      `<rect width="18" height="13" fill="#012169"/><path d="M0,0 L18,13 M18,0 L0,13" stroke="#ffffff" stroke-width="2"/><path d="M0,0 L18,13 M18,0 L0,13" stroke="#c8102e" stroke-width="1"/><rect x="7.5" width="3" height="13" fill="#ffffff"/><rect y="5" width="18" height="3" fill="#ffffff"/><rect x="8.25" width="1.5" height="13" fill="#c8102e"/><rect y="5.75" width="18" height="1.5" fill="#c8102e"/>`,
    ),
  },
  {
    code: 'DE',
    name: 'Германия',
    dial: '+49',
    mask: '000 00000000',
    flag: stripes3h('#000000', '#dd0000', '#ffce00'),
  },
  {
    code: 'FR',
    name: 'Франция',
    dial: '+33',
    mask: '0 00 00 00 00',
    flag: stripes3v('#002395', '#ffffff', '#ed2939'),
  },
  {
    code: 'TR',
    name: 'Турция',
    dial: '+90',
    mask: '(000) 000-0000',
    flag: f(
      `<rect width="18" height="13" fill="#e30a17"/><circle cx="7.5" cy="6.5" r="2.6" fill="#ffffff"/><circle cx="8.2" cy="6.5" r="2.1" fill="#e30a17"/><path d="M10.1 6.5 L11.9 5.9 L10.8 7.4 L10.8 5.6 L11.9 7.1 Z" fill="#ffffff"/>`,
    ),
  },
  {
    code: 'CN',
    name: 'Китай',
    dial: '+86',
    mask: '000 0000 0000',
    flag: f(
      `<rect width="18" height="13" fill="#de2910"/><path d="M3.5 2.2 L3.9 3.3 L5.1 3.3 L4.1 4 L4.5 5.1 L3.5 4.4 L2.5 5.1 L2.9 4 L1.9 3.3 L3.1 3.3 Z" fill="#ffde00"/>`,
    ),
  },
  {
    code: 'IN',
    name: 'Индия',
    dial: '+91',
    mask: '00000 00000',
    flag: f(
      `<rect width="18" height="4.333" fill="#ff9933"/><rect y="4.333" width="18" height="4.333" fill="#ffffff"/><rect y="8.666" width="18" height="4.334" fill="#138808"/><circle cx="9" cy="6.5" r="1.3" fill="none" stroke="#000080" stroke-width="0.3"/>`,
    ),
  },
];

export const defaultCountry = countries[0];

export function applyMask(digits: string, mask: string): string {
  let out = '';
  let i = 0;
  for (const ch of mask) {
    if (ch === '0') {
      if (i >= digits.length) break;
      out += digits[i++];
    } else {
      if (i < digits.length) out += ch;
    }
  }
  return out;
}

export function maskLength(mask: string): number {
  return [...mask].filter((c) => c === '0').length;
}
