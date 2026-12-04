# Updating the website without touching code

All the text on the site lives in the `content/` folder, one file per section:

| File | What it controls |
| --- | --- |
| `content/profile.json` | Name, one-line role, introduction, status line, photo, bio, languages, links |
| `content/interests.json` | Research interests on the home page |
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

## Adding a PDF CV

Upload the PDF to `assets/cv/` (on GitHub: *Add file → Upload files*), then put its path, for example `assets/cv/Jean_Aime_Iraguha_CV.pdf`, in the *CV (PDF) link* field of the profile. A "CV (PDF)" link then appears on the home page. The CV page also has a "Print or save as PDF" button.

## Writing tips

- In long text fields, leave an empty line between paragraphs.
- Leave a link field empty to hide it.
- A project's *category* creates a filter button on the Projects page automatically.
