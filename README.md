# Abdulla's Starting XI

My final portfolio for Communications Lab (IM-UH 1011), NYU Abu Dhabi, Fall 2026, with Prof. Jack B. Du.

**Live site:** https://aaa10489.github.io/Final-project/

The whole site is a football match, designed like an old printed matchday programme. You kick off with a ticket, watch a goal in a floodlit stadium, then meet my Starting XI: the four projects play up front, and the assignments that taught me how to make them play behind.

## What's in it
- **Stadium intro:** a goal animated with p5.js (it is drawn in code, not a video), with commentary and sound
- **Programme cover:** the fixture, a letter from the captain, and a ball you can do keepy-uppies with
- **The pitch:** click a player, the ball is passed to them and their card opens. Each project you open is a goal. Score all four to win.
- **Match reports:** each project written up like a newspaper report, with its own crest
- **Season stats:** a small stats table
- **Penalty shootout:** five penalties against a keeper. Every goal unlocks a skill from the course.
- **Dressing room:** about me, a shirt that flips, my season week by week
- **Transfer window:** a paper-style transfer request form that writes an email
- Works on desktop and phone (the pitch stands up on phones)

## Files
```
index.html          the page
css/base.css        colours, buttons, header, ticker, footer
css/intro.css       stadium intro
css/hero.css        programme cover
css/pitch.css       pitch + player cards
css/reports.css     match reports + stats
css/shootout.css    penalty shootout
css/club.css        dressing room + transfer window
js/sounds.js        every sound (Tone.js)
js/effects.js       ticker tape + goal messages
js/squad.js         all the content for the 11 players
js/intro.js         the intro animation (p5.js)
js/pitch.js         the pitch, cards and goals
js/reports.js       writes the match reports
js/shootout.js      the penalty game
js/main.js          kick-off, tabs, clock, keepy-uppies, form
assets/ball.svg     the drawn ball
assets/arrow.svg    the pen arrow for notes
assets/logos/       club crest + one crest per project (SVG)
assets/projects/    screenshots of my four projects
```

## Credits
- Intro: [p5.js](https://p5js.org/)
- Sound: [Tone.js](https://tonejs.github.io/), all sounds generated in code
- Fonts: Anton, Space Mono and Caveat from [Google Fonts](https://fonts.google.com/); Times New Roman
- Assets: screenshots of my own Communications Lab projects; crests, ball and arrow drawn in SVG for this site
- Design references: the Communications Lab portfolio examples (Vy Bui, Rabeea Ahmed, Ruslan Bashokov, Prakrati Mamtani) and old football matchday programmes
- Group projects with Sabrina & Sarah (comic), Aljazei & Moza (sound), Meira & Moza (video)
