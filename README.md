# Mami Angie's 80th Birthday Celebration Website

This repository contains the interactive 80th birthday website for Mami Angie.

## Photo Gallery & Manifest Convention

Family photos are served statically from the `/public/photos/` directory and indexed via `src/data/photos.json`.

### Folder Structure
Add or organize photos in `/public/photos/<album>/`, where `<album>` corresponds to one of the 5 photo categories:
- `public/photos/early/` (Early Years)
- `public/photos/family/` (Family & Home)
- `public/photos/travel/` (Travel & Adventure)
- `public/photos/grandkids/` (Grandkids)
- `public/photos/golden/` (Golden Days)

### Photo Manifest (`src/data/photos.json`)
Each entry in `src/data/photos.json` maps a photo file path to its category and optional metadata:

```json
[
  {
    "path": "/photos/family/IMG_5631.JPG",
    "category": "family",
    "title": "Christmas Dinner 1988",
    "year": "1988",
    "location": "Ancestral Home",
    "caption": "Mami Angie surrounded by family during Christmas Eve."
  }
]
```

- **Required fields**: `path` (relative URL starting with `/photos/`), `category`.
- **Optional fields**: `title`, `year`, `location`, `caption`.
- If optional metadata fields are omitted, the UI hides them cleanly without displaying generic or invented text.

## Running Locally

**Prerequisites:** Node.js / Bun

1. Install dependencies:
   `bun install`
2. Run the development server:
   `bun run dev`
3. Build for production:
   `bun run build`
