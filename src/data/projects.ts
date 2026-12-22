/**
 * Every project on the site lives in this file.
 *
 * To add one: copy an object in `projects`, change the fields, and save.
 * It will appear on the home page (if `featured`), on /projects, and get
 * its own page at /projects/<slug>. Nothing else needs to change.
 */

export interface GalleryItem {
  id: string;
  label: string;
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  /** Optional chips listed under the image, e.g. table names. */
  items?: string[];
  /** Optional minimum display width in px. Use it for big diagrams that must stay legible; the panel scrolls sideways on small screens. */
  minWidth?: number;
}

export interface Project {
  slug: string;
  title: string;
  /** One or two sentences, shown on cards. */
  summary: string;
  status: string;
  year: string;
  /** Short labels, used for the filter on /projects. */
  tags: string[];
  featured: boolean;
  repo?: string;
  live?: string;
  /** Image shown on the card. */
  cover?: { src: string; width: number; height: number; alt: string };
  overview: string[];
  highlightsTitle: string;
  highlights: { title: string; body: string }[];
  galleryTitle?: string;
  gallery?: GalleryItem[];
  /** Shown as a note at the end of the overview. */
  note?: string;
}

export const projects: Project[] = [
  {
    slug: "hospital-management-system",
    title: "Hospital Management System",
    summary:
      "A Spring Boot backend for hospital operations, with concurrency-safe booking and billing on a 52-table PostgreSQL schema.",
    status: "Completed",
    year: "2026",
    tags: ["Java", "Spring Boot", "PostgreSQL", "Data modelling"],
    featured: true,
    repo: "https://github.com/brian-labs/Hospital-System",
    live: "https://hospitalsystems.vercel.app",
    cover: {
      src: "/docs/screenshots/dashboard.png",
      width: 1600,
      height: 900,
      alt: "Dashboard of the deployed hospital system",
    },
    overview: [
      "A hospital operations system I designed and built as an individual project: a Spring Boot API on a 52-table PostgreSQL schema, with a Next.js web app for staff.",
      "It handles patients, appointments, visit notes, billing, staff schedules and permission-based access. Pharmacy, laboratory, inpatient care and payroll are modelled in the schema but have no API or screens yet.",
    ],
    note: "To try the demo, sign in as reception with the password Demo123!. It runs on free hosting tiers, so the first request may take up to a minute to wake the service.",
    galleryTitle: "The schema and the running system",
    gallery: [
      {
        id: "overview",
        label: "Schema",
        src: "/docs/architecture/full.jpg",
        width: 4800,
        height: 2550,
        alt: "Entity relationship diagram of the whole 52-table hospital schema",
        minWidth: 900,
        caption: "The whole schema on one canvas. Open it full size to zoom.",
      },
      {
        id: "dashboard",
        label: "Dashboard",
        src: "/docs/screenshots/dashboard.png",
        width: 1600,
        height: 900,
        alt: "Dashboard of the deployed hospital system",
        caption: "The staff dashboard of the deployed system.",
      },
      {
        id: "agenda",
        label: "Weekly agenda",
        src: "/docs/screenshots/agenda-week.png",
        width: 1600,
        height: 900,
        alt: "Weekly agenda view of appointments",
        caption:
          "Appointments laid out by week. Booking is guarded against double-booking at the database and service layers.",
      },
      {
        id: "hours",
        label: "Schedule hours",
        src: "/docs/screenshots/schedule-hours.png",
        width: 1600,
        height: 900,
        alt: "Screen for setting a doctor's schedule hours",
        caption:
          "Where a doctor's availability is set. Changing it flags the bookings it affects.",
      },
      {
        id: "reschedule",
        label: "Reschedule queue",
        src: "/docs/screenshots/reschedule-queue.png",
        width: 1600,
        height: 900,
        alt: "Queue of bookings that need rescheduling",
        caption:
          "Affected bookings are flagged here, and each reschedule runs as an atomic cancel-and-replace so the history is kept.",
      },
    ],
    highlightsTitle: "Design decisions",
    highlights: [
      {
        title: "No double-booking, no overpayment",
        body: "Two users can act on the same slot or invoice at once. Partial unique indexes reject a second booking for a slot. Payments lock the invoice row, so concurrent requests can't both spend the same balance.",
      },
      {
        title: "Rescheduling keeps history",
        body: "When a doctor becomes unavailable, affected bookings are flagged. Rescheduling cancels the old appointment and creates its replacement in one transaction, so nothing is lost or left half-moved.",
      },
      {
        title: "Stateless auth, with a trade-off",
        body: "Permissions travel in JWT claims, avoiding a permission lookup on each request. The cost is that a revoked permission can stay active until the token expires, up to 60 minutes.",
      },
      {
        title: "Rules live where they can be enforced",
        body: "The database guards what constraints and indexes can express. Services handle rules spanning several rows, inside a transaction.",
      },
      {
        title: "Predictable failures",
        body: "Input is validated at the API boundary and every failure goes through one exception hierarchy. Clients get a single response shape, never a stack trace.",
      },
      {
        title: "Reproducible schema",
        body: "Schema changes ship as forward-only Flyway migrations. CI applies all of them to an empty PostgreSQL database on every push.",
      },
    ],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

export const featuredProjects = (limit = 4) =>
  projects.filter((p) => p.featured).slice(0, limit);

export const allTags = () => Array.from(new Set(projects.flatMap((p) => p.tags))).sort();
