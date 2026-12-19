/**
 * Details only the AI Assistant knows. They are never shown on the website.
 *
 * Only the Worker (/worker) imports this file. Never import it from the website's code:
 * anything the site imports ends up in its public JavaScript, readable by anyone.
 *
 * Good things to put here: availability, working hours (with times in your clients' time zones
 * written out; models get time-zone maths wrong), response time, the kinds of projects you take,
 * pricing, payment methods, and what you're learning. Leave out anything you wouldn't say to a stranger.
 *
 * After editing, run `npm run deploy` in /worker. The website doesn't need a rebuild.
 * The text below is a sample for a fictional person: replace it with your own.
 */
import { email } from "./socials";

/** Plain text the model reads as part of what it knows. */
export const privateNotes = `# Contact and work details (assistant only)
Main contact email: ${email ?? "the contact page on the website"}. Always give this one first.

Availability: open to freelance and contract work.
Response time: usually replies within a day.

Working hours: 9 AM to 5 PM Lisbon time (WET, UTC+0 in winter; WEST, UTC+1 in summer).
The same hours in other time zones:
- Central Europe: 10 AM to 6 PM.
- US East: 4 AM to 12 PM in winter, 4 AM to 12 PM in summer. Mornings overlap with a US East Coast working day.

Projects they take on: MVPs, dashboards, API integrations, and fixing bugs in existing apps.

Pricing: depends on scope. For a quote, visitors should email the main contact address.`;

/** Rules added to the assistant's general ones, for topics specific to you. */
export const extraRules = ["On pricing, never promise a fixed price, discount or deadline."];
