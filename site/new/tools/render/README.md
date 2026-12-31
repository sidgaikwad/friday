# The pictures of the two rooms

The desk, the kitchen and the iPhone in the air are drawn by Blender (5.3 or later, free) from the files here. No photos: every material is made of noise and numbers in `kit.py`. Only the faint light of the room comes from a picture, and that one is part of Blender.

- `shapes.npz`: the MacBook, the iPhone, its stand and the notebook, as they were in the first, live 3D version of the page (commit `5706f8b`, `src/macbook.js` and its neighbours).
- `screen-mac.png`, `screen-phone.png`, `keys.png`: what is on the screens without any words, and the letters of the keys.
- `faces.html`: the calendar and the note, as they are on the pictures of the trip. Photographs of it are `screen-week.png` and `screen-plan.png`; `screen-send.png` is the page's own iPhone at the last question.
- `moments.py`: the three close pictures of the trip. `trip.py` cuts them, and the two photos.
- `key.py`: the Esc key from very close, up and pressed down. From there the letters of `keys.png` are too soft, so it uses `keys-near.png`, which is what `window.near` in `keys.html` holds. `trip.py` cuts these pictures too, and writes `src/near.js`, which tells the page where the key is.
- `desk.py`, `kitchen.py`, `flight.py`: the scenes. `cut.py`, `finish.py`: lens glow, exact screen colours, cutting and saving, and `src/places.js`, which tells the page where things are.

`sh draw.sh <folder for the big pictures>` draws everything and puts it into `assets/`. On an M5 with 16 GB that takes about 20 minutes, and no window opens.
