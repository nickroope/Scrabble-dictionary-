# Scrabble-dictionary-
Simple Scrabble dictionary and word finder


Live app: https://nickroope.github.io/Scrabble-dictionary-/ (open it on your phone and install it from the browser).

If you add new Tailwind classes to `index.html`, rebuild the styling:

    echo "@tailwind base;@tailwind components;@tailwind utilities;" > in.css
    npx tailwindcss@3.4.17 -i in.css --content index.html -o tailwind.css --minify

If any file other than `index.html` changes, also change `V` in `sw.js` so installed copies update.
