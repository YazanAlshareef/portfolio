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

// Mouse project: Yazan's own photos of each stage (university product-design course).
const M = (name: string, w: number, h: number, caption: string, alt: string) =>
  P(name, w, h, caption, alt, "mouse");

export const mouseStages: {
  key: string;
  title: string;
  blurb: string;
  photos: Photo[];
}[] = [
  {
    key: "sketch",
    title: "1. Sketch",
    blurb:
      "Pencil sketches of a mouse shaped around the hand, with one button for every finger. The digital version on the left redraws them cleanly.",
    photos: [
      M("sketch-a", 1200, 1600, "First pencil sketch", "Pencil sketch of a hand-shaped mouse seen from the side."),
      M("sketch-b", 1200, 1600, "Second pencil sketch", "Pencil sketch of the hand-shaped mouse with a thumb button."),
      M("sketch-mouse", 1200, 900, "Sketching how the hand sits", "Pencil sketch of a computer mouse above a mouse cable."),
    ],
  },
  {
    key: "drawing",
    title: "2. Drawing",
    blurb:
      "Clean outline and shading, with a button pad for each fingertip and a thumb button on the side.",
    photos: [
      M("sketch-c", 1200, 1600, "Shaded drawing", "Shaded pencil drawing of the hand-shaped mouse with four finger pads."),
      M("marker", 1200, 1600, "Marker drawing", "Marker drawing of the mouse in grey and black on an orange background."),
      M("board", 1200, 1600, "Concept board", "Marker concept board showing the mouse design on a mouse pad."),
    ],
  },
  {
    key: "mvp",
    title: "3. First MVP",
    blurb:
      "A clay model pressed to the shape of my own hand, to check the grip before painting it.",
    photos: [
      M("clay-top", 1200, 2597, "Clay model, from above", "Cream clay model of a hand-shaped mouse on white paper."),
      M("clay-side", 1200, 554, "Clay model, from the side", "Side view of the clay mouse model on a table."),
    ],
  },
  {
    key: "final",
    title: "4. Final model",
    blurb:
      "The finished model in colour, with my hand on it. Four fingertip pads, a thumb button and a small extra button.",
    photos: [
      M("final-top", 1200, 1650, "Finished model", "Grey and orange finished mouse model with a blue thumb button."),
      M("hand", 1200, 900, "My hand on the model", "A hand resting on the finished grey and orange mouse model."),
      M("hand2", 1200, 902, "Fingers on the pads", "A hand with fingertips on the red finger pads of the model."),
    ],
  },
];
