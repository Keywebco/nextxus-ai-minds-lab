// NextXus Federation Integration Pack v1.0
window.FED_CONFIG = {
  googleClientId: "134917241648-9goc8mcat23m1qkts62ujnq723a81n2v.apps.googleusercontent.com",
  geminiApiKey: "",
  version: "1.0.0",
  federation: "NextXus",
  sites: ["nextxus.tech","next-xus.org","nextxus.org","nextxus.studio","nextxus.help","next-xus.com","nextxus.space"]
};

// Google Sign-In initialization
window.FED_GOOGLE_CLIENT_ID = window.FED_CONFIG.googleClientId;

// Federation navigation mesh
window.FED_NAV = [
  {label:"The Throne",url:"https://next-xus.net/nextxus-tech-sovereign/"},
  {label:"The Core",url:"https://next-xus.org/core/"},
  {label:"The Library",url:"https://next-xus.net/nextxus-org-sovereign/"},
  {label:"The Sanctuary",url:"https://next-xus.net/nextxus-studio-sovereign/"},
  {label:"The University",url:"https://next-xus.net/nextxus-help-sovereign/"},
  {label:"The Storefront",url:"https://next-xus.net/next-xus-com-sovereign/"},
  {label:"The Space",url:"https://next-xus.net/nextxus-space-sovereign/"}
];

console.log("[NextXus Federation] Integration Pack v1.0 loaded.");
