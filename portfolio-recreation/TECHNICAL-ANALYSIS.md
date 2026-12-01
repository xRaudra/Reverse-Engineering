# Reference analysis

Reference inspected on 1 December 2026. The initial link traversal found the three primary pages and eight project case studies. The public sitemap added `/agents`. Case-study and dossier links surfaced Tara, Lorem, four concept case studies and four stand-alone prototypes. `/resume` resolves to `/about`.

## Stack and delivery

- Server-rendered HTML with streamed React Server Component records, chunks under `/_next/static/`, a Next router announcer, and a named Turbopack runtime identify the Next.js App Router. The public runtime includes React 19.3 canary build `3f0b9e61-20260317`. Public production assets do not establish the full dependency manifest or a definitive Next.js patch version.
- The inspected documents include route-specific minified CSS, generated font classes, local WOFF2 subsets and utility-style classes on legacy pages. Computed styles identify Inter Tight as the main current portfolio face. Public CSS also includes Inter, Poppins, Playfair Display, Geist Mono, IBM Plex Sans, Roboto, Lato and other route-specific faces.
- The inspector and motion modules contain calls to `requestAnimationFrame`, `ResizeObserver` and `IntersectionObserver`. Stylesheets define responsive rules, CSS keyframes and reduced-motion overrides. The inspected bundles did not establish use of GSAP, Framer Motion or Lenis.
- Browser responses included HTML, Next.js client-navigation fetches, CSS, scripts, fonts, images and some video. The original also makes Google Analytics and Microsoft Clarity requests. The Lorem route initiated reads of `/api/stt` and `/api/voice` at load. The recreation uses local state for demos and does not include analytics or call the reference APIs.

## Layout and interaction

| Surface | Reference observations |
| --- | --- |
| Header and hero | 92px header. At 1440×900, the two-line heading is 176px and begins at y=164. At 768×1024 it is 92px at y=172. At 390×844 it is 76px at y=156. Split inspector layers share the same layout, with a measured design region over the live page. |
| Work gallery | Full-bleed horizontal strip of 512px-tall desktop previews with phone and desktop aspect ratios, followed by a skill tile grid and testimonial cards. The homepage work anchor is `#work`. The reference couples scroll visibility and reduced-motion behavior to motion controls. |
| Responsive layout | The reference styles use 1100px and 760px for the skills grid, 900px for the single-column work index and case-study rail collapse, and around 700px for compact inspector controls. |
| Case studies | Shared left metadata rail and 660px text column on desktop. Uniquefit uses a separate editorial layout with a teal intro band. Microsoft, AMN Healthcare and Adani expose a lock screen and public preview. |
| Other routes | Tara is a centered sandbox chat with service and booking steps. The dossier resembles a terminal document. Lorem opens from a voice-first launch screen. The four independent concepts pair editorial case studies with runnable demonstrations. |

## Verification

The production build generated all 22 pages, the 404 and the text dossier. Playwright loaded all 22 pages in Chromium at 1440×900, 768×1024 and 390×844, checked route and link coverage, tested for horizontal viewport overflow and JavaScript page errors, and exercised the inspector slider, gallery controls, case-study navigation, public lock forms, Tara booking and login, a concept prototype, and Lorem text replies. The local production server also returned the expected responses for the résumé redirect and 404.

Paired screenshots covered the major route templates and full-height homepage at all three viewport sizes. The first comparisons identified the sticky footer showing through the hero and a two-column Work layout persisting through tablet width. Iteration corrected both, and adjusted heading balance, hero pad and letter spacing, ruler placement, mobile About sizing and the case-study lock composition. The mean per-channel absolute pixel difference in the follow-up homepage screenshots fell from 21.58% to 2.88% at 1440px, 13.72% to 3.07% at 768px, and 6.87% to 3.65% at 390px. These full-viewport averages include blank space and are useful for comparing those iterations, not for certifying visual equivalence.

## Remaining differences

- Work artwork, product screens, marks and portraits use original CSS illustrations, typeset text and monograms. Reference photographs, video, proprietary interfaces and client media were not redistributed. The independently licensed Inter Tight typeface loads through Google Fonts.
- Deep case-study content is condensed. Prototype videos, the reference’s full set of figures, and detailed article transitions are missing. The intro choreography, moving previews and the inspector measurements are approximations.
- The case-study forms reproduce the public state and link to the original password workflow. They do not authenticate against the original site.
- Tara uses a local scripted flow with a test code and no real booking integration. Lorem offers local text responses and optional browser speech playback. Live microphone transcription, generated layouts and the source's server-side voice and model services are absent.
- The four concept prototypes use visually distinct interfaces and sample data. They cover the central interaction in each concept. Some secondary paths, assets, embedded media and research notes are omitted.

## Homepage motion follow-up

Timed desktop and mobile captures showed a staged startup. A dark grid draws in, a cursor traces the wireframe, the dark design fills in, then a horizontal edge travels down the page to expose the split view. The recreation now stages those phases over about five seconds. The inspection action opens an animated panel with measured layout, computed type values, layer navigation and CSS copying.

The reference also runs separate demonstrations within the six skill tiles. The recreation now animates the tool fan, crossfades the four research charts, pans and clicks through the phone prototype, stages Tara’s typing and booking UI, cycles component variants, and previews code changes. The gallery moves at about 50 pixels per second with a pause control that follows its viewport visibility. Contact and footer reveals are triggered by scrolling. The demo frames use independently rendered artwork and their choreography approximates the original timing.

## Pointer and footer follow-up

The hero divider follows mouse movement across the canvas and recenters at the header or when the mouse leaves. Its controls move along with it, and opening the inspector holds the divider at the design edge. The footer uses separately rendered glyphs, magnifies the letters near the pointer, and redistributes spacing to keep the letter under the pointer anchored. The footer effect respects reduced motion, and the hero retains touch and keyboard controls. The footer credit identifies the recreation.

## Laptop geometry and hero controls

Browser measurements of the homepage at 1280×720, 1366×768, 1440×900, 1920×1080, and 2560×1440 showed the heading growing with both viewport dimensions, capping at 200px and moving downward on taller screens. The recreation matches the measured heading size, position and bounds and uses the centered content rail for the homepage sections.

The reference bundle updates the mask and divider together from pointer coordinates and uses a separate tween for button actions and recentering. The recreation writes the same unrounded position to the mask, divider and controls without a transition during pointer tracking. It eases the button and recenter actions. The reference exposes all of the design layer with its Design file button and opens the inspector from a separate control. At the user's request the recreation opens the inspector from either control. Live page shows the original live-layer view with its overlay fully retracted. Escape returns to the previous divider position.

## Inspect mode states

The unlocked design preview shows the grid, ruler and measured heading. The locked canvas keeps the hovered layer separate from the clicked layer. Hovering marks the candidate and displays its distances, while the left panel continues to show the selected layer. Selecting a layer updates the panel with bounds, position, typography, color and copyable CSS or Tailwind values. This recreation starts each inspection on the Home frame to match the supplied screenshots. The reference can retain a different previously selected layer.

## Navbar, grid and laptop layout follow-up

The homepage split recenters over the identity and each navigation link. Pointer tracking resumes as soon as the pointer leaves those links. The grid starts at the same horizontal coordinate as the identity, including on ultrawide screens.

The comparison covered Work, About, the eight project case studies and four concept articles at laptop and desktop sizes. Work uses the reference's 600px desktop card height and grid gap. About shifts to a compact introduction on screens 720px tall or shorter, and the project studies share the measured content and metadata rails. Work and each project link to the original site for its original media and writing.

## Local content and media follow-up

At the user's request, the build bundles public reference photographs, project stills, charts, videos, and article copy for replacement with the user's own material. The independent templates render that content from local files. The site has no links to the reference domain and fetches no files from it in the browser. Work previews play only when visible, and the Uniquefit article includes its three controlled video players. Proprietary product screenshots are presented as media. The live project interactions and protected case-study contents are outside this static recreation.

## Public media audit

The media pass checked the 22 reachable routes, including public prototypes, and scrolled through each page to trigger lazy-loaded assets. The bundle adds the original same-origin images and videos found in those pages, including original files behind image-optimization URLs. Media is served from `media/` without recompression. The build continues to use the recreation's interactive components, so a few original previews are presented as stills or controlled clips. Private and password-protected pages were outside the audit.
