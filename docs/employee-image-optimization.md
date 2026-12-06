# Employee images: backend ownership and optimization

As of **3 October 2026**, every employee photo uses the `employee.image` URL
provided by the CMS. The frontend no longer contains a per-employee URL mapping,
generated WebP photos, or a photo-generation command. Employee records, names,
designations, alt text and image selection remain backend-controlled.

## Frontend behavior

`src/components/CommonComponent/employees/page.tsx` passes the backend URL to
Next Image. Missing or failed images use the existing generic
`/images/testimonial-user.svg`; this is an error placeholder, not a substitute
employee photo. If that placeholder also fails, the handler stops retrying.
The image component is keyed by the backend URL so a newly supplied URL resets
the image loading/error state.

Native lazy loading, responsive frames, alt text, loading feedback, and carousel
visibility/pause behavior remain. For supported raster sources, Next Image can
serve a resized cached response through `/_next/image?url=...`; that response is
still derived from the backend URL, not a committed local employee photo.
SVG sources bypass optimization by default. Enabling `dangerouslyAllowSVG` does
not solve oversized raster data embedded inside an SVG and is not part of this
change. [Next.js image behavior](https://nextjs.org/docs/14/app/api-reference/components/image#dangerouslyallowsvg)

The homepage fetches its main CMS data per request as of 5 October 2026;
browser/CDN/image-cache behavior still applies. Removing
the local mapping does not promise immediate refresh when a server overwrites
the bytes at the same URL. Use a new image URL for each changed photo and return
that URL through the existing API field. This also avoids Next Image's lack of
an image-cache invalidation API. [Next.js image caching](https://nextjs.org/docs/14/app/api-reference/components/image#minimumcachettl)

## Backend work to reduce image size

The earlier audit found 17 SVG photos containing large embedded raster images,
totalling **125,482,454 bytes**. This is the sum of those source files, not a
measurement of every page visit. The backend should optimize the served photos
on upload and migrate existing oversized photos; no backend changes were made
in this frontend task.

1. Decode and validate uploads, then produce a web-ready raster derivative. For
   legacy SVG photos, preserve the complete rendered canvas, transparency,
   clipping and transforms. Do not simply rename `.svg` to `.webp` or extract an
   embedded PNG while ignoring its surrounding SVG layout.
2. Preserve aspect ratio and framing. These cards display at up to 208 CSS
   pixels, so about 416 pixels supports 2x displays; retaining the existing
   450-by-450 canvas is reasonable. Do not enlarge smaller originals. Retain a
   larger derivative if another placement actually requires it. Libraries such
   as Sharp support bounded resizing without enlargement.
   [Sharp resizing](https://sharp.pixelplumbing.com/api-resize/)
3. Encode WebP (or an appropriately supported AVIF derivative), preserving
   alpha where needed. Use lossless encoding if exact decoded pixels are
   required; otherwise review a quality setting such as 80-85 against the
   original. A size budget such as 50-150 KB per portrait is a proposed review
   target, not a guarantee or reason to damage the photo. Normalize orientation
   and colour correctly and strip unnecessary metadata.
   [Sharp output options](https://sharp.pixelplumbing.com/api-output/)
4. Store the derivative in backend media storage/CDN with a new versioned or
   content-hashed filename. Update the existing `image` field only after that
   URL successfully serves the correct bytes and content type. The frontend
   API contract stays the same. Keep original media and previous URLs available
   for rollback and cached pages; do not overwrite or delete originals during
   conversion.
5. Automate this for future uploads, then verify the old-photo migration on
   staging: new URL after replacement, unchanged names/alt text, correct mobile
   and desktop crop/transparency, acceptable downloaded bytes, and no broken
   images. Measure performance again with the backend derivatives enabled.

The upload/conversion service should verify actual file contents, enforce
allowed formats, cap upload bytes and decoded pixels, and limit processing
time/concurrency. Use generated storage names. Process legacy SVGs only through
a restricted, isolated converter with scripts/external fetches disabled; do not
turn the frontend into an unrestricted remote-image proxy. These controls belong
in the backend upload pipeline. [OWASP file-upload guidance](https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html)

## Release and verification

Ship a fresh frontend build and invalidate old cached HTML through the normal
release process so newly served pages reference backend photos. An already open
old page can still request a removed local asset; the previous component has an
original-backend fallback for that case. Test this transition on staging.

The regression suite compares every homepage image source to the backend API,
checks lazy loading and both successful/failed generic fallbacks, and injects a
changed image URL into only the test browser's HTML/RSC snapshot to verify the
new photo can load without a frontend mapping. No CMS uploads or writes are
made by these tests. A concurrent CMS edit or a not-yet-revalidated homepage can
cause the source comparison to differ; compare matching snapshots.

The previous Lighthouse/byte results used local optimized copies and are
historical. Restoring the original large SVGs can increase downloads and image
processing again. Frontend lazy loading helps defer this cost; it does not
compress the original SVG files. Do not claim the earlier payload reduction or
Core Web Vitals results for this revision.
