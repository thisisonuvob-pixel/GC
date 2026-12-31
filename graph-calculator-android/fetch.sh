set -e
cd app/src/main/assets
J=https://cdn.jsdelivr.net/npm
for u in mathjs@13.2.0/lib/browser/math.js nerdamer@1.1.13/all.min.js skulpt@1.2.0/dist/skulpt.min.js skulpt@1.2.0/dist/skulpt-stdlib.js; do
  curl -fL "$J/$u" -o "lib/$(basename $u)"; sed -i "s#$J/$u#lib/$(basename $u)#" index.html
done
P=https://www-fourier.univ-grenoble-alpes.fr/~parisse/giacjs
curl -fL "$P/giacwasm.js" -o lib/giacwasm.js
curl -fL "$P/giacwasm.wasm" -o lib/giacwasm.wasm || rm -f lib/giacwasm.wasm
