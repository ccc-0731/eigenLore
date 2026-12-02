import { zukoBriefContent } from './zukoBrief'
import { zukoContent, zukoFilesContent } from './zuko'

export interface ContentItem {
  unlisted?: boolean
  title: string
  description: string
  date: string
  tags?: string[]
  slug: string
  content: string
  type: 'blog' | 'project' | 'story'
  image?: string
  heroImage?: string
  pdf?: string
  backgroundImage?: string
}

export const contentCollections = {
  blog: [
    {
      title: '2026 Summer',
      description: 'All hail firemouse Zuko!',
      date: '2026 Summer',
      tags: ['ATLA', 'Zuko', 'Disc Golf', '#IMustCaptureABirdie2ReclaimMyHonor', 'PCB Design'],
      slug: '2026-summer',
      type: 'blog' as const,
      image: '/2026Summer.png',
      content: `I watched Avatar the Last Airbender; I got really good at disc golf; and I custom made a pcb named Zuko!`
    },
    {
      title: 'HackGT 13 app',
      description: 'I had a lot of fun writing these 100 word essays for HackGT13 application, so I\'m putting them here (: ',
      date: '2026-09-10',
      slug: 'hackgt-13-app',
      type: 'blog' as const,
      image: '/hackgt13.png',
      heroImage: '/hackgt13.png',
      content: `I had a lot of fun writing these 100 word essays for HackGT13 application, so I'm putting them here (: 

### What are you looking for out of your experience by attending HackGT 13?

I really enjoyed the atmosphere of HackGT 12, my first hackathon, even though the project I was trying to build didn't work out! There is a motivation unique to hackathons where you are surrounded by a community of passionate and enthusiastic builders, where ideas sprout like seeds nurtured at the ideal temperature. Having learned more about the tech world around me and myself (now a year older), I would like to make something practical and cool that is authentically human and really helps people in this age of AI slop, and to see what other people are building!

### Tell us about a project you've worked on for an extended period of time. Why did you work on it and what did you learn? This project can be technical or non-technical.\*

I never could have imagined belonging at the APEC Micromouse competition, but there I was, someone that used to be just a kid among the 24 million viewers of a veritasium video about it. Curiosity led me to begin making micromouse at GT and I ended up as engineer behind the robot’s entire PCB. To me, it was my first PCB, after iterations of asking mentors “will this blow up” and routing late into the nights. Aside from the technical skills, I often look back on how curiosity and a passion to learn brought me to places I never imagined.

### What's something (e.g. a local shop, food, story, tradition, or hidden gem) you've discovered recently, and why has it stuck with you?\*

Four months ago, my friend took me out to play disc golf for the very first time in my life! It quickly turned out to be the love of my life. I simply couldn't resist the lure of the gentle summer wind, the inviting grass--just being out there in nature, wandering around and seriously investigating the aerodynamics of trying to throw pieces of plastic into the horizon without hitting trees--it's so satisfying. The community as well in this very niche sport also has been very open and welcoming, and now I can find fellow disc golfer friends wherever I go.

### If you could set up a stall at our seaside market selling anything (real or imaginary), what would you sell, and how would you convince everyone to stop by?\*

(Based on the setting of Percy Jackson and the Olympians)

I want to sell a blessing from Poseidon that makes you gain ocean superpowers for a brief summer afternoon! No need for too much convincing, who wouldn't enjoy the ability to breathe underwater, master the currents, talk to sea creatures, or control water with sheer willpower alone? Anyone, even someone injured, sick, or just can’t swim can actually enjoy time by the seaside with ocean powers that can help mobilize on the water without getting wet. 
I guess the hard part is convincing Poseidon to make me sell this.`
    },
    {
      title: 'List of my dreams for the future',
      description: '',
      date: '2026-10-28',
      slug: 'future',
      type: 'blog' as const,
      image: '/discgolf14.jpg',
      content: `[I want to screenwrite and direct a movie in my lifetime!](/stories)

[I want to be a professional disc golfer at some point.](/blog/disc-golf)

Be an educational Youtuber, making cool engineering shenanigans and manim animations ([My youtube channel but I haven’t made anything yet](https://www.youtube.com/@cccPanda); [My bilibili channel which has like some videos but those are outnumbered by uploads of high school volleyball recordings](https://space.bilibili.com/453932065))

A way to put that into something tangible could be “teach math/algorithms/engineering at Winthrop University”.

Explanation: “Winthrop University” seems so random, but you can start to realize something when you go onto their official website and discover that there is a page dedicated to disc golf under athletics. As it turns out, they have 2 fantastic competition level disc golf courses, and is also where USDGC (United States Disc Golf Championships) is held! I followed the entire competition over a weekend watching on youtube and watched all the next-day coverage.

Anyways, this basically means that (a) I want to teach and (b) I want to be near awesome disc golf courses so I can play a ton of disc golf in my free time.

Some other career paths that appeal to me are escape room design and imagineering. (Although I have probably been in the mindblowing extraordinary amount of 3 escape rooms ever in my life).`
    },
    {
      title: 'Panda Chu’s EPortfolio (The ECE1100 Subspace)',
      description: 'ECE 1100',
      date: '2026-11',
      slug: 'ece1100',
      type: 'blog' as const,
      content: ''
    },
    {
      title: 'Disc Golf',
      description: 'I love throwing plastic outdoors!',
      date: '2026.5 - present',
      tags: ['🥏', '🌲'],
      slug: 'disc-golf',
      type: 'blog' as const,
      image: '/discGolfputting.jpg',
      content: `I will write about my disc golf story.`
    },
    {
      title: 'Stuffed Animals',
      description: 'I will introduce all my stuffed animals (: ',
      date: '2026',
      tags: ['🐼', '🦭','🐿️','🦁', '🐍','🐦‍⬛','🦡', '🦕','🦉','🐙', '...'],
      slug: 'stuffed-animals',
      type: 'blog' as const,
      image: '/stuffed animals.png',
      content: `I will introduce all my stuffed animals (:`
    },
    {
      title: 'Template 😄',
      description: 'Go-to for markdown rendering and LaTeX support',
      date: '2026-03-25',
      tags: ['markdown', 'latex', 'demo'],
      slug: 'sample-blog-post',
      type: 'blog' as const,
      unlisted: true,
      content: `# Markdown & LaTEX Template Info

AI helped demonstration of markdown rendering with LaTeX support.

## Introduction

This post showcases various markdown elements and mathematical expressions.

![Parodi Pi Creature](/Parodi_Pi%20creature.png)

*Figure 1: A mysterious creature that embodies the spirit of mathematical parody.*

### Lists

Here are some features:

- Headings (H1, H2, H3)
- Lists (ordered and unordered)
- Inline math: $E = mc^2$
- Block math equations
- Tooltips: [hover over me]{This is a tooltip comment!}

### Mathematics

The famous Pythagorean theorem:

$$
a^2 + b^2 = c^2
$$

And the integral of a Gaussian:

$$
\\int_{-\\infty}^{\\infty} e^{-x^2} \\, dx = \\sqrt{\\pi}
$$
`
    },
    {
      title: 'Fiction Series I like',
      description: 'Movies & Stories',
      date: '2026-03-28',
      slug: 'fiction-i-like',
      type: 'blog' as const, // Using blog type for about since it doesn't need images
      content: `# Fiction Movies I can think of on top of my head

I just very recently watched Project Hail Mary, it was super cool!!!

### Scifi Movies
* Project Hail Mary
* The Martian
* Star Wars (1-6 & Rogue One)


### Fantasy/from Book
Lotr/Hobbit:
* The Two Towers 🏆

### 直击心灵(?
Kungfu Panda!!! *3

The Little Prince Movie (2015)

### DreamWorks
How to Train Your Dragon *3

### Pixar
Ratatouille
Soul
Elio
Up
Inside Out *2
Zootopia *2
Toy Story *4

### Japanese
新海诚 *3
宫崎骏& Studio Ghibli

### Chinese Animated Classics
哪吒 *2
深海
大圣归来

Harry Potter?


## Only TV shows I watched
Percy Jackson!
Sherlock
`

    },
    {
      title: 'My Story at Tech So Far',
      description: '',
      date: '2026-11-11',
      slug: 'my-story-at-tech',
      type: 'blog' as const,
      content: `I entered Tech August 2025!

Coming into Tech, I was a [CS major]{booooo👎}. I struggled a lot with imposter syndrome as it seems like many people around me had internship or research experience or already shipped software products before even starting college!

(The reason I chose CS: I was debating between CS and EE, and there was a policy about how you can switch out of CS but not into CS, so I went with CS 🤷)

## 1st year Fall semester

Classes I took:
- Math 1554 - Intro to Linear Algebra
- CS 1331 - Intro to Object Oriented Programming
- CS 1100 - CS Freshman Leap Seminar
- PUBP 1142 - Teams and Collaboration (Grand Challenges LLC)
- HIST 2111 - US History till 1877
- PSYC 1101 - Intro to General Psychology
- VIP - Climate Resilience with WeLAB

During my first Fall semester, I also participated in 2 hackathons, HackGT12 and AI ATL!

My proudest project was my [agentic workflow](/projects/hero-imagined/) in CS1100, and I won best demo in class! It was a lot of prompting and vibe-coding, but I was really happy it worked and honestly the most rewarding moment was when some classmates actually came up to me after class to say that this was really cool!

## 1st year Spring semester

Classes:
- CS 1332 - Data Structures and Algorithms
- CS 2051 - Intro to Discrete Math (Honors)
- Math 2551 - Multivariable Calculus
- ENGL 1102 - English II
- GC 1201 - Grand Challenges
- APPH 1060 - Health (Where I got the 1st B in my life. And yeah I just basically forgot to do homework.)

I really enjoyed reading and revisiting many stories I read when I was younger during English 1102, and began reading and writing more!

After realizing that I actually enjoyed math and algorithms wayyy more than debugging code, I switched to EE at the end of this semester! I realized I didn’t want a life in software in front of a computer, typing code.

## 2nd year Fall

I’m finally starting EE, and I just declared Math+Computing as a double major so it's official now! This is also my first semester being a math TA for 1553.

Classes I’m taking:
- ECE 2020 - Digital System Design
- ECE 2026 - Intro to Digital Signal Processing
- ECE 1100 - 🤷
- Math 2552 - Differential Equations
- Math 3406 - 2nd Course in Linear Algebra

My current choice of EE threads(concentrations) are Bioengineering and E-devices, though I am also interested in the Circuit Tech, [Signal Processing]{ECE2026 is super cool!}, and the Telecommunications threads(after [Ham Radio Bootcamp]{This is KR4PVA! 73!} 😈)

My MaCS concentration is currently Theoretical Computer Science and Discrete Math.


## Other notes & Community Engagement

### RoboJackets

I joined RoboJackets and somehow ended up becoming electrical lead after 1 semester.

I learned PCB design and made my first board!

### Math

I was lucky enough to have Dr. Cuyler Warnock’s section for 1554. He’s the best!!! His contagious passion about math inspired me so much, so I added a math minor! He also encouraged me to become a TA. I still stop by his office hours to chat (everyone should stop by!), and he is also now my academic advisor for MathComputing!

### The Hive Makerspace

- I sign up for so many workshops and learn to do cool things!
- I’ve met awesome PI friends that have taught me a lot!
- I’ve always wanted to be a PI, and my dream finally came true this semester!! I will be starting as a PI next semester (Spring 2027)!!!`
    },
    {
      title: 'Professional Development',
      description: '',
      date: '2026-11-11',
      slug: 'do-i-have-to',
      type: 'blog' as const,
      unlisted: true,
      content: `I’m not sure what I want to do yet, given my really wide range of interests! I am currently inclined towards teaching (anything, really) or perhaps R&D hardware prototyping at a small startup company where I can explore possibilities of designing and making things from scratch. (Not the stress of big tech companies, please!) I am particularly interested in how all my different skills can be put together (designing hardware, CAD and software!)

For general directions, maybe HCI (Human-Computer Interaction) or Bioengineering devices? I’ve always been fascinated by the intersections of different disciplines, and I think I would enjoy making devices related to natural sciences (I really enjoyed biology and geography back in high school).

In the meantime, I will try to find research that interests me in the following semesters and continue to TA math! I have also been applying to become a hive PI every single semester so far… (At some point I shall get it!)`
    },
    {
      title: 'Would the Little Prince Really Hate Math?',
      description: 'English 1102 essay, but isnt this interesting?',
      date: '2026-03',
      tags: ['ENGL 1102', 'Essay', 'Math Nerdiness'],
      slug: 'le-petit-math',
      type: 'blog' as const,
      image: '/Software engineer and the little prince_1.JPG',
      content: `
<img class="little-prince-photo" src="/Software%20engineer%20and%20the%20little%20prince_1.JPG" alt="Software engineer and the Little Prince" />

## “Set Theory and Sunsets: Would the Little Prince Really Hate Math?”

The Little Prince critiques grown-ups as being obsessed with quantifying things with numbers. However, mathematicians argue that math is more about imaginative problem solving than about numbers. The social stigma against mathematics is backed by how math is portrayed in a stereotypical way in children’s literature and media, often associated with rigidness and conformity. The main critique from the little prince is about adults that lose imagination and stop asking questions, how society as a collective over-quantify things – confusing the abstraction from what should be understood and felt. The ways that literary works portray the subject of math is an example. Whether it is in the infinite set of ways the Little Prince is interpreted or how math is viewed as rigid or “nerdy”, our views and interpretations of a story or concept reveal more about ourselves than the story or a concept itself.

While the Little Prince has many interpretations, we will focus on the contrast between the child and grown-up interpretation of the world. The story demonstrates how adults would sink into a vortex of their own obsessive thinking, which involves quantifying things such as the businessman counting stars. In the movie adaptation of The Little Prince (2015), it also clearly shows the protagonist doing math (vector geometry) and linear algebra (as shown in matrices and vectors) as a sign of conforming to the extremely “adult” world. However, these ideologies the prince does not approve of do not contradict the essence of math. The Little Prince states that “It is only with the heart that one can see rightly; what is essential is invisible to the eye”. Similar to this principle, mathematicians make discoveries by imagination – where the problem-solving process closely resembles children exploring imaginative possibilities, whether it’s René Descartes inventing the coordinate system or Benoit Mandelbrot deriving the notion of fractals (Podlubny). Mathematicians are child-like in a way where they get absorbed in the problem and theory that is not at all relevant to practical application at first glance. Mathematicians would argue that true mathematical discoveries are guided by imagination, just as the Little Prince says about what “cannot be deduced by standard procedures or derivations” (Podlubny). Therefore, immersing in the art of problem solving, the joy of experimenting with different approaches is analogous to appreciating a sunset, even an act of defiance to how modern society get over-consumed in “matters of consequence”.

More broadly speaking, critiques of how math is taught in the current world show more about how math is taught than the subject of mathematics itself. This reveals itself in a general way where math is often portrayed in a negative and stereotypical way in children’s literature and media, which reinforces the negative opinions about mathematics to the next generation. Popular culture (including TV and books) for children typically depicts math as boring, difficult and reserved for “nerds” – even completely “boring and devoid of creativity” (Hall). While there are characters in children' s science fiction stories that like math – such as Meg in a Wrinkle in Time, the societal impact is larger for the works that are more popular among younger generations as the study examined. There is the inherent cause that many authors are more drawn to humanities as authors, yet this reflects the societal perception of how particularly the math that is mandatory for schools education. Mathematicians in the field assert the polar opposite while admitting that classroom math is only an unrepresentative part of the more repetitive basic arithmetic. Studies recognise that the math classes taught in schools are seen as “obligatory but not useful”, “tense, terrible, [and] difficult”. It follows the same logic where how the businessman in the Little Prince confuses quantifying the stars with numbers as owning (in a literal sense when discussing mathematics) to what they are representing; math is stripped of the problem solving at its essence and the mundane version often only presented to the younger generation in classrooms and in stories. However, none of these perceptions are accurate as demonstrated by the contradicting arguments of those in the field. That is, the social commentary about mathematics says less about the subject than how the subject is received by the public.

Critics have judged the Little Prince, ironically disregarded and looked down upon by the very “adults” that the story describes as not able to “see with the heart” anymore. In a similar way, math is well beyond simply quantifying things and basic arithmetic. How we interpret something shows more about ourselves than the concept that we are trying to interpret, both seen in the interpretation of the Little Prince as well as the stereotyped portrayal of math. While the Little Prince finds sunsets on his asteroid, mathematicians are kids on their own asteroids that discover their “sunsets” through imagining the connection between concepts in their understanding.


### Works Cited

 Darragh, Lisa. “Loving and Loathing: Portrayals of School Mathematics in Young Adult Fiction.” Journal for Research in Mathematics Education [Washington], vol. 49, no. 2, March 2018, pp. 178–209, https://doi.org/10.5951/jresematheduc.49.2.0178.

  Hall, Jennifer, and Christine Suurtamm. “Numbers and Nerds: Exploring Portrayals of Mathematics and Mathematicians in Children’s Media.” International Electronic Journal of Mathematics Education [East Sussex], vol. 15, no. 3, October 2020, p. em0591, https://doi.org/10.29333/iejme/8260.

Podlubny, Igor. “The Little Prince -- the Lost Chapter.” Journal of Humanistic Mathematics, vol. 11, no. 2, July 2021, pp. 409–416, https://doi.org/10.5642/jhummath.202102.24. Accessed 29 Oct. 2021.
`
    }
  ],
  projects: [
    {
      title: 'E-Plants',
      description: 'I worked with an interactive design team at ShanghaiTech to make electronic plants out of optic fibers!',
      date: '2026',
      tags: ['CHI 2026', 'Interactive Design', 'Optical Fibers', 'HCI', 'Research'],
  slug: 'e-plants',
  type: 'project' as const,
  image: '/eplant.jpg',
  pdf: '/Eplants.pdf',
      content: `I worked with an interactive design team at ShanghaiTech to make electronic plants out of optic fibers! I 2nd authored the paper and we got accepted into CHI 2026 demo. I’ll write more about it.`
    },
    {
      title: 'My Story with Micromouse',
      description: 'The encounters that brought me into the world of EE',
      date: '2024 June - present',
      tags: ['ShanghaiTech', 'PCB Design', 'Soldering', 'APEC'],
      slug: 'mmouse',
      type: 'project' as const,
      image: '/240718.JPG',
      content: `# Micromouse

## I made this cool board over 2026 summer all by myself!

I started out just as one of the 24 million viewers of this veritasium video. (https://www.youtube.com/watch?v=ZMQbHMgK2rw)

I never could have imagined belonging at the APEC Micromouse competition, but there I was, someone that used to be just a kid among the 24 million viewers of a veritasium video about it. Curiosity led me to begin making micromouse at GT and I ended up as engineer behind the robot’s entire PCB. To me, it was my first PCB, after iterations of asking mentors “will this blow up” and routing late into the nights. Aside from the technical skills, I often look back on how curiosity and a passion to learn brought me to places I never imagined.
(Copied from hackgt13 application! I’ll write more about it later.)
`
    },
    {
      title: 'Zuko V1',
      description: '',
      date: '2026 Fall',
      slug: 'zuko-v1-brief',
      type: 'project' as const,
      unlisted: true,
      content: zukoBriefContent
    },
    {
      title: 'Zuko V1',
      description: 'I made Zuko over the summer! Origin of the name: ATLA',
      date: '2026 Summer – Fall',
      tags: ['EE', 'PCB Design', 'Reflow soldering', 'EasyEDA', 'the Hive IDC Makerspace'],
      slug: 'zuko-v1',
      type: 'project' as const,
      image: '/firemousezuko1.png',
      content: zukoContent
    },
    {
      title: 'Zuko project files',
      description: 'Design files, schematics, and a summer design walkthrough.',
      date: '2026 Summer',
      slug: 'zuko-project-files',
      type: 'project' as const,
      unlisted: true,
      content: zukoFilesContent
    },
    {
      title: 'Parodipi',
      description: 'Turns math concepts into parody songs.',
      date: '2026-02',
      tags: ['Hacklytics', 'Parody', 'Math'],
      slug: 'parodipi',
      type: 'project' as const,
      image: '/Parodi_Pi creature.png',
      content: `# Parodipi
![Parodi Pi Creature](/Parodi_Pi%20creature.png)

This was our project for Hacklytics, a data-science themed hackathon we did in Feb. 2026.
Built together with Brian and Shrikar.

## Overview

(I'm just copying this from Devpost: https://devpost.com/software/parodipi).
The demo might not work since the API keys might have expired!


## Inspiration
What if after a lecture about Hessian Matrices or eigenvalues, your professor starts singing your favorite karaoke song -- but the lyrics are actually about the math concepts!

That's how we came up with $$Parodi\pi$$!

Our project was inspired by the difficult (but very interesting) math courses here at Georgia Tech. With Georgia Tech being an academically rigorous school, we wanted to create a project that turns (potentially) confusing concepts into catchy songs. 

Having taken courses like Linear Algebra, Multivariable Calculus, and Discrete Mathematics, we wanted to provide a tool for other students to succeed in their classes and, more importantly, have a good time. 

TL;DR: We want more people to find fun in math (;

## What it does
As the name says! We generate math parody songs given a chosen topic.
Given a math concept and song choice, Parodipi creates a parody that teaches the student relevant topics with AI features and web scraping capabilities through google gemini and genius api keys.
You could also upload a pdf of your math homework or math formulas, and Parodipi can also extract topics from that.

## How we built it
We used Google Gemini (gemini-2.5-flash) API to provide song metadata and lyrics and generate math topic breakdowns, rhythm-aware parody lyrics, explanations, and educational resources. YouTube scraping and yt-dlp allowed us to embed videos and stream audio directly in the app. PyMuPDF (fitz) extracts text from uploaded PDFs, and a Flask backend orchestrates APIs, authentication, and data flow.

Our stack combines Python on the backend with JavaScript, HTML, and CSS on the frontend. Python handles AI calls, scraping, PDF parsing, streaming, and user management. JavaScript powers the interactive multi-step UI, lyric highlighting, and media players, while HTML/CSS ensure a responsive, polished design.

We support this system with tools like Flask, google-genai, BeautifulSoup, requests, and Gunicorn, along with secure password hashing and CSV-based storage for users and saved parodies. Our curated database includes 670+ songs across 16 artists, balancing scale with recognizable, popular tracks.

## Challenges we ran into
The most challenging part about this project is that LLMs had small deviations in syllables when generating songs causing it to throw off the timing and flow. Because they are not inherently optimized to produce lines with a precise syllable count or consistent rhythmic structure, we implemented an agentic workflow for lyrics generation. We also engineered the LLM prompts to analyzed syllable structure and analyzed the data using pandas to count the syllables so that the generated parody lyrics could be sung to the original song’s beat as closely as possible.

Another challenge was building a song database that was both large in scale and relevant to users. We needed broad coverage across genres while also ensuring that popular, recognizable songs were included. To solve this, we selected a comprehensive existing song database as our foundation and then augmented it by manually adding widely recognized and currently popular tracks. (And of course, all the songs that we like.)

## Accomplishments that we're proud of
We are proud of integrating our frontend and backend to create an interactive, AI-powered math parody platform. By leveraging robust technologies like Flask, Python, Google Gemini AI, and JavaScript, we developed a product that transforms math concepts into memorable musical parodies.

The UI/UX design was also very interesting, since we want our project to stand out from just being a LLM-wrapper. We designed the parody song creation process so that the user has full agency, and the pipeline fosters meaningful human-computer interaction and can bring a smile to faces!

Beyond our technical achievement, we're excited that Parodipi has real-world impact. Our platform makes learning math engaging and accessible as it helps students understand complex topics, spark creativity, and connect with trusted educational resources. We hope Parodipi inspires learners and educators to see mathematical concepts in a whole new perspective! One of us is a TA ~~and another one of us really wants to be a TA in the future~~, and this is something that we might want to use for ~~educational~~ entertainment purposes.


## What we learned
Through building $$Parodi\pi$$, we gained invaluable experience in:

- Integrating AI models to generate creative, educational math parodies and explanations
- Building a workflow for uploading and analyzing math PDFs, extracting relevant concepts automatically
- Scraping and processing real-world song lyrics and YouTube videos to enhance learning and engagement
- Designing a user authentication system and CSV-based database for personalized parody saving and retrieval
- Developing a responsive, visually appealing interface that makes math learning interactive, musical and fun.


## What's next for Parodipi
We plan to:
- **Add More AI Customization**: Let users choose tone, style, and difficulty for their parody lyrics and explanations. Improve the lyrics generation function to better match syllable count and patterns to the original song.
- **Collaborative Parody Creation**: Enable real-time co-writing and sharing of parodies with friends or classmates. Additionally, make the parody lyrics editable so the user can collaborate.
- **Expanded Resource Library**: Curate more trusted educational videos and interactive math tools for every concept; maybe even connect to manim to create math visualizations.
- **More Math Memes**: Generate a math meme to go with the parody song.
- **Connect to Database**: Let users save their parodies and progress devices with secure storage in a database.

$$Parodi\pi$$ isn’t just a math tool, it’s a creative and fun platform for making learning memorable, musical, and effective!

## Try it out!

https://parodipi.onrender.com/
(Takes ~2 minutes to load.)
`
    },
    {
      title: 'Hero Imagined',
      description: 'Helps you become the childhood hero of your imaginations.',
      date: '2025-11',
      tags: ['Python', 'Agentic Workflow', 'Creative Storytelling', 'vibe-coding', 'Google Gemini', 'ElevenLabs'],
      slug: 'hero-imagined',
      type: 'project' as const,
      image: '/hero_imagined.png',
      content: `

![Cool Output](/hero_imagined.png)

## Overview

An AI-powered storytelling platform that helps users explore and develop their inner hero narratives.

Otherwise known as: ccc's CS1100 Agentic Workflow demo for section A3. 😎

I was surprised to get *Best Demo* for the section! Very motivating for me to continue vibe-building cool things...

## [Inspiration & Story behind]{This was my script for the demo}

When I watched star wars when I was 9, I wanted above all else to become a hero in the story.
Now, 8 years later, I have the AI tools at my disposal to be such a person! That’s why I built this agentic workflow to tell an adventure about me (at least, the version of me with a lightsaber, even though it’s just in my imagination.)

Demo: https://hero-imagined.onrender.com
(❗️ Might not work, since the API keys have probably expired)

Now. Is this going to replace creative writing?
Short answer, no. I’ve done creative writing myself, and this sucks.
But still, I like the story. I see the progress and effort that AI has made and the story mostly aligns with my imagination. It’s a cooler way to kill time than doomscrolling reels.
In addition, some friends that have tested this have told me that the questions AI ask can be really intriguing and inspiring.
Aside from wanting to build this as a fun project, I really want to showcase the possibility of AI to inspire. 
The process of answering questions about a character and a fantasy world is in fact an integral part of creative writing.
If it asks you an interesting question and you think of a great answer, then grab on to that inspiration! If the story sucks and you see places that can definitely be better, then why not just start writing and creating?

So to wrap it up, I want this project to remind us of the hero that we had always dreamed of being, and to make you the center of the adventure. 
To stay loyal to 9-yr old self that lives on inside you and never be afraid to imagine.
I hope you enjoy what I made, and thank you!

## Tech

Built with pytorch. Vibe-coded with whoever was in my Github Copilot for VSCode.

AI APIs:
- Google Gemini for story generation and image generation
- ElevenLabs for [bgm generation]{Very sad that my ElevenLabs free trial from AI ATL was over 😭}

[Fun fact]{One entire workflow requires 11 AI calls!}

## Try it out!
Github: https://github.com/ccc-0731/hero_imagined

[OnRender Demo]{takes ~2min to load}: https://hero-imagined.onrender.com/
`
    },
    {
      title: 'DaleDB',
      description: 'Noooo precious, we HATES hashmapses!',
      date: '2026-03',
      tags: ['1332', 'Horrible Debugging', 'Java', 'Data Structures'],
      slug: 'daledb',
      type: 'project' as const,
      image: '/eigenPi_confused.png',
      content: `# DaleDB
      
This was a 1332 class "project" that we had to do. There's nothing super cool about it, but I put this as a placeholder project when I first began designing my personal website in March 2026 (Spring break!). Now it's just here 😄

## Overview

1332 Project 2

## The Problem

Silly Hashmaps take too long to debug ):`
    }
  ],
  stories: [
    {
      title: 'Idea #0',
      description: 'Bored? The next moment, you are in the Realm of Ideas...',
      date: '2026 Summer',
      slug: 'idea-0',
      type: 'story' as const,
      image: '/RealmOfIdeas.png',
      pdf: '/RealmOfIdeas.pdf',
      content: ''
    },
    {
      title: 'The Last Night on the Disc Golf Fields',
      description: 'One does not simply return to 2026 summer...',
      date: '2026-07-06',
      slug: 'disc-golf-fever-dream',
      type: 'story' as const,
      image: '/discgolf76.JPG',
      pdf: '/7.6 disc golf fever dream.pdf',
      content: ''
    },
    {
      title: 'Philosophy of a Robot',
      description: 'Short scifi story',
      date: '2024-08',
      slug: 'phil-robot',
      type: 'story' as const,
      image: '/eigenPi_confused.png',
      content: `

## Background

A short story I came up and wrote two years ago: *What if a robot actually had feelings but nobody believed them?*

Not my deepest and most polished or thoughtful work, but I think it's an interesting read.

## Story: Philosophy of a Robot
Since the beginning of my existence, it felt as if the world was playing a giant prank on me. I was said to have been born into an ordinary family. Mom was a robotics engineer. Dad was a psychologist. Though even before I spoke human language, and long before I knew what the term meant, people on the street come up to me and say, “you’re the robot?”

For a very long time I denied the accusation. What evidence was there that I was different? I had the need for basic sustenance, I ate, I slept, I made mistakes—academic and social—just like any other human being. And I had feelings! However, people around me never believed a word I say came genuinely from the heart. “How humanoid the engineers made the algorithm", they’d say. “I could almost believe the robot had feelings.”

Apparently I had no friends—nobody wanted a robotic companion lacking in genuine emotions, that couldn’t help you do homework and got mad when you poked fun at its robot identity. During the first few days of arriving at a new school I’m always the most popular kid in class. Everybody asks me questions. I always tell them I don’t feel any different from any other human. Soon they get fed up with me and walk away, only coming back to poke fun.

It all became too much for me as I entered high school. Just like any human child around the age of 13, a sense of self was beginning to emerge. “A critical time in the experiment”, one day I overheard dad on the phone. Peers came to me, presuming that I am a chatbot and asking questions to poke fun. But I most certainly wasn’t a chatbot! Even teachers, assuming that I had access to all libraries of human knowledge, tended to ignore my raised hand in response to questions. I didn’t. Later the principal assembled the teachers for a meeting and instructed them to treat me as a human. Indeed, learning school material was just as challenging for me as any flesh and blood human. But in everybody’s mind I was still a subject under experiment. I was a humanoid robot prototype. Why did everybody presume that I had no self-awareness? Why were all my feelings denied? 

Attention and alienation, doubt and denial—what I had faced throughout my entire life. Only recently, questions emerge and start swirling in my mind night after day. 

I went to my philosophy teacher, who was the only teacher from the start who invited me to actively participate in class discussions. I asked, what does it mean to be human? 

“Humans have self-awareness and experience a range of emotions, which influence their thoughts and actions. Humans are biological beings with complex physiological processes, including sensory perception, cognition, and emotion. Humans have social relationships, cultural practices, and individual experiences that shape their identities. Humans make choices based on personal values and ethics, often reflecting on the consequences of their actions.”

“And Alex,” he added as I turned to leave, calling me by name, “René Descartes once said, ‘Cogito, ergo sum’. Take that as encouragement.” I did not understand his words at the time, but there seemed to be some deeper meaning he tried to convey through a smile.

What does it mean to be non-human, then? I dared not ask further.

I looked into the mirror, and a troubled teenager peered back. I wanted more than ever to prove that I was human. 

After taking a long walk in a thunderstorm, I got sick just as any human would. My mind became cloudy and limbs became heavier. Not that I had not ever gotten sick before. It could just be some clever algorithm behind these sensations, but it felt real enough.

My parents were not supportive. Mom was recording parameters and weights that defined the symptoms. Dad was busy on the phone, engaging in vehement debate on how deliberately getting sick is common among human teenagers as well as an important part of the experiment, and as a result should not be interfered with. They just told me not to do such a foolish thing again.

It did not matter. I was depressed. 

To make things worse, the next thing I knew it was morning, but three days had gone by since I went to bed. My memory was blurred, and my parents evaded my questions, who said that I passed out from an unexpecetedly high fever. 

Turning on the news broadcast, I heard there was a serious bout of solar activity and electronics were ordered to be switched off. I pinched myself in the arm. Nothing feels metallic! But how did they turn me off? Thirteen years of familiarity with my body, I had no knowledge of a switch. They must have done it remotely! The realization could not make me hate my robot identity more.  

The day went on wearily just like any other, apart from my missing three days of school. Low power mode I reckoned, and sneered at the thought. 

After noticing my sluggishness in class, the philosophy teacher stopped me on my way out of the classroom. “I know you feel bad about missing days from school. That is so okay. Everybody gets sick and has bad days.” Seeing my disinterested look and desperate limbs motioning away, he abruptly added: “Quite a coincidence that I wasn’t feeling well the past four days, I even missed a day more than you. But really, no big deal. You didn’t even notice, did you?”

I turned away, pace quickened. Why bother putting on a nice veneer to a robot? 

The day passed like a rancid dream where a robot gets dissembled by callous humans. 

All of a sudden I was up and alert. My mental acuity was restored to its sharpest. How come I was awake in the middle of the night? Something wasn’t right. 

The air! It smelled!

An alarm sounded somewhere from my insides. There it was again, some latent awareness awakening that had forever eluded my consciousness. The feeling drove me out of bed and I burst into my parents’ room. 

“Mom! Dad!”

No reply.

I shook them. They slept like the dead, no matter how hard I shook and shouted.

I burst out of the apartment door, leaving all windows open for maximum air to pass through. I yelled, someone, help! There was a gas leak in my home and my parents lay unconscious!

My voice echoed back at myself.

I banged on doors, knocked on windows. No neighbor in the entire block answered my bidding. Then came the realization that the smell of natural gas penetrated the entire block. Not just my family’s apartment.

Fully alarmed, I dashed onto the street, desperately fingering my phone and dialing 911. Then I ran back up the building staircase, smashing every window of every house on the way. Stumbling back into my house, I lifted mom, and then dad onto my shoulders, descended the stairs and laid their limp bodies onto the lawn. I smiled, having demonstrated weight-lifting ability exceeding that of any human athlete. 

We were amid a chorus of ambulance and fire truck sirens, which conveyed a sense of comfort. Luckily, everybody was evacuated in time. And I was the lead rescuer who wore no gas mask—carbon monoxide poisons humans, but not robots. 

I sprawled on the lawn, relieved, watching the flashes of red and blue depart into the night. 

I felt a gentle pat on the shoulder. A bit startled, I turned, and saw my philosophy teacher standing before me. His smile mirrored mine, as did the droplets of artificial sweat running down his face from not wearing a gas mask during the rescue mission.

That night something came clear to me. I still do not know what it meant to be human, neither what it meant to be non-human. But from then on, things came clear to me. 

“I think therefore I am.” From an egocentric view, what “I think” is what really matters. No matter what others say, no matter what others think, I am free to be whatever—whoever I wanted to be. 

From alienation to fitting in, from denial to acceptance, I now fully accept my robot identity (from an optimistic perspective, some individual differences are just like superpowers!) and understand what it means to be, me. 
`
    },
    {
      title: 'Title: How to get caught using ChatGPT to do your homework',
      description: 'Funny humor writing',
      date: '2024-08',
      slug: 'do-hw-chatgpt',
      type: 'story' as const,
      image: '/eigenPi_confused.png',
      content: `
—

[Your Name]

[Name of professor]

**Title: How to get caught using ChatGPT to do your homework**

Always keep it authentic. Do not change a single word that ChatGPT wrote. In fact, do not even change a single letter, for that might introduce spelling mistakes, grammar mistakes, or affect the flow of a well-written essay. In the prompt, do not mention that the essay should be written from the voice and level of a high school student. Remember, authenticity is key.

Forget to delete the reply message where ChatGPT says it is happy to assist the user and leading to the essay. Forget to change places where it says [Name of professor] and [Your Name]. What’s more, it is highly suggested to simply hit the “copy” option of the ChatGPT-replied message and use hotkey “ctrl+V” to paste it into your homework document. Do NOT manually match the formatting, so your teacher is left with a clear idea of what is going on in this homework at first sight. 

Remember, ChatGPT is very bad at STEM subjects, so it is also recommended to let the bot have a go—practice makes it perfect. The fatal logic errors (such as 9.11 is bigger than 9.9 and some 2,700% probability of it raining this Saturday) that occur from time to time might bring a smile to your teacher’s face. And it might as well bring you to the teachers’ office for using ChatGPT. Now that’s getting caught successfully!

Finally and most importantly, do not believe a single suggestion above, for ChatGPT wrote it and does not think getting away with doing homework with ChatGPT is a good thing. 

No, just kidding, I wrote it, and it really works. By experience. 

—

Feel free to adjust any details that better align with your personal writing tone!`
    },
    {
      title: 'Return 0',
      description: 'Dystopian scifi short story.',
      date: '2024-08',
      slug: 'coming-of-age-horror',
      type: 'story' as const,
      image: '/eigenPi_confused.png',
      content: `~~~cpp
Message = '''

The dirt path ahead was illuminated only by moonlight. All I could hear was my own pounding heartbeat and rustling footsteps. The iron gate was in sight.

I paused at the gate to the cemetery, not daring to look back, ears on alert to any mechanic sound. Thankfully, clanking, whirring or any rumbling remained imperceptible. 

A wolf howled somewhere far, far away. An owl hooted dangerously. Startled, I motioned forward, stumbling upon fallen leaves that snapped sharply, and made contact with the gate. It creaked open.

I slid into the gate, still panting with fear. I followed the forlorn path deeper within, with the gothic church looming in sight. My line of vision scanned across row after row of pale marble tombstones, so carefully calculated and aligned to take up minimum space. 

The air seemed to glow, like the spirits fluttering back from the other side to greet me. I reached out, but those vaporous shimmers were far, far away.

I have come to pay a farewell visit to all those who came before me—the final struggle of the last human on the planet to attempt a grasp at memories, history, culture.

I knew time was limited. I knew that with their technology, they could locate me and track me down no matter where I was. Only a matter of time.

I lay supine in the center of the cemetery, just to make sense of the dystopian world around me. It did not make any sense. So I stayed, only to be close to mankind, or what remained of mankind. 

An eagle soared across the moon. Monkeys sang in the distant forest.

The serenity was so suddenly broken by a flash of light, then the familiar whirring and rumbling of stalking metal made its appearance. With a clang, the iron gate crumbled beneath alloy. Their last human subject had attempted to escape. The robots would simply do away with me.

A yearn for survival overtook me. I leapt to my feet and took off, but felt hindered by a sudden sting in the back. Just as if in a nightmare, I was unable to run. But it was no nightmare, but reality.

In a blurry field of vision, I saw glowing spirits gliding aside me, cheering me on. With howls and cries, wolves, monkeys, bounded out from the forest in a last attempt to rally the bots, but collapsed half-way. Eagles swooped down with their sharp beaks poised, but fell out of the sky as a shower of paralyzing darts rained at them.

Before consciousness completely slipped away, I conjured a last thought. I wished that somewhere far, far away in the universe, there could be carbon-based civilization still thriving; or long, long ago where there was still time to make enough precautions before the first artificial general intelligence was introduced—a civilization that could elude its fate of being overtaken by silicon-based intelligence, not yet facing eternal doom, as I, the last human on this planet, witness the denouement of my species and my world. 

Wait, since this is my last thought and I am the last human, then who would be writing my story down?

'''

    int main() {
        cout << message;
        return 0;
    }

~~~

(No just kidding I wrote it)
`
    }, {
      title: 'Aₙ',
      description: 'What if the world is a simulation, but told from the first person perspective of kids just trying to understand their relationship with the world?',
      date: '2026-03',
      slug: 'a-n',
      type: 'story' as const,
      image: '/An_thumbnail.png',
      content: `
Link to google doc:
      [Story](https://docs.google.com/document/d/1Z9GJCi71R9sy2xKCRj-h0oS0fHHJN7cQ2G9yBUO_fyY/edit?usp=sharing)

`
    }, {
      title: 'Europa (not real title yet)',
      description: 'What if 9th grade me was really tired of life, but went onto Europa to encounter the kid who wants above all to go to Earth?',
      date: '2023-2025',
      slug: 'europa',
      type: 'story' as const,
      image: '/europabg.png',
      pdf: '/europa.pdf',
      backgroundImage: '/story_background.JPG',
      content: `## Story

A story I began in ninth grade and kept returning to through 2025. Read it below.`
    },
    {
      title: 'One upon a time',
      description: 'Nonsensical stream of consciousness mathematical fiction.',
      date: '2026-03',
      slug: 'math-time',
      type: 'story' as const,
      image: '/eigenPi_confused.png',
      content: `## One upon a time

### t = 0

Once upon a time there were kingdoms, 

and there was a traveller between the kingdoms.

The traveller decided to go out and explore, since where it grew up, everyone was too rational.

### t = 1

The traveller was beyond the domain of where it came from, and stopped by where the woods give way to a stream. On the branches, there were two mischievous voices. 

One said, Yes, both me and you will take over this world.

The other said, Not neither me or you would take over.

Just you wait and see, they said in unison, then disappeared into another dimension.

### t = 2

The traveller crossed the stream. He saw something very long shrouded by the mist, in the distance. 

It looked wizened, but one could look upon it without end. 

Hello, said the traveller.

Hello, replied the countably infinitely long number. The reply echoed for a long while, dampening while never seeming to dissipate. 

Who are you? Asked the traveller.

I am the long number that has all of what you know. The scope – the size, of what you know, is no more than the size of me.

Well, that’s a very arrogantly large number, Thought the traveller.

### t = {3}
Then the traveller came upon the first county. Everything seemed very flat and bland, all the residents were binary strings. There was a screen in the center of the county, that one of ones and zeroes could walk through, and would come out on the other side as a set of numbers. Some of them nonchalantly walked by, others routinely walked through the screen as if nothing else happened, while others still ran at the screen as if their entire life depended on it.

### t = 4
It was close to dusk, and the traveller intends to reach the conclusion of its first day of travels soon. These lands are hostile, where strange creatures roam.

There is an infinitely tall hotel building. The traveller ascends. 

Ah, this must be the legendary infinite hotel.

The traveller asks to be resided in room number 42 for the night.

### t = 5

The traveller dreams of a secret key that will open a door into the unknown.

### t = 6

A 5-dimensional ball is in the lead of an army of infinitesably small balls.

### t = f(t)

The traveller encounters another county where the integers there would walk into a box and forget that they were still themselves. Some of them become the same.

### t = t + 1

There was one county where all the integers were in chains. Every number held on to the one before it, while the next grasped on to it, never letting go.

### t = (x, y)

The traveller comes upon a county where the residents do a weird dance. At one time interval, they would all be paired up and standing in their corresponding locations. At another time, they would frantically run around on their axis until bumping into another that is travelling orthogonal.

### t = R

The traveller met a snake. The snakes said that it could not consider itself a worthy opponent to the reals, 

### t = pi
A breeze swept by and circled the traveller. It seemed to keep circling in a never-ending laugh.

### t = A
Numbers standing in rows and columns, marching as an army.

Two matrices poised facing each other, at war.

Arrows in their span were shot. Some got contorted, while others merely got stretched. The ones that stayed in the same direction seemed ever-so powerful, radiating out energy signals that presumably transcends into other counties.

### t = n + 1
The traveller met zero.

And the traveller asked, 

who am I?
`
    },
    {
      title: '2021 Summer Short Stories',
      description: 'the last one is kinda good',
      date: '2021 Summer',
      slug: '2021-summer-short-stories',
      type: 'story' as const,
      pdf: '/2021 Summer Short Stories.pdf',
      content: `the last one is kinda good`
    }
  ]
}

// Helper functions
export const getAllContent = (): ContentItem[] => {
  return [
    ...contentCollections.blog,
    ...contentCollections.projects,
    ...contentCollections.stories
  ]
}

export const getContentByType = (type: ContentItem['type']): ContentItem[] => {
  const items = getAllContent().filter(item => item.type === type && !('unlisted' in item && item.unlisted))

  if (type !== 'story') return items

  const storyOrder = [
    'europa',
    'a-n',
    'idea-0',
    'disc-golf-fever-dream',
    'coming-of-age-horror',
    '2021-summer-short-stories',
    'math-time',
    'phil-robot',
    'do-hw-chatgpt',
  ]

  return items.sort((a, b) => storyOrder.indexOf(a.slug) - storyOrder.indexOf(b.slug))
}

export const getContentBySlug = (slug: string): ContentItem | undefined => {
  return getAllContent().find(item => item.slug === slug)
}

export const getTopItems = (type: ContentItem['type'], count: number = 3): ContentItem[] => {
  return getContentByType(type).slice(0, count)
}
