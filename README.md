# BK Website
Repository that hosts my portfolio website, which can be [found here](https://billkilby.dev/).

## Project Overview
This project contains my portfolio, built in Vite+React and which is statically hosted through GitHub pages.

This is purposefully verbose and has been designed to be easily extensible (see more in Design Goals). Having rebuilt my site multiple times, this iteration goes for both long-term maintainability so new entries can be added with minimal effort.

Content can be found within the `src/repositories/*` section - this acts as the local database and is what is used to "generate" the page.

## Design Goals
The following has been kept in mind while developing the website:
- Keep the site fully static and dependency light.
- Maintain easy extensibility for future entries, so this can be used into the future.
- Implement integration tests for entries to ensure future entries are correct and proper (as it may be months in-between each update).

## Pipeline
A custom pipeline can be found in `.github/workflows/deploy.yml`. 
It automatically runs tests and denies deployment or merging into master if they fail.

## Roadmap
Planned features:
- Blog Posts.
- Work Experience Timeline.
- Education Timeline.
- Stretch: Automatic CV Generation.