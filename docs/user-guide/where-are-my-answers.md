---
type: Howto
title: "Where are my answers kept?"
description: "In demo mode in this browser, per catalog; the address keeps the catalog and the open chapter."
tags: [user-guide, storage, demo]
aliases: [save, saving, demo mode, local storage, reset answers]
status: stable
timestamp: "2026-12-06T12:00:00Z"
generated: {by: docs-agent/1, at: "2026-12-06T12:00:00Z"}
sources:
  - anketa-ui/src/components/context_provider/index.tsx
  - anketa-ui/src/App.tsx
---

# Where are my answers kept?

In this browser. The web UI saves each answer as you give it, in the browser's local storage,
one entry per catalog (`anketa-bsi2023-facts`, `anketa-test-facts`). They are there again after
a reload, in this browser on this device only. The backend can store answers, but the web UI
does not send them to it yet.

# What does demo mode mean?

No backend is configured, or it does not answer: you are not signed in, and the blue banner at
the top of the page says so. Everything works; your answers stay in this browser.

# How do I share where I am?

Copy the address. It holds the catalog (`?catalog=bsi2023`) and the chapter you opened
(`#bsi2023.ORP_1.3`), so the link opens the same place. It does not carry your answers.

# How do I start over?

Delete the site data of anketa in your browser's settings, or remove the entry
`anketa-<catalog>-facts` from local storage in the browser's developer tools. The next reload
starts with an empty catalog.

# Citations

1. `anketa-ui/src/components/context_provider/index.tsx`: `saveToBrowser` and `loadFromBrowser` with the key `anketa-<catalog id>-facts`; `defaultFocus` reads the chapter from the address.
2. `anketa-ui/src/App.tsx`: `DemoNotice`; the `catalog` parameter in the address.
