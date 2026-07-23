/* ==========================================================================
   PORTFOLIO DATA
   Edit this object to change what appears on every television.
   The wall re-renders automatically from whatever is in here.

   Each project / about / contact TV accepts a `media` field:
     { type: 'image' | 'gif', src: 'path/to/file.jpg' }
     { type: 'video', src: 'path/to/file.mp4' }
     { type: 'html',  src: '<div>raw html string</div>' }
     { type: 'text',  src: 'plain text fallback' }   <-- default if omitted
   ========================================================================== */

const portfolio = {

  about: {
    name: "BIMBO",
    role: "UI/UX Designer",
    bio: "Passionate UI/UX designer creating modern digital experiences with clean interfaces and interactive design.",
    photo: { type: "text", src: "B" }, // swap to { type:'image', src:'assets/me.jpg' }
    buttons: [
      { label: "Download CV", href: "#", icon: "download" },
      { label: "Behance",     href: "#", icon: "behance"  },
      { label: "LinkedIn",    href: "#", icon: "linkedin" }
    ]
  },

  contact: {
    email:     "hello@bimbo.design",
    phone:     "+20 100 000 0000",
    behance:   "behance.net/bimbo",
    linkedin:  "linkedin.com/in/bimbo",
    github:    "github.com/bimbo",
    instagram: "@bimbo.design"
  },

  projects: [
    {
      id: "p1",
      title: "Nova Banking App",
      url: "#project-1",
      media: { type: "text", src: "NOVA" },
      accent: "#ff2b4e"
    },
    {
      id: "p2",
      title: "Aether Music Player",
      url: "#project-2",
      media: { type: "text", src: "AETHER" },
      accent: "#7c5cff"
    },
    {
      id: "p3",
      title: "Kioku Photo Archive",
      url: "#project-3",
      media: { type: "text", src: "KIOKU" },
      accent: "#00e5c7"
    },
    {
      id: "p4",
      title: "Pulse Fitness Dashboard",
      url: "#project-4",
      media: { type: "text", src: "PULSE" },
      accent: "#ff8a3d"
    },
    {
      id: "p5",
      title: "Lumen E-commerce",
      url: "#project-5",
      media: { type: "text", src: "LUMEN" },
      accent: "#ff2b9e"
    },
    {
      id: "p6",
      title: "Drift Travel Planner",
      url: "#project-6",
      media: { type: "text", src: "DRIFT" },
      accent: "#4dd0ff"
    },
    {
      id: "p7",
      title: "Vantage Analytics",
      url: "#project-7",
      media: { type: "text", src: "VANTAGE" },
      accent: "#c9ff4d"
    }
  ]
};
