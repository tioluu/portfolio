// What can be edited in /admin. The forms and the checks before saving both
// come from here.

export const pages = {
  about: { name: "About", page: "ABOUT", path: "/" },
  work: { name: "Work", page: "WORK", path: "/work" },
  "off-the-clock": {
    name: "Off the clock",
    page: "OFF_THE_CLOCK",
    path: "/off-the-clock",
  },
  footer: { name: "Footer", path: "/" },
};

export const texts = {
  about: {
    "about.status": { name: "Status" },
    "about.headline": { name: "Headline" },
    "about.intro": { name: "Intro", multiline: true },
  },
  "off-the-clock": {
    "off.headline": { name: "Headline" },
    "off.intro": { name: "Intro", multiline: true },
  },
  footer: {
    "contact.github": { name: "GitHub link", type: "url" },
    "contact.linkedin": { name: "LinkedIn link", type: "url" },
    "contact.twitter": { name: "Twitter link", type: "url" },
    "contact.email": { name: "Email", type: "email" },
  },
};

export const sectionFields = {
  title: { name: "Section title" },
  body: { name: "Text under the title", optional: true, multiline: true },
  footnote: { name: "Small text at the end", optional: true, multiline: true },
};

export const entryFields = {
  label: { name: "Label", hint: "small text on the left, such as a date" },
  title: { name: "Title", optional: true },
  place: { name: "Place", hint: "shown after the title", optional: true },
  href: { name: "Link", type: "url", optional: true },
  text: { name: "Text", optional: true, multiline: true },
  notes: { name: "Bullet points", hint: "one per line", optional: true, list: true },
  stack: { name: "Tools", hint: "one line each", optional: true, list: true },
};
