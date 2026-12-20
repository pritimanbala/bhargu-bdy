export type Memory = {
  color: string // tailwind-free hex, used for text/borders
  tint: string // bg gradient tint
  heading: string
  big: string
  caption: string
  highlight: string
  images: string[]
  link?: string
  slideshow?: boolean
}

export const memories: Record<string, Memory> = {
  page4: {
    color: "#38bdf8",
    tint: "rgba(8,47,73,0.5)",
    heading: "Mirror, mirror on the wall",
    big: "mirror selfies",
    caption: "Every mirror we found, we took a selfie, and our hot times in narmada and cauvery 🥵. Baby never misses a ",
    highlight: "good mirror",
    images: ["mirror1", "mirror3", "mirror2"],
  },
  page5: {
    color: "#fb923c",
    tint: "rgba(67,20,7,0.5)",
    heading: "Festival Baby",
    big: "rakhi, puja & more",
    caption: "Rakhi, Durga puja, dressed up and showing up. Baby looks best in ",
    highlight: "festival mode",
    images: ["rakhi", "puja", "redkiss", "redhug"],
  },
  page6: {
    color: "#facc15",
    tint: "rgba(66,32,6,0.5)",
    heading: "Baby the witch",
    big: "Hogwarts",
    caption: "Wands out, scarf on, saree and all, and i always like your ethnic look. 10 points to ",
    highlight: "Gryffindor",
    images: ["hp1", "hp2"],
  },
  page7: {
    color: "#2dd4bf",
    tint: "rgba(4,47,46,0.5)",
    heading: "Baby outside library for walk",
    big: "decade tee",
    caption: "Pink clips, a tree-lined walk and a pose with zero shame. ",
    highlight: "Main character",
    images: ["decade1", "decade2"],
  },
  page8: {
    color: "#f87171",
    tint: "rgba(69,10,10,0.5)",
    heading: "Looking good, Baby",
    big: "dressed up",
    caption: "Red dress, black dress, every angle, my sexy baby. You look ",
    highlight: "amazing",
    images: ["redback", "redside", "blackdress"],
  },
  page9: {
    color: "#c084fc",
    tint: "rgba(59,7,100,0.5)",
    heading: "Baby has many moods",
    big: "all of them",
    caption: "Cool, cosy, grumpy and a little devil. We love every ",
    highlight: "version of you",
    images: ["sunglasses", "green", "pout", "beach"],
  },
  page11: {
    color: "#60a5fa",
    tint: "rgba(23,37,84,0.5)",
    heading: "Team WMO",
    big: "the WMO gang",
    caption: "From ESummit to Wonderla to the dinner table after, this is the team Baby belongs to. Best ",
    highlight: "teammates",
    images: ["esummit", "wonderla", "dinner"],
  },
  page12: {
    color: "#f472b6",
    tint: "rgba(80,7,36,0.5)",
    heading: "Baby, then and now",
    big: "same smile",
    caption: "From the pool as a tiny splash-maker to a trial-room kurta check, the smile never changed. Still the same ",
    highlight: "Baby",
    images: ["childhood", "closeup", "side", "kurta"],
  },
  page10: {
    color: "#4ade80",
    tint: "rgba(5,46,22,0.5)",
    heading: "Us, wherever we go",
    big: "always together",
    caption: "Malls, airports and everything in between. Your friends are waiting, tap on the link now, it's already late. ",
    highlight: "Join now",
    images: ["mall", "mallcouple", "airport", "dark"],
    link: "https://meet.google.com/syy-fzpj-ieu",
  },
}

export const order = ["page4", "page5", "page6", "page7", "page8", "page9", "page11", "page12", "page10"]
