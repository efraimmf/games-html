// Ilustrações adaptadas dos componentes do PlayZulo.
const gardenIllustrations = {
  "daisy": `
    <svg viewBox="0 0 100 100" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
      <g transform="rotate(0 50 50)">
        <ellipse cx="50" cy="24" rx="11.5" ry="19" fill="var(--petal)" stroke="var(--petal-stroke)" stroke-width="2.4" />
        <ellipse cx="48" cy="20" rx="4.5" ry="8" fill="var(--petal-light)" opacity="0.65" />
      </g>
      <g transform="rotate(45 50 50)">
        <ellipse cx="50" cy="24" rx="11.5" ry="19" fill="var(--petal)" stroke="var(--petal-stroke)" stroke-width="2.4" />
        <ellipse cx="48" cy="20" rx="4.5" ry="8" fill="var(--petal-light)" opacity="0.65" />
      </g>
      <g transform="rotate(90 50 50)">
        <ellipse cx="50" cy="24" rx="11.5" ry="19" fill="var(--petal)" stroke="var(--petal-stroke)" stroke-width="2.4" />
        <ellipse cx="48" cy="20" rx="4.5" ry="8" fill="var(--petal-light)" opacity="0.65" />
      </g>
      <g transform="rotate(135 50 50)">
        <ellipse cx="50" cy="24" rx="11.5" ry="19" fill="var(--petal)" stroke="var(--petal-stroke)" stroke-width="2.4" />
        <ellipse cx="48" cy="20" rx="4.5" ry="8" fill="var(--petal-light)" opacity="0.65" />
      </g>
      <g transform="rotate(180 50 50)">
        <ellipse cx="50" cy="24" rx="11.5" ry="19" fill="var(--petal)" stroke="var(--petal-stroke)" stroke-width="2.4" />
        <ellipse cx="48" cy="20" rx="4.5" ry="8" fill="var(--petal-light)" opacity="0.65" />
      </g>
      <g transform="rotate(225 50 50)">
        <ellipse cx="50" cy="24" rx="11.5" ry="19" fill="var(--petal)" stroke="var(--petal-stroke)" stroke-width="2.4" />
        <ellipse cx="48" cy="20" rx="4.5" ry="8" fill="var(--petal-light)" opacity="0.65" />
      </g>
      <g transform="rotate(270 50 50)">
        <ellipse cx="50" cy="24" rx="11.5" ry="19" fill="var(--petal)" stroke="var(--petal-stroke)" stroke-width="2.4" />
        <ellipse cx="48" cy="20" rx="4.5" ry="8" fill="var(--petal-light)" opacity="0.65" />
      </g>
      <g transform="rotate(315 50 50)">
        <ellipse cx="50" cy="24" rx="11.5" ry="19" fill="var(--petal)" stroke="var(--petal-stroke)" stroke-width="2.4" />
        <ellipse cx="48" cy="20" rx="4.5" ry="8" fill="var(--petal-light)" opacity="0.65" />
      </g>
      <circle cx="50" cy="50" r="16" fill="var(--flower-center)" stroke="var(--petal-stroke)" stroke-width="2.6" />
      <circle cx="45" cy="45" r="4.2" fill="#ffffff" opacity="0.55" />
    </svg>`,
  "tulip": `
    <svg viewBox="0 0 100 100" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
      <path d="M50 16 C64 26 68 50 50 74 C32 50 36 26 50 16 Z" fill="var(--petal-light)" stroke="var(--petal-stroke)" stroke-width="2.6" stroke-linejoin="round" />
      <path d="M25 26 C20 56 32 78 50 80 C44 62 42 42 25 26 Z" fill="var(--petal)" stroke="var(--petal-stroke)" stroke-width="2.6" stroke-linejoin="round" />
      <path d="M75 26 C80 56 68 78 50 80 C56 62 58 42 75 26 Z" fill="var(--petal)" stroke="var(--petal-stroke)" stroke-width="2.6" stroke-linejoin="round" />
      <path d="M32 34 C38 48 44 50 50 38 C56 50 62 48 68 34 C72 62 64 82 50 82 C36 82 28 62 32 34 Z" fill="var(--petal)" stroke="var(--petal-stroke)" stroke-width="2.6" stroke-linejoin="round" />
      <ellipse cx="42" cy="54" rx="5" ry="11" transform="rotate(-12 42 54)" fill="#ffffff" opacity="0.4" />
    </svg>`,
  "blossom": `
    <svg viewBox="0 0 100 100" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
      <g transform="rotate(0 50 50)">
        <circle cx="50" cy="27" r="17.5" fill="var(--petal)" stroke="var(--petal-stroke)" stroke-width="2.6" />
        <ellipse cx="45" cy="21" rx="6" ry="4" transform="rotate(-20 45 21)" fill="var(--petal-light)" opacity="0.7" />
      </g>
      <g transform="rotate(72 50 50)">
        <circle cx="50" cy="27" r="17.5" fill="var(--petal)" stroke="var(--petal-stroke)" stroke-width="2.6" />
        <ellipse cx="45" cy="21" rx="6" ry="4" transform="rotate(-20 45 21)" fill="var(--petal-light)" opacity="0.7" />
      </g>
      <g transform="rotate(144 50 50)">
        <circle cx="50" cy="27" r="17.5" fill="var(--petal)" stroke="var(--petal-stroke)" stroke-width="2.6" />
        <ellipse cx="45" cy="21" rx="6" ry="4" transform="rotate(-20 45 21)" fill="var(--petal-light)" opacity="0.7" />
      </g>
      <g transform="rotate(216 50 50)">
        <circle cx="50" cy="27" r="17.5" fill="var(--petal)" stroke="var(--petal-stroke)" stroke-width="2.6" />
        <ellipse cx="45" cy="21" rx="6" ry="4" transform="rotate(-20 45 21)" fill="var(--petal-light)" opacity="0.7" />
      </g>
      <g transform="rotate(288 50 50)">
        <circle cx="50" cy="27" r="17.5" fill="var(--petal)" stroke="var(--petal-stroke)" stroke-width="2.6" />
        <ellipse cx="45" cy="21" rx="6" ry="4" transform="rotate(-20 45 21)" fill="var(--petal-light)" opacity="0.7" />
      </g>
      <circle cx="50" cy="50" r="15.5" fill="var(--flower-center)" stroke="var(--petal-stroke)" stroke-width="2.5" />
      <circle cx="45" cy="45" r="4" fill="#ffffff" opacity="0.6" />
    </svg>`,
  "sunflower": `
    <svg viewBox="0 0 100 100" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
      <g transform="rotate(15 50 50)">
        <path d="M50 12 C57 22 57 36 50 42 C43 36 43 22 50 12 Z" fill="#ffe0b2" stroke="#d8a35c" stroke-width="2" stroke-linejoin="round" />
      </g>
      <g transform="rotate(45 50 50)">
        <path d="M50 12 C57 22 57 36 50 42 C43 36 43 22 50 12 Z" fill="#ffe0b2" stroke="#d8a35c" stroke-width="2" stroke-linejoin="round" />
      </g>
      <g transform="rotate(75 50 50)">
        <path d="M50 12 C57 22 57 36 50 42 C43 36 43 22 50 12 Z" fill="#ffe0b2" stroke="#d8a35c" stroke-width="2" stroke-linejoin="round" />
      </g>
      <g transform="rotate(105 50 50)">
        <path d="M50 12 C57 22 57 36 50 42 C43 36 43 22 50 12 Z" fill="#ffe0b2" stroke="#d8a35c" stroke-width="2" stroke-linejoin="round" />
      </g>
      <g transform="rotate(135 50 50)">
        <path d="M50 12 C57 22 57 36 50 42 C43 36 43 22 50 12 Z" fill="#ffe0b2" stroke="#d8a35c" stroke-width="2" stroke-linejoin="round" />
      </g>
      <g transform="rotate(165 50 50)">
        <path d="M50 12 C57 22 57 36 50 42 C43 36 43 22 50 12 Z" fill="#ffe0b2" stroke="#d8a35c" stroke-width="2" stroke-linejoin="round" />
      </g>
      <g transform="rotate(195 50 50)">
        <path d="M50 12 C57 22 57 36 50 42 C43 36 43 22 50 12 Z" fill="#ffe0b2" stroke="#d8a35c" stroke-width="2" stroke-linejoin="round" />
      </g>
      <g transform="rotate(225 50 50)">
        <path d="M50 12 C57 22 57 36 50 42 C43 36 43 22 50 12 Z" fill="#ffe0b2" stroke="#d8a35c" stroke-width="2" stroke-linejoin="round" />
      </g>
      <g transform="rotate(255 50 50)">
        <path d="M50 12 C57 22 57 36 50 42 C43 36 43 22 50 12 Z" fill="#ffe0b2" stroke="#d8a35c" stroke-width="2" stroke-linejoin="round" />
      </g>
      <g transform="rotate(285 50 50)">
        <path d="M50 12 C57 22 57 36 50 42 C43 36 43 22 50 12 Z" fill="#ffe0b2" stroke="#d8a35c" stroke-width="2" stroke-linejoin="round" />
      </g>
      <g transform="rotate(315 50 50)">
        <path d="M50 12 C57 22 57 36 50 42 C43 36 43 22 50 12 Z" fill="#ffe0b2" stroke="#d8a35c" stroke-width="2" stroke-linejoin="round" />
      </g>
      <g transform="rotate(345 50 50)">
        <path d="M50 12 C57 22 57 36 50 42 C43 36 43 22 50 12 Z" fill="#ffe0b2" stroke="#d8a35c" stroke-width="2" stroke-linejoin="round" />
      </g>
      <g transform="rotate(0 50 50)">
        <path d="M50 16 C56 25 56 38 50 44 C44 38 44 25 50 16 Z" fill="#fff6b8" stroke="#d8b95c" stroke-width="2" stroke-linejoin="round" />
      </g>
      <g transform="rotate(30 50 50)">
        <path d="M50 16 C56 25 56 38 50 44 C44 38 44 25 50 16 Z" fill="#fff6b8" stroke="#d8b95c" stroke-width="2" stroke-linejoin="round" />
      </g>
      <g transform="rotate(60 50 50)">
        <path d="M50 16 C56 25 56 38 50 44 C44 38 44 25 50 16 Z" fill="#fff6b8" stroke="#d8b95c" stroke-width="2" stroke-linejoin="round" />
      </g>
      <g transform="rotate(90 50 50)">
        <path d="M50 16 C56 25 56 38 50 44 C44 38 44 25 50 16 Z" fill="#fff6b8" stroke="#d8b95c" stroke-width="2" stroke-linejoin="round" />
      </g>
      <g transform="rotate(120 50 50)">
        <path d="M50 16 C56 25 56 38 50 44 C44 38 44 25 50 16 Z" fill="#fff6b8" stroke="#d8b95c" stroke-width="2" stroke-linejoin="round" />
      </g>
      <g transform="rotate(150 50 50)">
        <path d="M50 16 C56 25 56 38 50 44 C44 38 44 25 50 16 Z" fill="#fff6b8" stroke="#d8b95c" stroke-width="2" stroke-linejoin="round" />
      </g>
      <g transform="rotate(180 50 50)">
        <path d="M50 16 C56 25 56 38 50 44 C44 38 44 25 50 16 Z" fill="#fff6b8" stroke="#d8b95c" stroke-width="2" stroke-linejoin="round" />
      </g>
      <g transform="rotate(210 50 50)">
        <path d="M50 16 C56 25 56 38 50 44 C44 38 44 25 50 16 Z" fill="#fff6b8" stroke="#d8b95c" stroke-width="2" stroke-linejoin="round" />
      </g>
      <g transform="rotate(240 50 50)">
        <path d="M50 16 C56 25 56 38 50 44 C44 38 44 25 50 16 Z" fill="#fff6b8" stroke="#d8b95c" stroke-width="2" stroke-linejoin="round" />
      </g>
      <g transform="rotate(270 50 50)">
        <path d="M50 16 C56 25 56 38 50 44 C44 38 44 25 50 16 Z" fill="#fff6b8" stroke="#d8b95c" stroke-width="2" stroke-linejoin="round" />
      </g>
      <g transform="rotate(300 50 50)">
        <path d="M50 16 C56 25 56 38 50 44 C44 38 44 25 50 16 Z" fill="#fff6b8" stroke="#d8b95c" stroke-width="2" stroke-linejoin="round" />
      </g>
      <g transform="rotate(330 50 50)">
        <path d="M50 16 C56 25 56 38 50 44 C44 38 44 25 50 16 Z" fill="#fff6b8" stroke="#d8b95c" stroke-width="2" stroke-linejoin="round" />
      </g>
      <circle cx="50" cy="50" r="18" fill="#c79e76" stroke="#a67e57" stroke-width="2.8" />
      <circle cx="44" cy="45" r="2.2" fill="#e8c8a2" />
      <circle cx="54" cy="44" r="2.2" fill="#e8c8a2" />
      <circle cx="48" cy="54" r="2.2" fill="#e8c8a2" />
      <circle cx="56" cy="53" r="2" fill="#e8c8a2" />
    </svg>`,
  "cosmos": `
    <svg viewBox="0 0 100 100" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
      <g transform="rotate(0 50 50)">
        <path d="M50 46 C36 30 34 14 45 14 C48 14 50 17 50 17 C50 17 52 14 55 14 C66 14 64 30 50 46 Z" fill="var(--petal)" stroke="var(--petal-stroke)" stroke-width="2.4" stroke-linejoin="round" />
      </g>
      <g transform="rotate(60 50 50)">
        <path d="M50 46 C36 30 34 14 45 14 C48 14 50 17 50 17 C50 17 52 14 55 14 C66 14 64 30 50 46 Z" fill="var(--petal)" stroke="var(--petal-stroke)" stroke-width="2.4" stroke-linejoin="round" />
      </g>
      <g transform="rotate(120 50 50)">
        <path d="M50 46 C36 30 34 14 45 14 C48 14 50 17 50 17 C50 17 52 14 55 14 C66 14 64 30 50 46 Z" fill="var(--petal)" stroke="var(--petal-stroke)" stroke-width="2.4" stroke-linejoin="round" />
      </g>
      <g transform="rotate(180 50 50)">
        <path d="M50 46 C36 30 34 14 45 14 C48 14 50 17 50 17 C50 17 52 14 55 14 C66 14 64 30 50 46 Z" fill="var(--petal)" stroke="var(--petal-stroke)" stroke-width="2.4" stroke-linejoin="round" />
      </g>
      <g transform="rotate(240 50 50)">
        <path d="M50 46 C36 30 34 14 45 14 C48 14 50 17 50 17 C50 17 52 14 55 14 C66 14 64 30 50 46 Z" fill="var(--petal)" stroke="var(--petal-stroke)" stroke-width="2.4" stroke-linejoin="round" />
      </g>
      <g transform="rotate(300 50 50)">
        <path d="M50 46 C36 30 34 14 45 14 C48 14 50 17 50 17 C50 17 52 14 55 14 C66 14 64 30 50 46 Z" fill="var(--petal)" stroke="var(--petal-stroke)" stroke-width="2.4" stroke-linejoin="round" />
      </g>
      <circle cx="50" cy="50" r="14" fill="var(--flower-center)" stroke="var(--petal-stroke)" stroke-width="2.4" />
      <circle cx="46" cy="46" r="3.6" fill="#ffffff" opacity="0.6" />
    </svg>`,
  "butterfly": `
    <svg viewBox="0 0 56 46" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
      <path fill="var(--wing)" stroke="var(--wing-edge)" stroke-width="1.8" stroke-linejoin="round" d="M28 24 C18 8 4 12 8 24 C10 31 20 30 28 26 Z" />
      <path fill="var(--wing)" stroke="var(--wing-edge)" stroke-width="1.8" stroke-linejoin="round" d="M28 24 C38 8 52 12 48 24 C46 31 36 30 28 26 Z" />
      <ellipse cx="28" cy="25" rx="2.6" ry="9" fill="#607d8b" />
      <path d="M26.5 17 Q22 11 19 12" fill="none" stroke="#607d8b" stroke-width="1.5" stroke-linecap="round" />
      <path d="M29.5 17 Q34 11 37 12" fill="none" stroke="#607d8b" stroke-width="1.5" stroke-linecap="round" />
    </svg>`,
};
