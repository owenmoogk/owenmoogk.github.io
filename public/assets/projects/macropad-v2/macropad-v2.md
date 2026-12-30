# Overview

Four years ago I built the [Macropad (v1)](/projects/macropad). It worked, but it was clunky. At the time, I wasn't as good of an engineer, plus I had limited hardware and PCB design knowledge. It used an Arduino Nano sending codes over a USB serial connection, and then decoding them on the computer with a python script that simulated keypresses.

This meant it could only ever run on my computer, and I always had to keep a background process running.

There were improvements to be made, so I made "Macropad V2". I wanted to ditch the Arduino and completely integrate the circuit board myself (with either an RP2040 or RP2350), keep the form factor small and independent from an external keyboard, and need no external software.

![](main.png)

# Circuit Board Design

This is the first board I've designed using KiCad. Coming from Altium, there was a small learning curve, but it's generally impressed me. It does everything a hobbyist could want, with some nice tools. Plus, being open source, integrating Claude and JLCPCB part libraries is way easier, which actually sped up the workflow a fair bit.

I kept the board as small as possible, while maintaining the suggested 19mm spacing between keys. The RP2040 (chosen over an RP2350 due to existing keyboard support) is located at the top between the rotary encoders, along with it's relevant peripherals. The keys are not matrixed, instead each directly a pull-up on the chips pins, since with only 18 inputs, there is no need for the complexity and additional parts (to save pins).

![](pcb.png)

### USB Spec

The board has a USB-C port for power and communication. The USB Spec is [notoriously not well-followed](https://chuck.is/usb-c/), especially among hobbyist/cheap devices. I wanted to meet spec just to prove it was possible for someone to make something that's relatively inexpensive and still meet the requirements. I got incredibly close (luckily power negotiation was simple with a few resistors, and the board doesn't need PD), but unfortunately forgot to account for sleep current.

Claude nicely pointed out to me after ordering that the status LED pulls more current than allowed when the host device is sleeping. I'd need to only swap one resistor to be fully compliant, but I did fail on this goal.

# Enclosure

The PCB is enclosed with a 3D-printed casing, designed to be screwless. I was considering using magnets to connect the lid, however opted for some model glue I had around to remove an item from the BOM. 

I printed the casing so it holds the PCB with a tight enough fit that the board doesn't wiggle. Then, the lid goes on, with feet that extend downwards into the enclosure to pin the board in place (preventing movement up-and-down). Lastly, two 3d-printed knobs go on the rotary encoders which poke through the top plate. The whole thing takes under 3 hours to print on my Ender 3 Pro.

# Firmware

The biggest improvement for this over the previous iteration is that the firmware lives completely on the board. There need not be any code running on the computer, thus it can be connected to any computer and work out of the box. I honestly don't know how the firmware works (Claude wrote it), but it works. I programmed the 12 buttons to be F13-24, which computers and programs recognize as regular keyboard buttons, so they can be mapped to shortcuts instead of using macros. The rotary knobs change brightness and volume on the computer, as there are HID codes for these actions.

# Use Cases

I honestly haven't found a great use case for this yet. I imagined wanting to bind buttons in programming editors and video games for more complex operations (like Minecraft Litematica shortcuts, or VSCode tools), however I've also recently discovered that my keyboard can do the same.

Instead of using the macropad for additional functions, I've rebound INS, CAPS, PG UP, END, etc. on my keyboard to function keys, and then they don't perform their regular action. I didn't use them previously for shortcuts because they had an action that the OS grabs first (such as Print Screen), but after realizing I can just rebind them to a function key, this is no longer an issue. 

Despite this, I'm confident I'll find a use case for this in the future, given it's versitility. This will be more useful as I go to work in IntelliJ (which has more complex keybinds). All in all, I'm quite happy with the result. And it looks nice on my desk!

![](desk.png)