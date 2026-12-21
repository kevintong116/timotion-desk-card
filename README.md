# TiMOTION Desk Card

Forked from [megadesk-card](https://github.com/D3SOX/megadesk-card) by [@D3SOX](https://github.com/D3SOX), originally based on [linak-desk-card](https://github.com/IhorSyerkov/linak-desk-card) by [@IhorSyerkov](https://github.com/IhorSyerkov).

[![Home Assistant Marketplace][marketplace-image]][marketplace-url]

> [Home Assistant][home-assistant] Lovelace Card for controlling standing desks powered by TiMOTION controllers.

![timotion-desk-card_preview](https://github.com/user-attachments/assets/9523ef07-121e-478a-bd10-3948bbca4054)

Works with both:

- **[ha-timotion-desk](https://github.com/kevintong116/ha-timotion-desk)** — native Home Assistant Bluetooth integration (via Bluetooth adapter or ESPHome Bluetooth proxy), including exact `0.1 cm` preset targeting via `number.*_target_height`
- **[esphome-timotion-desk-controller](https://github.com/kevintong116/esphome-timotion-desk-controller)** — dedicated ESPHome component

> [!TIP]
> For exact height preset targeting without 1% `cover.set_cover_position` rounding, pair this card with [ha-timotion-desk](https://github.com/kevintong116/ha-timotion-desk) and set `height_number_entity` to your desk's `number.*_target_height` entity. For the ESPHome setup, see [esphome-timotion-desk-controller.yaml](https://github.com/kevintong116/esphome-timotion-desk-controller/blob/main/esphome-timotion-desk-controller.yaml).

## Installation

This card can be installed via the built-in [Home Assistant Marketplace][marketplace-url] as a custom repository.

### Install via Home Assistant Marketplace (recommended, Home Assistant 2026.11+)

[![Open your Home Assistant instance and open a repository in the Marketplace.](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=kevintong116&repository=timotion-desk-card&category=plugin)

Or add it manually in Home Assistant:

1. Go to **Settings** → **Marketplace**
2. Select **Add from link** in the upper-right corner (connect GitHub if prompted)
3. Enter `https://github.com/kevintong116/timotion-desk-card` (or `kevintong116/timotion-desk-card`) and select **Add** (if prompted for type, choose **Dashboard**)
4. Open **TiMOTION Desk Card**, select **Install**, and reload your browser
5. The Marketplace automatically registers `/local/community/timotion-desk-card/timotion-desk-card.js` as a JavaScript module resource (if you manage dashboard resources in YAML mode, add it manually)

### Older Home Assistant versions (2026.10 and earlier, HACS)

1. In Home Assistant, go to **HACS** → three-dot menu → **Custom repositories**, add `https://github.com/kevintong116/timotion-desk-card` with category **Dashboard** (or **Lovelace**), then install **TiMOTION Desk Card**
2. Verify the resource `/hacsfiles/timotion-desk-card/timotion-desk-card.js` (`JavaScript module`) is registered under **Settings** → **Dashboards** → **Resources**

### Manual installation (alternative)

1. Download `timotion-desk-card.js` from [Releases](https://github.com/kevintong116/timotion-desk-card/releases)
2. Copy it to `www/community/timotion-desk-card/timotion-desk-card.js` in your Home Assistant config folder
3. Add a Lovelace resource under **Settings** → **Dashboards** → **Resources** → **Add resource**:
   - URL: `/local/community/timotion-desk-card/timotion-desk-card.js`
   - Type: `JavaScript module`

## Configuration

### Option 1: With `ha-timotion-desk` (Home Assistant Bluetooth integration)

Example configuration using the entity naming from [ha-timotion-desk](https://github.com/kevintong116/ha-timotion-desk) (replace `stand_up_1234` with your desk's entity prefix):

```yaml
type: custom:timotion-desk-card
name: Standing Desk
desk: cover.stand_up_1234
height_sensor: sensor.stand_up_1234_height
height_number_entity: number.stand_up_1234_target_height  # Recommended - exact 0.1 cm preset targeting (Protocol 2) / 1 cm (Protocol 1)
min_height_sensor: sensor.stand_up_1234_minimum_height  # Optional (Protocol 2 desks)
max_height_sensor: sensor.stand_up_1234_maximum_height  # Optional (Protocol 2 desks)
connection_sensor: binary_sensor.stand_up_1234_connected  # Optional - only when "Keep connected" is enabled
moving_sensor: binary_sensor.stand_up_1234_moving  # Optional
presets:
  - label: Standing
    target: 108.5
  - label: Sitting
    target: 76.2
```

> [!NOTE]
> - Configuring `height_number_entity` (`number.<desk>_target_height`) is recommended with `ha-timotion-desk` so presets drive to exact heights without 1% `cover.set_cover_position` rounding.
> - Only set `connection_sensor` (`binary_sensor.<desk>_connected`) if **Keep connected** is enabled in `ha-timotion-desk` (the default). If **Keep connected** is disabled (on-demand connections), omit `connection_sensor` so the card stays interactive while idle.
> - `min_height_sensor` and `max_height_sensor` are provided automatically on Protocol 2 desks. For Protocol 1 desks, set static `min_height` and `max_height` values (for example `65.0`–`130.0`).

### Option 2: With `esphome-timotion-desk-controller` (ESPHome)

Example configuration using the default entity IDs from [esphome-timotion-desk-controller](https://github.com/kevintong116/esphome-timotion-desk-controller/blob/main/esphome-timotion-desk-controller.yaml):

```yaml
type: custom:timotion-desk-card
name: Standing Desk
desk: cover.standing_desk
height_sensor: sensor.desk_height
min_height_sensor: sensor.desk_height_minimum  # Optional - dynamic min height reported by controller
max_height_sensor: sensor.desk_height_maximum  # Optional - dynamic max height reported by controller
connection_sensor: binary_sensor.desk_connection  # Optional - Bluetooth connection indicator
moving_sensor: binary_sensor.desk_moving  # Optional - live moving state
# height_number_entity: number.desk_height_cm  # Optional - for direct height control via number entity
min_height: 66.0  # Optional fallback when min_height_sensor is not set, default: 66.0
max_height: 130.0  # Optional fallback when max_height_sensor is not set, default: 130.0
presets:
  - label: Standing
    target: 108.5
  - label: Sitting
    target: 76.2
```

## Features

- **Press-and-Hold Movement**: Press and hold Up/Down (pointer, touch, or keyboard) to move continuously without flooding cover commands; releasing immediately sends `stop_cover`
- **Stop Control While Moving**: Displays a stop button whenever the desk is moving automatically (such as traveling to a preset) so you can halt motion at any time
- **Dynamic Height Limits**: Reads live `min_height_sensor` and `max_height_sensor` values from the TiMOTION controller, with configurable static fallbacks
- **Visual Height Display**: Real-time height readout and animated desk visualization
- **Active Preset Highlighting**: Quick-access preset buttons automatically highlight when the desk is within `0.5` cm of the preset height
- **Modern Visual Card Editor**: Uses native Home Assistant `ha-form` entity/number selectors and a preset editor
- **Sections & Masonry Support**: Implements `getGridOptions()` and `getCardSize()` for Home Assistant dashboards

## Options

| Name                   | Type     | Requirement  | Description                                                                                                                | Default |
| ---------------------- | -------- | ------------ | -------------------------------------------------------------------------------------------------------------------------- | ------- |
| `type`                 | `string` | **Required** | `custom:timotion-desk-card`                                                                                                |         |
| `name`                 | `string` | **Optional** | Card header title                                                                                                          | `none`  |
| `desk`                 | `string` | **Required** | Home Assistant `cover` entity ID                                                                                           | `none`  |
| `height_sensor`        | `string` | **Required** | Home Assistant `sensor` entity ID reporting absolute height (e.g. `cm`)                                                    | `none`  |
| `min_height_sensor`    | `string` | **Optional** | Home Assistant `sensor` entity ID reporting dynamic minimum height                                                         | `none`  |
| `max_height_sensor`    | `string` | **Optional** | Home Assistant `sensor` entity ID reporting dynamic maximum height                                                         | `none`  |
| `height_number_entity` | `string` | **Optional** | Home Assistant `number` entity ID for direct height preset control                                                         | `none`  |
| `connection_sensor`    | `string` | **Optional** | Home Assistant `binary_sensor` entity ID for connection status; displays status indicator and error when disconnected       | `none`  |
| `moving_sensor`        | `string` | **Optional** | Home Assistant `binary_sensor` entity ID indicating whether the desk is currently moving                                   | `none`  |
| `min_height`           | `number` | **Optional** | Fallback minimum desk height in cm (used when `min_height_sensor` is unset or unavailable)                                 | `66.0`  |
| `max_height`           | `number` | **Optional** | Fallback maximum desk height in cm (used when `max_height_sensor` is unset or unavailable)                                 | `130.0` |
| `presets`              | `Array`  | **Optional** | Predefined height presets                                                                                                  | `[]`    |

### `preset` object

| Name     | Type     | Description           |
| -------- | :------: | --------------------- |
| `label`  | `string` | Preset button label   |
| `target` | `number` | Target height in cm   |

## Styling with card-mod

You can recolor the card on a per-card basis using [card-mod][card-mod]. The card's background gradient, height readout, and connection label use these CSS variables:

- `--primary-color` – top of the gradient
- `--dark-primary-color` – bottom of the gradient
- `--text-primary-color` – height readout and connection status text color

Example:

```yaml
type: custom:timotion-desk-card
# ...
card_mod:
  style: |
    ha-card {
      --primary-color: #6c2bd9;
      --dark-primary-color: #3b0764;
      --text-primary-color: #ffffff;
    }
```

Result using the colors above:

![card-mod example](https://github.com/user-attachments/assets/a5b53740-e833-490c-ae26-99bd928d927d)

## Supported languages

This card supports translations. Contributions to add more translations are welcome:

- English

## Supported hardware

- Standing desks using the TiMOTION TWD1 Bluetooth module (Protocol 1 & Protocol 2, e.g., TC15S control box / TDH6PR or TDH18P handset)
- Compatible with [ha-timotion-desk](https://github.com/kevintong116/ha-timotion-desk) (Home Assistant Bluetooth integration)
- Compatible with [esphome-timotion-desk-controller](https://github.com/kevintong116/esphome-timotion-desk-controller) (ESPHome component)

## Development

```bash
yarn install
yarn run check   # runs typecheck, eslint, vitest, and rollup build
```

## References

- Home Assistant integration: [ha-timotion-desk](https://github.com/kevintong116/ha-timotion-desk)
- ESPHome controller: [esphome-timotion-desk-controller](https://github.com/kevintong116/esphome-timotion-desk-controller)
- Upstream card: [megadesk-card](https://github.com/D3SOX/megadesk-card)
- Original inspiration: [linak-desk-card](https://github.com/IhorSyerkov/linak-desk-card)

## License

MIT ©

[home-assistant]: https://www.home-assistant.io/
[marketplace-url]: https://www.home-assistant.io/integrations/marketplace/
[marketplace-image]: https://img.shields.io/badge/Home%20Assistant-Marketplace-03A9F4.svg?style=flat-square
[card-mod]: https://github.com/thomasloven/lovelace-card-mod
