# Ocean research

This is the source for [jetesdal.github.io](https://jetesdal.github.io/). The site uses Jekyll and GitHub Pages.

## Local review

With Ruby, Bundler, the Gemfile dependencies and Python 3 installed, run `python3 scripts/preview.py`. Open `local/preview/index.html` in a browser. This creates a file-based preview with working internal links. Nothing is published. For live editing, run `bundle exec jekyll serve` instead.

## Updating the site

- Home and Research share the entries in `_highlights/`. Research lists every distinct entry in reverse chronological order. Home automatically features the first entry and shows the next three below it. Rebuild the preview after editing.
- For a new entry, copy a file in `_highlights/` and update its title, description, kind, image, source links and body. Add `alt` and `credit` for the banner image where appropriate. Set `publication_date: "YYYY-MM-DD"` to the paper’s first online publication date, or use the issue date when unavailable. Use the presentation date for a poster, the posting date for a preprint and the first non-prerelease version for software. When a preprint is published, update the existing entry’s kind and date.
- Keep each paper’s topic, figures and story together. For a separate animation or other companion page, set `part_of` to the parent entry’s URL, such as `/highlights/north-atlantic/`. Research links to the companion under that entry. Omit `part_of` for a standalone entry.
- The animation uses the exact panel and colour scale positions of the 2018 figure in `assets/js/ocean.js`.
- The reanalysis story uses the original OSM 2026 time series (`fig05_timeseries_comp.png`, stored as `images/thermosteric-sea-level.png`). Its `thermosteric_trends` values come from the figure legend for 1993–2021, in mm per year for the upper 2,000 m. Home displays the comparison when this entry is first.
- Edit the bio in `_pages/about.md`, the Research introduction in `_pages/research.html` and contact links in `_config.yml`.
- Edit `_data/cv.json` for jobs, education, teaching, software, publications and presentations. Add new items first. Move accepted papers to `publications` once they have journal details and a DOI. Keep a paper’s `topic` when moving it so the related research link stays current.
- Copy the latest compiled CV into `files/cv.pdf` when the source CV changes. The CV page links to this file.
- The active layout, styles and navigation are in `_layouts/ocean.html`, `assets/css/ocean.css` and `_data/navigation.yml`. The original Academic Pages sample collections are excluded from the build. Its legacy Markdown-to-JSON script would overwrite the curated CV data.

The original site used [Academic Pages](https://github.com/academicpages/academicpages.github.io). The Northwest Atlantic image used in default link previews comes from Suomi NPP. The [Landsat 8 image](https://science.nasa.gov/earth/earth-observatory/autotrophs-abound-in-arctic-waters-148552/) is by Joshua Stevens, NASA Earth Observatory, using data from the U.S. Geological Survey. Figures 10 and 15 are from [Journal of Climate (2018)](https://doi.org/10.1175/JCLI-D-17-0532.1). Figure 3 is from [JGR Oceans (2023)](https://doi.org/10.1029/2022JC019105).

<details>
<summary>Original template documentation</summary>

# Academic Pages
**Academic Pages is a GitHub Pages template for personal and professional portfolio-oriented websites.**

![Academic Pages template example](images/homepage.png "Academic Pages template example")

# Getting Started

1. Register a GitHub account if you don't have one and confirm your e-mail (required!)
1. Click the "Use this template" button in the top right.
1. On the "New repository" page, enter your repository name as "[your GitHub username].github.io", which will also be your website's URL.
1. Set site-wide configuration and add your content.
1. Upload any files (like PDFs, .zip files, etc.) to the `files/` directory. They will appear at https://[your GitHub username].github.io/files/example.pdf.
1. Check status by going to the repository settings, in the "GitHub pages" section
1. (Optional) Use the Jupyter notebooks or python scripts in the `markdown_generator` folder to generate markdown files for publications and talks from a TSV file.

See more info at https://academicpages.github.io/

## Running locally

When you are initially working on your website, it is very useful to be able to preview the changes locally before pushing them to GitHub. To work locally you will need to:

1. Clone the repository and made updates as detailed above.
1. Make sure you have ruby-dev, bundler, and nodejs installed
    
    On most Linux distribution and [Windows Subsystem Linux](https://learn.microsoft.com/en-us/windows/wsl/about) the command is:
    ```bash
    sudo apt install ruby-dev ruby-bundler nodejs
    ```
    If you see error `Unable to locate package ruby-bundler`, `Unable to locate package nodejs `, run the following:
    ```bash
    sudo apt update && sudo apt upgrade -y
    ```
    then try run `sudo apt install ruby-dev ruby-bundler nodejs` again.

    On MacOS the commands are:
    ```bash
    brew install ruby
    brew install node
    gem install bundler
    ```
1. Run `bundle install` to install ruby dependencies. If you get errors, delete Gemfile.lock and try again.

    If you see file permission error like `Fetching bundler-2.6.3.gem ERROR:  While executing gem (Gem::FilePermissionError) You don't have write permissions for the /var/lib/gems/3.2.0 directory.` or `Bundler::PermissionError: There was an error while trying to write to /usr/local/bin.`
    Install Gems Locally (Recommended):
    ```bash
    bundle config set --local path 'vendor/bundle'
    ```
    then try run `bundle install` again. If succeeded, you should see a folder called `vendor` and open `.gitignore` then add `vendor` inside it.

1. Run `jekyll serve -l -H localhost` to generate the HTML and serve it from `localhost:4000` the local server will automatically rebuild and refresh the pages on change.
    You may also try `bundle exec jekyll serve -l -H localhost` to ensure jekyll to use specific dependencies on your own local machine.

If you are running on Linux it may be necessary to install some additional dependencies prior to being able to run locally: `sudo apt install build-essential gcc make`

## Using Docker

Working from a different OS, or just want to avoid installing dependencies? You can use the provided `Dockerfile` to build a container that will run the site for you if you have [Docker](https://www.docker.com/) installed.

You can build and execute the container by running the following command in the repository:

```bash
docker compose up
```

You should now be able to access the website from `localhost:4000`.

# Maintenance

Bug reports and feature requests to the template should be [submitted via GitHub](https://github.com/academicpages/academicpages.github.io/issues/new/choose). For questions concerning how to style the template, please feel free to start a [new discussion on GitHub](https://github.com/academicpages/academicpages.github.io/discussions).

This repository was forked (then detached) by [Stuart Geiger](https://github.com/staeiou) from the [Minimal Mistakes Jekyll Theme](https://mmistakes.github.io/minimal-mistakes/), which is © 2016 Michael Rose and released under the MIT License (see LICENSE.md). It is currently being maintained by [Robert Zupko](https://github.com/rjzupkoii) and additional maintainers would be welcomed.

## Bugfixes and enhancements

If you have bugfixes and enhancements that you would like to submit as a pull request, you will need to [fork](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/working-with-forks/fork-a-repo) this repository as opposed to using it as a template. This will also allow you to [synchronize your copy](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/working-with-forks/syncing-a-fork) of template to your fork as well.

Unfortunately, one logistical issue with a template theme like Academic Pages that makes it a little tricky to get bug fixes and updates to the core theme. If you use this template and customize it, you will probably get merge conflicts if you attempt to synchronize. If you want to save your various .yml configuration files and markdown files, you can delete the repository and fork it again. Or you can manually patch.

---
<div align="center">
    
![pages-build-deployment](https://github.com/academicpages/academicpages.github.io/actions/workflows/pages/pages-build-deployment/badge.svg)
[![GitHub contributors](https://img.shields.io/github/contributors/academicpages/academicpages.github.io.svg)](https://github.com/academicpages/academicpages.github.io/graphs/contributors)
[![GitHub release](https://img.shields.io/github/v/release/academicpages/academicpages.github.io)](https://github.com/academicpages/academicpages.github.io/releases/latest)
[![GitHub license](https://img.shields.io/github/license/academicpages/academicpages.github.io?color=blue)](https://github.com/academicpages/academicpages.github.io/blob/master/LICENSE)

[![GitHub stars](https://img.shields.io/github/stars/academicpages/academicpages.github.io)](https://github.com/academicpages/academicpages.github.io)
[![GitHub forks](https://img.shields.io/github/forks/academicpages/academicpages.github.io)](https://github.com/academicpages/academicpages.github.io/fork)
</div>

</details>
