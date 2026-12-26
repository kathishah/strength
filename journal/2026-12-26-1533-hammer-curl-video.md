# The hammer curl card plays the whole video (2026-12-26)

Result, written after the change. Follows [the one-repetition GIF](2026-12-26-1526-hammer-curl-clip.md), which the owner found too short. Branch `program-arms-shoulders`, not committed, not deployed. Behaviour is in [the spec](../docs/SPEC-strength.md), 4.5.6 and v1.25.

- **Measured** on the 19 s source: a GIF of all of it, 300 px wide at 10 frames a second, was 12.0 MB; a silent H.264 MP4 at 530 x 950 and 30 frames a second was 1.4 MB. The owner chose the video.
- `app/img/cross-body-hammer-curl.mp4` replaces the GIF there. Both, and the source, are in `private/exercise-images/cross-body-hammer-curl/`.
- The card plays it in `clip()` in `app/js/ui/day-screen.js`: loaded whole, then played from memory, so the existing service worker can cache it.
- `node --test`: 765 tests, all pass. It caught a first version that pulled the sign-in code into the demo.
- **Rights:** as before, the video is someone else's, and `--include-images` would publish all of it.
