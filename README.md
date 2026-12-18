# Portfolio Express

Hariom Upadhyay’s interactive metro portfolio. Board the train and explore four stops along a 27-second ride through the city.

![Platform, boarding, evening and night views](preview/sample.jpg)

[Watch the MP4 preview](preview/Metro-Preview.mp4)

## Take the ride

Download the repository and open `index.html` in a WebGL 2 browser. The built page includes its font, audio and 3D code, so it runs offline. Sound starts muted.

Select About, Skills, Projects or Contact to pause at that stop. Click the carriage poster or the link under the heading to open its details. Use the timeline to scrub through the ride. Auto lighting moves from daylight through evening to night.

## Edit and rebuild

With Node.js and npm installed, run the following commands from the repository root.

```sh
npm ci
npm run build
```

Commit the rebuilt `index.html` alongside source changes.

- `src/app.js` builds the platform, skyline and lighting.
- `src/train.js` builds the carriage, doors and posters.
- `src/ride.js` controls the camera, timing, navigation and portfolio links.
- `src/base.html` contains the interface and styles.
- `src/build.cjs` bundles the scene and embeds the assets.

The build uses the included `src/ride.mp3`. To regenerate the audio from the synthesizer, run `node src/sound.cjs` then `ffmpeg -y -f s16le -ar 44100 -ac 2 -i src/metro.pcm -b:a 96k src/ride.mp3` before rebuilding.

## Credits

[Three.js](assets/three-license.txt) and [Plus Jakarta Sans](assets/font-license.txt) are bundled with their licenses.
