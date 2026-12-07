Hello! Welcome to High Engine!
this Game Engine is designed to be fully static 3D, not raycasted or Wireframed!
this readme.txt text file will serve as a guide for the whole Project repo.

let us start of on why i made this Game Engine,
so i just felt bored and i like something to use
on a Website and Application until i found WASM
or what we call WebAssembly and i code C alot,
so i got interested and used it and since i 
already have an existing Game Engine project,
i used that C code to compile into WebAssembly
and make it run at the Website.

so what Libraries this engine uses:
stdio.h - it is the standard Header file for C codes
renderer.h - this is my Customized Graphic API code designed to not use OpenGL or Vulkan or DirectX
stdint.h - i dont know why i have this on the first place but i think it has connections with stdio.h header
stdlib.h - another header i dont even know why i have but i know and feel like it has connections with stdio.h header
emscripten.h - it is meant to be a library from emcc so WASM compiler understands my code and turns it into WASM files
math.h - i dont know why but i felt like adding more math equations to help out
complex.h - extra ways to make complex variables and other complex math

so this project can be run on:
-Website(with the help of HTML, CSS, JS, and WASM with C compiled in it support)
-Windows(just run it on the Application folder which is the .exe file which runs only on C files)
-Android(with the help of abit of Kotlin and XML and the compiled C files)
-iOS(with the help of abit of Swift and Objective C and the rest is C files)

but i admit, some parts like the Swift part are Vibe Coded because i dont have an iOS device to test it on but i have Android device and Windows device to not vibe code on
for me, coding this engine is like a dream especially wishing it could actually replace Unity or Unreal on 3D Development for Lightweight games that looks AAA.

there are other files around the Reposition where you can explore but dont forget if you will use the Source Code kindly check the License folder
because i designed it to not be copied on the process and loosing my own work from someone who claims they did that engine first even though it is mine
IF you want confirmation on who did the Game Engine first, kindly go to Youtube and search Mobilarm64 or @progamer-AS5 so you see me actually do it

i love Scratch and FASM btw, that is a cool fact but i did it on C just for it to go Cross-Platform.
i programmed this Game Engine to use a Customized language named HighLev which is obvious why it is named like that
fun fact: C is Portable to any device compared to Assembly but also has 95% near-native Assembly speed.

