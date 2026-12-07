/**
 * Only one video plays at a time.
 * Same idea (and event name) as the Framer code component VideoProgressBar.tsx:
 * when a video starts, it announces itself and every other player pauses.
 */
export const PLAY_COORDINATION_EVENT = "cuepoint-video-play"

export function announcePlay(video: HTMLVideoElement) {
    window.dispatchEvent(new CustomEvent(PLAY_COORDINATION_EVENT, { detail: { video } }))
}

export function onOtherPlay(own: () => HTMLVideoElement | null, pause: () => void) {
    const handler = (event: Event) => {
        const playing = (event as CustomEvent<{ video?: HTMLVideoElement }>).detail?.video
        if (playing && playing !== own()) pause()
    }
    window.addEventListener(PLAY_COORDINATION_EVENT, handler)
    return () => window.removeEventListener(PLAY_COORDINATION_EVENT, handler)
}
