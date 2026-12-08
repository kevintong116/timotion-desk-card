export interface HassEntity {
  entity_id: string;
  state: string;
  attributes: Record<string, unknown>;
  last_changed?: string;
  last_updated?: string;
}

export interface HomeAssistant {
  states: Record<string, HassEntity>;
  callService(domain: string, service: string, serviceData?: Record<string, unknown>): Promise<unknown>;
  language?: string;
  locale?: {
    language: string;
  };
}

export interface LovelaceCardConfig {
  type: string;
  [key: string]: unknown;
}

export interface LovelaceCardEditor extends HTMLElement {
  hass?: HomeAssistant;
  setConfig(config: TimotionDeskCardConfig): void;
}

export interface LovelaceGridOptions {
  columns?: number | 'full';
  rows?: number | 'auto';
  min_columns?: number;
  max_columns?: number;
  min_rows?: number;
  max_rows?: number;
}

export interface CustomCardInfo {
  type: string;
  name: string;
  description: string;
  preview?: boolean;
  documentationURL?: string;
}

export interface PresetConfig {
  label: string;
  target: number;
}

export interface TimotionDeskCardConfig extends LovelaceCardConfig {
  name?: string;
  desk: string;
  height_sensor: string;
  min_height_sensor?: string;
  max_height_sensor?: string;
  height_number_entity?: string;
  connection_sensor?: string;
  moving_sensor?: string;
  min_height?: number;
  max_height?: number;
  presets?: PresetConfig[];
}

declare global {
  interface HTMLElementTagNameMap {
    'timotion-desk-card': HTMLElement;
    'timotion-desk-card-editor': LovelaceCardEditor;
  }

  interface Window {
    customCards?: CustomCardInfo[];
    loadCardHelpers?: () => Promise<unknown>;
  }
}

export const DEFAULT_MIN_HEIGHT = 66.0;
export const DEFAULT_MAX_HEIGHT = 130.0;
export const PRESET_MATCH_TOLERANCE = 0.5;
