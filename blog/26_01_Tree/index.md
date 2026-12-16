---
layout: post
title: My office Christmas tree has a touchscreen and speaks MQTT now
date: 2026-12-14
description: "My yearly office Christmas tree: 50 LEDs, two plywood boards, an ESP32 with a tiny touch screen, and MQTT."
teaser: This year the office tree got a touch screen, a disco mode and MQTT.
image: tree-windowsill.webp
keywords: [ESP32, ESP32-C6, WS2811, FastLED, MQTT, Mosquitto, Touch display, Christmas tree]
---

Every December I put a small Christmas tree on the windowsill in my office, and every year I end up doing more to it than a Christmas tree needs.
This year it got a touch screen and MQTT, so it can be switched from a phone.
{: .lead}

## How this started

In 2020, [Matt Parker](https://github.com/standupmaths/xmastree2020) put 500 LEDs on his tree, photographed it from several sides and worked out where in space each LED sits.
Once you have that, you can run effects that move through the tree: a plane sweeping from bottom to top, a spiral winding up around it.
I liked that a lot, and in 2024 I built a version for the office, 3D coordinates and all.
Last year there was only time for the bare minimum.
This year's tree is controlled by the fantastic ESP32-C6 1.47-inch Touch Display, and over the network.

<div class="pair">
  <figure style="--ar: 0.5625">
    <video src="tree.webm" poster="tree-poster.webp" width="720" height="1280" autoplay muted loop playsinline preload="metadata" aria-label="The tree cycling through light effects"></video>
    <figcaption>Fireworks mode during the Christmas party</figcaption>
  </figure>
  <figure style="--ar: 0.75">
    <img src="tree-windowsill.webp" alt="A flat plywood Christmas tree on an office windowsill, wrapped in a string of glowing LEDs" width="1200" height="1600" loading="lazy">
    <figcaption>On the windowsill in my office</figcaption>
  </figure>
</div>

## The hardware
Two plywood boards and a 50-LED WS2811 string make a tree, all run by a single ESP32-C6 with a 1.47-inch touch screen.
This tiny board handles the display, drives the LEDs, and stays connected to Wi-Fi, all at once.
No extra controller, no Raspberry Pi, no bloated app.
Just walk up to the tree, tap a tile, and the lights change.

## Modes

The screen shows twelve modes.
I asked an AI for three of them: plain colours, a rainbow and disco.
The other nine were hallucinated by the model while writing the code.
That's how the tree got candles, snow, aurora, fireworks (my favourite) and a retro mode that looks like grandma's old coloured lights.
I didn't ask for any of them, but I kept them all.

In fireworks mode, a random LED flashes white, as if a rocket had just gone off.
Then a burst of colour spreads out from there in both directions, crackles for a moment and fades away.
Up to six rockets can be in the air at once.
The bursts run along the string rather than through space, since this year's tree doesn't know where its LEDs are.
Two sliders set the tempo and how many rockets go up.

## On the network

The other new part is MQTT.
If you haven't come across it: MQTT is a tool from the professional world.
It runs in factories and in home automation setups, and a few years ago I would have had to spend a week reading documentation first: broker, topics, certificates, and then squeezing all of it onto a tiny board.
Now the AI writes the code and the config, and I test it on the tree.
The hard part is no longer the protocol, it's stopping the AI from adding a thirteenth mode.

The tree publishes its current state and listens for commands.
Colleagues with an account can now switch it from their phone, on a small web page that looks like the screen on the tree, only bigger.

<div class="pair">
  <figure style="--ar: 0.75">
    <img src="touch-display.webp" alt="Close-up of the small touch display at the foot of the tree, showing twelve mode tiles" width="1200" height="1600" loading="lazy">
    <figcaption>The screen at the foot of the tree.</figcaption>
  </figure>
  <figure style="--ar: 0.444">
    <img src="dashboard.webp" alt="Web dashboard showing a drawing of the tree, an on/off button, the twelve mode tiles and sliders" width="498" height="1121" loading="lazy">
    <figcaption>The same thing on a phone.</figcaption>
  </figure>
</div>

The one downside: anyone with access can now put it on disco while I'm in a meeting.
Or I put it in disco mode when my colleagues have a meeting.

## From the outside

We're spreading some Christmas spirit by the entrance.

<div class="pair">
  <figure style="--ar: 1.3333">
    <img src="courtyard-at-night.webp" alt="Night view of the courtyard; the office window glows blue with the small tree visible inside" width="1600" height="1200" loading="lazy">
  </figure>
  <figure style="--ar: 0.75">
    <img src="window-at-night.webp" alt="Close view of the lit office window at night with the LED tree on the sill" width="1200" height="1600" loading="lazy">
  </figure>
</div>

Next year I'd like to bring back the 3D coordinates from 2024, combine them with the screen and little web interface and enable access to a wider user group.
If you walk by, you get to mess with the lights.
