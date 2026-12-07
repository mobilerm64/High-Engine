Get-ChildItem -Path "C:\Users\Miko Xeff Gaabucayan\Desktop\High Engine\Website" -Name

#compile C codes into Javascript
emcc main.c -O3 -Wno-version-check -s EXPORTED_RUNTIME_METHODS='["HEAPU8"]' -s EXPORTED_FUNCTIONS='["_init_canvas","_render_frame","_malloc"]' -o app.js
#emcc main.c -O3 -Wno-version-check -s EXPORTED_RUNTIME_METHODS='["HEAPU8"]' -s EXPORTED_FUNCTIONS='["_init_canvas","_render_frame","_malloc"]' -o app.js



#starts a local host server for the Website
python -m http.server 9000 --bind 127.0.0.1 --directory "C:\Users\Miko Xeff Gaabucayan\Desktop\High Engine\Website"

#emrun --no_browser --hostname 127.0.0.1 --port 9000 .
