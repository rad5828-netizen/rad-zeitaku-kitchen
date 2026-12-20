# Photo notes

- Dish photos in `assets/dishes/` and banners in `assets/banners/` are cropped from the photos supplied by the student, plus lagman, shurpa and shashlik photos supplied by the student.
- `shashlik.jpg` carries a recipe-site watermark. Replace it with your own or a free photo before publishing.
- Dishes without a photo yet (they show a patterned tile): Qatlama, Qurt, Chak-chak, Halva, Sharbat, Kefir.

## How to add a photo to a dish
1. Put the file in `assets/dishes/`, for example `chak-chak.jpg`.
2. In `src/lib/data.ts`, add a line to `IMG`: `chakchak: a(require('../../assets/dishes/chak-chak.jpg')),`
3. In the same file, in the dish line `id: 'chakchak'`, add `img: IMG.chakchak,`
