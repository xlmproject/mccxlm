# MCC Token website — Cloudflare Pages

A static, responsive website for `MCC` on the Stellar public network. No build step or framework is required.

## Deploy

1. Create a Cloudflare Pages project named `mccxlm` (the project name determines the `mccxlm.pages.dev` address, provided that name is available).
2. Upload the contents of this folder, or connect the folder's Git repository.
3. Leave the build command blank and set the build output directory to `.` (the project root).
4. Deploy. Cloudflare Pages will serve the site on the project's `pages.dev` subdomain.

The site is plain HTML, CSS, and JavaScript. Cloudflare Pages serves `index.html` at the project root. The metadata is published at both `/stellar.toml` and the SEP-1 standard path `/.well-known/stellar.toml`. `_headers` enables cross-origin access to the metadata file.

## MCC asset profile

- Asset code configured in the site: `MCC`
- Issuer supplied by the site owner: `GD5XJ7HDZ2TQ3V2KVEL6Q527QRKM6NF2QH2JFG37BP4MW6MCTFDDMMCC`
- Main trade link: StellarTerm's pair route for `MCC / XLM`
- Asset explorer: Stellar Expert's public asset route
- Token image: `https://mccxlm.pages.dev/assets/mcc-triangle.png`

The project assumes the asset code is `MCC` because the supplied token name is “Mcc Token”. Confirm that the on-chain asset code really is `MCC` before launch. The issuer address was supplied by the site owner; this package could not independently verify the account or the token on-chain at build time.

## Live market quote

`app.js` requests the asset index and MCC/XLM order book from the public Stellar Horizon API when the page loads and when the visitor presses refresh. It shows the best available bid and ask only when the API returns them. If the asset has no active offers, it clearly reports that no live quote is available rather than inventing a price. The displayed quote is denominated in XLM, not USD.

The quote is denominated in XLM. When CoinGecko returns an XLM/USD spot price, the page also calculates an indicative USD equivalent from the MCC/XLM midpoint (or the one available side). If either data source is unavailable, the USD estimate remains blank. The widget is a market-data lookup, not a promise of an executable fill. Check liquidity, trustline details, and the issuer before trading.

## Additional directory entries

The 48 names displayed in the directory are included as references from the brief. Except for MCC, no Stellar asset codes or issuer addresses were provided. Their cards therefore link to the general StellarTerm markets page and are labelled “Issuer not supplied”; they are not asserted to be issued, listed, or endorsed by the named companies. Once each real Stellar asset code and issuer address is provided, update the card data and point its trade link to the specific asset pair route.

To update the directory descriptions, edit the `directory` array in `app.js`.

## Important metadata item to confirm

`stellar.toml` currently contains `is_unlimited=true` as a working supply-policy assumption. This should only remain if the issuer retains the authority to issue more MCC. If issuance authority has been irrevocably revoked or the project uses a capped supply policy, replace this with the correct SEP-1 field (`fixed_number` or `max_number`) and its accurate value. Do not publish inaccurate supply metadata.

The TOML description does not claim that MCC is redeemable, collateralized, audited, or affiliated with any company.

## Files

- `index.html` — main landing page
- `styles.css` — responsive galaxy design and animations
- `app.js` — directory, live Horizon market lookup, and particle effects
- `assets/mcc-triangle.svg` / `assets/mcc-triangle.png` — triangle logo
- `stellar.toml` — asset and organization metadata
- `.well-known/stellar.toml` — standard SEP-1 metadata path
- `_headers` — Cloudflare Pages response headers (CORS and text/plain)
- `_redirects` — capitalized `Stellar.toml` compatibility route

## References

- Stellar SEP-1 metadata standard: https://github.com/stellar/stellar-protocol/blob/master/ecosystem/sep-0001.md
- Stellar Horizon API: https://developers.stellar.org/docs/data/apis/horizon
- StellarTerm: https://stellarterm.com/
