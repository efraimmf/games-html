// Ilustrações adaptadas dos componentes do PlayZulo.
const starIllustrations = {
  "calm": `
    <svg viewBox="0 0 100 100" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
      <polygon points="50,8 62,34 91,38 70,58 75,87 50,73 25,87 30,58 9,38 38,34" fill="var(--star-fill)" stroke="var(--star-stroke)" stroke-width="6" stroke-linejoin="round" stroke-linecap="round" />
      <ellipse cx="43" cy="30" rx="9" ry="5" transform="rotate(-22 43 30)" fill="rgba(255, 255, 255, 0.55)" />
      <circle cx="35" cy="56" r="4.5" fill="#f8bbd0" opacity="0.45" />
      <circle cx="65" cy="56" r="4.5" fill="#f8bbd0" opacity="0.45" />
      <g fill="#607d8b">
        <circle cx="40" cy="49" r="2.6" />
        <circle cx="60" cy="49" r="2.6" />
        <path d="M 46 57 Q 50 60 54 57" stroke="#607d8b" stroke-width="2.6" stroke-linecap="round" fill="none" />
      </g>
    </svg>`,
  "awake": `
    <svg viewBox="0 0 100 100" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
      <polygon points="50,8 62,34 91,38 70,58 75,87 50,73 25,87 30,58 9,38 38,34" fill="var(--star-fill)" stroke="var(--star-stroke)" stroke-width="6" stroke-linejoin="round" stroke-linecap="round" />
      <ellipse cx="43" cy="30" rx="9" ry="5" transform="rotate(-22 43 30)" fill="rgba(255, 255, 255, 0.55)" />
      <circle cx="35" cy="56" r="4.5" fill="#f8bbd0" opacity="0.85" />
      <circle cx="65" cy="56" r="4.5" fill="#f8bbd0" opacity="0.85" />
      <g stroke="#607d8b" stroke-width="3.2" stroke-linecap="round" fill="none">
        <path d="M 36 49 Q 40 44 44 49" />
        <path d="M 56 49 Q 60 44 64 49" />
        <path d="M 44 57 Q 50 63 56 57" />
      </g>
    </svg>`,
  "mini": `
    <svg viewBox="0 0 40 40" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
      <polygon points="20,3 25,14 37,16 28,24 30,36 20,30 10,36 12,24 3,16 15,14" fill="var(--star-fill)" stroke="rgba(255,255,255,0.8)" stroke-width="2.5" stroke-linejoin="round" />
    </svg>`,
};

const starLayouts = [
  [
    [
      18,
      24
    ],
    [
      48,
      18
    ],
    [
      76,
      28
    ],
    [
      31,
      46
    ],
    [
      64,
      45
    ],
    [
      16,
      66
    ],
    [
      47,
      68
    ],
    [
      82,
      64
    ]
  ],
  [
    [
      24,
      20
    ],
    [
      56,
      22
    ],
    [
      15,
      44
    ],
    [
      42,
      38
    ],
    [
      72,
      40
    ],
    [
      28,
      66
    ],
    [
      58,
      64
    ],
    [
      84,
      58
    ]
  ],
  [
    [
      16,
      30
    ],
    [
      38,
      18
    ],
    [
      64,
      24
    ],
    [
      26,
      52
    ],
    [
      52,
      48
    ],
    [
      78,
      46
    ],
    [
      38,
      70
    ],
    [
      68,
      68
    ]
  ],
  [
    [
      20,
      22
    ],
    [
      46,
      28
    ],
    [
      74,
      32
    ],
    [
      18,
      52
    ],
    [
      48,
      54
    ],
    [
      80,
      54
    ],
    [
      32,
      70
    ],
    [
      64,
      70
    ]
  ]
];

const starThemes = [
  {
    "id": 0,
    "name": "Estrela Pêssego",
    "size": 76,
    "fill": "#ffe0b2",
    "stroke": "#eab676",
    "glow": "rgba(255, 224, 178, 0.75)",
    "floatDuration": 4.2,
    "floatDelay": 0
  },
  {
    "id": 1,
    "name": "Estrela Creme",
    "size": 84,
    "fill": "#fff9c4",
    "stroke": "#dfca78",
    "glow": "rgba(255, 249, 196, 0.8)",
    "floatDuration": 4.8,
    "floatDelay": 0.4
  },
  {
    "id": 2,
    "name": "Estrela Rosa Chá",
    "size": 74,
    "fill": "#f8bbd0",
    "stroke": "#d88fa8",
    "glow": "rgba(248, 187, 208, 0.75)",
    "floatDuration": 4.5,
    "floatDelay": 0.8
  },
  {
    "id": 3,
    "name": "Estrela Menta",
    "size": 70,
    "fill": "#d4e6a5",
    "stroke": "#ABBB6C",
    "glow": "rgba(171, 187, 108, 0.65)",
    "floatDuration": 5,
    "floatDelay": 0.2
  },
  {
    "id": 4,
    "name": "Estrela Dourada Suave",
    "size": 82,
    "fill": "#ffe0b2",
    "stroke": "#e2ae6c",
    "glow": "rgba(255, 224, 178, 0.8)",
    "floatDuration": 4.4,
    "floatDelay": 0.6
  },
  {
    "id": 5,
    "name": "Estrela Sonhadora",
    "size": 72,
    "fill": "#fff9c4",
    "stroke": "#dfca78",
    "glow": "rgba(255, 249, 196, 0.75)",
    "floatDuration": 4.7,
    "floatDelay": 1
  },
  {
    "id": 6,
    "name": "Estrela Doce",
    "size": 78,
    "fill": "#f8bbd0",
    "stroke": "#d88fa8",
    "glow": "rgba(248, 187, 208, 0.75)",
    "floatDuration": 4.3,
    "floatDelay": 0.3
  },
  {
    "id": 7,
    "name": "Estrela Serena",
    "size": 74,
    "fill": "#ffe0b2",
    "stroke": "#eab676",
    "glow": "rgba(255, 224, 178, 0.75)",
    "floatDuration": 4.9,
    "floatDelay": 0.7
  }
];

const distantStars = [
  {
    "x": 8,
    "y": 12,
    "size": 3,
    "delay": 0,
    "duration": 5.2,
    "color": "#fff9c4"
  },
  {
    "x": 15,
    "y": 34,
    "size": 2.5,
    "delay": 1.1,
    "duration": 6.1,
    "color": "#e0f7ff"
  },
  {
    "x": 22,
    "y": 10,
    "size": 3.5,
    "delay": 0.6,
    "duration": 5.6,
    "color": "#fff9c4"
  },
  {
    "x": 31,
    "y": 26,
    "size": 2,
    "delay": 1.8,
    "duration": 4.9,
    "color": "#e0f7ff"
  },
  {
    "x": 39,
    "y": 12,
    "size": 3,
    "delay": 0.3,
    "duration": 6.4,
    "color": "#ffe0b2"
  },
  {
    "x": 46,
    "y": 36,
    "size": 2.5,
    "delay": 2.1,
    "duration": 5.5,
    "color": "#fff9c4"
  },
  {
    "x": 54,
    "y": 14,
    "size": 2,
    "delay": 0.9,
    "duration": 5.8,
    "color": "#e0f7ff"
  },
  {
    "x": 63,
    "y": 10,
    "size": 3.5,
    "delay": 1.5,
    "duration": 6.2,
    "color": "#fff9c4"
  },
  {
    "x": 71,
    "y": 22,
    "size": 2.5,
    "delay": 0.4,
    "duration": 5.1,
    "color": "#ffe0b2"
  },
  {
    "x": 85,
    "y": 34,
    "size": 3,
    "delay": 1.9,
    "duration": 5.7,
    "color": "#fff9c4"
  },
  {
    "x": 92,
    "y": 18,
    "size": 2.5,
    "delay": 0.7,
    "duration": 6,
    "color": "#e0f7ff"
  },
  {
    "x": 11,
    "y": 56,
    "size": 2.5,
    "delay": 1.3,
    "duration": 5.4,
    "color": "#fff9c4"
  },
  {
    "x": 27,
    "y": 60,
    "size": 2,
    "delay": 2.4,
    "duration": 6.3,
    "color": "#e0f7ff"
  },
  {
    "x": 43,
    "y": 58,
    "size": 3,
    "delay": 0.5,
    "duration": 5,
    "color": "#ffe0b2"
  },
  {
    "x": 61,
    "y": 54,
    "size": 2.5,
    "delay": 1.6,
    "duration": 5.9,
    "color": "#fff9c4"
  },
  {
    "x": 77,
    "y": 56,
    "size": 2,
    "delay": 0.8,
    "duration": 6.5,
    "color": "#e0f7ff"
  },
  {
    "x": 90,
    "y": 50,
    "size": 3,
    "delay": 2,
    "duration": 5.3,
    "color": "#fff9c4"
  },
  {
    "x": 52,
    "y": 74,
    "size": 2,
    "delay": 1.2,
    "duration": 6.1,
    "color": "#e0f7ff"
  }
];
