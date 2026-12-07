# 003 — Use ASP.NET Core Web API + React (Vite) instead of Next.js

**Status:** Proposed (would supersede 001 if accepted)
**Date:** 2026-12-07

## Context
ADR 001 picked Next.js. Since then I've looked at building the site as a
separate C# backend and React frontend, which matches more of what I'm
studying (ASP.NET, C#, AWS) and still gives me React for the interactive
keychain designer.

## Options considered
- Next.js (ADR 001) — one project and one language, hosted on AWS Amplify.
- ASP.NET Core Web API + React/Vite/TypeScript — two projects that talk over
  a JSON API. C# and Entity Framework Core on the back end, React on the front.

## Decision
Try ASP.NET Core + React for phase 1 (the product catalogue) on the
`aspnet-react-starter` branch, then decide.

## Consequences
- Gain: practice with ASP.NET Core, C#, EF Core and React together, which is
  a common full-stack combination in NZ job ads.
- Gain: the API can later serve an admin app or mobile app too.
- Give up: two apps to run and deploy instead of one.
- Hosting changes: API on AWS App Runner, React on S3 + CloudFront,
  database on RDS (instead of everything on Amplify).
