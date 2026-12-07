"use client"

import { useEffect, useRef } from "react"
import { Y_GLYPH_PATH } from "./yGlyph"
import styles from "./WhyTitle.module.css"

/** Height of the serif tips of the "y" above the baseline, in em. Upside down, these are its feet. */
const FEET = 0.514
/** Size of the walking "y" compared to the letter. */
const SIZE = 0.72
/** Where the "?" bends: the cut between hook and dot, as % of the "?" box. */
const HOOK_PIVOT = { x: 0.45, y: 0.76 }

type Parts = {
    y: HTMLElement
    body: HTMLElement
    mark: HTMLElement
    hook: HTMLElement
    dot: HTMLElement
    track: HTMLElement
    legL: SVGGElement
    legR: SVGGElement
    tail: SVGGElement
}

/** Small seeded random numbers, so every run has the same uneven rhythm. */
function seeded(seed: number) {
    let a = seed
    return () => {
        a = (a + 0x6d2b79f5) | 0
        let x = Math.imul(a ^ (a >>> 15), 1 | a)
        x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x
        return ((x ^ (x >>> 14)) >>> 0) / 4294967296
    }
}

/** One animated property of one element: a list of (time, value) keyframes. */
class Line {
    private frames: { t: number; v: string; e?: string }[] = []
    constructor(
        readonly el: Element,
        public cur: string,
    ) {}
    /** Go from the current value to `v` between t0 and t1 (hold until t0). */
    to(t0: number, t1: number, v: string, easing = "ease-in-out") {
        this.frames.push({ t: t0, v: this.cur, e: easing }, { t: t1, v })
        this.cur = v
    }
    play(total: number, delay: number) {
        const frames: Keyframe[] = [{ offset: 0, transform: this.frames[0]?.v ?? this.cur }]
        for (const f of this.frames) frames.push({ offset: Math.min(f.t / total, 1), transform: f.v, easing: f.e ?? "linear" })
        frames.push({ offset: 1, transform: this.cur })
        return this.el.animate(frames, { duration: total, delay, fill: "forwards" })
    }
}

/**
 * The "y" flips over and sneaks along the letters on its two arms, jumps over the "?",
 * bends the hook of the "?" down by 90°, takes it under its arm, pushes the text aside in
 * jerks (only "it works." and the dot stay) and hops back to the left with the hook, out of the heading.
 * All timings are in milliseconds on one shared clock.
 */
function climb(p: Parts) {
    const text = p.body.firstChild
    if (!(text instanceof Text) || !p.y.animate) return
    const fs = parseFloat(getComputedStyle(p.y).fontSize)
    const yRect = p.y.getBoundingClientRect()
    const yMid = yRect.left + yRect.width / 2
    const baselineY = yRect.top + 0.9755 * fs
    const mark = p.mark.getBoundingClientRect()
    const hookBox = p.hook.getBoundingClientRect()
    const pivot = { x: hookBox.left + HOOK_PIVOT.x * hookBox.width, y: hookBox.top + HOOK_PIVOT.y * hookBox.height }
    const shift = p.body.offsetLeft // how far the text slides left in total
    const S = SIZE
    const ground = FEET * fs // feet on the baseline

    // stops along the letters: centre of each letter, and how far down the y sits there
    const stops: { dx: number; dy: number }[] = []
    const range = document.createRange()
    for (let i = 0; i < text.length; i++) {
        range.setStart(text, i)
        range.setEnd(text, i + 1)
        const r = range.getBoundingClientRect()
        const ch = text.data[i]
        const h = ch === " " ? 0 : /[bdfhkl]/.test(ch) ? 0.72 : /[ti]/.test(ch) ? 0.62 : 0.52
        stops.push({ dx: r.left + r.width / 2 - yMid, dy: (FEET - h) * fs })
    }
    const landing = { dx: mark.right + 0.3 * fs - yMid, dy: ground } // right of the "?"

    const pose = (dx: number, dy: number, rot: number, sx = S, sy = S) =>
        `translate(${dx}px, ${dy}px) rotate(${rot}deg) scale(${sx}, ${sy})`
    const rot = (deg: number) => `rotate(${deg}deg)`

    const y = new Line(p.y, pose(0, 0, 0, 1, 1))
    const legA = new Line(p.legL, rot(0))
    const legB = new Line(p.legR, rot(0))
    const tail = new Line(p.tail, rot(0))
    const hook = new Line(p.hook, "translate(0px, 0px) rotate(0deg)")
    const dot = new Line(p.dot, "translateX(0em)")
    const track = new Line(p.track, "translateX(0px)")

    const squash = (dx: number, dy: number, r = 180, k = 0.9) => pose(dx, dy, r, S * 1.04, S * k)
    const rnd = seeded(11)
    const between = (lo: number, hi: number) => lo + (hi - lo) * rnd()
    let t = 500

    // 1. Sneak along the letters in small, uneven hops. The first one turns the y upside down:
    //    it hesitates, crouches and winds up against the turn, then lets go and overshoots.
    let at = { dx: 0, dy: 0 }
    stops.forEach((to, k) => {
        const s = k % 2 ? -1 : 1
        if (k === 0) {
            t += 700 // hesitation
            const crouch = 0.12 * fs // keeps the tip of the tail where it is while it squashes
            y.to(t, t + 650, pose(0, crouch, -12, 1, 0.8), "ease-in-out") // slowly coil up, turning back
            legA.to(t, t + 650, rot(-18))
            legB.to(t, t + 650, rot(18))
            tail.to(t, t + 650, rot(10))
            t += 650
            y.to(t, t + 110, pose(0, crouch, -15, 1, 0.79)) // a little tremble
            y.to(t + 110, t + 220, pose(0, crouch, -11, 1, 0.8))
            t += 220 + 140
            const peak = Math.min(at.dy, to.dy) - 0.32 * fs
            // let go: shoot up and spin fast ...
            y.to(t, t + 340, pose(to.dx * 0.55, peak, 150, S, S * 1.1), "cubic-bezier(.1,.8,.3,1)")
            legA.to(t, t + 340, rot(32), "ease-out")
            legB.to(t, t + 340, rot(-32), "ease-out")
            tail.to(t, t + 340, rot(-14), "ease-out")
            // ... overshoot the turn while falling ...
            y.to(t + 340, t + 720, pose(to.dx, to.dy, 210, S, S * 0.86), "ease-in")
            legA.to(t + 340, t + 720, rot(-8), "ease-in")
            legB.to(t + 340, t + 720, rot(8), "ease-in")
            // ... and swing back to the upside-down stance
            y.to(t + 720, t + 1050, squash(to.dx, to.dy, 180, 0.93), "ease-out")
            legA.to(t + 720, t + 1050, rot(0), "ease-out")
            legB.to(t + 720, t + 1050, rot(0), "ease-out")
            tail.to(t + 340, t + 1050, rot(0))
            t += 1050 + 260
        } else {
            const ms = between(420, 820)
            const lift = between(0.09, 0.26) * fs
            const tilt = between(2, 8) * s
            const swing = between(8, 22)
            const land = { dx: to.dx + between(-0.05, 0.05) * fs, dy: to.dy }
            const peak = Math.min(at.dy, to.dy) - lift
            y.to(t, t + ms * 0.5, pose((at.dx + land.dx) / 2, peak, 180 + tilt, S, S * 1.05), "ease-out")
            y.to(t + ms * 0.5, t + ms, squash(land.dx, land.dy, 180 - tilt / 2, between(0.86, 0.95)), "ease-in")
            legA.to(t, t + ms * 0.5, rot(swing * s), "ease-out")
            legA.to(t + ms * 0.5, t + ms, rot(0), "ease-in")
            legB.to(t, t + ms * 0.5, rot(-swing * s), "ease-out")
            legB.to(t + ms * 0.5, t + ms, rot(0), "ease-in")
            tail.to(t, t + ms, rot(-between(3, 9) * s))
            // now and then it stops for a moment and looks around
            t += ms + between(40, 280) + (rnd() > 0.78 ? between(350, 700) : 0)
            at = land
            return
        }
        at = to
    })

    // 2. Jump over the "?" and land on its right.
    t += 350
    {
        const ms = 1200
        const peak = ground - 1.15 * fs
        y.to(t, t + ms * 0.45, pose(at.dx + (landing.dx - at.dx) * 0.4, peak, 192, S, S * 1.06), "ease-out")
        y.to(t + ms * 0.45, t + ms, squash(landing.dx, landing.dy), "ease-in")
        legA.to(t, t + ms * 0.45, rot(24), "ease-out")
        legA.to(t + ms * 0.45, t + ms, rot(0), "ease-in")
        legB.to(t, t + ms * 0.45, rot(-24), "ease-out")
        legB.to(t + ms * 0.45, t + ms, rot(0), "ease-in")
        tail.to(t, t + ms, rot(10))
        t += ms
    }

    // 3. Bend the hook of the "?" down by 90° (towards the y), then take it under the arm.
    t += 600
    y.to(t, t + 300, squash(landing.dx, landing.dy, 180, 0.84)) // crouch
    y.to(t + 300, t + 1000, pose(landing.dx, landing.dy, 186, S, S * 1.03))
    legA.to(t, t + 1000, rot(-20))
    legB.to(t, t + 1000, rot(20))
    hook.to(t + 200, t + 1200, "translate(0px, 0px) rotate(90deg)", "cubic-bezier(.5,0,.8,.6)")
    t += 1400
    const carry = (dx: number, dyBob = 0, r = 90) =>
        `translate(${yMid + dx - 0.05 * fs - pivot.x}px, ${baselineY - 0.5 * fs + dyBob - pivot.y}px) rotate(${r}deg)`
    hook.to(t, t + 700, carry(landing.dx))
    y.to(t, t + 700, pose(landing.dx, landing.dy, 180))
    legA.to(t, t + 700, rot(0))
    legB.to(t, t + 700, rot(0))
    dot.to(t + 300, t + 800, "translateX(-0.13em)", "ease-out") // the dot is a full stop now
    t += 1100

    // 4. Shove the text to the left in jerks. The y is part of the text and goes along.
    const cuts = [0.2, 0.36, 0.7, 1]
    let done = 0
    for (const cut of cuts) {
        const from = -shift * done
        const to = -shift * cut
        y.to(t, t + 350, pose(landing.dx, landing.dy, 172, S * 1.06, S * 0.86), "ease-in-out") // wind up
        legA.to(t, t + 350, rot(26))
        legB.to(t, t + 350, rot(-26))
        hook.to(t, t + 350, carry(landing.dx, 0, 80))
        track.to(t + 350, t + 560, `translateX(${to}px)`, "cubic-bezier(.1,.9,.2,1)") // the jerk
        y.to(t + 350, t + 560, pose(landing.dx, landing.dy, 188, S * 0.97, S * 1.04), "cubic-bezier(.1,.9,.2,1)")
        legA.to(t + 350, t + 560, rot(-16), "ease-out")
        legB.to(t + 350, t + 560, rot(16), "ease-out")
        hook.to(t + 350, t + 560, carry(landing.dx, 0, 98), "ease-out")
        y.to(t + 560, t + 1000, pose(landing.dx, landing.dy, 180))
        legA.to(t + 560, t + 1000, rot(0))
        legB.to(t + 560, t + 1000, rot(0))
        hook.to(t + 560, t + 1000, carry(landing.dx, 0, 90))
        t += 1000 + (cut === 0.36 ? 400 : 0)
        done = cut
        void from
    }

    // 5. Hop back to the left over the letters, the hook under the arm, and out at the left edge.
    t += 500
    const exit = shift - yMid - 0.7 * fs // far enough left that nothing of it is in the heading any more
    const back = [
        ...stops.slice().reverse(),
        { dx: (stops[0].dx + exit) / 2, dy: ground },
        { dx: exit, dy: ground },
    ]
    let from = landing
    back.forEach((to, k) => {
        const ms = between(340, 640)
        const s = k % 2 ? -1 : 1
        const lift = k === 0 ? 0.4 : between(0.12, 0.3)
        const peak = Math.min(from.dy, to.dy) - lift * fs
        const mid = { dx: (from.dx + to.dx) / 2, dy: peak }
        const swing = between(18, 32)
        y.to(t, t + ms * 0.5, pose(mid.dx, mid.dy, 180 + between(2, 8) * s, S * 0.97, S * 1.07), "ease-out")
        y.to(t + ms * 0.5, t + ms, squash(to.dx, to.dy, 180 - between(1, 4) * s, between(0.82, 0.92)), "ease-in")
        hook.to(t, t + ms * 0.5, carry(mid.dx, mid.dy - ground, 90 - between(3, 10) * s), "ease-out")
        hook.to(t + ms * 0.5, t + ms, carry(to.dx, to.dy - ground, 90 + between(1, 6) * s), "ease-in")
        legA.to(t, t + ms * 0.5, rot(swing * s), "ease-out")
        legA.to(t + ms * 0.5, t + ms, rot(-8 * s), "ease-in")
        legB.to(t, t + ms * 0.5, rot(-swing * s), "ease-out")
        legB.to(t + ms * 0.5, t + ms, rot(8 * s), "ease-in")
        tail.to(t, t + ms, rot(between(6, 16) * s))
        t += ms + between(0, 160) + (rnd() > 0.85 ? between(250, 500) : 0)
        from = to
    })

    const timing = { total: t + 200, delay: 400 }
    const anims = [y, legA, legB, tail, hook, dot, track].map((l) => l.play(timing.total, timing.delay))
    // when the y has left, take it (and the hook) out of sight
    Promise.all(anims.map((a) => a.finished))
        .then(() => {
            // hidden, not removed: removing it from the line would move the text
            p.y.style.visibility = "hidden"
            p.hook.style.visibility = "hidden"
        })
        .catch(() => {})
}

/**
 * "Why it works?" → "it works."
 * When the heading scrolls into view, the "y" does the work (see climb): it ends with the hook
 * of the "?" under its arm and leaves; "Wh" has been shoved out to the left. Plays once.
 * Reduced motion: the final text "it works." is shown straight away (see CSS).
 */
export function WhyTitle({ from, to }: { from: string; to: string }) {
    const root = useRef<HTMLSpanElement>(null)
    const y = useRef<HTMLSpanElement>(null)
    const body = useRef<HTMLSpanElement>(null)
    const mark = useRef<HTMLSpanElement>(null)
    const hook = useRef<HTMLSpanElement>(null)
    const dot = useRef<HTMLSpanElement>(null)
    const track = useRef<HTMLSpanElement>(null)
    const legL = useRef<SVGGElement>(null)
    const legR = useRef<SVGGElement>(null)
    const tail = useRef<SVGGElement>(null)

    // "Why it works?" → ["Wh", "y"], "it works", "?"
    const space = from.indexOf(" ")
    const head = from.slice(0, space)
    const tailText = from.slice(space + 1)
    const lead = head.slice(0, -1)
    const letter = head.slice(-1)
    const rest = tailText.slice(0, -1)
    const question = tailText.slice(-1)

    useEffect(() => {
        const el = root.current
        if (!el || typeof IntersectionObserver === "undefined") return
        const io = new IntersectionObserver(
            ([entry]) => {
                if (!entry.isIntersecting) return
                io.disconnect()
                const p = {
                    y: y.current,
                    body: body.current,
                    mark: mark.current,
                    hook: hook.current,
                    dot: dot.current,
                    track: track.current,
                    legL: legL.current,
                    legR: legR.current,
                    tail: tail.current,
                }
                if (!p.y || !p.body || !p.mark || !p.hook || !p.dot || !p.track || !p.legL || !p.legR || !p.tail) return
                if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) climb(p as Parts)
                el.dataset.play = "true"
            },
            { threshold: 0.8 },
        )
        io.observe(el)
        return () => io.disconnect()
    }, [])

    return (
        <span ref={root} className={styles.root}>
            <span className="visually-hidden">{to}</span>
            <span className={styles.mask} aria-hidden="true">
                <span ref={track} className={styles.track}>
                    <span className={styles.lead}>{lead}</span>
                    <span ref={y} className={styles.y}>
                        <span className={styles.yText}>{letter}</span>
                        {/* Same "y" as an outline, so its arms, legs and tail can move on their own. */}
                        <span className={styles.walker}>
                            <svg className={styles.walkerSvg} viewBox="-10 -530 529 730" focusable="false">
                                <defs>
                                    <path id="why-y-glyph" d={Y_GLYPH_PATH} />
                                    <clipPath id="why-y-tail">
                                        <rect x="-20" y="-200" width="560" height="206" />
                                    </clipPath>
                                    <clipPath id="why-y-torso">
                                        <rect x="-20" y="-4" width="560" height="124" />
                                    </clipPath>
                                    <clipPath id="why-y-left">
                                        <rect x="-20" y="108" width="322" height="440" />
                                    </clipPath>
                                    <clipPath id="why-y-right">
                                        <rect x="299" y="108" width="240" height="440" />
                                    </clipPath>
                                </defs>
                                {/* Font units run upwards, so flip the drawing. */}
                                <g transform="scale(1,-1)" fill="currentColor">
                                    <g ref={tail} className={styles.tail}>
                                        <use href="#why-y-glyph" clipPath="url(#why-y-tail)" />
                                    </g>
                                    <use href="#why-y-glyph" clipPath="url(#why-y-torso)" />
                                    <g ref={legL} className={styles.legL}>
                                        <use href="#why-y-glyph" clipPath="url(#why-y-left)" />
                                    </g>
                                    <g ref={legR} className={styles.legR}>
                                        <use href="#why-y-glyph" clipPath="url(#why-y-right)" />
                                    </g>
                                </g>
                            </svg>
                        </span>
                    </span>
                    <span className={styles.space}> </span>
                    <span ref={body}>{rest}</span>
                    <span ref={mark} className={styles.mark}>
                        <span ref={hook} className={styles.hook}>{question}</span>
                        <span ref={dot} className={styles.dot}>{question}</span>
                    </span>
                </span>
            </span>
        </span>
    )
}
