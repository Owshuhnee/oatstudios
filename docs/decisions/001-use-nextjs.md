# 001 — Use Next.js for the OAT Studios website

**Status:** Accepted
**Date:** 2026-12-01

## Context
The current site is a static HTML placeholder. The new site needs
interactive pages (the keychain designer with live preview) and
server code (saving orders, sending emails). I know both React and
ASP.NET from my diploma.

## Options considered
- ASP.NET — I've used it in class; strong for back-end and admin
  tools, but the interactive designer would still need a lot of
  JavaScript on the front end.
- Next.js — React for the interactive designer and server code in
  the same project; supported by AWS Amplify hosting; widely used
  in NZ job ads for front-end/full-stack roles.

## Decision
Use Next.js for the public website, so the designer and the
ordering live in one project.

## Consequences
- Gain: one codebase and one language (JavaScript/TypeScript)
  for the whole site.
- Gain: practice with a framework employers ask for.
- Give up: less practice with ASP.NET/C# on this project.
- Revisit: when building the Phase 2 admin tools, which could
  still be ASP.NET.
