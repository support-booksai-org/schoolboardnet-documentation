# Public Quick Start training update

Copy the contents of this folder into the root of the `schoolboardnet-docs` repository, preserving the paths. The package was prepared against commit `ead667e`, which includes the Board Member video. If any of the affected files have newer changes, merge the training edits into those files.

- `docs-public/index.md` adds an embedded video under **Watch the walkthrough**. Select **Sign up for Notifications** at 0:00 or **How to use the agenda** at 1:01.
- `docs-public/notifications.md`, `meetings.md`, and `agendas-materials.md` link to the relevant chapter. The Public User Guide stylesheet includes the sidebar fix for the tablet-width layout used in Dia.
- `docs-home/training/` adds the Public Quick Start to the existing library, along with a watch page, transcript, approved captioned MP4, and poster.

Commit and push to the documentation repository’s `main` branch. The existing Netlify build generates the Public User Guide and publishes the files in `docs-home/`.

After deployment, open the [Public Quick Start walkthrough](https://docs.schoolboard.net/public/#watch-the-walkthrough) in Dia. Confirm that each chapter plays in the guide and **Read the transcript** opens the transcript. Then open the [Training videos library](https://docs.schoolboard.net/training/) and select **Public Quick Start**.
