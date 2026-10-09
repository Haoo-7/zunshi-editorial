# Huiwen Mincho

Local WOFF2 subset for display typography in Zunshi Editorial.

- Original designer: 特里王.
- Source: https://github.com/bosswnx/huiwenmincho-improved
- Source commit: `40b9dbb9bfa51bc4979b62d0dcd3bc064c5ea049`.
- License: CC0 1.0 Universal; see `LICENSE-huiwen.txt`.
- Some simplified codepoints in the source show traditional/old outlines.
  Only the four visually verified masthead characters are included:
  `尊师纪事`. Running headlines and quotations retain Noto Serif SC.
- The subset does not change glyph outlines.
- Rebuild with Python, `fonttools[woff]`, and the source TTF:
  `python scripts/subset-press-font.py /path/to/source.ttf`.

Noto Serif SC remains the body-copy font and fallback for future text.
