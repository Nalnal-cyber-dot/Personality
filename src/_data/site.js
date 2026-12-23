// Edit your profile and contact details here.
module.exports = {
  name: "Bonal",
  role: "Developer and Linux enthusiast",
  description: "Portfolio and technical journal of Bonal, developer and Linux enthusiast.",
  lang: "en",
  github: "https://github.com/Nalnal-cyber-dot",
  linkedin: "https://www.linkedin.com/in/chheun-bonnal-610957456/", // paste your profile URL, or leave empty
  email: "bunnal210525@gmail.com",    // your public email, or leave empty
  photo: "",    // e.g. "/assets/img/me.jpg"
  url: process.env.SITE_URL || "", // set automatically by the deploy workflow
  nav: [
    { label: "Home", url: "/" }, { label: "About", url: "/about/" },
    { label: "Projects", url: "/projects/" }, { label: "Skills", url: "/skills/" },
    { label: "Blog", url: "/blog/" }, { label: "Contact", url: "/contact/" },
  ],
  categories: ["Linux", "Linux Server", "Windows Server", "Networking", "Programming", "Web Development", "AI Tools"],
};
