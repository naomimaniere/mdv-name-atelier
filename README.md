# MDV Name Atelier

Product name generator for the team: https://mdv-name-atelier.vercel.app

## Files
- `index.html` - the page
- `api/names.js` - reads names live from Airtable and saves reservations

Both hold the same saved list of used names (Airtable and Shopify UK, 30 Dec 2026) and the same similarity rules, so always replace them together.

## Setup
One Vercel environment variable, `AIRTABLE_TOKEN`: an Airtable personal access token with

- scopes `data.records:read` and `data.records:write`
- access to one base only: MDV - Production & Delivery

Never put the token in this repo. After changing it in Vercel, redeploy.

Reservations are saved in the **Reserved Names** table. Delete a row there to release a name. Don't rename the table or its columns.

## Keeping it up to date
Names added or changed in Airtable show up by themselves. Names that exist only in Shopify need the saved list refreshing from time to time.
