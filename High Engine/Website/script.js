//so this is the supporter for the Website so the Canvas can finally do something.
const canvas = document.getElementById('screen');
const ctx = canvas.getContext('2d');
const width = canvas.width;
const height = canvas.height;

// Wait for WebAssembly to finish initializing
Module.onRuntimeInitialized = () => {
    // Call C's init_canvas() to get the memory address of the pixel buffer
    const ptr = Module._init_canvas(width, height);
    const byteSize = width * height * 4;

    // Create a direct JS view into WASM's linear memory (zero copying!)
    const pixelView = new Uint8ClampedArray(Module.HEAPU8.buffer, ptr, byteSize);
    const imageData = new ImageData(pixelView, width, height);

    let frame = 0;

    function loop() {
        // 1. Let C update the pixels in memory
        Module._render_frame(frame++);

        // 2. Paint that memory directly onto the HTML canvas
        ctx.putImageData(imageData, 0, 0);

        requestAnimationFrame(loop);
    }

    loop();
};
var Module = {
    onRuntimeInitialized: function() {
        const canvas = document.getElementById('screen');
        const ctx = canvas.getContext('2d');
        const width = canvas.width;
        const height = canvas.height;

        const ptr = Module._init_canvas(width, height);
        const byteSize = width * height * 4;
        const pixelView = new Uint8ClampedArray(Module.HEAPU8.buffer, ptr, byteSize);
        const imageData = new ImageData(pixelView, width, height);

        let frame = 0;
        function loop() {
            Module._render_frame(frame++);
            ctx.putImageData(imageData, 0, 0);
            requestAnimationFrame(loop);
        }
        loop();
    }
};
