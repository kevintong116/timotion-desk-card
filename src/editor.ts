import { LitElement, html, css, CSSResult, TemplateResult } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import type { HomeAssistant, LovelaceCardEditor, TimotionDeskCardConfig } from './types';
import { localize } from './localize/localize';

interface HaFormSelectorSchema {
  name: string;
  required?: boolean;
  selector: Record<string, unknown>;
}

interface HaFormGridSchema {
  type: 'grid';
  name: string;
  schema: HaFormSelectorSchema[];
}

type HaFormSchema = HaFormSelectorSchema | HaFormGridSchema;

@customElement('timotion-desk-card-editor')
export class TimotionDeskCardEditor extends LitElement implements LovelaceCardEditor {
  private static readonly _schema: HaFormSchema[] = [
    { name: 'name', selector: { text: {} } },
    { name: 'desk', required: true, selector: { entity: { domain: 'cover' } } },
    { name: 'height_sensor', required: true, selector: { entity: { domain: 'sensor' } } },
    {
      type: 'grid',
      name: '',
      schema: [
        { name: 'connection_sensor', selector: { entity: { domain: 'binary_sensor' } } },
        { name: 'moving_sensor', selector: { entity: { domain: 'binary_sensor' } } },
      ],
    },
    {
      type: 'grid',
      name: '',
      schema: [
        { name: 'min_height_sensor', selector: { entity: { domain: 'sensor' } } },
        { name: 'max_height_sensor', selector: { entity: { domain: 'sensor' } } },
      ],
    },
    {
      type: 'grid',
      name: '',
      schema: [
        {
          name: 'min_height',
          selector: { number: { min: 30, max: 200, step: 0.1, unit_of_measurement: 'cm', mode: 'box' } },
        },
        {
          name: 'max_height',
          selector: { number: { min: 30, max: 200, step: 0.1, unit_of_measurement: 'cm', mode: 'box' } },
        },
      ],
    },
    { name: 'height_number_entity', selector: { entity: { domain: 'number' } } },
  ];

  @property({ attribute: false })
  public hass?: HomeAssistant;

  @state()
  private _config?: TimotionDeskCardConfig;

  public setConfig(config: TimotionDeskCardConfig): void {
    this._config = {
      ...config,
      presets: Array.isArray(config.presets) ? config.presets : [],
    };
    void this._ensureHaFormLoaded();
  }

  private get language(): string | undefined {
    return this.hass?.locale?.language || this.hass?.language;
  }

  private async _ensureHaFormLoaded(): Promise<void> {
    if (typeof customElements === 'undefined' || customElements.get('ha-form')) {
      return;
    }
    if (typeof window !== 'undefined' && typeof window.loadCardHelpers === 'function') {
      try {
        await window.loadCardHelpers();
      } catch {
        // Ignore helper loading failures outside full Home Assistant frontend
      }
    }
  }

  protected render(): TemplateResult {
    if (!this.hass || !this._config) {
      return html`<div class="loading">...</div>`;
    }

    const lang = this.language;
    const presets = this._config.presets || [];

    return html`
      <div class="card-config">
        <ha-form
          .hass=${this.hass}
          .data=${this._config}
          .schema=${TimotionDeskCardEditor._schema}
          .computeLabel=${this._computeLabel}
          .computeHelper=${this._computeHelper}
          @value-changed=${this._formValueChanged}
        ></ha-form>

        <div class="presets-section">
          <h4>${localize('editor.presets', '', '', lang)}</h4>
          ${presets.map(
            (preset, index) => html`
              <div class="preset">
                <label class="field">
                  <span>${localize('editor.preset_label', '', '', lang)}</span>
                  <input
                    type="text"
                    .value=${preset.label || ''}
                    @input=${(e: Event) => this._updatePresetLabel(index, (e.target as HTMLInputElement).value)}
                  />
                </label>
                <label class="field">
                  <span>${localize('editor.preset_height', '', '', lang)}</span>
                  <input
                    type="number"
                    step="0.1"
                    min="30"
                    max="200"
                    .value=${String(preset.target ?? 70)}
                    @change=${(e: Event) => this._updatePresetTarget(index, e.target as HTMLInputElement)}
                  />
                </label>
                <button
                  type="button"
                  class="remove-preset"
                  aria-label=${localize('editor.remove_preset', '', '', lang)}
                  title=${localize('editor.remove_preset', '', '', lang)}
                  @click=${() => this._removePreset(index)}
                >
                  <ha-icon icon="mdi:close"></ha-icon>
                </button>
              </div>
            `,
          )}
          <button type="button" class="add-preset" @click=${this._addPreset}>
            <ha-icon icon="mdi:plus"></ha-icon>
            <span>${localize('editor.add_preset', '', '', lang)}</span>
          </button>
        </div>
      </div>
    `;
  }

  private _computeLabel = (schema: HaFormSchema): string => {
    const lang = this.language;
    const keyMap: Record<string, string> = {
      name: 'editor.name',
      desk: 'editor.desk',
      height_sensor: 'editor.height_sensor',
      min_height_sensor: 'editor.min_height_sensor',
      max_height_sensor: 'editor.max_height_sensor',
      height_number_entity: 'editor.height_number_entity',
      connection_sensor: 'editor.connection_sensor',
      moving_sensor: 'editor.moving_sensor',
      min_height: 'editor.min_height',
      max_height: 'editor.max_height',
    };
    const translationKey = keyMap[schema.name];
    return translationKey ? localize(translationKey, '', '', lang) : schema.name;
  };

  private _computeHelper = (schema: HaFormSchema): string | undefined => {
    const lang = this.language;
    const helperMap: Record<string, string> = {
      min_height: 'editor.min_height_helper',
      max_height: 'editor.max_height_helper',
      min_height_sensor: 'editor.min_height_sensor_helper',
      max_height_sensor: 'editor.max_height_sensor_helper',
      height_number_entity: 'editor.height_number_entity_helper',
    };
    const translationKey = helperMap[schema.name];
    return translationKey ? localize(translationKey, '', '', lang) : undefined;
  };

  private _formValueChanged(event: CustomEvent<{ value: Record<string, unknown> }>): void {
    if (!this._config || !event.detail?.value) {
      return;
    }

    const updated: TimotionDeskCardConfig = {
      ...this._config,
      ...event.detail.value,
    };

    const optionalKeys: Array<keyof TimotionDeskCardConfig> = [
      'name',
      'min_height_sensor',
      'max_height_sensor',
      'height_number_entity',
      'connection_sensor',
      'moving_sensor',
      'min_height',
      'max_height',
    ];

    for (const key of optionalKeys) {
      const value = updated[key];
      if (value === '' || value === undefined || value === null || (typeof value === 'number' && Number.isNaN(value))) {
        delete updated[key];
      }
    }

    if (this._config.presets) {
      updated.presets = this._config.presets;
    }

    this._config = updated;
    this._fireConfigChangeEvent();
  }

  private _updatePresetLabel(index: number, label: string): void {
    if (!this._config) {
      return;
    }
    const presets = [...(this._config.presets || [])];
    if (!presets[index]) {
      return;
    }
    presets[index] = { ...presets[index], label };
    this._config = { ...this._config, presets };
    this._fireConfigChangeEvent();
  }

  private _updatePresetTarget(index: number, input: HTMLInputElement): void {
    if (!this._config) {
      return;
    }
    const presets = [...(this._config.presets || [])];
    if (!presets[index]) {
      return;
    }

    const parsed = Number.parseFloat(input.value);
    if (!Number.isFinite(parsed)) {
      input.value = String(presets[index].target);
      return;
    }

    const clamped = Math.max(30, Math.min(200, Math.round(parsed * 10) / 10));
    input.value = String(clamped);
    presets[index] = { ...presets[index], target: clamped };
    this._config = { ...this._config, presets };
    this._fireConfigChangeEvent();
  }

  private _addPreset(): void {
    if (!this._config) {
      return;
    }
    const presets = [...(this._config.presets || [])];
    const label = localize('editor.default_preset_name', '{index}', String(presets.length + 1), this.language);
    presets.push({
      label,
      target: 70,
    });
    this._config = { ...this._config, presets };
    this._fireConfigChangeEvent();
  }

  private _removePreset(index: number): void {
    if (!this._config) {
      return;
    }
    const presets = [...(this._config.presets || [])];
    if (index < 0 || index >= presets.length) {
      return;
    }
    presets.splice(index, 1);
    this._config = { ...this._config, presets };
    this._fireConfigChangeEvent();
  }

  private _fireConfigChangeEvent(): void {
    if (!this._config) {
      return;
    }
    this.dispatchEvent(
      new CustomEvent('config-changed', {
        detail: { config: this._config },
        bubbles: true,
        composed: true,
      }),
    );
  }

  static get styles(): CSSResult {
    return css`
      .card-config {
        display: flex;
        flex-direction: column;
        gap: 16px;
        padding: 8px 0;
      }

      .presets-section {
        display: flex;
        flex-direction: column;
        gap: 10px;
      }

      h4 {
        margin: 8px 0 0 0;
        color: var(--primary-text-color);
        font-size: 14px;
        font-weight: 500;
      }

      .preset {
        display: flex;
        align-items: flex-end;
        gap: 8px;
      }

      .field {
        display: flex;
        flex-direction: column;
        gap: 4px;
        flex: 1;
        min-width: 0;
      }

      .field span {
        font-size: 12px;
        color: var(--secondary-text-color);
      }

      .field input {
        width: 100%;
        box-sizing: border-box;
        padding: 8px 10px;
        border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.35));
        border-radius: 4px;
        background: var(--card-background-color, transparent);
        color: var(--primary-text-color);
        font: inherit;
      }

      .field input:focus {
        outline: 2px solid var(--primary-color);
        outline-offset: -1px;
      }

      .remove-preset {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 36px;
        height: 36px;
        border: none;
        border-radius: 50%;
        background: transparent;
        cursor: pointer;
        color: var(--error-color, #db4437);
      }

      .remove-preset:hover {
        background: rgba(219, 68, 55, 0.12);
      }

      .remove-preset:focus-visible,
      .add-preset:focus-visible {
        outline: 2px solid var(--primary-color);
        outline-offset: 2px;
      }

      .add-preset {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        align-self: flex-start;
        padding: 6px 10px;
        border: 1px solid var(--primary-color);
        border-radius: 4px;
        background: transparent;
        cursor: pointer;
        color: var(--primary-color);
        font: inherit;
        font-weight: 500;
      }

      .add-preset:hover {
        background: rgba(var(--rgb-primary-color, 3, 169, 244), 0.1);
      }

      ha-icon {
        --mdc-icon-size: 20px;
      }
    `;
  }
}
