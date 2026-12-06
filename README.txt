PHATARIAN PRODUCT VIEWER
========================

CONTENTS
--------
index.html
    Main application shell. Contains product selector, aspect-ratio controls,
    image upload controls and capture button.

core/
    core.css          Shared viewer and control styling.
    ratio.js          Aspect-ratio calculation and canvas sizing.
    image-loader.js   Receives image-slot metadata and sends uploaded images
                      to the selected product page.
    capture.js        Captures the visible canvas and exports a PNG.
    app.js            Product-page selection.

product_pages/
    side_panel.html   Side Panel Browser 2.0 presentation with six sections
                      and seven dynamic image slots.
    maxblend.html     Starter product-page template.
    cad_rebuild.html  Starter product-page template.

HOW TO RUN
----------
1. Extract the ZIP while preserving the folder structure.
2. Open a terminal in the extracted folder.
3. Start a local web server, for example:

   Python:
       python -m http.server 8000

4. Open:
       http://localhost:8000

Do not open index.html directly with file://. Screen Capture API and
cross-document communication work more reliably from localhost or HTTPS.

HOW TO ADD A PRODUCT PAGE
-------------------------
1. Create a new HTML file inside product_pages/.
2. Add image placeholders using this pattern:

   <div data-image-slot="unique-id" data-image-label="Readable image name">
       <span>IMAGE PLACEHOLDER</span>
   </div>

3. Add the small bridge script shown at the bottom of side_panel.html.
   It reports slots to the parent and receives PHATARIAN_SET_IMAGE messages.
4. Add an option for the new page to the product selector in index.html.

IMAGE UPLOAD
------------
Choose a product, select an image slot from the dropdown, then click
UPLOAD IMAGE. The uploaded image is held in memory for the current page
session; it is not written back into the product HTML or saved permanently.
Reloading the page clears uploaded previews.

ASPECT RATIO
------------
The ratio controls resize the centered product canvas. Any unused browser
area remains black. Product pages scroll internally inside the canvas.

SCREENSHOT
----------
Capture uses getDisplayMedia. Select the current browser tab when prompted.
The output is a PNG cropped to the visible product canvas, excluding the
global controls and black bars. Browser permissions and capture resolution
depend on the browser and operating system.

NOTES
-----
- The included MaxBlend and CAD Rebuild pages are starter templates, not
  completed product presentations.
- The Side Panel page is a refactored presentation based on the supplied
  content and visual direction. It uses dynamic image placeholders instead
  of local assets/ paths.
- Run from localhost or HTTPS.
