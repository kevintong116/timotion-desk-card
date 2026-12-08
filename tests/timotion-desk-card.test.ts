import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import '../src/timotion-desk-card';
import { TimotionDeskCard } from '../src/timotion-desk-card';
import { TimotionDeskCardEditor } from '../src/editor';
import { localize } from '../src/localize/localize';
import {
  DEFAULT_MAX_HEIGHT,
  DEFAULT_MIN_HEIGHT,
  HassEntity,
  HomeAssistant,
  TimotionDeskCardConfig,
} from '../src/types';

function makeEntity(entity_id: string, state: string, attributes: Record<string, unknown> = {}): HassEntity {
  return {
    entity_id,
    state,
    attributes,
  };
}

function makeHass(
  overrides: Record<string, HassEntity> = {},
  callService = vi.fn().mockResolvedValue(undefined),
  language = 'en',
): HomeAssistant {
  return {
    language,
    locale: { language },
    callService,
    states: {
      'cover.standing_desk': makeEntity('cover.standing_desk', 'open', { current_position: 50 }),
      'sensor.desk_height': makeEntity('sensor.desk_height', '98.0', { unit_of_measurement: 'cm' }),
      'sensor.desk_height_minimum': makeEntity('sensor.desk_height_minimum', '66.0', { unit_of_measurement: 'cm' }),
      'sensor.desk_height_maximum': makeEntity('sensor.desk_height_maximum', '130.0', { unit_of_measurement: 'cm' }),
      'binary_sensor.desk_connection': makeEntity('binary_sensor.desk_connection', 'on'),
      'binary_sensor.desk_moving': makeEntity('binary_sensor.desk_moving', 'off'),
      ...overrides,
    },
  };
}

function makeConfig(overrides: Partial<TimotionDeskCardConfig> = {}): TimotionDeskCardConfig {
  return {
    type: 'custom:timotion-desk-card',
    name: 'Standing Desk',
    desk: 'cover.standing_desk',
    height_sensor: 'sensor.desk_height',
    min_height_sensor: 'sensor.desk_height_minimum',
    max_height_sensor: 'sensor.desk_height_maximum',
    connection_sensor: 'binary_sensor.desk_connection',
    moving_sensor: 'binary_sensor.desk_moving',
    presets: [
      { label: 'Sitting', target: 76.0 },
      { label: 'Standing', target: 110.0 },
    ],
    ...overrides,
  };
}

async function mountCard(config: TimotionDeskCardConfig, hass: HomeAssistant): Promise<TimotionDeskCard> {
  const card = document.createElement('timotion-desk-card') as TimotionDeskCard;
  card.setConfig(config);
  card.hass = hass;
  document.body.appendChild(card);
  await card.updateComplete;
  return card;
}

describe('TimotionDeskCard', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    document.body.innerHTML = '';
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('registers timotion-desk-card in window.customCards with documentationURL', () => {
    const entry = window.customCards?.find((card) => card.type === 'timotion-desk-card');
    expect(entry).toBeDefined();
    expect(entry?.name).toBe('TiMOTION Desk Card');
    expect(entry?.preview).toBe(true);
    expect(entry?.documentationURL).toBe('https://github.com/kevintong116/timotion-desk-card');
  });

  it('validates config in setConfig and exposes TiMOTION default bounds', () => {
    const card = document.createElement('timotion-desk-card') as TimotionDeskCard;

    expect(() => card.setConfig({ type: 'custom:timotion-desk-card', desk: '', height_sensor: 'sensor.a' })).toThrow();
    expect(() => card.setConfig({ type: 'custom:timotion-desk-card', desk: 'cover.a', height_sensor: '' })).toThrow();
    expect(() =>
      card.setConfig({
        type: 'custom:timotion-desk-card',
        desk: 'cover.a',
        height_sensor: 'sensor.a',
        min_height: 120,
        max_height: 100,
      }),
    ).toThrow();

    card.setConfig({
      type: 'custom:timotion-desk-card',
      desk: 'cover.standing_desk',
      height_sensor: 'sensor.desk_height',
    });

    expect(card.minHeight).toBe(DEFAULT_MIN_HEIGHT);
    expect(card.maxHeight).toBe(DEFAULT_MAX_HEIGHT);
  });

  it('discovers TiMOTION ESPHome entities in getStubConfig without min/max sensor collisions', () => {
    const hass = makeHass();
    const entities = [
      'sensor.desk_state',
      'sensor.desk_height_minimum',
      'sensor.desk_height_maximum',
      'sensor.desk_height',
      'binary_sensor.desk_moving',
      'binary_sensor.desk_connection',
      'cover.standing_desk',
    ];

    const stub = TimotionDeskCard.getStubConfig(hass, entities, []);
    expect(stub).toEqual({
      desk: 'cover.standing_desk',
      height_sensor: 'sensor.desk_height',
      min_height_sensor: 'sensor.desk_height_minimum',
      max_height_sensor: 'sensor.desk_height_maximum',
      moving_sensor: 'binary_sensor.desk_moving',
      connection_sensor: 'binary_sensor.desk_connection',
      presets: [],
    });

    const fallbackStub = TimotionDeskCard.getStubConfig(hass, [], entities);
    expect(fallbackStub).toEqual(stub);
  });

  it('provides getCardSize and getGridOptions for Home Assistant views', () => {
    const card = document.createElement('timotion-desk-card') as TimotionDeskCard;
    card.setConfig(makeConfig({ name: undefined }));
    expect(card.getCardSize()).toBe(7);

    card.setConfig(makeConfig({ name: 'Standing Desk' }));
    expect(card.getCardSize()).toBe(8);
    expect(card.getGridOptions()).toEqual({
      columns: 12,
      min_columns: 6,
      rows: 'auto',
    });
  });

  it('evaluates shouldUpdate accurately across first hass, relevant entities, and unrelated entities', async () => {
    const hass = makeHass({
      'sensor.unrelated_temp': makeEntity('sensor.unrelated_temp', '22.5'),
    });
    const card = await mountCard(makeConfig(), hass);
    const shouldUpdateFn = (
      card as unknown as { shouldUpdate(changedProps: Map<PropertyKey, unknown>): boolean }
    ).shouldUpdate.bind(card);

    // First hass assignment (!oldHass) must render
    expect(shouldUpdateFn(new Map([['hass', undefined]]))).toBe(true);

    // Unrelated entity update should skip re-render
    const updatedUnrelatedHass: HomeAssistant = {
      ...hass,
      states: {
        ...hass.states,
        'sensor.unrelated_temp': makeEntity('sensor.unrelated_temp', '23.0'),
      },
    };
    card.hass = updatedUnrelatedHass;
    expect(shouldUpdateFn(new Map([['hass', hass]]))).toBe(false);

    // Dynamic min/max sensor update should trigger re-render
    const updatedMinHass: HomeAssistant = {
      ...updatedUnrelatedHass,
      states: {
        ...updatedUnrelatedHass.states,
        'sensor.desk_height_minimum': makeEntity('sensor.desk_height_minimum', '68.0'),
      },
    };
    card.hass = updatedMinHass;
    expect(shouldUpdateFn(new Map([['hass', updatedUnrelatedHass]]))).toBe(true);

    // manualDirection state change should trigger re-render
    expect(shouldUpdateFn(new Map([['manualDirection', null]]))).toBe(true);
  });

  it('computes height, dynamic min/max, alpha, and displays -- when height is unavailable', async () => {
    const hass = makeHass({
      'sensor.desk_height': makeEntity('sensor.desk_height', '90.0', { unit_of_measurement: 'cm' }),
      'sensor.desk_height_minimum': makeEntity('sensor.desk_height_minimum', '70.0'),
      'sensor.desk_height_maximum': makeEntity('sensor.desk_height_maximum', '110.0'),
    });
    const card = await mountCard(makeConfig({ min_height: 60, max_height: 120 }), hass);

    expect(card.minHeight).toBe(70);
    expect(card.maxHeight).toBe(110);
    expect(card.height).toBe(90);
    expect(card.alpha).toBeCloseTo(0.5, 5);

    // Fall back to configured static limits when sensors are unknown/unavailable
    card.hass = makeHass({
      'sensor.desk_height': makeEntity('sensor.desk_height', 'unknown'),
      'sensor.desk_height_minimum': makeEntity('sensor.desk_height_minimum', 'unavailable'),
      'sensor.desk_height_maximum': makeEntity('sensor.desk_height_maximum', 'unknown'),
    });
    await card.updateComplete;

    expect(card.minHeight).toBe(60);
    expect(card.maxHeight).toBe(120);
    expect(card.height).toBeNull();
    expect(card.alpha).toBe(0);
    expect(card.shadowRoot?.querySelector('.height')?.textContent).toContain('--');
  });

  it('sends a single open_cover/close_cover on manual hold and single stop_cover on release or unmount', async () => {
    const callService = vi.fn().mockResolvedValue(undefined);
    const hass = makeHass({}, callService);
    const card = await mountCard(makeConfig(), hass);

    const buttons = card.shadowRoot?.querySelectorAll<HTMLButtonElement>('.knob-button');
    expect(buttons?.length).toBe(2);
    const upButton = buttons![0];
    const downButton = buttons![1];

    // Hold Up
    upButton.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, pointerId: 1, button: 0 }));
    await card.updateComplete;
    vi.advanceTimersByTime(2000);

    expect(callService).toHaveBeenCalledTimes(1);
    expect(callService).toHaveBeenNthCalledWith(1, 'cover', 'open_cover', {
      entity_id: 'cover.standing_desk',
    });
    expect(upButton.disabled).toBe(false);
    expect(upButton.classList.contains('active')).toBe(true);
    expect(downButton.disabled).toBe(true);

    // Release Up
    upButton.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, pointerId: 1 }));
    await card.updateComplete;
    expect(callService).toHaveBeenCalledTimes(2);
    expect(callService).toHaveBeenNthCalledWith(2, 'cover', 'stop_cover', {
      entity_id: 'cover.standing_desk',
    });

    // Hold Down and unmount mid-hold
    downButton.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, pointerId: 2, button: 0 }));
    await card.updateComplete;
    expect(callService).toHaveBeenCalledTimes(3);
    expect(callService).toHaveBeenNthCalledWith(3, 'cover', 'close_cover', {
      entity_id: 'cover.standing_desk',
    });

    card.remove();
    expect(callService).toHaveBeenCalledTimes(4);
    expect(callService).toHaveBeenNthCalledWith(4, 'cover', 'stop_cover', {
      entity_id: 'cover.standing_desk',
    });
  });

  it('handles presets using live min/max limits, highlights active preset, and renders Stop button while moving', async () => {
    const callService = vi.fn().mockResolvedValue(undefined);
    const hass = makeHass(
      {
        'sensor.desk_height': makeEntity('sensor.desk_height', '76.2'),
        'sensor.desk_height_minimum': makeEntity('sensor.desk_height_minimum', '70.0'),
        'sensor.desk_height_maximum': makeEntity('sensor.desk_height_maximum', '120.0'),
      },
      callService,
    );
    const card = await mountCard(
      makeConfig({
        presets: [
          { label: 'Sitting', target: 76.0 },
          { label: 'Standing', target: 110.0 },
        ],
      }),
      hass,
    );

    const presetButtons = card.shadowRoot?.querySelectorAll<HTMLButtonElement>('.preset-button');
    expect(presetButtons?.length).toBe(2);
    expect(presetButtons![0].classList.contains('active')).toBe(true);
    expect(presetButtons![0].getAttribute('aria-pressed')).toBe('true');
    expect(presetButtons![1].classList.contains('active')).toBe(false);

    // Click Standing preset: (110 - 70) / (120 - 70) = 80%
    presetButtons![1].click();
    expect(callService).toHaveBeenCalledWith('cover', 'set_cover_position', {
      entity_id: 'cover.standing_desk',
      position: 80,
    });

    // With height_number_entity configured, call number.set_value directly
    card.setConfig(makeConfig({ height_number_entity: 'number.desk_height_cm' }));
    await card.updateComplete;
    card.shadowRoot?.querySelectorAll<HTMLButtonElement>('.preset-button')[1].click();
    expect(callService).toHaveBeenCalledWith('number', 'set_value', {
      entity_id: 'number.desk_height_cm',
      value: 110.0,
    });

    // While moving automatically, Stop button appears and invokes stop_cover
    card.hass = makeHass(
      {
        'binary_sensor.desk_moving': makeEntity('binary_sensor.desk_moving', 'on'),
      },
      callService,
    );
    await card.updateComplete;

    const stopButton = card.shadowRoot?.querySelector<HTMLButtonElement>('.stop-button');
    expect(stopButton).not.toBeNull();
    stopButton?.click();
    expect(callService).toHaveBeenLastCalledWith('cover', 'stop_cover', {
      entity_id: 'cover.standing_desk',
    });
  });

  it('clamps out-of-range preset targets to active min/max limits instead of dropping them', async () => {
    const callService = vi.fn().mockResolvedValue(undefined);
    const hass = makeHass(
      {
        'sensor.desk_height': makeEntity('sensor.desk_height', '80.0'),
        'sensor.desk_height_minimum': makeEntity('sensor.desk_height_minimum', '66.5'),
        'sensor.desk_height_maximum': makeEntity('sensor.desk_height_maximum', '130.0'),
      },
      callService,
    );
    const card = await mountCard(
      makeConfig({
        presets: [
          { label: 'Low', target: 66.4 },
          { label: 'High', target: 131.0 },
        ],
      }),
      hass,
    );

    const presetButtons = card.shadowRoot?.querySelectorAll<HTMLButtonElement>('.preset-button');
    expect(presetButtons?.length).toBe(2);

    // 66.4 below min 66.5 clamps to 66.5 -> position 0
    presetButtons![0].click();
    expect(callService).toHaveBeenLastCalledWith('cover', 'set_cover_position', {
      entity_id: 'cover.standing_desk',
      position: 0,
    });

    // 131.0 above max 130.0 clamps to 130.0 -> position 100
    presetButtons![1].click();
    expect(callService).toHaveBeenLastCalledWith('cover', 'set_cover_position', {
      entity_id: 'cover.standing_desk',
      position: 100,
    });

    // With height_number_entity configured, clamps target to 66.5
    card.setConfig(
      makeConfig({
        height_number_entity: 'number.desk_height_cm',
        presets: [{ label: 'Low', target: 66.4 }],
      }),
    );
    await card.updateComplete;
    card.shadowRoot?.querySelectorAll<HTMLButtonElement>('.preset-button')[0].click();
    expect(callService).toHaveBeenLastCalledWith('number', 'set_value', {
      entity_id: 'number.desk_height_cm',
      value: 66.5,
    });
  });

  it('renders localized disconnected state when connection_sensor is off', async () => {
    const hass = makeHass({
      'binary_sensor.desk_connection': makeEntity('binary_sensor.desk_connection', 'off'),
    });
    const card = await mountCard(makeConfig(), hass);

    expect(card.isConnected).toBe(false);
    expect(card.shadowRoot?.querySelector('.error')?.textContent).toContain('Desk not connected');
    expect(card.shadowRoot?.querySelector('.indicator.disconnected')).not.toBeNull();
  });
});

describe('TimotionDeskCardEditor', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('strips empty optional fields on ha-form value-changed and manages presets cleanly', async () => {
    const editor = document.createElement('timotion-desk-card-editor') as TimotionDeskCardEditor;
    editor.hass = makeHass();
    editor.setConfig(makeConfig({ presets: [{ label: 'Sit', target: 75 }] }));
    document.body.appendChild(editor);
    await editor.updateComplete;

    const events: TimotionDeskCardConfig[] = [];
    editor.addEventListener('config-changed', (e: Event) => {
      events.push((e as CustomEvent<{ config: TimotionDeskCardConfig }>).detail.config);
    });

    // Trigger ha-form value-changed with cleared optional fields
    const haForm = editor.shadowRoot?.querySelector('ha-form');
    expect(haForm).not.toBeNull();
    haForm?.dispatchEvent(
      new CustomEvent('value-changed', {
        detail: {
          value: {
            desk: 'cover.standing_desk',
            height_sensor: 'sensor.desk_height',
            name: '',
            connection_sensor: '',
            min_height: 68,
          },
        },
      }),
    );

    expect(events.length).toBe(1);
    expect(events[0].name).toBeUndefined();
    expect(events[0].connection_sensor).toBeUndefined();
    expect(events[0].min_height).toBe(68);
    expect(events[0].presets).toEqual([{ label: 'Sit', target: 75 }]);

    // Add preset
    const addButton = editor.shadowRoot?.querySelector<HTMLButtonElement>('.add-preset');
    addButton?.click();
    await editor.updateComplete;
    expect(events[events.length - 1]?.presets).toEqual([
      { label: 'Sit', target: 75 },
      { label: 'Preset 2', target: 70 },
    ]);

    // Typing intermediate invalid height should NOT clamp on input; committing on change clamps properly
    const numberInputs = editor.shadowRoot?.querySelectorAll<HTMLInputElement>('input[type="number"]');
    expect(numberInputs?.length).toBe(2);
    const secondTargetInput = numberInputs![1];
    secondTargetInput.value = '7';
    secondTargetInput.dispatchEvent(new Event('input', { bubbles: true }));
    expect(events[events.length - 1]?.presets?.[1].target).toBe(70);

    secondTargetInput.value = '105.5';
    secondTargetInput.dispatchEvent(new Event('change', { bubbles: true }));
    await editor.updateComplete;
    expect(events[events.length - 1]?.presets?.[1].target).toBe(105.5);

    // Edit label
    const textInputs = editor.shadowRoot?.querySelectorAll<HTMLInputElement>('input[type="text"]');
    textInputs![1].value = 'Stand';
    textInputs![1].dispatchEvent(new Event('input', { bubbles: true }));
    expect(events[events.length - 1]?.presets?.[1].label).toBe('Stand');

    // Remove first preset
    const removeButtons = editor.shadowRoot?.querySelectorAll<HTMLButtonElement>('.remove-preset');
    removeButtons![0].click();
    await editor.updateComplete;
    expect(events[events.length - 1]?.presets).toEqual([{ label: 'Stand', target: 105.5 }]);
  });
});

describe('localize', () => {
  it('resolves translations, supports replacements, and falls back safely on missing keys', () => {
    expect(localize('common.name')).toBe('TiMOTION Desk Card');
    expect(localize('editor.default_preset_name', '{index}', '3', 'en')).toBe('Preset 3');
    expect(localize('nonexistent.nested.key', '', '', 'de-DE')).toBe('nonexistent.nested.key');
  });
});
