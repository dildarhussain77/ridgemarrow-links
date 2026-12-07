/*
 * ============================================================
 *  RIDGEMARROW LINK PAGE - SETTINGS
 *  Sab kuch jo aap badalna chahein, sirf isi file mein hai.
 *  HTML / CSS / app.js ko chherne ki zaroorat nahi.
 * ============================================================
 *  - enabled: true  -> button khulega
 *  - enabled: false -> "Coming soon" dikhega, click nahi hoga
 */
window.SITE = Object.freeze({
  brand: {
    name: "Ridgemarrow",
    tagline: "Smart Software. Smarter Business.",
    year: 2026
  },

  /* ---------- Contact channels ---------- */
  channels: {
    whatsapp: {
      enabled: true,
      number: "923003887918", // country code + number, bina + ya space ke
      message: "Hi Ridgemarrow! I'd like to discuss a project."
    },
    email: {
      enabled: true,
      // address: "dildarhussain876543@gmail.com",
      address: "ridgemarrow@gmail.com",
      subject: "Project Inquiry"
    },
    facebook: {
      enabled: true,
      url: "https://www.facebook.com/ridgemarrow",
      sub: "Follow our page"
    },
    instagram: {
      enabled: true,
      url: "https://www.instagram.com/ridgemarrow_/",
      sub: "@ridgemarrow_"
    },
    website: {
      enabled: false, // touch k waqt enable karna: true
      url: "https://ridgemarrow.com",
      sub: "Coming soon"
    },
    linkedin: {
      enabled: false, // touch k waqt enable karna: true
      url: "",
      sub: "Coming soon"
    }
  },

  /* ---------- Live projects (Live Projects tab) ----------
   * Naya project add karne k liye bas ek line copy karein:
   * { name, text, url (https), tag } */
  projects: [
    { name: "Hisabbay", text: "Live web app built by Ridgemarrow", url: "https://hisabbay.pages.dev/", tag: "Web App" }
  ],

  /* ---------- Typing effect ---------- */
  typing: [
    "Websites that convert",
    "AI that works for you",
    "Automation that saves time",
    "Apps your customers love"
  ],

  /* ---------- Stats (value => counter, text => fixed word) ---------- */
  stats: [
    { value: 20, suffix: "+", label: "Projects Done" },
    { text: "Free", label: "Consultation" },
    { value: 100, suffix: "%", label: "Custom Built" }
  ],

  /* ---------- Services ---------- */
  services: [
    { icon: "💻", title: "Web Development", text: "Fast, modern websites & web apps" },
    { icon: "📱", title: "Mobile Apps", text: "iOS & Android apps for your business" },
    { icon: "🤖", title: "AI Solutions", text: "Chatbots, AI agents & smart tools" },
    { icon: "⚙️", title: "Automation", text: "Save hours with automated workflows" }
  ],

  /* ---------- Process ---------- */
  steps: [
    { title: "Free consultation", text: "Tell us your idea, we listen." },
    { title: "Plan & quote", text: "Clear scope, timeline and price." },
    { title: "Build & review", text: "Regular updates, your feedback." },
    { title: "Launch & support", text: "Go live with ongoing support." }
  ],

  /* ---------- "Start your project" chips ---------- */
  projectTypes: ["Website", "Mobile App", "AI Chatbot", "Automation", "Custom Software"]
});
