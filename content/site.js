/* ==========================================================================
   INNHOLD — ALT DU TRENGER Å ENDRE STÅR I DENNE FILA
   --------------------------------------------------------------------------
   Bytte tekst   : skriv rett inn mellom anførselstegnene "…"
   Bytte bilde   : legg det nye bildet i img/<prosjekt>/ og skriv filnavnet i "src"
   Nytt prosjekt : kopier en hel { … } blokk i projects-lista, gi den ny "slug",
                   og kopier bue.html til <slug>.html (endre data-project i den fila)
   Skjule prosjekt: sett  hidden: true  i prosjektblokka

   NB: all teksten under er plassholdertekst — skriv den om til dine egne ord.
   ========================================================================== */

const SITE = {

  /* ---------------------------------------------------------------- meg -- */
  name:      "Georg Ferdinand Nilsen",
  role:      "Industrial designer",
  location:  "Oslo",
  timezone:  "Europe/Oslo",
  email:     "georgferdinandnilsen@gmail.com",

  /* Rullende bildebånd nederst på hver prosjektside, for prosessbilder
     (skisser, verksted, tester ...). Har et prosjekt ingen "process"-liste,
     vises tomme, varmhvite felt i stedet. Se README for hvordan du legger
     inn ekte bilder. */
  processLabel:        "Process",
  processPlaceholders: 10,

  links: [
    { label: "Instagram", url: "https://www.instagram.com/ferdinand.designs/" },
    { label: "LinkedIn",  url: "https://www.linkedin.com/in/georgferdinand/" },
    { label: "CV (PDF)",  url: "#" }
  ],

  /* ------------------------------------------------------------ forsiden -- */
  home: {
    banner: "img/about/workshop.jpg",   /* bakgrunnsbildet i toppbanneret */
    statement: "GEORG<br>FERDINAND<br>NILSEN",
    intro: "Industrial design student at AHO in Oslo, with focus on honest construction. It starts with the insight, understanding what actually needs to be solved.<br><br>What interests me most is designing the interactions, the ritual to the product, an interactive detail that is well thought through but never compromises the strength and durability of the piece.",
    workLabel: "Selected work",
    workYears: "2024 — 2026",
    availability: ""   /* liten linje under introen — tom = skjult */
  },

  /* --------------------------------------------------------------- about -- */
  about: {
    title: "Who am I?",
    portrait: { src: "img/about/portrait.jpg", alt: "Portrett" },
    second:   { src: "img/about/workshop.jpg", alt: "På verkstedet" },

    /* Vises rett under portrettet, i venstre kolonne. Samme format som
       de andre listene: ["år", "tekst"], <br> for linjeskift, <span
       class="muted"> for undertekst. */
    recognition: {
      title: "Recognition & Publications",
      items: [
        ["2025",
          "<a href=\"tilt.html\" class=\"rec-title\">Tilt</a><br><span class=\"muted\">SIT Furniture Design Award<br>Winner, Stool category</span>",
          "<a href=\"https://www.sitaward.com/winners/sit/2025/809/0/\" target=\"_blank\" rel=\"noopener\" class=\"rec-badge\"><img src=\"img/tilt/00-award.png\" alt=\"SIT Furniture Design Award, Winner 2025\" loading=\"lazy\" decoding=\"async\"></a>"],
        ["2025", "<a href=\"bloom.html\" class=\"rec-title\">Bloom</a><br><span class=\"muted\">AHO Works Awards, Nominee, Industrial Design<br>AHO Works Awards, Nominee, Sustainability</span>"],
        ["2025", "<a href=\"https://systemsorienteddesign.net/student-project-spotlight-%c2%b7-information-integrity/\" target=\"_blank\" rel=\"noopener\" class=\"rec-title\">Mixed Signals \u2197</a><br><span class=\"muted\">Semester project featured on systemsorienteddesign.net</span>"]
      ]
    },

    paragraphs: [
      "I’m based in Oslo, studying industrial design at AHO. I’m drawn to honest design, work that doesn’t hide behind unnecessary decoration, but lets the material and the construction speak for themselves.",
      "I feel it is important to pay close attention to detail, and I like using the qualities of a material, its texture, strength, and behavior, to shape the form and function of what I design, rather than working against it.",
      "What drives me is problem-solving: finding a solution to an issue, or a need that hasn’t been properly addressed yet. I found that this is the kind of passion I have when I’m making things, whether it’s furniture, lamps, or equipment. There’s something satisfying about taking an idea from a problem to a physical object that actually works."
    ],

    /* Lister i kolonnen til høyre — bytt ut med dine egne.
       Et par ["år", "tekst"] blir en linje. Sett "år" til "" og pakk teksten
       i <strong>…</strong> for å lage en gruppeoverskrift (som firmanavnene
       under Employment). Bruk <br> + <span class="muted"> for en undertekst. */
    lists: [
      {
        title: "Education",
        items: [
          ["2021 — now", "Integrated master in industrial design<br><span class=\"muted\">The Oslo School of Architecture and Design</span>"],
          ["2015 — 2018", "Media and Communication<br><span class=\"muted\">Akademiet Sundland in Drammen, general study competence</span>"]
        ]
      },
      {
        title: "Employment",
        items: [
          ["", "AHO"],
          ["2025 — now", "Workshop assistant<br><span class=\"muted\">Helping students in the wood, plastic and metal workshop in the evenings</span>"],

          ["", "<a href=\"https://www.hyre.no/\" target=\"_blank\" rel=\"noopener\">Hyre AS</a>"],
          ["2022 — now", "Hardware Pre-Installation Technician"],
          ["2023 — 2024",  "Operations Consultant"],
          ["2022 — 2026",  "Customer Service"],

          ["", "Oslo Sportlager"],
          ["2021 — 2022", "Store Associate<br><span class=\"muted\">Part-time sales, clothing department</span>"],

          ["", "Norwegian Armed Forces"],
          ["2020 — 2021", "Signals Soldier / Specialist<br><span class=\"muted\">Communications NCO, MP Company, Platoon 1, TMBN HRF</span>"],
          ["2019 — 2020", "Section Commander<br><span class=\"muted\">Signals squads, Artillery Battalion command post platoon</span>"],
          ["2018 — 2019", "National Service<br><span class=\"muted\">Conscript squad leader, signals squad, Artillery Battalion</span>"]
        ]
      },
      {
        title: "Engagement",
        items: [
          ["", "AHO Running Club"],
          ["2025 — now", "Founder<br><span class=\"muted\">A social meeting place for all AHO students, with planned runs and social events.</span><br><a href=\"https://www.instagram.com/ahorunningclub/?next=%2F\" target=\"_blank\" rel=\"noopener\" class=\"muted\">Instagram \u2197</a>"]
        ]
      },
      {
        title: "Skills",
        pair: true,
        items: ["3D Printing", "Laser Cutting", "Laminating Wood", "Making Molds", "Prototyping, scale and 1:1"]
      },
      {
        title: "Tools",
        pair: true,
        items: ["Adobe Lightroom", "Adobe Photoshop", "Adobe InDesign", "Fusion 360", "Blender", "Figma", "Notion", "Claude / AI Tools"]
      }
    ],

    contactNote: "Open for internships and collaborations."
  },

  /* ------------------------------------------------------------ prosjekter --
     Hver blokk under blir både en linje i lista på forsiden og en egen side.
     "cover" er bildet som brukes som bakgrunn i lista og som miniatyr i rutenettet.
     Bruk et tett utsnitt der objektet fyller bildet — lista viser bare en stripe av det.
     blocks[] bygger prosjektsiden ovenfra og ned:
       { type: "image", … }  ett bilde  (legg til  size: "medium"  eller  size: "small"
                             for å vise stående/kvadratiske bilder mindre)
       { type: "duo", … }    to bilder ved siden av hverandre
       { type: "text", … }   en tekstbolk med overskrift
  -------------------------------------------------------------------------- */
  projects: [

    {
      slug: "tilt",
      title: "Tilt",
      tagline: "A responsive stool, that moves with your seating.",
      year: "2024",
      category: "Furniture",
      cover: { src: "img/tilt/00-cover.jpg", alt: "Tilt, krakk i eik" },
      rowBg: "img/tilt/03-joint.jpg",   /* bakgrunnsbildet i Index-raden ved hover */
      meta: [
        ["Type",          "Stool"],
        ["My Role",       "Concept, construction, prototyping"],
        ["Collaboration", "Solo project"],
        ["Assignment",    "Course project, AHO"],
        ["Year",          "2024"]
      ],
      award: { src: "img/tilt/00-award.png", alt: "SIT Furniture Design Award, Winner 2025",
               href: "https://www.sitaward.com/winners/sit/2025/809/0/" },
      intro: "TILT is a responsive stool, that moves with your seating. When you sit on the edge it will adjust its angle. The stool is possible to stack and self assemble with screws from the inside. The legs and base structure is laminated in whole oak cut out of 1mm strips, and the seat is made out whole oak, with the grain towards the center of the seat.",
      blocks: [
        { type: "image", src: "img/tilt/01-hero.jpg", alt: "Tilt sett forfra" },

        { type: "duo", images: [
          { src: "img/tilt/02-front.jpg", alt: "Tilt sett fra siden" },
          { src: "img/tilt/03-joint.jpg", alt: "Detalj av skjøten mellom ben og ring" }
        ]},

        { type: "text", heading: "Production",
          body: "With this design, it is possible to flat-pack and manufacture a high quantity of stools from only two different molds, optimizing production efficiency and reducing costs. Additionally, individual components can be easily replaced when worn, ensuring longevity and minimizing the need for full replacements." },

        { type: "image", src: "img/tilt/04-seat.jpg", alt: "Nærbilde av sete og ring" },

        { type: "image", src: "img/tilt/05-carry.jpg", alt: "Tilt båret i én hånd" }
      ],

      process: [
        { src: "img/tilt/proc-01.jpg", alt: "Kartongmodell i to størrelser" },
        { src: "img/tilt/proc-02.jpg", alt: "Presseform for laminert eik" },
        { src: "img/tilt/proc-03.jpg", alt: "Bøyd eikebein rett fra formen" },
        { src: "img/tilt/proc-04.jpg", alt: "Setet freses" },
        { src: "img/tilt/proc-05.jpg", alt: "Presseform, klemmet" },
        { src: "img/tilt/proc-06.jpg", alt: "Presseform, sidevisning" },
        { src: "img/tilt/proc-07.jpg", alt: "Flere presseformer i produksjon" },
        { src: "img/tilt/proc-08.jpg", alt: "Ferdig bøyd bein, klemmet" },
        { src: "img/tilt/proc-09.jpg", alt: "Delene lagt ut, umontert" },
        { src: "img/tilt/proc-10.jpg", alt: "Merking av kurve med gradskive" },
        { src: "img/tilt/proc-11.jpg", alt: "Merking, nærbilde" }
      ]
    },

    {
      slug: "bloom",
      title: "Bloom",
      tagline: "Outdoor seating made for presence and togetherness, a place for dialogue.",
      year: "2025",
      category: "Furniture, public space",
      cover: { src: "img/bloom/00-cover.jpg", alt: "Bloom, utendørs sittemøbel" },
      rowBg: "img/bloom/04-edge.jpg",   /* bakgrunnsbildet i Index-raden ved hover */
      meta: [
        ["Type",          "Outdoor seating for public space"],
        ["My Role",       "Concept, sketching, prototyping"],
        ["Collaboration", "<a href=\"https://tuftowik.com\" target=\"_blank\" rel=\"noopener\" class=\"link-u\">Vegard Tufto Wik</a>"],
        ["Assignment",    "12-week course project with Vestre, AHO"],
        ["Year",          "2025"]
      ],
      intro: "Bloom is a new type of park and street furniture, designed for young people who do not necessarily find their place in the skatepark, on the football pitch or in the ball court. With its open form and social function, Bloom can help create new and better meeting places, spaces for informal encounters where people meet on equal terms. The furniture is made for presence and togetherness, a place for dialogue.",
      blocks: [
        { type: "image", src: "img/bloom/01-hero.jpg", alt: "Bloom i bruk på en terrasse" },

        { type: "split", heading: "Observations",
          body: "Young people and young adults often seek out informal, spatial structures such as stairs, walls or abstract forms when they gather in groups, rather than traditional benches. This suggests that existing furniture in public space does little to support this group’s need for social interaction, flexibility and community. Conventional benches invite one-directional sitting and short stays, and are often experienced as uninviting for larger groups. The drawings are of observations made at Youngstorget in Oslo, on a sunny day in March. One clear trend we noticed was that people largely chose to sit on top of the large, round stone benches there, rather than the many traditional benches that also stand there.",
          image: { src: "img/bloom/06-drawings-observations.png", bare: true,
            alt: "Tegninger fra observasjonene og av det valgte forslaget" } },

        { type: "text", heading: "Places for young people",
          body: "What we observed is supported by the reports Making Space for Girls (2024) and Parkwatch Report (2023), which point to how young people, and girls in particular, often do not experience public space as accessible or relevant to their needs. The lack of places that make room for social interaction with conversation as the main activity also comes across clearly in Parkwatch Report (2023). The report comes from a study that counted different types of facilities for young people in parks in the UK, and who used them. What emerged was that the vast majority of the facilities that existed were ball courts, skateparks and similar, and the vast majority of those using them were boys." },

        { type: "split", heading: "Sketch process",
          body: "Bloom began with an idea of investigating whether rolled steel plate could be used as a form-giving production method. The process started with a simple, quick sketch, which was gradually developed through a series of thumbnail sketches, more precise drawings and hand-drawn renderings. The work was iterative, with a deliberate increase in the level of detail for each round, and with a focus on exploring as wide a space of possibilities as possible. Different variations in form and proportion were tested in simplified silhouettes, up to the final hand drawing where the expression began to take shape.",
          image: { src: "img/bloom/06-drawings-sketch.png", bare: true,
            alt: "Mål og 3D-visualisering av Bloom" } },

        { type: "duo", images: [
          { src: "img/bloom/02-grass.jpg",  alt: "Bloom på gresset" },
          { src: "img/bloom/03-detail.jpg", alt: "Detalj av ryggen" }
        ]},

        { type: "text", heading: "Functional model, testing and confirmation",
          body: "When we were getting close to a drawing with proportions we were happy with and believed in, we built a full-scale model that we could test. We left the model outside in a nearby park, and on the grounds of the Oslo School of Architecture and Design, for a few weeks. Through observation and by gathering feedback, it has worked as a good confirmation that we had a concept that would work. We have seen it used in all the ways we had imagined, and more." },

        { type: "image", src: "img/bloom/04-edge.jpg", alt: "Nærbilde av kanten på ryggen" },

        { type: "text", heading: "Taking part in, or turning out from the circle",
          body: "Bloom can be used in many different ways. Some might use it as a sun lounger, others as a gathering point for the whole group of friends. Maybe it can even work as a kind of playpen? The possibilities are many, and that is exactly the point. Because the furniture is so recognisable in its form and size, it becomes a natural eye-catcher that draws people towards it, and one that is easy to remember. It can become more than just outdoor furniture. It can become a gathering point. A place you refer to when you arrange to meet. The front half of the furniture makes it possible for people to sit close to each other without it feeling too close, since you turn slightly away from each other. The increased sense of distance makes it more comfortable to sit physically close. When you sit all the way in, you notice how the form embraces you and turns you towards the others sitting inside the furniture. The result is a piece of furniture that both makes room for and encourages conversation and togetherness." },

        { type: "text", heading: "Other scenarios",
          body: "Bloom is more than just a piece of furniture. It can also work as a low stage in a park, a platform for play in a kindergarten, or an informal amphitheatre in a schoolyard. On a beach it can become a place to relax in the shade, and in urban areas it can be used as a soft form of barrier or room divider in open city spaces. The solid construction and flexible form mean that Bloom can easily be adapted to different types of places and needs. From quiet meeting places to active outdoor spaces." },

        { type: "text", heading: "Repetition and modularity",
          body: "Bloom is designed with many identical repeating parts. This helps reduce the number of different operations and lowers the chance of making mistakes. Both production and assembly are made more efficient as a result. In addition, this opens up a range of possibilities for variation and adaptation, by being able to move around these “blades” that form the shape." },

        { type: "text", heading: "Divisibility and transport",
          body: "The modular design means that Bloom can be divided up in different ways, adapted to the customer’s location, freight limitations and assembly preferences. If many units are shipped far, for example to the other side of the globe, there is great value in being able to flat pack and transport the furniture in smaller parts, while others might prefer it more fully assembled." },

        { type: "image", src: "img/bloom/07-flatpack.jpg", alt: "Bloom flatpakket på to paller" }
      ],

      /* process: [ { src: "img/bloom/proc-01.jpg", alt: "" }, ... ]
         Ta bort kommentaren og legg til bilder når du har dem.
         Fram til da vises 10 tomme felt nederst på siden. */
    },

    {
      slug: "mylo",
      title: "Mylo",
      tagline: "A compact city vehicle for shared mobility, with a low, soft body under one continuous glass canopy.",
      year: "2026",
      category: "Mobility",
      cover: { src: "img/mylo/00-cover.jpg", alt: "Mylo, konseptkjøretøy" },
      rowBg: "img/mylo/05-seat.jpg",   /* bakgrunnsbildet i Index-raden ved hover */
      meta: [
        ["Type",          "Concept vehicle, shared mobility"],
        ["My Role",       "Interior design"],
        ["Collaboration", "Elise Bjørvik and Andreas Lanesjord"],
        ["Assignment",    "Master project with Ruter, AHO"],
        ["Year",          "2026"]
      ],
      intro: "Shared city vehicles are rented, not owned, which changes what they have to do: they are entered quickly, by people who have never sat in one before, and they spend most of the day parked in public view.",
      blocks: [
        { type: "image", src: "img/mylo/01-hero.jpg", alt: "Mylo sett utenfra",
          caption: "Mylo, with short overhangs and the wheels pushed to the corners." },

        { type: "text", heading: "Small on the outside",
          body: "The footprint is set by the city, not by the passengers: short overhangs, wheels pushed right out to the corners, and a body that stays low between them. Everything above the beltline is glass, so the volume the car actually takes up on the street reads as smaller than it is." },

        { type: "image", src: "img/mylo/02-interior.jpg", alt: "Interiøret i Mylo med passasjerer",
          caption: "Four seats in a 2 + 2 layout, all with a view out." },

        { type: "text", heading: "A room, not a cockpit",
          body: "Inside there is no driver's seat to organise everything around, so the interior is laid out as a small room instead: four separate seats, a flat floor between them, and textiles rather than plastic on every surface you touch." },

        { type: "duo", images: [
          { src: "img/mylo/03-top.jpg",   alt: "Mylo sett ovenfra med dørene åpne", caption: "Both doors swing up and out, opening the whole side." },
          { src: "img/mylo/04-cabin.jpg", alt: "Interiøret sett forfra", caption: "One curved display, shared by everyone in the car." }
        ]},

        { type: "text", heading: "Seats",
          body: "Each seat is built from a dark shell with light upholstery set into it. That division keeps the parts that get worn and dirty separate from the parts that are replaced, which is the difference between a vehicle that ages badly and one that can be maintained." },

        { type: "image", src: "img/mylo/05-seat.jpg", alt: "Detalj av setene",
          caption: "Shell and cushion are separate parts, in separate materials." }
      ],

      /* process: [ { src: "img/mylo/proc-01.jpg", alt: "" }, ... ]
         Ta bort kommentaren og legg til bilder når du har dem.
         Fram til da vises 10 tomme felt nederst på siden. */
    },

    {
      slug: "fokus",
      title: "Fokus",
      tagline: "A desk lamp built around a single movement, a flat head that tilts to put the light exactly where you need it.",
      year: "2024",
      category: "Lighting",
      cover: { src: "img/fokus/00-cover.jpg", alt: "Fokus, skrivebordslampe" },
      meta: [
        ["Type",          "Desk lamp"],
        ["My Role",       "Concept, CMF, prototyping"],
        ["Collaboration", "Glamox"],
        ["Assignment",    "Course project, AHO"],
        ["Year",          "2024"]
      ],
      intro: "A desk lamp really only has to do two things well: put light where you are working, and stay where you put it. Fokus does both with one hinge, one arm and one weighted base.",
      blocks: [
        { type: "image", src: "img/fokus/01-hero.jpg", alt: "Fokus på et skrivebord",
          caption: "Fokus. The head rotates on a single cylindrical hinge." },

        { type: "text", heading: "One movement",
          body: "Most adjustable lamps pay for their flexibility with joints, springs and knobs. Parts that loosen over time and collect dust. Here the whole adjustment is one rotation. The flat head turns on the cylinder at the top of the arm, from throwing light down onto the desk to washing it up the wall." },

        { type: "image", src: "img/fokus/02-colours.jpg", alt: "Fokus i fem farger",
          caption: "The same geometry across five colourways." },

        { type: "text", heading: "Reading the form",
          body: "The head is a folded plane rather than a shade, so the lamp reads as a line from the side and almost disappears head-on. Keeping the geometry that simple is what lets the colour do the work. The shape stays calm whether it is white or bright red." },

        { type: "duo", images: [
          { src: "img/fokus/03-proto.jpg", alt: "Prototype av Fokus", caption: "Painted prototype, built to check proportions at full scale." },
          { src: "img/fokus/04-side.jpg",  alt: "Fokus sett fra siden", caption: "Slider and touch controls sit flush in the base." }
        ]},

        { type: "text", heading: "Controls",
          body: "Brightness and colour temperature are the only two things you adjust, so they are the only two things on the base: a slider and two marks, set into the surface rather than added on top of it." }
      ],

      /* process: [ { src: "img/fokus/proc-01.jpg", alt: "" }, ... ]
         Ta bort kommentaren og legg til bilder når du har dem.
         Fram til da vises 10 tomme felt nederst på siden. */
    }

  ]
};
