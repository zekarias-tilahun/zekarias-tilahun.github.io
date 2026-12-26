# Zekarias Tilahun Kefato

This static academic homepage runs on [GitHub Pages](https://zekarias-tilahun.github.io/). The repository root contains the published files. A browser and a local HTTP server are enough to preview changes.

## Preview and publish

Run this command from the repository root.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [the local homepage](http://127.0.0.1:8000/). Use the server so that paths starting with `/` resolve from the site root. Stop the server with Ctrl+C.

Check the desktop and mobile layouts, navigate with Tab and Enter, open the selected papers and test the CV download. Check that [the old homepage address](http://127.0.0.1:8000/zack/) redirects to the root.

Commit and push the intended changes to `main`. In GitHub, check **Settings → Pages** for the publishing source and **Actions** for the deployment status. After deployment, check the public homepage and download the PDF again.

## Replace the CV

1. Replace `assets/cv/CV.pdf` with the public version of the CV. Keep the private application copy and its personal contact details outside the repository. Keep the exact capitalisation because GitHub Pages treats paths as case-sensitive.
2. Update the copy at `resources/docs/cv.pdf` for visitors with bookmarks to the previous address. From the repository root, run `cp assets/cv/CV.pdf resources/docs/cv.pdf`.
3. Review the applied research, highlights and selected publications in `index.html` against the new CV.
4. Click **Download CV** in the local preview and open the downloaded file. Commit both PDFs and any page edits.

## Maintain the site

- Edit the biography, applied research, professional highlights and contact details in `index.html`. Keep the title, description, social preview and JSON-LD in the head in sync with changes to the name or role.
- To feature a different paper, edit a publication `<li>` in `#publications`. Update the venue, title and URL together. Label direct PDF links with “(PDF)”. Keep the selection in sync with both CVs. The Google Scholar link below the list points to the full bibliography.
- Replace the portrait at `resources/images/zack.jpg`. Update the image dimensions in `index.html` if they change. If the filename changes, update both the image source and the social preview URL.
- Edit colours, typography, the grayscale portrait and responsive layouts in `assets/site.css`. The mobile menu uses `assets/site.js`. The navigation links remain visible with JavaScript disabled.
- Keep `zack/index.html` as a redirect for existing links. If the site address changes, update the canonical URLs, social preview, JSON-LD, `robots.txt` and `sitemap.xml`.

## Profile links to confirm

The homepage uses the full-name LinkedIn address from the original header. LinkedIn blocked automated checks of both original addresses. Confirm the public URL in the introductory profile links.

Check the email address manually by opening the contact link in your mail client.
