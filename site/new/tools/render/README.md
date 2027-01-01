# The pictures of the page

The desk, the kitchen, the counter and the iPhone in the air are drawn by Blender (5.3 or later, free) from the files here. No photos, except for the label of one can: every material is made of noise and numbers in `kit.py`. Only the faint light of the room comes from a picture, and that one is part of Blender.

- `shapes.npz`: the MacBook, the iPhone, its stand and the notebook, as they were in the first, live 3D version of the page (commit `5706f8b`, `src/macbook.js` and its neighbours).
- `screen-mac.png`, `screen-phone.png`, `keys.png`: what is on the screens without any words, and the letters of the keys.
- `faces.html`: the calendar and the note, as they are on the pictures of the trip. Photographs of it are `screen-week.png` and `screen-plan.png`; `screen-send.png` is the page's own iPhone at the last question.
- `moments.py`: the three close pictures of the trip. `trip.py` cuts them, and the two photos.
- `key.py`: the Esc key from very close, up and pressed down. From there the letters of `keys.png` are too soft, so it uses `keys-near.png`, which is what `window.near` in `keys.html` holds. `trip.py` cuts these pictures too, and writes `src/near.js`, which tells the page where the key is.
- `solo.py`: the kitchen counter with the iPhone, the bowl and the can, wide and upright. `pack.py`: the cans alone, as the shop shows them. `counter.py` cuts both and writes `src/counter.js`.
- `monster.webp`: the label of the real can. `label.py <photo> <where to>` unrolls it from [a photo on Open Food Facts](https://world.openfoodfacts.org/product/4897036695678) (picture 2, CC BY-SA 3.0, see `licences.txt`). `mango.webp`, `lime.webp` and `berry.webp` are made-up drinks, drawn in `can.html`.
- `sees.py`: the long table behind the part that moves sideways, far out of focus. It becomes `assets/safe/room.webp`.
- `letters.py`: the letters of the name. F, r, d, a and y share one curve. It writes `../letters.json`, and `bun tools/word.js` makes the logo out of it. Both need nothing but Python with numpy, and Blender brings one.
- `name.py`: the same letters in thick frosted glass on the desk, lit by nothing but the star, for 16 places of the star and once without it. `get.py`: the desk at night with only the MacBook on it. `end.py` cuts both and writes `src/end.js`, which tells the page where the star and the screen are.
- `away.py`: the Mac, the iPhone with its stand, and the stand alone, each cut out of the desk with its shadow and its reflection, and the room behind them. Glass and shadows can't be cut out with an edge, so `desk.py` draws the desk again without them (`do=bare,alone,cut`), and what differs is the layer. It writes `src/away.js`, which tells the page where they are, and says how far the layers together are from the whole picture.
- `desk.py`, `kitchen.py`, `flight.py`: the scenes. `cut.py`, `finish.py`: lens glow, exact screen colours, cutting and saving, and `src/places.js`, which tells the page where things are.

`sh draw.sh <folder for the big pictures>` draws everything and puts it into `assets/`. On an M5 with 16 GB that takes half an hour and more, and no window opens.
