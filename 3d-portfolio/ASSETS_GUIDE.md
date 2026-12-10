# Rida's personalized portfolio

The homepage features Nexus, Video Streaming Platform (SwiftStream), AI Interview Coach, AI Navigator, and Bill Reader, in that order.

## Connected media

Each folder below contains a `cover.png` extracted from your recording and an optimized `videos/demo.mp4` connected to the project dialog:

- `public/assets/projects/nexus/`
- `public/assets/projects/video-streaming-platform/`
- `public/assets/projects/ai-interview-coach/`
- `public/assets/projects/ai-navigator/`
- `public/assets/projects/bill-reader/`

Your original recordings remain in those video folders. Only the optimized `demo.mp4` versions are intended for deployment. Replace covers and demos using the same filenames to update the site. Refresh locally; redeploy for hosted changes.

Extra screenshots are optional. Add them to a project's `screenshots/` directory and list browser paths in its `screenshots` array in `src/data/projects.tsx`. Browser paths begin with `/assets/`, without `public`.

## Logos and identity

All seven supplied skill logos are connected. No more logos are required. The other technology icons reuse the existing assets.

Only GitHub and LinkedIn are shown as social profiles. Instagram and Facebook are excluded. Bill Reader has no repository link. Nexus uses your supplied GitHub and Vercel URLs.

The resume is `public/Rida_Zainab_Resume.pdf`. The two site fonts are stored locally in `public/fonts/` with their open-source licenses, so builds do not fetch Google Fonts.

## Running and deployment

Run `npm run dev` to preview locally, or `npm run build` then `npm start` for a production preview.

Set `NEXT_PUBLIC_SITE_URL` to your portfolio domain before deployment. Contact-form delivery requires a valid `RESEND_API_KEY` and a sender approved by your Resend account. The direct email link is also available. Secrets are not included in this guide.
