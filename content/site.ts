/**
 * ALL TEXT, LINKS AND MEDIA OF THE WEBSITE LIVE IN THIS FILE.
 *
 * To change a sentence, edit it here – no need to touch any component.
 * Rules:
 *   - Keep the quotes "…" around text. Use ’ or \" for quotes inside text.
 *   - Images live in /public/media/img, videos in /public/media/video
 *     (see docs/media.md for how to add new ones).
 *   - Leave `url: ""` empty if a link does not exist yet – the site then shows
 *     the item without a link.
 */

export const site = {
    name: "CuePoint",
    url: "https://cue-point.se", // main address; www.cue-point.se redirects here (Netlify)
    email: "contact@cue-point.se",
    title: "CuePoint - Leadership - Presence - Collaboration - Adaptability",
    description:
        "CuePoint enables teams and leaders to develop the confidence and flexibility to navigate uncertainty. Through jazz-based experiential learning, we strengthen communication, collaboration, and perspective-taking.",
    tagline: "Leadership · Presence · Collaboration · Adaptability",
    ogImage: "/og-image.jpg",
}

/** Navigation in the header. `href` must match a section `id` below. */
export const nav = [
    { label: "About", href: "#about" },
    { label: "Team", href: "#team" },
    { label: "Why it works", href: "#why-it-works" },
    { label: "Spotlights", href: "#spotlights" },
    { label: "Partners", href: "#partners" },
]

export const cta = { label: "Start a conversation", href: `mailto:${site.email}` }

export const hero = {
    title: "Ready in real time.",
    text: [
        "CuePoint enables teams and leaders to develop the human skills needed to thrive in uncertainty.",
        "Through jazz-based experiential learning, we turn leadership, communication and collaboration into skills that can be practised in real time.",
    ],
    primary: { label: "Why it works", href: "#why-it-works" },
    secondary: { label: "Explore our workshops", href: "#spotlights" },
    image: {
        src: "/media/img/hero",
        widths: [800, 1460],
        width: 1460,
        height: 1077,
        alt: "The CuePoint team in conversation in a jazz club",
    },
}

export const action = {
    label: "CuePoint in action",
    title: ["Watch what happens", "in the room."],
    video: {
        src: "/media/video/action.mp4",
        poster: "/media/img/action-poster-1280.webp",
        title: "CuePoint workshop video",
    },
}

export const about = {
    label: "In a nutshell",
    title: ["Leadership is", "not a solo."],
    text: [
        "The responsiveness of a jazz ensemble may look effortless. Behind it lies a practical set of skills for listening, coordinating, adapting and creating together.",
        "CuePoint makes this jazz toolbox tangible, experiential and learnable — translating professional stage practice into immersive development for teams and leaders.",
        "Created by an interdisciplinary team bringing together professional jazz, business research and experiential learning.",
    ],
}

export const humanSkills = {
    label: "Why now",
    title: "Human skills in the age of AI.",
    text: [
        "As technology transforms the way we work, our ability to listen, adapt, collaborate and respond creatively becomes increasingly important.",
        "CuePoint creates a space to practise these capabilities through live musical interaction.",
    ],
}

export const team = {
    label: "The Team",
    title: "Different worlds. One practice.",
    members: [
        {
            name: "Arvid Jullander",
            lines: ["Award-winning bassist", "Hundreds of recordings", "Stages worldwide"],
            url: "https://www.jullander.com",
            image: { src: "/media/img/team-arvid-520.webp", alt: "Arvid Jullander" },
        },
        {
            name: "Jana-Verena Gerhart",
            lines: ["Business School Professor", "Classically Trained Cellist"],
            url: "https://jvgerhart.de",
            image: { src: "/media/img/team-jana-520.webp", alt: "Jana-Verena Gerhart" },
        },
        {
            name: "Ossian Ward",
            lines: ["Drummer & Producer", "“Live Album of the Year”- awardee (Lira)"],
            url: "",
            image: { src: "/media/img/team-ossian-520.webp", alt: "Ossian Ward" },
        },
        {
            name: "Niklas Egels Zandén",
            // The first line is shown in bold.
            lines: [
                "Professor of Management",
                "Programme Director, MSc in Management",
                "Director, Centre for Business in Society",
            ],
            boldFirstLine: true,
            url: "https://www.gu.se/en/about/find-staff/niklasegels-zanden",
            image: { src: "/media/img/team-niklas-520.webp", alt: "Niklas Egels Zandén" },
        },
    ],
}

export const whyItWorks = {
    label: "Ask the professor",
    title: "Why it works.",
    intro: {
        title: ["Professor", "Niklas Egels Zandén"],
        text: "on the role of art and music in developing the skills traditional leadership training struggles to reach.",
    },
    videos: [
        {
            src: "/media/video/why-1.mp4",
            poster: "/media/img/why-art",
            title: "Professor Niklas Egels Zandén: Why art?",
        },
        {
            src: "/media/video/why-2.mp4",
            poster: "/media/img/why-music",
            title: "Professor Niklas Egels Zandén: Why music?",
        },
        {
            src: "/media/video/why-3.mp4",
            poster: "/media/img/why-practice",
            title: "Professor Niklas Egels Zandén: What does it look like in practice?",
        },
    ],
}

/** "The science behind the practice" – its own lavender section after "Why it works". */
export const research = {
    label: "The science behind the practice",
    title: "Beyond conventional leadership training.",
    text: [
        "Research on arts-based leadership development suggests that experiential engagement with the arts can foster self-awareness, interpersonal skills and new ways of thinking.",
        "Jazz improvisation offers a particularly compelling setting for practising these capabilities under conditions of uncertainty.",
    ],
    // Independent examples at other schools – NOT partners, NOT evidence for CuePoint.
    schools: {
        label: "Precedents",
        title: "Jazz and improvisation in management education.",
        intro: "Leading business schools have used jazz and improvisation to teach leadership and teamwork. A few independent examples:",
        note: "Independent programmes at other institutions, listed for context. They are not affiliated with CuePoint and are not evidence of its effectiveness.",
        items: [
            {
                school: "Harvard Business School",
                title: "What Managers Can Learn from Jazz Improvisation",
                text: "In the elective course Managing Human Capital, Professor Ethan Bernstein and jazz musician and scholar Frank Barrett use jazz improvisation as a model for the collaboration organisations need.",
                url: "https://www.hbs.edu/news/stories/jazz-improvisation-video",
            },
            {
                school: "MIT Sloan Executive Education",
                title: "Unlocking the Power of Perspectives",
                text: "A two-day course led by artist Aithan Shapira and Professor Wanda Orlikowski. It draws on the work of jazz musicians to explore how leaders hold multiple perspectives and collaborate through change.",
                url: "https://executive.mit.edu/course/unlocking-the-power-of-perspectives/a046g00000PI9BuAAL.html",
            },
            {
                school: "Fordham University, Gabelli School of Business",
                title: "Improvising Leadership with Jazz at Lincoln Center",
                text: "For two decades, the Syncopated Leadership workshop has had participants – most with little musical experience – write and perform a blues with professional musicians, to practise listening and adapting as a team.",
                url: "https://digital.gabelli.fordham.edu/issue/spring-2026/improvising-leadership-with-jazz-at-lincoln-center-what-the-blues-can-teach-business-teams/",
            },
            {
                school: "Johns Hopkins Carey Business School",
                title: "Organizational Improvisation",
                text: "An executive education seminar that aims to give leaders the mindset and skills to act in a dynamic and unpredictable business environment.",
                url: "https://webapps.jhu.edu/carey_more_info/exec-ed-seminars/pdf/Organizational%20Improv.pdf",
            },
        ],
    },
    studies: {
        label: "Selected research",
        items: [
            {
                title: "Outcomes of Art-Based Leadership Development",
                authors: "Sandberg",
                year: "2024",
                text: "A systematic review of 31 empirical studies. Promising results, with a call for more robust long-term research.",
                url: "https://www.mdpi.com/2076-328X/14/8/714",
            },
            {
                title: "Understanding Arts-Based Methods in Managerial Development",
                authors: "Taylor & Ladkin",
                year: "2009",
                text: "The theoretical foundations of arts-based leadership development.",
                url: "https://doi.org/10.5465/amle.2009.37012179",
            },
            {
                title: "The Impact of Arts-Based Leadership Development on Leader Mind-Set",
                authors: "Garavan et al.",
                year: "2015",
                text: "A field experiment on arts-based leadership training.",
                url: "https://napier-repository.worktribe.com/output/173203/the-impact-of-arts-based-leadership-development-on-leader-mind-set-a-field-experiment",
            },
            {
                title: "Pedagogical Learnings for Management Education",
                authors: "Kerr & Lloyd",
                year: "2008",
                text: "A three-year study of Management Jazz, an arts-based management development programme.",
                url: "https://ideas.repec.org/a/cup/jomorg/v14y2008i05p486-503_00.html",
            },
        ],
    },
}

export const difference = {
    label: "What makes CuePoint different",
    title: "Leadership, rehearsed.",
    text: "CuePoint offers a training environment for leadership and collaboration — not just a musical experience, or a talk about what business can learn from jazz.",
    items: [
        {
            title: "Live and unscripted",
            text: "Participants face situations that genuinely arise in the moment.",
        },
        {
            title: "Experiential",
            text: "Skills are experienced and practised, not just discussed.",
        },
        {
            title: "Research-informed",
            text: "Academic knowledge combined with professional musical experience.",
        },
        {
            title: "Accessible to everyone",
            text: "No musical experience required.",
        },
    ],
}

/**
 * Topics. `color` is one of: peach, purple, yellow, lavender, terracotta, salmon.
 * Leave `text` empty ("") to show a topic without the open/close arrow.
 */
export const topics = {
    title: "Topics",
    items: [
        {
            title: "Leading Through Uncertainty",
            text: "Develop the ability to respond effectively when conditions change and established plans no longer work.",
            color: "peach",
        },
        {
            title: "Leadership Agility",
            text: "Expand your leadership repertoire. Recognise when to take initiative, support others or step back.",
            color: "purple",
        },
        {
            title: "Executive Presence",
            text: "Communicate with clarity, confidence and impact, even in unfamiliar situations.",
            color: "yellow",
        },
        {
            title: "Collective Performance",
            text: "Turn individual expertise into shared performance through active listening, coordination and collaboration.",
            color: "lavender",
        },
        {
            title: "Psychological Safety",
            text: "Practise the behaviours that encourage people to contribute, take interpersonal risks and build on each other's ideas.",
            color: "terracotta",
        },
        {
            title: "Collective Intelligence",
            text: "Unlock the ability of a team to create something that no individual could accomplish alone.",
            color: "salmon",
        },
    ],
} as const

export const scienceWeek = {
    label: "Straight from the Berlin Science Week",
    title: "CuePoint @ Berlin Science Week",
    youtubeId: "SejLsajk_-A",
    poster: "/media/img/berlin-science-week",
    videoTitle: "CuePoint at Berlin Science Week (YouTube)",
}

export const partners = {
    title: "Developed in practice.",
    text: "The workshops were developed and first implemented with management students at the University of Gothenburg, including immersive sessions at Utopia Jazz Club as well as faculty workshops funded by the Sten A Olsson Foundation.",
    logos: [
        {
            name: "University of Gothenburg, School of Business, Economics and Law",
            url: "https://www.gu.se/handelshogskolan",
            src: "/media/img/logo-gu-400.webp",
            width: 180,
            height: 101,
        },
        {
            name: "Utopia Jazz Club",
            url: "https://utopiajazz.com",
            src: "/media/img/logo-utopia-240.webp",
            width: 104,
            height: 133,
        },
        {
            name: "Sten A Olssons Stiftelse för Forskning och Kultur",
            url: "https://stenastiftelsen.se",
            src: "/media/img/logo-stenastiftelsen-400.webp",
            width: 180,
            height: 71,
        },
    ],
}

export const contact = {
    label: "Contact",
    title: ["What does your", "organisation", "need to rehearse?"],
    text: "Tell us where your team needs to listen more closely, coordinate more effectively or move forward when plans change.",
    image: {
        src: "/media/img/contact",
        widths: [700, 1200],
        width: 1200,
        height: 800,
        alt: "Jana-Verena Gerhart speaking during a CuePoint workshop",
    },
}

/** The entry screen: "Access" opens the site, "Experience" starts the short quest (ADR-0012). */
export const quest = {
    label: "Welcome",
    title: "How would you like to enter?",
    text: "Open the site right away, or take thirty seconds to try what we do: listen, then follow.",
    access: "Access",
    experience: "Experience",
    experienceHint: "A short listening game, with sound",
    skip: "Skip and open the site",
    replay: "Listen again",
    tryLink: "Try the experience",
    questTitle: "Listen. Then follow.",
    questText: "Four spots on the stage, four tones. Listen to the short phrase, then repeat it in the same order.",
    listening: "Listening…",
    yourTurn: "Your turn. Repeat the phrase.",
    again: "Not quite. Listen once more.",
    solved: "In tune. Welcome.",
    open: "Open the site",
    soundHint: "No sound? Watch the figure: it jumps to each spot.",
    positionLabel: "Stage spot",
}
