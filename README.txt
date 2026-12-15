PHATARIAN PRODUCT VIEWER
========================

AUTOMATIC PRODUCT DISCOVERY
----------------------------
The viewer lists every .html file in product_pages/ from the configured GitHub repository. Adding a product does not require editing index.html.

GITHUB CONFIGURATION
--------------------
GitHub Pages URLs in the form https://OWNER.github.io/REPOSITORY/ are detected automatically. For localhost or a custom domain, edit core/github-loader.js and set owner, repo and branch. The repository must be public for unauthenticated API access.

ADD A PRODUCT
-------------
1. Add a .html file inside product_pages/.
2. Mark each upload target with a unique data-image-slot and optional data-image-label, e.g.:

   <div data-image-slot="hero" data-image-label="Product Hero">
     <span>UPLOAD IMAGE</span>
   </div>

3. Before </body>, include: <script src="../core/product-bridge.js"></script>
4. Commit/push. On the next viewer load, the page appears automatically in Product Selector and its image slots are detected automatically.

IMAGE UPLOAD
------------
Choose a product and slot, then upload an image. Preview images remain in browser memory for the current session; they are not saved into the HTML or GitHub.

RUN LOCALLY
-----------
Do not open index.html via file://. Run `python -m http.server 8000` from the project folder and open http://localhost:8000. Configure owner/repo in core/github-loader.js first.

LIMITATIONS
-----------
- Private repositories need an authenticated service/backend; do not put a personal access token in client-side code.
- GitHub unauthenticated API rate limits apply.
- If discovery fails, a built-in fallback product list keeps the viewer usable.
