# Jean Aime Iraguha · personal website

**Live site:** https://aime2k2.github.io/My-portifolio/

Personal website of Jean Aime Iraguha, a mathematician working on generative models, stochastic modelling and probabilistic computational methods.

- `index.html` is the home page: introduction, about, research interests, selected work and current activities. The hero runs a live Metropolis simulation of the 2D Ising model, with a temperature slider.
- `projects.html` lists all projects, filterable by category.
- `cv.html` is the CV, printable to PDF from the browser.

All text lives in `content/*.json` and can be edited through forms in [Pages CMS](https://app.pagescms.org) (configured in `.pages.yml`) or directly on GitHub. See [docs/EDITING.md](docs/EDITING.md).

It is plain HTML, CSS and JavaScript with no build step. To preview locally, run `python -m http.server 8000` and open http://localhost:8000.
