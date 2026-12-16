export const galleryEvents = [
  {
    slug: "mesa-induction",
    title: "MESA INDUCTION",
  },
  {
    slug: "teachers-day",
    title: "TEACHER'S DAY",
  },
  {
    slug: "galaxia",
    title: "GALAXIA",
  },
  {
    slug: "ganpati-workshop",
    title: "GANPATI WORKSHOP",
  },
] as const;

export type GalleryEventSlug =
  (typeof galleryEvents)[number]["slug"];

export type GalleryImage = {
  src: string;
  title: string;
  eventSlug: GalleryEventSlug;
  eventTitle: string;
};

export const galleryImages: GalleryImage[] = [
  {
    title: "MESA Induction 01",
    src: "https://res.cloudinary.com/dejkj4mzq/image/upload/c_limit,w_800,f_auto,q_auto/v1797430561/ind2.jpg",
    eventSlug: "mesa-induction",
    eventTitle: "MESA INDUCTION",
  },
  {
    title: "MESA Induction 02",
    src: "https://res.cloudinary.com/dejkj4mzq/image/upload/c_limit,w_800,f_auto,q_auto/v1797430561/ind1.jpg",
    eventSlug: "mesa-induction",
    eventTitle: "MESA INDUCTION",
  },
  {
    title: "MESA Induction 03",
    src: "https://res.cloudinary.com/dejkj4mzq/image/upload/c_limit,w_800,f_auto,q_auto/v1797430560/ind3.jpg",
    eventSlug: "mesa-induction",
    eventTitle: "MESA INDUCTION",
  },
  {
    title: "Ganpati Workshop 01",
    src: "https://res.cloudinary.com/dejkj4mzq/image/upload/c_limit,w_800,f_auto,q_auto/v1797431084/gw3.jpg",
    eventSlug: "ganpati-workshop",
    eventTitle: "GANPATI WORKSHOP",
  },
  {
    title: "Ganpati Workshop 02",
    src: "https://res.cloudinary.com/dejkj4mzq/image/upload/c_limit,w_800,f_auto,q_auto/v1797431081/gw4.jpg",
    eventSlug: "ganpati-workshop",
    eventTitle: "GANPATI WORKSHOP",
  },
  {
    title: "Ganpati Workshop 03",
    src: "https://res.cloudinary.com/dejkj4mzq/image/upload/c_limit,w_800,f_auto,q_auto/v1797431074/GW1.jpg",
    eventSlug: "ganpati-workshop",
    eventTitle: "GANPATI WORKSHOP",
  },
  {
    title: "Ganpati Workshop 04",
    src: "https://res.cloudinary.com/dejkj4mzq/image/upload/c_limit,w_800,f_auto,q_auto/v1797431073/gw2.jpg",
    eventSlug: "ganpati-workshop",
    eventTitle: "GANPATI WORKSHOP",
  },
  {
    title: "Ganpati Workshop 05",
    src: "https://res.cloudinary.com/dejkj4mzq/image/upload/c_limit,w_800,f_auto,q_auto/v1797431071/gww6.jpg",
    eventSlug: "ganpati-workshop",
    eventTitle: "GANPATI WORKSHOP",
  },
  {
    title: "Ganpati Workshop 06",
    src: "https://res.cloudinary.com/dejkj4mzq/image/upload/c_limit,w_800,f_auto,q_auto/v1797431070/gw5.jpg",
    eventSlug: "ganpati-workshop",
    eventTitle: "GANPATI WORKSHOP",
  },
  {
    title: "Ganpati Workshop 07",
    src: "https://res.cloudinary.com/dejkj4mzq/image/upload/c_limit,w_800,f_auto,q_auto/v1797431444/gw7.jpg",
    eventSlug: "ganpati-workshop",
    eventTitle: "GANPATI WORKSHOP",
  },
  {
    title: "Teacher's Day 01",
    src: "https://res.cloudinary.com/dejkj4mzq/image/upload/c_limit,w_800,f_auto,q_auto/v1797431742/td6.jpg",
    eventSlug: "teachers-day",
    eventTitle: "TEACHER'S DAY",
  },
  {
    title: "Teacher's Day 02",
    src: "https://res.cloudinary.com/dejkj4mzq/image/upload/c_limit,w_800,f_auto,q_auto/v1797431737/td5.jpg",
    eventSlug: "teachers-day",
    eventTitle: "TEACHER'S DAY",
  },
  {
    title: "Teacher's Day 03",
    src: "https://res.cloudinary.com/dejkj4mzq/image/upload/c_limit,w_800,f_auto,q_auto/v1797431737/td7.jpg",
    eventSlug: "teachers-day",
    eventTitle: "TEACHER'S DAY",
  },
  {
    title: "Teacher's Day 04",
    src: "https://res.cloudinary.com/dejkj4mzq/image/upload/c_limit,w_800,f_auto,q_auto/v1797431441/td2.jpg",
    eventSlug: "teachers-day",
    eventTitle: "TEACHER'S DAY",
  },
  {
    title: "Teacher's Day 05",
    src: "https://res.cloudinary.com/dejkj4mzq/image/upload/c_limit,w_800,f_auto,q_auto/v1797431440/TD1.jpg",
    eventSlug: "teachers-day",
    eventTitle: "TEACHER'S DAY",
  },
  {
    title: "Teacher's Day 06",
    src: "https://res.cloudinary.com/dejkj4mzq/image/upload/c_limit,w_800,f_auto,q_auto/v1797431440/td3.jpg",
    eventSlug: "teachers-day",
    eventTitle: "TEACHER'S DAY",
  },
  {
    title: "Teacher's Day 07",
    src: "https://res.cloudinary.com/dejkj4mzq/image/upload/c_limit,w_800,f_auto,q_auto/v1797431440/td4.jpg",
    eventSlug: "teachers-day",
    eventTitle: "TEACHER'S DAY",
  },
  {
    title: "Galaxia 01",
    src: "https://res.cloudinary.com/dejkj4mzq/image/upload/c_limit,w_800,f_auto,q_auto/v1797432238/3.heic",
    eventSlug: "galaxia",
    eventTitle: "GALAXIA",
  },
  {
    title: "Galaxia 02",
    src: "https://res.cloudinary.com/dejkj4mzq/image/upload/c_limit,w_800,f_auto,q_auto/v1797432236/2.heic",
    eventSlug: "galaxia",
    eventTitle: "GALAXIA",
  },
  {
    title: "Galaxia 03",
    src: "https://res.cloudinary.com/dejkj4mzq/image/upload/c_limit,w_800,f_auto,q_auto/v1797432232/10.jpg",
    eventSlug: "galaxia",
    eventTitle: "GALAXIA",
  },
  {
    title: "Galaxia 04",
    src: "https://res.cloudinary.com/dejkj4mzq/image/upload/c_limit,w_800,f_auto,q_auto/v1797432231/9.jpg",
    eventSlug: "galaxia",
    eventTitle: "GALAXIA",
  },
  {
    title: "Galaxia 05",
    src: "https://res.cloudinary.com/dejkj4mzq/image/upload/c_limit,w_800,f_auto,q_auto/v1797432230/1.jpg",
    eventSlug: "galaxia",
    eventTitle: "GALAXIA",
  },
  {
    title: "Galaxia 06",
    src: "https://res.cloudinary.com/dejkj4mzq/image/upload/c_limit,w_800,f_auto,q_auto/v1797432230/8.jpg",
    eventSlug: "galaxia",
    eventTitle: "GALAXIA",
  },
  {
    title: "Galaxia 07",
    src: "https://res.cloudinary.com/dejkj4mzq/image/upload/c_limit,w_800,f_auto,q_auto/v1797432230/7.jpg",
    eventSlug: "galaxia",
    eventTitle: "GALAXIA",
  },
  {
    title: "Galaxia 08",
    src: "https://res.cloudinary.com/dejkj4mzq/image/upload/c_limit,w_800,f_auto,q_auto/v1797432229/6.jpg",
    eventSlug: "galaxia",
    eventTitle: "GALAXIA",
  },
  {
    title: "Galaxia 09",
    src: "https://res.cloudinary.com/dejkj4mzq/image/upload/c_limit,w_800,f_auto,q_auto/v1797432229/4.jpg",
    eventSlug: "galaxia",
    eventTitle: "GALAXIA",
  },
  {
    title: "Galaxia 10",
    src: "https://res.cloudinary.com/dejkj4mzq/image/upload/c_limit,w_800,f_auto,q_auto/v1797432229/5.jpg",
    eventSlug: "galaxia",
    eventTitle: "GALAXIA",
  },
];
