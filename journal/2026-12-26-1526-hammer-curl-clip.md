# Hammer curl image from a video clip (2026-12-26)

Result, written after the change. Follows [the curl images](2026-12-26-1445-curl-images.md). Branch `program-arms-shoulders`, not committed, not deployed.

- The owner found the Jefit image poor and supplied a 19 s video to use instead.
- One repetition (0.1 s to 2.8 s) was converted with the local `ffmpeg`: 10 frames a second, cropped to 440 x 700 from (45, 98), scaled to 300 wide. The video's captions stay in the picture.
- It replaces `app/img/cross-body-hammer-curl.gif`. The video and a copy of the GIF are in `private/exercise-images/cross-body-hammer-curl/`; neither is committed.
- No source URL and no credit: 54 source URLs, and the catalog marks the entry `clip`.
- **Rights:** the video is someone else's. `scripts/deploy-app.sh --include-images` would publish the clip.
