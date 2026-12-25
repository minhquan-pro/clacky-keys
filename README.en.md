<h1 align="center">Type on any keyboard, hear a mechanical one</h1>

<p align="center">Clacky Keys plays a switch sound for every key you press, on a web page with a 3D keyboard and on every other site through a Chrome extension.</p>

<p align="center">
  <strong><a href="https://minhquan-pro.github.io/clacky-keys/">Try it now</a></strong> ·
  <strong><a href="#install-the-chrome-extension">Install the extension</a></strong>
</p>

<p align="center">
  <a href="https://minhquan-pro.github.io/clacky-keys/"><img src="./images/moss.jpg" alt="A moss green 3D mechanical keyboard on a sunny wooden desk" width="760"></a>
</p>

<p align="center"><sub><a href="./README.md">Tiếng Việt</a> · <strong>English</strong></sub></p>

## Quick start

Open [the page](https://minhquan-pro.github.io/clacky-keys/) on a computer and press any key. There is nothing to install and no account.

## What you get

[3D keyboard](#keys-that-sink-with-yours) · [Scenes](#switch-keyboards-and-scenes) · [27 sounds](#pick-from-27-sounds) · [Extension](#take-the-sound-to-other-sites)

### Keys that sink with yours

Keys on screen go down and come back up with your real ones. Keys on the left sound in your left ear, keys on the right in your right. Vietnamese input methods send extra fake keys; the page filters them so one press makes one sound.

### Switch keyboards and scenes

Three keyboards: a moss green 75%, a charcoal 65% and a classic beige TKL. Five scenes: sunny wooden desk, rainy night, morning café, old office and Japanese garden. Each keyboard remembers the sound and scene you gave it.

<p align="center">
  <img src="./images/charcoal.jpg" alt="A charcoal 65% keyboard by a window on a rainy night" width="410">
  <img src="./images/beige.jpg" alt="A beige TKL keyboard in an old office" width="410">
</p>

### Pick from 27 sounds

| Group | How it sounds | Sounds |
|---|---|---|
| Soft | The harsh edge taken off | Cloud, Butter, Mochi, Drizzle |
| Linear | Smooth all the way down | NovelKeys Cream, Gateron Black Ink, Gateron Red Ink, Alpaca, Turquoise Tealios, MX Black, Velvet, Honey, Marble, Coral |
| Tactile | A small bump on the way | Holy Panda, Topre, MX Brown, Walnut, Pebble, Cocoa |
| Clicky | A crisp click on every key | Buckling Spring, MX Blue, Blue Alps, Box Navy, Bamboo, Retro, Sparkle |

13 are recordings of real switches. The other 14 are blended from those recordings. On the page you can also set the echo, from none to a large room.

### Take the sound to other sites

The page only makes sound while you have it open. The Chrome extension works on every site you type in, and you can mute single sites. The volume slider changes color to show which levels are comfortable. It comes in light and dark and follows your system at first. Its panel is in English or Vietnamese, following your browser.

<p align="center">
  <img src="./images/extension.en.png" alt="The extension panel in light and dark: switches, a list of sounds and a volume slider" width="640">
</p>

## Install the Chrome extension

The extension isn’t in the Chrome Web Store yet, so you install it by hand. You need Chrome 120 or later, or a relative such as Edge.

1. [Download clacky-keys.zip](https://minhquan-pro.github.io/clacky-keys/clacky-keys.zip) and unzip it. Keep the folder: deleting it removes the extension.
2. Open `chrome://extensions` and turn on **Developer mode**.
3. Click **Load unpacked** and choose the `clacky-keys` folder.
4. Open any website and type.

The address bar, the new tab page and `chrome://` pages stay silent, because Chrome lets no extension hear keys there.

## Privacy

Chrome warns that the extension can "read and change all your data on all websites", because it has to know when you type. It only passes on the key’s group and whether it went down or up, never the letter. It doesn’t store what you type, sends nothing off your computer, and stays silent in password fields.

## Credits and licenses

- Recordings: [kbsim](https://github.com/tplai/kbsim), MIT © Thomas Lai, trimmed and leveled.
- Keycap shapes follow the measurements in [KeyV2](https://github.com/rsheldiii/KeyV2). 3D by [Three.js](https://threejs.org), MIT.
- National Park typeface, OFL 1.1.

Not affiliated with any keyboard or switch maker.

## This repository

It holds only the built page. License texts for the recordings, typeface and Three.js are in [licenses](./licenses).
