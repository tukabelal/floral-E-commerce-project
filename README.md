# Bloom & Beyond

A plant and garden shop: browse plants, pots and tools, search the catalogue, open a product, fill a cart, and sign in. The pages are React; the data comes from a small Express API in the same repository.

**Live demo:** https://tukabelal.github.io/floral-E-commerce-project/

![The home page](docs/home.png)

![The cart open over the home page](docs/cart.png)

The same pages on a phone (390px) and a tablet (768px):

<img src="docs/mobile.png" alt="The home page on a phone" width="280" /> <img src="docs/tablet.png" alt="The plants page on a tablet" width="420" />

## What this is

Bloom & Beyond started as a static React storefront that read its products from a JSON file and borrowed someone else's public API for login. This version keeps the design and puts a real backend behind it:

- a **React 19 + Vite** front end with routing, search, product pages and a cart
- a **small Express API** that serves the catalogue and handles accounts, with password hashing, session tokens and tests
- **TanStack Query** for everything that talks to the API

## Responsive layout

The first version of this front end was laid out with absolute positions and fixed pixel offsets: the header controls sat at `margin-left: 900px`, the hero image was 780px wide whatever the screen, and the footer was a 1295px block pushed down by 620px. On a phone the page was about four times wider than the screen.

The layout is now built from flow: one content column (`max-width: 1280px`, centred), flex rows in the header and the footer, and CSS grids for the product cards. The fixed offsets are gone.

- **Hero** - a full-width band, edge to edge of the window and wider on purpose than the centred column below it: photo and caption on the left, the square product panel on the right, the panel capped at 620px so it stays square on a very wide screen. Below 900px it stacks, with the panel capped at 520px so a tablet does not get a 768px-tall square under the photo.
- **Header** - logo, navigation, search and the account and cart controls share one row on a desktop; the search field moves to its own row below 1024px; below 640px the navigation becomes a row of its own and the search field takes the full width.
- **Product grids** - `repeat(auto-fit, minmax(220px, 1fr))`, so the same markup gives five columns on a desktop, three on a tablet and two on a phone. Search results stay one per row on a phone because each card carries a description.
- **Product cards** - every photo sits in the same square box with `object-fit: contain`, so rows line up whatever shape the original image is, and the sale badge is pinned to the card instead of offset by a magic number.
- **Product page** - image and details side by side above 900px, stacked below it.
- **Cart** - the panel is `min(360px, 92vw)`, each line is a grid rather than pixel offsets, and the summary stays pinned to the bottom of the panel.
- **Login** - the wallpaper covers the viewport at any size, the fields are a full-width column, and on a phone the form sits on a light panel so it stays readable over the photo.
- **Footer** - one centred column at every width: the brand, the newsletter, the link row and the social icons all sit on the page's centre line, stacked on a phone.
- Icons that were click targets on their own (search, cart, the trash in the cart) now have a tap area of about 40px, and the navigation links are 44px tall on a phone.

Checked in a real browser at 390px, 768px and 1440px on every page - home, plants, tools, sale, product, search, login, the info pages and the cart open. `document.scrollWidth` equals the viewport width on all of them, so nothing scrolls sideways and no element runs past the right edge.

## The home page

The hero is one block, and it runs edge to edge of the window, wider on purpose than the centred column the rest of the page uses. The photo and its dark caption sit on the left, the product slideshow on the right, and the panel takes the shape of the slides it shows: they are square product photos, so the panel is square and each photo fills it edge to edge instead of sitting in a wider box with white around it. Nothing is cropped (`object-fit: contain`, the treatment the product cards already use), the row height follows the square panel, and the two columns share one height at every width, so the caption and the panel end on the same line. The panel stops growing at 620px, so on a very wide screen the photo takes the extra width instead of the panel turning into a tower. Below 900px the band stacks: the photo, then its caption, then the square panel, which is capped at 520px so a tablet does not get a square as tall as the screen is wide. A phone is narrower than the cap, so it keeps its full-width square.

The page closes with a plant care guide directly above the footer, and the two bands meet with no gap between them: the four things that decide whether a houseplant settles in (light, watering by touch, drainage, repotting in spring), then a way into the plants and the pots. It is the shop's own advice rather than decoration, on the same dark olive as the hero caption, and it stacks to a single column on a phone.

## Run it locally

You need Node 18 or newer.

```bash
npm install
npm run dev:all      # starts the API on :3001 and the site on :5173
```

Open http://localhost:5173. If you would rather run the two halves yourself, use `npm run api` and `npm run dev` in separate terminals.

Other commands:

```bash
npm run build        # production build of the front end
npm run build:demo   # the static demo that GitHub Pages serves
npm run preview      # preview a production build
npm test             # 14 API tests
npm run lint
```

Copy `.env.example` to `.env` and set `JWT_SECRET` before running the API anywhere other than your own machine. Without it the API falls back to a development secret and says so in the console.

| Variable | Default | What it does |
| --- | --- | --- |
| `JWT_SECRET` | a development placeholder | Signs the session tokens |
| `PORT` | `3001` | API port |
| `DATA_DIR` | `server/data` | Where registered users are written |
| `VITE_API_URL` | `/api` | API base URL the front end calls |
| `VITE_DEMO` | unset | `true` swaps the API for the in-browser demo data |
| `VITE_BASE` | `/` | Public path, used for the GitHub Pages build |

## How it fits together

```
server/
  src/app.js              Express app: JSON body parsing, routes, error handler
  src/server.js           Starts the app
  src/routes/products.js  Catalogue endpoints with filtering and search
  src/routes/auth.js      Sign up, log in, current user, delete account
  src/auth.js             scrypt password hashing and HMAC session tokens
  src/middleware/requireAuth.js
  src/store.js            Reads the catalogue, reads and writes users.json
  data/products.json      The catalogue: 34 products, the single source of truth
  test/api.test.js        API tests, run with node:test

src/
  api/client.js           The one place the app talks to the API
  api/products.js         Catalogue requests
  api/auth.js             Account requests
  api/queryKeys.js        Query keys, grouped by what they fetch
  api/demoBackend.js      Answers the same routes in the browser for the demo build
  context/authContext.jsx Session state: useQuery for the user, useMutation for login,
                          sign up and delete
  context/cartContext.jsx Cart state, kept in localStorage
  hooks/useProducts.js    useQuery wrappers for a list of products and for one product
  components/             Pages and pieces, each with its own stylesheet
  utils/assetUrl.js       Prefixes image paths with the public base, and formats prices
```

In development, Vite proxies `/api` to `http://localhost:3001` (see `vite.config.js`), so the front end uses the same paths in development and in a build.

## The API

| Method | Path | Auth | What it does |
| --- | --- | --- | --- |
| `GET` | `/api/health` | no | Uptime check |
| `GET` | `/api/categories` | no | The two categories with product counts |
| `GET` | `/api/products` | no | The catalogue. Filters: `category`, `q`, `onSale=true`, `bestSeller=true` |
| `GET` | `/api/products/:id` | no | One product, or 404 |
| `POST` | `/api/auth/signup` | no | Creates an account, returns a token and the user |
| `POST` | `/api/auth/login` | no | Returns a token and the user |
| `GET` | `/api/auth/me` | bearer | The signed-in user |
| `DELETE` | `/api/auth/account` | bearer | Deletes the account behind the token |

```bash
curl "http://localhost:3001/api/products?category=tools&onSale=true"

curl -X POST http://localhost:3001/api/auth/signup \
  -H "content-type: application/json" \
  -d '{"name":"Tuka","email":"tuka@example.com","password":"supersecret"}'

curl http://localhost:3001/api/auth/me -H "Authorization: Bearer <token>"
```

Errors always come back as JSON: `{ "error": "Email or password is not correct" }`, with a matching status code (`400`, `401`, `404`, `409`).

Accounts are stored in `server/data/users.json`, which is git-ignored. Passwords are stored as salted scrypt hashes, never in plain text, and the token is an HMAC-signed header and payload with a seven day expiry.

## Reads and writes through TanStack Query

Every request to the API goes through `src/api/client.js`, and the components never fetch on their own.

Reads are `useQuery` calls with keys grouped in `src/api/queryKeys.js`:

```js
// src/hooks/useProducts.js
export function useProducts(filters = {}) {
  return useQuery({
    queryKey: productKeys.list(filters),
    queryFn: () => fetchProducts(filters),
  });
}
```

So the plants page, the tools page and the sale page each keep their own cache entry, and asking for the same filters twice costs one request.

Writes are `useMutation` calls in the auth context, and each one says what happens to the cache:

- **log in / sign up** put the returned user straight into the session cache with `queryClient.setQueryData(authKeys.session(), { user })`
- **delete account** clears the token and calls `queryClient.clear()`, because every cached entry belonged to the account that just went away
- **log out** removes the session entry with `queryClient.removeQueries({ queryKey: authKeys.all })`

## What the demo build does differently

GitHub Pages only serves static files, so the demo build cannot run the API. `npm run build:demo` sets `VITE_DEMO=true`, and `src/api/client.js` sends the same requests to `src/api/demoBackend.js`, which answers them in the browser from the same `server/data/products.json`. The pages, the query keys and the components are the same code in both builds.

Two things are honest stubs in the demo:

- **Sign in** accepts any email address with a password of 8 or more characters, and stores nothing. There is no server to check a password against.
- **Accounts** live in your browser's localStorage, so deleting the account only clears local state.

The cart is not part of the API at all: it is browser state in both builds, kept in localStorage so a refresh does not empty it.

## Tests

```bash
npm test
```

Fourteen tests run against the real Express app on a random port, with a throwaway data folder: the health check, the catalogue and its filters, search, one product and its 404 and 400 cases, sign up, duplicate email, short password and bad email, log in with a wrong and a right password, the 401s on protected routes including a forged token, deleting an account and finding it gone, and the JSON 404 for an unknown route.

## What changed in the refactor

**Added**

- The Express API above, its tests, and `.env.example`.
- A single catalogue in `server/data/products.json`. The old `public/images.json` had 30 products whose names did not match their photos (three different items called "Tool Set", several called " Pot", every description the same sentence) and a duplicate product id. Names, descriptions and prices now match the pictures, and every image file in `public/` is used.
- `src/api/` as the only layer that talks to the API, with query keys, and the auth and cart contexts.
- Loading and error states on every page, so a stopped API shows a message instead of an empty grid.
- Real pages behind the footer links, and a 404 route.

**Fixed**

- Sale and search results linked to `/toolsAndPots/:id`, which is not a route, so those cards led to a blank page.
- "Delete account" called `fakestoreapi.com`, fetched its user list and deleted user 1, a stranger's account on a public demo API, then cleared the local token. It now deletes the signed-in account through `DELETE /api/auth/account`.
- Two copies of the search logic (one in the header, one on the results page) and a results page that could not be linked to. Search now lives in the URL: `/search-results?q=monstera`.
- The cart line laid its size, price and quantity controls out with fixed pixel offsets, so the product name ran under the buttons.
- The cart, search and account controls were click-only. They now have a role, a label and a tab stop, and respond to Enter and Space.
- The page was titled "Vite + React" with a missing `vite.svg` favicon; it now has a real title, description and icon.
- The front end could not be deployed under a sub-path: images were root-relative and the router had no base. Both now follow `BASE_URL`, and `public/404.html` keeps deep links working on GitHub Pages.
- Four lint errors (unused variables and a handler that was never called) and two dependencies that were not used (`react-router`, `dom`).
- The storefront could not be used on a phone or a tablet: most of the page sat off screen. It is now laid out in flow at every width, with the header, the grids, the product page, the cart, the login screen and the footer rebuilt. See [Responsive layout](#responsive-layout).

## Not done on purpose

- No payments or order placement. Checkout is a button that says so.
- The cart is per browser, not per account.
- The product photos are third-party shop images kept as sample data, and the founder photo and story on the home page are placeholder copy.
