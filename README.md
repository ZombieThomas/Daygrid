# Daygrid

**How was your day?** Pick a number from 1 to 10. Your answer saves immediately. You can close the app there.

Download [index.html](index.html) and open it in a browser with local storage enabled. No account, dependencies or build step. For a stable local address, you can also run `python3 -m http.server 8080 --bind 127.0.0.1` in this folder and open <http://127.0.0.1:8080>.

## One square per day

- Choose 1 for a very bad day or 10 for a very good one. The colours run from red through amber and yellow to green. **Show scores** switches the grid from dates to numbers.
- Select an earlier square to fill a gap or change its rating. **Today** takes you back. Future dates stay locked. Leap years have 366 squares.
- After rating, you can star the day, write up to 800 characters and add tags. A dot marks days with something extra. Changing a rating keeps these details. **Clear day** removes the whole entry after confirmation.

## On 31 December

Rate the last day, then open **Your year is ready**. The same review is available throughout the year. Missed days never count as zero.

Take a walk through the year, one day from each rated month. Starred days come first, then notes, then tags. Higher scores break ties, followed by earlier dates. The questions are prompts for reflection. There is nothing to submit.

Compare monthly averages and see how often you chose each score. Search notes and tags, filter for highs or hard days, or revisit a random memory. **Print / PDF** includes the yearly summary, the full calendar and every matching entry with its notes. Choose the starred filter first for a shorter keepsake.

## Keep your year safe

Ratings and notes stay in browser storage. There is no sync or server copy. Anyone with access to the same browser profile may be able to read them. Private browsing, clearing storage, changing browser or moving a local HTML file can make entries disappear. File storage behaviour varies by browser.

**Back up year** saves the selected year as plain-text JSON, including notes. Store it privately. Use **Restore backup** to add missing dates without replacing existing entries. Repeat for each year. **Ratings CSV** contains dates and scores only and cannot restore notes.

The original numeric entries still work at the same browser storage location. Back up before replacing a file.

## Checks

Run `node check.cjs` with Node.js 18 or later. This exercises the app script using a simulated document and storage. It does not test browser layout or actual device storage.
