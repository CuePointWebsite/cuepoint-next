# Images and videos

## Images

Images are in `public/media/img/` as **webp**, in a few widths, e.g.
`hero-800.webp` and `hero-1460.webp`. The browser picks the right size.

In `content/site.ts` the image looks like this:

```ts
image: {
    src: "/media/img/hero",   // without "-800.webp"
    widths: [800, 1460],      // the files that exist
    width: 1460, height: 1077, // size of the biggest file
    alt: "What the photo shows",
}
```

**Add or replace an image**

1. Export the photo as JPG/PNG, at least 1400 px wide.
2. Make webp files in 2 sizes (any tool works, e.g. squoosh.app):
   `name-800.webp` and `name-1460.webp` (quality ~80).
3. Put them in `public/media/img/`.
4. Update `content/site.ts` (src, widths, width, height, alt).

Team portraits and logos use one file (e.g. `team-jana-520.webp`).

Always write an `alt` text: one short sentence about what is in the photo.

## Videos

Videos are in `public/media/video/` as **mp4** (H.264, AAC sound).
Keep each file under ~10 MB (GitHub limit is 100 MB; big files make the repo
slow). 1280 px wide is enough.

Compress with HandBrake (preset "Fast 720p30") or ffmpeg:

```bash
ffmpeg -i input.mov -vf scale=1280:-2 -c:v libx264 -crf 26 -preset slow -c:a aac -b:a 128k -movflags +faststart output.mp4
```

Each video also needs a **poster** image (the still shown before playing).

The Berlin Science Week video stays on **YouTube** (`youtubeId` in
`content/site.ts`).
