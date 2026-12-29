# Real names on boards

Every board in the city is **invented**, unless a file in this folder says that it is real.

Not finished: the first streets, from Bunts Hostel to City Centre, still show some real names that have no file yet. They will be moved here or replaced by general words.

- One file for each name, called after its id: the building's `code_id`, a point, and a short general word. `kodshops.store` is the store in the building `kodshops`.
- The street's code holds only general words, such as GENERAL STORE. If the file is there, the board shows the real name. If it is not, the board shows the general words.
- None of this is in the dataset. The names belong to their owners.

## Take a name down

Delete its file. Nothing else has to change. To take all of them down, delete every `.json` file here. Whoever owns a name can ask for it at mangaloreopensource@gmail.com, without giving a reason.

`?names=0` at the end of the address shows the city with general words only.

## Add a name

1. The business really stands in that building, and its name can be read in a dated picture. Link the picture.
2. Shops, banks, workshops, and the name of an apartment block. **Not** the name of a private person, also not a doctor's or a lawyer's. No houses, no telephone numbers.
3. Plain letters. No logos and no copied lettering. A hoarding or an advertisement stays invented.
4. Real names stand on boards only: not on vehicles, stalls or people, and not in the game.

```json
{
  "$schema": "../../schemas/real-name.schema.json",
  "id": "yourbuilding.store",
  "real_place": true,
  "building": "yourbuilding",
  "kind": "shop",
  "words": { "en": "NAME ON THE BOARD" },
  "seen": { "date_of_image": "2025-05", "url": "https://www.google.com/maps/..." }
}
```

In the street's code: `const b = words('yourbuilding.store', { en: 'GENERAL STORE' });` and then `b.en` on the board.

`node scripts/check-names.mjs` checks all of this.
