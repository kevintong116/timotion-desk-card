import { LitElement, html, css, nothing, CSSResult, TemplateResult, PropertyValues } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import type {
  HassEntity,
  HomeAssistant,
  LovelaceCardEditor,
  LovelaceGridOptions,
  TimotionDeskCardConfig,
} from './types';
import { DEFAULT_MAX_HEIGHT, DEFAULT_MIN_HEIGHT, PRESET_MATCH_TOLERANCE } from './types';
import { localize } from './localize/localize';
import tableBottomImg from './table_bottom.png';
import tableMiddleImg from './table_middle.png';
import tableTopImg from './table_top.png';
import './editor';

window.customCards = window.customCards || [];
if (!window.customCards.some((card) => card.type === 'timotion-desk-card')) {
  window.customCards.push({
    preview: true,
    type: 'timotion-desk-card',
    name: localize('common.name'),
    description: localize('common.description'),
    documentationURL: 'https://github.com/kevintong116/timotion-desk-card',
  });
}

@customElement('timotion-desk-card')
export class TimotionDeskCard extends LitElement {
  public static async getConfigElement(): Promise<LovelaceCardEditor> {
    return document.createElement('timotion-desk-card-editor');
  }

  public static getStubConfig(
    _hass: HomeAssistant,
    entities: string[],
    entitiesFallback: string[] = [],
  ): Partial<TimotionDeskCardConfig> {
    const findEntity = (predicate: (eid: string) => boolean): string | undefined =>
      entities.find(predicate) ?? entitiesFallback.find(predicate);

    const desk =
      findEntity((eid) => eid.startsWith('cover.') && (eid.includes('standing_desk') || eid.includes('timotion'))) ??
      findEntity((eid) => eid.startsWith('cover.') && eid.includes('desk'));

    const min_height_sensor = findEntity(
      (eid) => eid.startsWith('sensor.') && eid.includes('height') && (eid.includes('min') || eid.includes('minimum')),
    );

    const max_height_sensor = findEntity(
      (eid) => eid.startsWith('sensor.') && eid.includes('height') && (eid.includes('max') || eid.includes('maximum')),
    );

    const isHeightSensor = (eid: string): boolean =>
      eid.startsWith('sensor.') && eid.includes('height') && !eid.includes('min') && !eid.includes('max');
    const height_sensor =
      findEntity((eid) => isHeightSensor(eid) && eid.includes('desk')) ?? findEntity(isHeightSensor);

    const moving_sensor =
      findEntity((eid) => eid.startsWith('binary_sensor.') && eid.includes('desk') && eid.includes('moving')) ??
      findEntity((eid) => eid.startsWith('binary_sensor.') && eid.includes('moving'));

    const connection_sensor = findEntity(
      (eid) =>
        eid.startsWith('binary_sensor.') &&
        eid.includes('desk') &&
        (eid.includes('connection') || eid.includes('connected')),
    );

    const stub: Partial<TimotionDeskCardConfig> = {
      presets: [],
    };
    if (desk) stub.desk = desk;
    if (height_sensor) stub.height_sensor = height_sensor;
    if (min_height_sensor) stub.min_height_sensor = min_height_sensor;
    if (max_height_sensor) stub.max_height_sensor = max_height_sensor;
    if (moving_sensor) stub.moving_sensor = moving_sensor;
    if (connection_sensor) stub.connection_sensor = connection_sensor;

    return stub;
  }

  @property({ attribute: false })
  public hass!: HomeAssistant;

  @state()
  private config!: TimotionDeskCardConfig;

  @state()
  private manualDirection: 'up' | 'down' | null = null;

  private activePointerId: number | null = null;
  private windowBlurBound = false;

  public getCardSize(): number {
    return this.config?.name ? 8 : 7;
  }

  public getGridOptions(): LovelaceGridOptions {
    return {
      columns: 12,
      min_columns: 6,
      rows: 'auto',
    };
  }

  public setConfig(config: TimotionDeskCardConfig): void {
    const lang = this.language;
    if (!config || !config.desk || !config.height_sensor) {
      throw new Error(localize('common.desk_and_height_required', '', '', lang));
    }

    const minHeight = config.min_height ?? DEFAULT_MIN_HEIGHT;
    const maxHeight = config.max_height ?? DEFAULT_MAX_HEIGHT;

    if (minHeight >= maxHeight) {
      throw new Error(localize('common.min_less_than_max', '', '', lang));
    }

    this.config = {
      ...config,
      presets: Array.isArray(config.presets) ? config.presets : [],
    };
  }

  private get language(): string | undefined {
    return this.hass?.locale?.language || this.hass?.language;
  }

  get desk(): HassEntity | undefined {
    return this.hass?.states?.[this.config?.desk];
  }

  get heightEntity(): HassEntity | undefined {
    return this.hass?.states?.[this.config?.height_sensor];
  }

  private parseNumericState(stateValue?: string): number | null {
    if (!stateValue || stateValue === 'unknown' || stateValue === 'unavailable') {
      return null;
    }
    const parsed = Number.parseFloat(stateValue);
    return Number.isFinite(parsed) ? parsed : null;
  }

  get height(): number | null {
    return this.parseNumericState(this.heightEntity?.state);
  }

  get heightUnit(): string {
    const unit = this.heightEntity?.attributes?.unit_of_measurement;
    return typeof unit === 'string' && unit.trim().length > 0 ? unit : 'cm';
  }

  get minHeight(): number {
    if (this.config?.min_height_sensor) {
      const sensorValue = this.parseNumericState(this.hass?.states?.[this.config.min_height_sensor]?.state);
      if (sensorValue !== null) {
        return sensorValue;
      }
    }
    return this.config?.min_height ?? DEFAULT_MIN_HEIGHT;
  }

  get maxHeight(): number {
    if (this.config?.max_height_sensor) {
      const sensorValue = this.parseNumericState(this.hass?.states?.[this.config.max_height_sensor]?.state);
      if (sensorValue !== null) {
        return sensorValue;
      }
    }
    return this.config?.max_height ?? DEFAULT_MAX_HEIGHT;
  }

  get alpha(): number {
    const currentHeight = this.height;
    const minHeight = this.minHeight;
    const maxHeight = this.maxHeight;
    if (currentHeight === null || maxHeight <= minHeight) {
      return 0;
    }
    return Math.max(0, Math.min(1, (currentHeight - minHeight) / (maxHeight - minHeight)));
  }

  get isConnected(): boolean {
    if (!this.config?.connection_sensor) {
      return true;
    }
    return this.hass?.states?.[this.config.connection_sensor]?.state === 'on';
  }

  get isDeskAvailable(): boolean {
    return Boolean(this.desk) && this.desk?.state !== 'unavailable';
  }

  get moving(): boolean {
    if (this.manualDirection !== null) {
      return true;
    }
    if (this.config?.moving_sensor && this.hass?.states?.[this.config.moving_sensor]?.state === 'on') {
      return true;
    }
    return this.desk?.state === 'opening' || this.desk?.state === 'closing';
  }

  protected shouldUpdate(changedProps: PropertyValues): boolean {
    if (!this.config) {
      return false;
    }

    if (changedProps.has('config') || changedProps.has('manualDirection')) {
      return true;
    }

    if (!changedProps.has('hass')) {
      return false;
    }

    const oldHass = changedProps.get('hass') as HomeAssistant | undefined;
    if (!oldHass) {
      return true;
    }

    if (oldHass === this.hass) {
      return false;
    }

    const oldLang = oldHass.locale?.language || oldHass.language;
    const newLang = this.hass?.locale?.language || this.hass?.language;
    if (oldLang !== newLang) {
      return true;
    }

    const relevantEntities = [
      this.config.desk,
      this.config.height_sensor,
      this.config.min_height_sensor,
      this.config.max_height_sensor,
      this.config.moving_sensor,
      this.config.connection_sensor,
      this.config.height_number_entity,
    ].filter((entityId): entityId is string => Boolean(entityId));

    return relevantEntities.some((entityId) => oldHass.states?.[entityId] !== this.hass?.states?.[entityId]);
  }

  protected render(): TemplateResult {
    if (!this.config || !this.hass) {
      return html`
        <ha-card>
          <div class="error">${localize('common.invalid_configuration', '', '', this.language)}</div>
        </ha-card>
      `;
    }

    if (!this.isConnected) {
      return html`
        <ha-card .header=${this.config.name}>
          <div class="error">
            <span class="indicator disconnected" aria-hidden="true"></span>
            <span>${localize('status.not_connected', '', '', this.language)}</span>
          </div>
        </ha-card>
      `;
    }

    const currentHeight = this.height;
    const formattedHeight = currentHeight !== null ? currentHeight.toFixed(1) : '--';

    return html`
      <ha-card .header=${this.config.name}>
        <div class="preview">
          ${
            this.config.connection_sensor
              ? html`
                  <div class="connection">
                    <span>${localize('status.connected', '', '', this.language)}</span>
                    <span class="indicator connected" aria-hidden="true"></span>
                  </div>
                `
              : nothing
          }
          <img src="${tableTopImg}" alt="" style="transform: translateY(${this.calculateOffset(90)}px);" />
          <img src="${tableMiddleImg}" alt="" style="transform: translateY(${this.calculateOffset(60)}px);" />
          <img src="${tableBottomImg}" alt="" />
          <div class="height" style="transform: translateY(${this.calculateOffset(90)}px);">
            ${formattedHeight}
            <span>${this.heightUnit}</span>
          </div>
          ${this.renderControls()} ${this.renderPresets()}
        </div>
      </ha-card>
    `;
  }

  private renderControls(): TemplateResult {
    if (this.moving && this.manualDirection === null) {
      const stopLabel = localize('controls.stop', '', '', this.language);
      return html`
        <div class="knob">
          <button
            type="button"
            class="knob-button stop-button"
            aria-label=${stopLabel}
            title=${stopLabel}
            ?disabled=${!this.isDeskAvailable}
            @click=${this.stopCover}
          >
            <ha-icon icon="mdi:stop"></ha-icon>
          </button>
        </div>
      `;
    }

    const upDisabled = !this.isDeskAvailable || (this.moving && this.manualDirection !== 'up');
    const downDisabled = !this.isDeskAvailable || (this.moving && this.manualDirection !== 'down');
    const upLabel = localize('controls.move_up', '', '', this.language);
    const downLabel = localize('controls.move_down', '', '', this.language);

    return html`
      <div class="knob">
        <button
          type="button"
          class="knob-button ${this.manualDirection === 'up' ? 'active' : ''}"
          aria-label=${upLabel}
          title=${upLabel}
          ?disabled=${upDisabled}
          @pointerdown=${(e: PointerEvent) => this.handlePointerDown('up', e)}
          @pointerup=${this.handlePointerEnd}
          @pointercancel=${this.handlePointerEnd}
          @lostpointercapture=${this.handlePointerEnd}
          @keydown=${(e: KeyboardEvent) => this.handleKeyDown('up', e)}
          @keyup=${this.handleKeyUp}
          @blur=${this.stopManualMove}
        >
          <ha-icon icon="mdi:chevron-up"></ha-icon>
        </button>
        <button
          type="button"
          class="knob-button ${this.manualDirection === 'down' ? 'active' : ''}"
          aria-label=${downLabel}
          title=${downLabel}
          ?disabled=${downDisabled}
          @pointerdown=${(e: PointerEvent) => this.handlePointerDown('down', e)}
          @pointerup=${this.handlePointerEnd}
          @pointercancel=${this.handlePointerEnd}
          @lostpointercapture=${this.handlePointerEnd}
          @keydown=${(e: KeyboardEvent) => this.handleKeyDown('down', e)}
          @keyup=${this.handleKeyUp}
          @blur=${this.stopManualMove}
        >
          <ha-icon icon="mdi:chevron-down"></ha-icon>
        </button>
      </div>
    `;
  }

  private calculateOffset(maxValue: number): number {
    return Math.round(maxValue * (1.0 - this.alpha));
  }

  private renderPresets(): TemplateResult | typeof nothing {
    const presets = this.config?.presets || [];
    if (presets.length === 0) {
      return nothing;
    }

    const currentHeight = this.height;
    const isDisabled = this.moving || !this.isDeskAvailable;

    return html`
      <div class="presets">
        ${presets.map((preset) => {
          const isActive = currentHeight !== null && Math.abs(currentHeight - preset.target) <= PRESET_MATCH_TOLERANCE;
          return html`
            <button
              type="button"
              class="preset-button ${isActive ? 'active' : ''}"
              aria-pressed=${isActive ? 'true' : 'false'}
              ?disabled=${isDisabled}
              @click=${() => this.handlePreset(preset.target)}
            >
              ${preset.label}
            </button>
          `;
        })}
      </div>
    `;
  }

  private handlePreset(target: number): void {
    if (!this.config || this.moving || !this.isDeskAvailable || !Number.isFinite(target)) {
      return;
    }

    const minHeight = this.minHeight;
    const maxHeight = this.maxHeight;

    if (maxHeight <= minHeight) {
      console.warn(`Invalid height range [${minHeight}, ${maxHeight}]`);
      return;
    }

    const clampedTarget = Math.max(minHeight, Math.min(maxHeight, target));
    if (clampedTarget !== target) {
      console.warn(`Preset target ${target} is outside [${minHeight}, ${maxHeight}], clamping to ${clampedTarget}`);
    }

    if (this.config.height_number_entity) {
      this.hass
        .callService('number', 'set_value', {
          entity_id: this.config.height_number_entity,
          value: Math.round(clampedTarget * 10) / 10,
        })
        .catch((error: unknown) => {
          console.error('Failed to set height number entity:', error);
        });
      return;
    }

    const positionInPercent = Math.max(
      0,
      Math.min(100, Math.round(((clampedTarget - minHeight) / (maxHeight - minHeight)) * 100)),
    );
    this.callCoverService('set_cover_position', { position: positionInPercent });
  }

  private handlePointerDown(direction: 'up' | 'down', event: PointerEvent): void {
    if (event.pointerType === 'mouse' && event.button !== 0) {
      return;
    }
    if (!this.isConnected || !this.isDeskAvailable || this.moving) {
      return;
    }

    const target = event.currentTarget as HTMLElement | null;
    if (target && typeof target.setPointerCapture === 'function' && event.pointerId !== undefined) {
      try {
        target.setPointerCapture(event.pointerId);
      } catch {
        // Ignore pointer capture errors for synthetic pointer events
      }
    }
    this.activePointerId = event.pointerId ?? null;
    this.startManualMove(direction);
  }

  private handlePointerEnd = (event: PointerEvent): void => {
    if (this.activePointerId !== null && event.pointerId !== undefined && event.pointerId !== this.activePointerId) {
      return;
    }
    this.stopManualMove();
  };

  private handleKeyDown(direction: 'up' | 'down', event: KeyboardEvent): void {
    if (event.key !== 'Enter' && event.key !== ' ') {
      return;
    }
    event.preventDefault();
    if (event.repeat) {
      return;
    }
    this.startManualMove(direction);
  }

  private handleKeyUp = (event: KeyboardEvent): void => {
    if (event.key !== 'Enter' && event.key !== ' ') {
      return;
    }
    event.preventDefault();
    this.stopManualMove();
  };

  private startManualMove(direction: 'up' | 'down'): void {
    if (!this.isConnected || !this.isDeskAvailable || this.moving) {
      return;
    }

    this.manualDirection = direction;
    this.attachWindowBlurListener();
    this.callCoverService(direction === 'up' ? 'open_cover' : 'close_cover');
  }

  private stopManualMove = (): void => {
    this.activePointerId = null;
    this.detachWindowBlurListener();
    if (this.manualDirection !== null) {
      this.manualDirection = null;
      this.callCoverService('stop_cover');
    }
  };

  private stopCover = (): void => {
    this.activePointerId = null;
    this.detachWindowBlurListener();
    this.manualDirection = null;
    this.callCoverService('stop_cover');
  };

  private attachWindowBlurListener(): void {
    if (!this.windowBlurBound && typeof window !== 'undefined') {
      window.addEventListener('blur', this.stopManualMove);
      this.windowBlurBound = true;
    }
  }

  private detachWindowBlurListener(): void {
    if (this.windowBlurBound && typeof window !== 'undefined') {
      window.removeEventListener('blur', this.stopManualMove);
      this.windowBlurBound = false;
    }
  }

  private callCoverService(service: string, options: Record<string, unknown> = {}): void {
    if (!this.config?.desk || !this.hass) {
      console.error('No desk entity configured');
      return;
    }

    this.hass
      .callService('cover', service, {
        entity_id: this.config.desk,
        ...options,
      })
      .catch((error: unknown) => {
        console.error(`Failed to call service ${service}:`, error);
      });
  }

  static get styles(): CSSResult {
    return css`
      :host {
        display: flex;
        flex: 1;
        flex-direction: column;
      }

      ha-card {
        display: flex;
        flex-direction: column;
        flex: 1;
        position: relative;
        padding: 0;
        overflow: hidden;
      }

      .error {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        padding: 16px;
        text-align: center;
        color: var(--error-color, #db4437);
        font-weight: bold;
      }

      .preview {
        background: linear-gradient(to bottom, var(--primary-color), var(--dark-primary-color));
        overflow: hidden;
        position: relative;
        min-height: 365px;
      }

      .preview img {
        position: absolute;
        left: 0;
        bottom: 0;
        transition: transform 0.2s linear;
        user-select: none;
        pointer-events: none;
      }

      .preview .knob {
        background: #ffffff;
        position: absolute;
        display: flex;
        flex-direction: column;
        left: 20px;
        bottom: 12px;
        border-radius: 35px;
        width: 50px;
        overflow: hidden;
        height: 120px;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.35);
      }

      .preview .knob .knob-button {
        border: none;
        background: transparent;
        padding: 0;
        margin: 0;
        font: inherit;
        width: 100%;
        display: flex;
        justify-content: center;
        align-items: center;
        flex: 1;
        transition:
          background-color 0.2s ease,
          opacity 0.2s ease;
        touch-action: none;
        user-select: none;
      }

      .preview .knob .knob-button:not(:disabled) {
        cursor: pointer;
      }

      .preview .knob .knob-button:disabled {
        opacity: 0.45;
        cursor: not-allowed;
      }

      .preview .knob .knob-button:focus-visible {
        outline: 2px solid var(--primary-color);
        outline-offset: -3px;
      }

      .preview .knob .knob-button ha-icon {
        color: #030303;
        pointer-events: none;
      }

      .preview .knob .knob-button.stop-button ha-icon {
        color: var(--error-color, #db4437);
      }

      .preview .knob .knob-button.active,
      .preview .knob .knob-button:not(:disabled):active {
        background: rgba(0, 0, 0, 0.1);
      }

      .height {
        position: absolute;
        left: 30px;
        top: 60px;
        font-size: 32px;
        font-weight: bold;
        color: var(--text-primary-color, #ffffff);
        transition: transform 0.2s linear;
        user-select: none;
      }

      .height span {
        opacity: 0.75;
        font-size: 20px;
        font-weight: 500;
      }

      .presets {
        position: absolute;
        display: flex;
        flex-direction: column;
        gap: 10px;
        width: 36%;
        min-width: 120px;
        height: 80%;
        right: 5%;
        top: 10%;
        overflow-y: auto;
        padding: 4px;
        box-sizing: border-box;
      }

      .presets > .preset-button {
        border: none;
        font-family: inherit;
        min-height: 40px;
        flex-shrink: 0;
        padding: 6px 12px;
        background-color: #ffffff;
        border-radius: 20px;
        box-shadow: 0 4px 18px rgba(0, 0, 0, 0.28);
        display: flex;
        justify-content: center;
        align-items: center;
        cursor: pointer;
        color: #030303;
        font-size: 16px;
        font-weight: 500;
        transition:
          opacity 0.2s ease,
          transform 0.1s ease,
          box-shadow 0.2s ease;
      }

      .presets > .preset-button:first-child {
        margin-top: auto;
      }

      .presets > .preset-button:last-child {
        margin-bottom: auto;
      }

      .presets > .preset-button.active {
        outline: 2px solid var(--accent-color, var(--primary-color));
        box-shadow:
          0 0 0 2px rgba(255, 255, 255, 0.85),
          0 4px 18px rgba(0, 0, 0, 0.35);
        font-weight: 700;
      }

      .presets > .preset-button:focus-visible {
        outline: 2px solid var(--accent-color, #ffffff);
        outline-offset: 2px;
      }

      .presets > .preset-button:disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }

      .connection {
        position: absolute;
        display: flex;
        align-items: center;
        gap: 8px;
        right: 12px;
        top: 10px;
        color: var(--text-primary-color, #ffffff);
        font-size: 12px;
        font-weight: 500;
        z-index: 1;
      }

      .indicator {
        display: inline-block;
        height: 10px;
        width: 10px;
        border-radius: 50%;
      }

      .indicator.connected {
        background-color: var(--success-color, #4caf50);
      }

      .indicator.disconnected {
        background-color: var(--error-color, #f44336);
      }
    `;
  }

  public disconnectedCallback(): void {
    super.disconnectedCallback();
    this.stopManualMove();
  }
}
