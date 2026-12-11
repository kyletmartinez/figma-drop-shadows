# Figma: Drop Shadows for After Effects

Quickly export `Drop Shadow` effects from Figma to After Effects.

## Install

1. Download or clone this repository
2. In the Figma desktop app, go to **Plugins > Development > Import plugin from manifest...**
3. Select `manifest.json`

## Use

1. In Figma, select a layer that has one or more Drop Shadows applied
2. Run the plugin and click **Download**
3. Save **Apply-Shadows.jsx** somewhere easily accessible
4. In After Effects, select the layer to apply the Drop Shadows to
5. Go to **File > Scripts > Run Script File...** and select **Apply-Shadows.jsx**

## Limitations

Version `1.0.0` supports the `Position`, `Blur` and `Color` (including opacity) of every visible Drop Shadow on a layer.

- `Spread`, blend mode and "Show behind transparent areas" are ignored
- Hidden Drop Shadows and all other effects, including Inner Shadow, are skipped
- Only the first selected layer is used, in both Figma and After Effects
- All values except color are rounded to two decimal places
- Existing effects in After Effects are kept, and new Drop Shadows are added after them

> [!WARNING]
> After Effects applies effects in sequence so later Drop Shadows also cast a shadow of the earlier ones

## Science

Figma stores a [DropShadowEffect](https://developers.figma.com/docs/plugins/api/Effect/) position as an `x` and `y` offset. The After Effects Drop Shadow effect uses a direction and a distance instead, so the offset is converted to polar coordinates.

After Effects measures direction clockwise from the top, while positive Y points down in Figma. Flipping `y` and swapping the usual `atan2` arguments accounts for both. Negative angles are then wrapped to stay between `0` and `360`.

Opacity also needs to scale. After Effects displays it as a percentage, but scripts set it from `0` to `255`.

| Figma               | After Effects               |
|---------------------|-----------------------------|
| Color `r`, `g`, `b` | Shadow Color `[r, g, b, 1]` |
| Color `a`           | Opacity `a * 255`           |
| Position `x`, `y`   | Direction `atan2(x, -y)`    |
| Position `x`, `y`   | Distance `hypot(x, y)`      |
| Blur `radius`       | Softness `radius`           |

## License

Released under the [MIT License](LICENSE).