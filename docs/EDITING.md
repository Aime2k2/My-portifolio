# Updating the website without touching code

All the text on the site lives in the `content/` folder, one file per section:

| File | What it controls |
| --- | --- |
| `content/profile.json` | Name, one-line role, introduction, status line, photo, bio, languages, links |
| `content/interests.json` | Research interests on the home page |
| `content/direction.json` | The paragraph under the research interests |
| `content/now.json` | The "Currently" list on the home page |
| `content/projects.json` | Projects page; projects marked *featured* also appear on the home page and CV |
| `content/experience.json` | Experience on the CV page |
| `content/education.json` | Education on the CV page |
| `content/skills.json` | Skills on the CV page |
| `content/certifications.json` | Certificates on the CV page |
| `content/awards.json` | Awards on the CV page |

The layout and code (`index.html`, `projects.html`, `cv.html`, `css/`, `js/`) never need to change for content updates.

## Option 1: edit with forms (recommended)

1. Go to **https://app.pagescms.org** and sign in with GitHub.
2. Allow Pages CMS to access the **My-portifolio** repository when GitHub asks.
3. Open the repository. The left menu shows *Profile and bio*, *Research interests*, *Currently*, *Projects*, *Experience*, *Education*, *Skills*, *Certifications* and *Awards*.
4. Edit a form and press **Save**. Pages CMS commits the change to GitHub, and the live site updates about a minute later.

Images: upload them through the *Image* fields; they are stored in `assets/images/`.

## Option 2: edit on GitHub directly

1. Open the file in `content/` on github.com and click the pencil icon.
2. Change the text between the quotes. Keep the quotes, commas and brackets as they are.
3. Click **Commit changes**.

## Uploading files (CV, thesis, certificates)

All three work the same way in Pages CMS: click the file field, upload, save.

- **CV:** *Profile and bio → CV (PDF)*. Upload into the `cv` folder. A "CV (PDF)" link appears on the home page and a "Download PDF" link on the CV page.
- **Thesis or a project report:** *Projects → open the project → PDF (thesis, report or poster)*. Upload into the `docs` folder. A "PDF" link appears next to "Code".
- **Certificates:** *Certifications → open one → Certificate file*. Upload into the `certificates` folder. A "View certificate" link appears on the CV page.

Remove sensitive details (date of birth, ID numbers, phone number) from documents before uploading: everything in this repository is public.

## Writing tips

- In long text fields, leave an empty line between paragraphs.
- Leave a link field empty to hide it.
- A project's *category* creates a filter button on the Projects page automatically.
