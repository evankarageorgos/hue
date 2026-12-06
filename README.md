# Hue CSS

*A pack of 49 photorealistic gradients that you can use as content backdrops.*

[View demo »](https://evankarageorgos.github.io/hue/)

## Usage

### CDN

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/evankarageorgos/hue@master/hue.min.css">
```

### Download

Grab [`hue.min.css`](hue.min.css) (or the readable [`hue.css`](hue.css)), add it to your project and link it in the `<head>`:

```html
<link rel="stylesheet" href="hue.min.css">
```

### npm + Sass

```bash
npm install github:evankarageorgos/hue
```

With `node_modules` on your Sass load path (e.g. `sass --load-path=node_modules`), pull in everything:

```scss
@use 'hue-css/hue';
```

or only the backdrops you need (each partial is self-contained):

```scss
@use 'hue-css/partials/bluehour';
@use 'hue-css/partials/graphite';
```

Then add a class to any element:

```html
<section class="blueHour">…</section>
```

## Backdrops

1. [`theBridge`](partials/_thebridge.scss)
2. [`deepFocus`](partials/_deepfocus.scss)
3. [`blueHour`](partials/_bluehour.scss)
4. [`darkAmber`](partials/_darkamber.scss)
5. [`prelude`](partials/_prelude.scss)
6. [`saltAndPepper`](partials/_saltandpepper.scss)
7. [`cashemere`](partials/_cashemere.scss)
8. [`wolverine`](partials/_wolverine.scss)
9. [`fullMoon`](partials/_fullmoon.scss)
10. [`flamingo`](partials/_flamingo.scss)
11. [`earlyMorning`](partials/_earlymorning.scss)
12. [`nearLight`](partials/_nearlight.scss)
13. [`mirror`](partials/_mirror.scss)
14. [`dementor`](partials/_dementor.scss)
15. [`underTheEarth`](partials/_undertheearth.scss)
16. [`backToAlaska`](partials/_backtoalaska.scss)
17. [`flash`](partials/_flash.scss)
18. [`unicorn`](partials/_unicorn.scss)
19. [`tribute`](partials/_tribute.scss)
20. [`twinPeaks`](partials/_twinpeaks.scss)
21. [`youngForest`](partials/_youngforest.scss)
22. [`air`](partials/_air.scss)
23. [`tranquility`](partials/_tranquility.scss)
24. [`silverLake`](partials/_silverlake.scss)
25. [`amnesia`](partials/_amnesia.scss)
26. [`silverStone`](partials/_silverstone.scss)
27. [`greyConnection`](partials/_greyconnection.scss)
28. [`theCapsule`](partials/_thecapsule.scss)
29. [`hiddenGems`](partials/_hiddengems.scss)
30. [`nightSmoothie`](partials/_nightsmoothie.scss)
31. [`goldenLeaf`](partials/_goldenleaf.scss)
32. [`floatingDream`](partials/_floatingdream.scss)
33. [`escape`](partials/_escape.scss)
34. [`icarus`](partials/_icarus.scss)
35. [`flashlight`](partials/_flashlight.scss)
36. [`milkyWay`](partials/_milkyway.scss)
37. [`circular`](partials/_circular.scss)
38. [`autumn`](partials/_autumn.scss)
39. [`northKingdom`](partials/_northkingdom.scss)
40. [`jupiter`](partials/_jupiter.scss)
41. [`whiteNoise`](partials/_whitenoise.scss)
42. [`silverSurfer`](partials/_silversurfer.scss)
43. [`blackSands`](partials/_blacksands.scss)
44. [`greyHound`](partials/_greyhound.scss)
45. [`returnToAir`](partials/_returntoair.scss)
46. [`graphite`](partials/_graphite.scss)
47. [`cosmos`](partials/_cosmos.scss)
48. [`ice`](partials/_ice.scss)
49. [`comet`](partials/_comet.scss)

## Browser support

All current browsers (Chrome, Edge, Firefox, Safari, including iOS and Android). Some backdrops use
[`background-blend-mode`](https://caniuse.com/css-backgroundblendmode), which has been supported everywhere since 2020.

## Tips

- The classes only set `background-color`, `background-image` and `background-blend-mode`, so you can combine them
  with your own `background-size`, `background-attachment` and similar properties.
- Gradients and blend modes are re-painted whenever the element resizes. Avoid animating the size of large elements that use a
  blended backdrop. Animate `transform` or `opacity` instead.

## Development

```bash
npm install
npm run build   # compiles hue.scss to hue.css and hue.min.css
```

Edit the files in [`partials/`](partials) rather than `hue.css`, which is generated.

## License

Hue CSS is licensed under the [MIT license](https://opensource.org/licenses/MIT).

## Credit where credit is due

Hue CSS is based on the original [Sketch gradients](https://www.behance.net/gallery/30067997/Hue-Free-Promo-Backdrops-and-Gradients) by Vladimir Kudinov.
