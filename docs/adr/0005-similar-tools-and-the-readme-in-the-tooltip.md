# 0005. A tool's tooltip has three similar tools and its README

Status: Accepted (2026-12-29). The owner asked for both on every Flisk list. The reasons and the other options are in [ADR 0002 of listing-template](https://github.com/flisk-sh/listing-template/blob/main/docs/adr/0002-a-readme-button-and-three-similar-on-hover.md).

## Decision

1. This site is a map, and resting on a tool already opens a tooltip. It now ends with three similar tools: the same category first, then the same family; a higher ring and more stars first.
2. A tool with a repository has a README button there. The visitor's browser asks GitHub for it, and it is shown in a frame that cannot run scripts.

## Consequences

- `assets/js/readme.js` is a copy of the one in the template, with the words in Chinese too. A change in the template is copied by hand.
