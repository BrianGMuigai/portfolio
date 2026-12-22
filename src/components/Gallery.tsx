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
      "A backend for hospital operations (patients, appointments, admissions, pharmacy, laboratory, billing, insurance and staff) on a 52-table PostgreSQL schema, designed and built end to end as an individual project.",
      "The service layer is Spring Boot with explicit transaction boundaries, validation at the API boundary, one consistent error contract, and stateless JWT authentication with permission-based access control. Concurrency-sensitive operations such as booking and payments are protected with partial unique indexes and row-level locking.",
      "Schema changes ship as forward-only Flyway migrations, and GitHub Actions rebuilds the database from zero on a real PostgreSQL instance and runs the tests on every push.",
    ],
    note: "The demo runs on free hosting tiers, so the first request may take up to a minute to wake the service.",
    galleryTitle: "The schema and the running system",
    gallery: [
      {
        id: "overview",
        label: "Schema",
        src: "/docs/architecture/full.jpg",
        width: 2400,
        height: 1000,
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
        title: "Concurrency control on booking and billing",
        body: "Double-bookings and invoice overpayments are prevented under concurrent requests with partial unique indexes and pessimistic row-level locking (SELECT ... FOR UPDATE) inside explicit transaction boundaries. The index is the backstop, and the lock covers rules too complex for one.",
      },
      {
        title: "Scheduling is a state machine",
        body: "Appointment statuses are keyed rows with defined transitions, not mutable boolean flags. When a doctor's availability changes, affected bookings are flagged, and reschedules run as atomic cancel-and-replace transactions so the audit history is preserved.",
      },
      {
        title: "Permission-based access control",
        body: "Roles, permissions and their links are tables, and each staff role assignment carries ValidFrom, ValidTo and AssignedBy, so access can expire and be traced. Permissions travel in stateless JWT claims.",
      },
      {
        title: "One error contract",
        body: "Input is validated at the boundary, services throw meaningful exceptions, and one exception hierarchy is mapped to a single response shape, so clients never see ad-hoc errors or stack traces.",
      },
      {
        title: "Rules live where they can be guaranteed",
        body: "Single-row invariants are enforced by the database. Rules that span rows or modules are enforced in the service layer inside a transaction. Controllers validate and map, services own the transaction, repositories handle persistence.",
      },
      {
        title: "Migrations are forward-only and verified",
        body: "20 Flyway migrations, never edited once applied. CI rebuilds an empty PostgreSQL through all of them on every push, which proves any environment can be recreated from scratch.",
      },
      {
        title: "Statuses are lookup tables",
        body: "Appointment, bed, ward and prescription states are keyed rows, not free text, so the database rejects states that don't exist.",
      },
      {
        title: "Everything traces back to its source",
        body: "Invoice items point at the service, drug or lab test they charge for, drug stock carries batch numbers and expiry dates, and an audit log records the action, table, record, old and new values, and who made the change.",
      },
    ],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

export const featuredProjects = (limit = 4) =>
  projects.filter((p) => p.featured).slice(0, limit);

export const allTags = () => Array.from(new Set(projects.flatMap((p) => p.tags))).sort();
