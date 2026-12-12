/* =========================================================
   squad.js · all the content for the eleven players
   x = how far up the pitch (0 = my goal, 100 = their goal)
   y = how far across it (0 = top touchline, 100 = bottom)
   star: true marks the four Communications Lab projects,
   which also get a full match report (see reports.js)
   ========================================================= */

const squad = [
  {
    number: 1, name: "Abdulla", position: "Goalkeeper · Captain",
    x: 7, y: 50, keeper: true,
    text: "That's me. Second-year Computer Science at NYU Abu Dhabi. I keep the team together, so the rest of my story is in the dressing room.",
    stats: ["CS · Second year", "Football", "Film", "Tech"],
    goTo: "#dressing-room", linkText: "Into the dressing room →"
  },

  // defenders: the first weeks, where I learned the basics
  {
    number: 2, name: "30-Min Film", position: "Defender · Week 1",
    x: 24, y: 20,
    text: "Day one: a team of three, 30 minutes, one phone. We shot and edited a 90-second film from scratch. It became the film my first website premiered.",
    stats: ["Shot on a phone", "15 min shoot", "15 min edit"]
  },
  {
    number: 3, name: "Wireframes", position: "Defender · Week 1",
    x: 24, y: 50,
    text: "Two low-fidelity wireframes in Figma for the film's website. Boxes and arrows before any code, so I knew where everything would go.",
    stats: ["Figma", "2 versions", "Lo-fi"]
  },
  {
    number: 4, name: "First Page", position: "Defender · Week 2",
    x: 24, y: 80,
    text: "My first real web page: plain HTML and some CSS, published on GitHub Pages. Nothing fancy, but everything after this is built on it.",
    stats: ["HTML", "CSS", "GitHub Pages"],
    link: "https://aaa10489.github.io/Assignment-2b/", linkText: "See the first page →"
  },

  // midfield: the skills that connected everything
  {
    number: 5, name: "Storyboard", position: "Midfielder · Week 4",
    x: 46, y: 20,
    text: "After reading Scott McCloud's Understanding Comics, I sketched my first storyboard: the key moments of a comic, panel by panel.",
    stats: ["Understanding Comics", "Sketching", "Panels"]
  },
  {
    number: 6, name: "Recordings", position: "Midfielder · Week 7",
    x: 46, y: 50,
    text: "Going out with a recorder and collecting real sounds, then cleaning them up in Audacity. This is where the desert sound journey started.",
    stats: ["Field recording", "Audacity", "Noise reduction"]
  },
  {
    number: 8, name: "Camera Intro", position: "Midfielder · Week 9",
    x: 46, y: 80,
    text: "Our team's first clip on the Blackmagic camera: a 30–60 second introduction where we tested framing, focus, exposure and audio.",
    stats: ["Blackmagic camera", "1080p", "Group"]
  },

  // forwards: the four Communications Lab projects
  {
    number: 7, name: "Lucid Dreaming", position: "Forward · Project 1 · Website",
    x: 67, y: 13, star: true, slug: "lucid",
    crest: "assets/logos/lucid.svg", shot: "assets/projects/lucid.jpg",
    text: "The online premiere for our 30-minute film. Two girls walk in, but something doesn't feel right. The page plays with that unease: a starry night sky, a sneak peek, and a warning you're told not to open (you will).",
    stats: ["Solo", "HTML · CSS · JS", "Film embed", "Sep 2026"],
    link: "https://aaa10489.github.io/Project1-LucidDreaming-AbdullaAlzaabi/", linkText: "Watch the premiere →",
    report: {
      tag: "Match 1 · Website",
      caption: "The landing page: night sky, blue title, one button.",
      score: "Full time: 1 film · 1 premiere · 0 sleep",
      quote: "Two girls walk in. But something doesn't feel right.",
      facts: [
        ["Kick-off", "23 September 2026"],
        ["Medium", "A web page for a film"],
        ["Squad", "Solo"],
        ["Tools", "HTML, CSS, JavaScript, GitHub Pages"],
        ["Key move", "A warning that begs you not to open it"]
      ]
    }
  },
  {
    number: 9, name: "Out of Bounds", position: "Forward · Project 2 · Comic",
    x: 85, y: 37, star: true, slug: "comic",
    crest: "assets/logos/comic.svg", shot: "assets/projects/comic.jpg",
    text: "A six-panel web comic. It starts in a normal library, until a book falls, the characters climb out and discover a world with depth. You scroll, follow the book and move your mouse to reveal the other side.",
    stats: ["With Sabrina & Sarah", "Original photos", "Interactive panels", "Oct 2026"],
    link: "https://xm2494.github.io/Project-2/", linkText: "Read the comic →",
    report: {
      tag: "Match 2 · Comic",
      caption: "The library shelf, right before the book falls.",
      score: "Full time: 6 panels · 1 falling book · 1 new world",
      quote: "Our whole world was only in there...",
      facts: [
        ["Kick-off", "12 October 2026"],
        ["Medium", "Interactive web comic"],
        ["Squad", "Abdulla, Sabrina, Sarah"],
        ["Tools", "Photography, Photoshop, HTML, CSS, JavaScript"],
        ["Key move", "Move the mouse to see the other side"]
      ]
    }
  },
  {
    number: 10, name: "Lost in the Desert", position: "Forward · Project 3 · Sound",
    x: 78, y: 63, star: true, slug: "desert",
    crest: "assets/logos/desert.svg", shot: "assets/projects/desert.jpg",
    text: "A sound journey through the desert at night. We recorded our own sounds, then edited, layered and mixed them into a 2–3 minute story that lives on its own web page. Press start and listen.",
    stats: ["With Aljazei & Moza", "Field recordings", "Web audio", "Nov 2026"],
    link: "https://aaa10489.github.io/Project-3/", linkText: "Listen →",
    report: {
      tag: "Match 3 · Sound",
      caption: "The start screen. Everything after this is sound.",
      score: "Full time: 2–3 minutes · 1 night · 0 maps",
      quote: "Lost in the Desert. Press start.",
      facts: [
        ["Kick-off", "4 November 2026"],
        ["Medium", "Sound piece on an interactive page"],
        ["Squad", "Abdulla, Aljazei, Moza"],
        ["Tools", "Field recorder, Audacity, HTML, CSS, JavaScript"],
        ["Key move", "Original desert recordings, layered and mixed"]
      ]
    }
  },
  {
    number: 11, name: "No Way Out", position: "Forward · Project 4 · Video",
    x: 67, y: 87, star: true, slug: "nowayout",
    crest: "assets/logos/nowayout.svg", shot: "assets/projects/nowayout.jpg",
    text: "An interactive film where your choices change Abdulla's story. Shot on the Blackmagic camera, edited by our team, and played through a web page that hands the viewer the decisions.",
    stats: ["With Meira & Moza", "Blackmagic camera", "Interactive video", "Nov 2026"],
    link: "https://msa9029-max.github.io/NoWayOut/", linkText: "Start the film →",
    report: {
      tag: "Match 4 · Video",
      caption: "The title screen, just before you make your first choice.",
      score: "Full time: 1 film · your choices · still no way out",
      quote: "Your choices can change Abdulla's story.",
      facts: [
        ["Kick-off", "25 November 2026"],
        ["Medium", "Interactive film"],
        ["Squad", "Abdulla, Meira, Moza"],
        ["Tools", "Blackmagic Pocket Cinema 4K, video editing, HTML, CSS, JavaScript"],
        ["Key move", "The viewer makes the choices"]
      ]
    }
  }
];
