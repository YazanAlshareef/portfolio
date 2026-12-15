// Photos and captions for the Experience, Volunteering, Hobbies and Mouse
// sections. Captions are Yazan's own words; no names, dates or numbers that
// were not confirmed. Every file is a re-encoded copy with location data removed.

export type Photo = { src: string; alt: string; caption: string; w: number; h: number };

const P = (
  name: string,
  w: number,
  h: number,
  caption: string,
  alt: string,
  dir = "life",
): Photo => ({ src: `/${dir}/${name}-v1.webp`, w, h, caption, alt });

export const cafePhotos: Photo[] = [
  P("cafe-espresso", 1400, 1867, "Making coffee at the espresso machine", "Yazan making coffee at an espresso machine in the cafe."),
  P("cafe-latte", 1400, 1867, "A latte from the cafe", "A latte with leaf-shaped latte art on a saucer."),
  P("cafe-pastry", 1400, 1867, "Pastry from the cafe menu", "A triangular savoury pastry on a plate."),
  P("cafe-pie", 1400, 1867, "Savoury pastry, cut open", "A savoury meat pastry cut open on a plate."),
];

export const agencyPhotos: Photo[] = [
  P("depot", 1400, 788, "Warehouse work for couriers", "Yazan in a high-vis vest inside a large courier warehouse."),
  P("venue", 1320, 796, "Convention centre: pump in, pump out and removals", "Yazan in a high-vis vest in a large empty convention centre hall."),
  P("marquee", 900, 1948, "Event hire: setting up marquees", "Yazan in high-vis and sunglasses at a site with a marquee frame behind."),
  P("civil", 900, 1600, "Civil labouring", "Yazan in a white hard hat and high-vis vest on a work site."),
  P("kitchen", 1000, 1689, "Kitchen hand and cleaner, including aged care", "Yazan in an apron and hairnet in a commercial kitchen."),
];

export const volunteering: { role: string; place: string; line?: string; photo?: Photo }[] = [
  {
    role: "Volunteer",
    place: "Medina",
    line: "Volunteering with the volunteer team in Medina.",
    photo: P("volunteer-vest", 900, 1927, "Volunteering in Medina", "Close-up of a bright green volunteer team vest with Arabic and English text."),
  },
  {
    role: "English language tutor",
    place: "Indonesia",
    line: "Tutored 200+ children over one week while volunteering in Indonesia.",
    photo: P("teachers-icecream", 1400, 788, "With the Indonesian teachers I volunteered alongside", "Yazan and four others holding ice creams in a cafe."),
  },
  {
    role: "Arabic and Islamic studies teacher",
    place: "Adelaide",
    line: "Weekly lessons for 20+ children aged 7 to 11.",
  },
  {
    role: "Student guide and cultural ambassador",
    place: "Adelaide",
  },
];

export const hobbies: { title: string; line: string; photo: Photo }[] = [
  {
    title: "Football",
    line: "We play three times a week, every Sunday, Tuesday and Thursday, to stay fit and active.",
    photo: P("football", 1400, 1050, "The football group", "A group selfie of Yazan and eight friends on a football field."),
  },
  {
    title: "Games night",
    line: "Community activities and games nights.",
    photo: P("games-night", 1400, 907, "Games night", "Yazan in a bucket hat holding a decorated Games Night photo frame."),
  },
  {
    title: "University trip: paintball",
    line: "A university trip to play paintball.",
    photo: P("paintball", 1400, 1050, "The paintball trip", "A large group selfie outdoors on a university trip."),
  },
  {
    title: "Ingenuity",
    line: "I went along to support my friends as they presented their project.",
    photo: P("ingenuity", 1400, 788, "At Ingenuity with friends", "Six people in suits at a Chemical Engineering poster stand."),
  },
];

export const award = {
  title: "Robotics competition winner",
  when: "August 2023",
};

// Mouse project: my own photos from each stage of the university product-design course.
const M = (n: number, w: number, h: number, caption: string, alt: string): Photo => ({
  src: `/mouse/p${n}-v2.webp`,
  w,
  h,
  caption,
  alt,
});
const R4 = (name: string, w: number, h: number, caption: string, alt: string): Photo => ({
  src: `/mouse/${name}-v4.webp`,
  w,
  h,
  caption,
  alt,
});
const R = (name: string, w: number, h: number, caption: string, alt: string): Photo => ({
  src: `/mouse/${name}-v3.webp`,
  w,
  h,
  caption,
  alt,
});

/** Digital sketches and drawings redrawn from my design, rendered from the 3D model. */
export const sketchViews: Photo[] = [
  R("sketch-angle", 1400, 1000, "From the front corner", "Pencil-style digital sketch of the right-hand mouse from the front corner: palm dome, four finger channels and the thumb stick."),
  R("sketch-top", 1000, 1200, "From above", "Pencil-style digital sketch of the mouse from above, with finger channels at the top and a thumb stick on the left."),
  R("sketch-side", 1400, 800, "From the side", "Pencil-style digital sketch of the right-hand mouse from the thumb side, showing the low finger section and the raised palm dome."),
];

export const clayViews: Photo[] = [
  R("clay-angle", 1400, 1000, "Digital clay model, front corner", "Digital clay model of the right-hand mouse in beige clay on white paper, with four finger channels, a ribbed scroll wheel and a thumb stick."),
  R("clay-top", 1000, 1200, "Digital clay model from above", "Digital clay model from above: four finger channels with small flat button pads, a scroll wheel on the index side and a thumb stick on the left."),
  R("clay-side", 1400, 800, "Digital clay model from the thumb side", "Digital clay model of the mouse from the thumb side."),
];

export const drawingViews: Photo[] = [
  R("draw-angle", 1400, 1000, "From the front corner", "Coloured digital drawing of the mouse: grey body, black base, red button pads, yellow scroll wheel and blue thumb stick."),
  R("draw-top", 1000, 1200, "From above", "Coloured digital drawing from above, with a red button pad under each of the four fingers, a yellow scroll wheel on the index finger side and a blue thumb stick on the left."),
  R("draw-side", 1400, 800, "From the left side", "Coloured digital drawing of the mouse from the left side."),
  R("draw-front", 1400, 800, "From the fingertips end", "Coloured digital drawing of the mouse from the fingertip end, showing the finger channels and red button pads."),
];

export const mouseStages: {
  key: string;
  title: string;
  heading: string;
  blurb: string;
  photos: Photo[];
}[] = [
  {
    key: "sketch",
    title: "1. Sketches",
    heading: "Pencil sketches, then clean digital sketches",
    blurb:
      "I started with the shape of the whole hand: a palm dome, a channel for each finger with buttons at the fingertip, a stick for the thumb and a ribbed scroll wheel. I drew mirrored versions for the left and right hand. The digital sketches above redraw the right-hand version from three sides; my original pages are below.",
    photos: [
      M(9, 1200, 1600, "Top view, right-hand version: thumb stick on the left", "Pencil sketch from above of a hand-shaped mouse with finger channels, a ribbed scroll and a thumb stick on the left."),
      M(10, 1200, 1600, "Top view, left-hand version: thumb stick on the right", "Shaded pencil sketch from above of the mirrored left-hand mouse with a thumb stick on the right."),
      M(7, 1200, 1600, "Side view sketch", "Pencil sketch of the mouse seen from the side with a stick and finger buttons."),
      M(8, 1200, 1600, "Angled sketch of the grip", "Pencil sketch of the mouse from an angle with the palm dome, finger section and side stick."),
      M(11, 1200, 1600, "Part sketches: curved button, scroll wheel and ribbed scroll", "Pencil sketches of a curved button, a scroll wheel with an axle and a ribbed scroll belt, labelled mouse scroll."),
      M(12, 1200, 900, "Thumb stick cap studies", "Pencil sketches of thumb stick caps seen from above and from the side."),
    ],
  },
  {
    key: "drawing",
    title: "2. Digital drawings",
    heading: "Colour drawings from every side",
    blurb:
      "The same right-hand design with colour: a grey body on a black base, a red pad at each fingertip with a button to the left, right and below, a yellow scroll wheel for the index finger and a blue thumb stick. My own marker drawings and concept board are below.",
    photos: [
      M(24, 1200, 1600, "My marker drawing from above", "Marker drawing of the mouse from above in grey and black with red finger pads, a yellow scroll and a blue stick, on orange."),
      M(22, 1200, 2139, "My marker drawing from the side", "Marker drawing of the mouse from the side with red finger pads and a yellow wheel."),
      M(23, 1200, 1600, "Marker drawing with the stick up close", "Marker drawing of the mouse from the side with a blue thumb stick."),
      M(25, 1200, 900, "Concept board: the mouse in the hand, and the orange pad", "Marker concept board with a hand on the mouse and an orange pad with raised green shapes."),
    ],
  },
  {
    key: "mvp",
    title: "3. Clay model",
    heading: "First MVP: the clay model",
    blurb:
      "The first working version is a clay model I built by hand to check the grip: a large palm dome, a channel for each finger, a ring-shaped stick for the thumb and a small round button beside it. Above is the same shape rebuilt as a digital clay model, so you can compare it with my photos of the real one below.",
    photos: [
      M(2, 1200, 2597, "Clay model from above", "Cream clay model of the hand-shaped mouse from above, with finger channels at the top."),
      M(6, 1200, 554, "Clay model from the front corner", "The clay model from an angle, showing the finger channels and the ring-shaped thumb stick."),
      M(5, 1200, 554, "Clay model from the side", "Side view of the clay model on white paper."),
      M(4, 1200, 554, "Clay model, low angle", "Low-angle view of the clay mouse model."),
    ],
  },
  {
    key: "final",
    title: "4. Final model",
    heading: "The painted model and a 3D rebuild",
    blurb:
      "The painted final model has a grey dome on a black base, red button pads, a yellow scroll wheel and a blue thumb stick. Below it is a 3D model of the right-hand version, rebuilt from my sketches and photos, on a plain orange mat. Drag the live model to turn it, pick a side, or show a hand on it. The still renders were made in Blender.",
    photos: [
      M(17, 1200, 1650, "My painted model from above", "Painted final model from above: grey dome, black base, red pads, blue thumb stick and yellow scroll wheel."),
      M(21, 1200, 505, "My painted model from the side", "Side view of the painted model with the blue stick cup."),
      M(28, 1200, 900, "My hand on the painted model", "A hand resting on the painted final mouse model."),
      M(26, 1200, 900, "Concept board: the orange pad", "Marker concept sketch of the orange pad with raised dark green shapes."),
    ],
  },
];

export const finalStills: Photo[] = [
  R4("final-hero", 1400, 875, "With a hand on it", "3D render of the right-hand mouse on an orange mat with a right hand resting on the finger channels and the thumb on the blue stick."),
  R4("final-top", 1000, 970, "From above, with a hand", "3D render from above of a right hand on the mouse."),
  R4("final-side", 1400, 800, "From the side", "3D render of the mouse from the thumb side."),
];
export const modelTop = R4("model-top", 1000, 860, "The 3D model from above", "3D render from above of the mouse on the orange mat.");
