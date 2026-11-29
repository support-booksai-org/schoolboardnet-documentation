# Schoolboard.net documentation update

Copy the contents of this folder into the root of the `schoolboardnet-docs` repository. The package was prepared against commit `4398f37`. If any of the affected files have newer changes, merge the training edits into those files.

- `docs-home/index.html` links to the training video library.
- `docs-home/training/` contains the library, a watch page with a transcript, the captioned MP4, and its poster.
- `docs-accordion-agenda/` includes updates to the guide home, Quick Start, and template instructions.
- `docs-group-admin/agendas.md` adds a link from the Group Administrator guide.
- `mkdocs-accordion-agenda.yml` links to the training library from the Agenda Guide navigation.

Use the existing documentation Netlify build. It copies `docs-home/` into the published output alongside the generated guides. After publishing, verify that the [training library](https://docs.schoolboard.net/training/) opens and that [Create an Accordion Agenda](https://docs.schoolboard.net/training/create-an-accordion-agenda/) plays.

For future videos, add a library entry with the title, audience, runtime, and a short description. Give each video its own watch page with captions, a transcript, and links to related written instructions. Link to that page from the relevant guide sections.
