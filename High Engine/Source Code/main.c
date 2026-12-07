//the main code recieving the Headers and other stuffs
#include <stdio.h>
#include <stdint.h>
#include <stdlib.h>
#include <emscripten.h>
#include <math.h>
#include <complex.h>
#include "renderer.h"
#include "highlev.h"
#include "anticheat.h"

static uint32_t* buffer = NULL;
static int w = 0, h = 0;

EMSCRIPTEN_KEEPALIVE
uint32_t* init_canvas(int width, int height) {
    w = width;
    h = height;
    buffer = (uint32_t*)malloc(w * h * sizeof(uint32_t));
    return buffer;
}

EMSCRIPTEN_KEEPALIVE
void render_frame(int offset) {
    for (int y = 0; y < h; y++) {
        for (int x = 0; x < w; x++) {
            uint8_t r = (x + offset) % 255;
            uint8_t g = (y + offset) % 255;
            uint8_t b = 128;
            buffer[y * w + x] = (255 << 24) | (b << 16) | (g << 8) | r;
        }
    }
}
