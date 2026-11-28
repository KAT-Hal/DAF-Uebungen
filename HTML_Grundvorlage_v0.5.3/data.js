const exercises = [
  {
    "id": "v1",
    "t": "1A – Zuordnung",
    "qs": [
      "der Termin",
      "die Pause"
    ],
    "ans": [
      "vereinbarte Zeit",
      "Unterbrechung"
    ],
    "mode": "select",
    "opts": null,
    "extra": ""
  },
  {
    "id": "v2",
    "t": "1B – Lückentext",
    "qs": [
      "Wo findet die Untersuchung statt?",
      "Wie lautet die Abkürzung für Deutsches Rotes Kreuz?",
      "Wir machen eine ___."
    ],
    "ans": [
      "In der Kaserne",
      "DRK",
      "Pause"
    ],
    "mode": "text",
    "opts": null,
    "extra": "",
    "rules": [
      {
        "initialCase": true,
        "variants": [
          "In der Unterkunft",
          "in der Unterkunft"
        ],
        "exactVariants": [
          "Kaserne"
        ]
      },
      {},
      {}
    ]
  },
  {
    "id": "r1",
    "t": "2 – Richtig oder falsch",
    "qs": [
      "Eine Pause ist eine Unterbrechung."
    ],
    "ans": [
      "Richtig"
    ],
    "mode": "radio",
    "opts": [
      "Richtig",
      "Falsch"
    ],
    "extra": ""
  },
  {
    "id": "v3",
    "t": "1C – Wortkacheln",
    "qs": [
      "Wir messen den ___.",
      "Wir kontrollieren die ___."
    ],
    "ans": [
      "Puls",
      "Temperatur"
    ],
    "mode": "drag",
    "opts": [
      "Puls",
      "Temperatur"
    ],
    "extra": ""
  },
  {
    "id": "r2",
    "t": "3 – Multiple Choice",
    "qs": [
      "Was misst ein Thermometer?",
      "Was ist eine Pause?"
    ],
    "ans": [
      "Temperatur",
      "Unterbrechung"
    ],
    "mode": "mc",
    "opts": [
      [
        "Temperatur",
        "Entfernung",
        "Zeit"
      ],
      [
        "Untersuchung",
        "Unterbrechung",
        "Verletzung"
      ]
    ],
    "extra": ""
  },
  {
    "id": "p1",
    "t": "4 – Bildzuordnung",
    "qs": [
      "<img class=\"quizpic\" data-zoom src=\"bilder/uhr.svg\" alt=\"Bild 1\">",
      "<img class=\"quizpic\" data-zoom src=\"bilder/thermometer.svg\" alt=\"Bild 2\">"
    ],
    "ans": [
      "Uhr",
      "Thermometer"
    ],
    "mode": "drag",
    "opts": [
      "Uhr",
      "Thermometer"
    ],
    "extra": ""
  },
  {
    "id": "h1",
    "t": "Hörtext 1",
    "qs": [
      "Wann ist der Termin?"
    ],
    "ans": [
      "9 Uhr"
    ],
    "mode": "mc",
    "opts": [
      [
        "8 Uhr",
        "9 Uhr",
        "10 Uhr"
      ]
    ],
    "extra": "<audio controls preload=\"none\" src=\"audio/test1.mp3\"></audio>"
  },
  {
    "id": "h2",
    "t": "Hörtext 2",
    "qs": [
      "Wie lange dauert die Pause?"
    ],
    "ans": [
      "10 Minuten"
    ],
    "mode": "mc",
    "opts": [
      [
        "5 Minuten",
        "10 Minuten",
        "20 Minuten"
      ]
    ],
    "extra": "<audio controls preload=\"none\" src=\"audio/test2.mp3\"></audio>"
  }
];
