
<script setup lang="ts">
import type { EditorItem } from '../../../types/printer'
import { FONTS } from '../../../services/printerService'

import {
  BaseButton,
  BaseIcon,
  BaseTextarea,
  BaseIconButton,
  BaseNumberInput,
  BaseSelect
} from '../../ui'

import {
  FormField
} from '../../common'

import RotationSelector
  from '../properties/RotationSelector.vue'

withDefaults(
    defineProps<{
      item: EditorItem
      index: number
      selected: boolean
      expanded: boolean
      maxX: number
      maxY: number
      positionMm: string
      overflow?: boolean
      disabled?: boolean
      removable?: boolean
    }>(),
    {
      overflow: false,
      disabled: false,
      removable: true
    }
)

const emit = defineEmits<{
  select: [multiple: boolean]
  remove: []
}>()

const onSelect = (event: MouseEvent) => {
  emit(
      'select',
      event.metaKey || event.ctrlKey
  )
}
</script>

<template>
  <li
      class="item"
      :class="{ selected }"
      :data-item-id="item.id"
  >

    <!-- Item header -->

    <div class="item-head">

      <BaseButton
          variant="ghost"
          class="item-toggle"
          :disabled="disabled"
          :aria-expanded="expanded"
          @click="onSelect"
      >

                <span class="item-number">
                    {{ String(index + 1).padStart(2, '0') }}
                </span>

        <span class="item-summary">

                    <strong class="item-name">
                        {{ item.text || `Text ${index + 1}` }}
                    </strong>

                    <span class="item-meta">
                        {{ item.font }} · {{ item.fontSize }} pt
                    </span>

                </span>

        <BaseIcon
            name="chevronDown"
            :size="14"
            class="chevron"
            :class="{ expanded }"
        />

      </BaseButton>

      <BaseIconButton
          icon="close"
          :label="`Remove text ${index + 1}`"
          size="sm"
          class="remove-icon"
          :disabled="disabled || !removable"
          @click="emit('remove')"
      />

    </div>

    <!-- Keep fields mounted for native validation -->

    <div
        v-show="expanded"
        class="item-properties"
    >

      <!-- Content -->

      <FormField
          :input-id="`item-text-${item.id}`"
          label="Content"
          :disabled="disabled"
      >
        <BaseTextarea
            :id="`item-text-${item.id}`"
            v-model="item.text"
            :placeholder="`Text ${index + 1}`"
            :disabled="disabled"
            required
        />
      </FormField>

      <!-- Font family -->

      <FormField
          :input-id="`item-font-${item.id}`"
          label="Font family"
          :disabled="disabled"
      >
        <BaseSelect
            :id="`item-font-${item.id}`"
            v-model="item.font"
            :options="FONTS"
            :disabled="disabled"
        />
      </FormField>

      <!-- Font size -->

      <FormField
          :input-id="`item-size-${item.id}`"
          label="Font size (pt)"
          :disabled="disabled"
      >
        <BaseNumberInput
            :id="`item-size-${item.id}`"
            v-model="item.fontSize"
            :min="4"
            :max="200"
            :step="1"
            :disabled="disabled"
            enforce-bounds
            integer
            required
        />
      </FormField>

      <!-- Position -->

      <div class="item-grid">

        <FormField
            :input-id="`item-x-${item.id}`"
            label="X (dots)"
            :disabled="disabled"
        >
          <BaseNumberInput
              :id="`item-x-${item.id}`"
              v-model="item.x"
              :min="0"
              :max="maxX"
              :step="1"
              :disabled="disabled"
              enforce-bounds
              integer
              required
          />
        </FormField>

        <FormField
            :input-id="`item-y-${item.id}`"
            label="Y (dots)"
            :disabled="disabled"
        >
          <BaseNumberInput
              :id="`item-y-${item.id}`"
              v-model="item.y"
              :min="0"
              :max="maxY"
              :step="1"
              :disabled="disabled"
              enforce-bounds
              integer
              required
          />
        </FormField>

      </div>

      <span class="hint">
                Position: {{ positionMm }}
            </span>

      <!-- Rotation -->

      <div class="rotation-field">

                <span class="property-label">
                    Rotation
                </span>

        <RotationSelector
            v-model="item.dir"
            :disabled="disabled"
        />

      </div>

    </div>

    <!-- Overflow warning -->

    <p
        v-if="overflow"
        class="warning"
    >
      Text may extend outside the label.
    </p>

  </li>
</template>

<style scoped>
/* ---------- Card ---------- */

.item {
  background: var(--workspace);

  border: 1px solid var(--border);
  border-radius: var(--radius-sm);

  padding: var(--space-2);

  min-width: 0;
}

.item.selected {
  border-color: var(--accent);
  background: var(--accent-bg);
}

/* ---------- Header ---------- */

.item-head {
  display: flex;
  align-items: center;

  gap: 5px;
}

.item-toggle.btn {
  flex: 1;

  display: flex;

  align-items: center;
  justify-content: flex-start;

  text-align: left;

  gap: 8px;

  min-width: 0;

  padding: 4px 0;

  color: var(--text-h);
  background: transparent;

  border: 0;
}

.item-toggle.btn:hover:not(:disabled) {
  background: transparent;
}

/* ---------- Item number ---------- */

.item-number {
  color: var(--accent);

  font: 11px var(--mono);

  flex-shrink: 0;
}

/* ---------- Summary ---------- */

.item-summary {
  display: flex;
  flex-direction: column;

  flex: 1;

  min-width: 0;

  gap: 3px;
}

.item-name,
.item-meta {
  overflow: hidden;

  text-overflow: ellipsis;

  white-space: nowrap;
}

.item-name {
  font-size: var(--font-md);

  font-weight: var(--font-medium);
}

.item-meta {
  color: var(--text);

  font-size: var(--font-xs);
}

/* ---------- Expand icon ---------- */

.chevron {
  flex-shrink: 0;

  transition: transform 0.15s;
}

.chevron.expanded {
  transform: rotate(180deg);
}

/* ---------- Remove icon ---------- */

.remove-icon.btn {
  flex-shrink: 0;

  color: var(--text);

  border: 0;
}

.remove-icon.btn:hover:not(:disabled) {
  color: var(--danger);

  background: var(--danger-bg);
}

/* ---------- Properties ---------- */

.item-properties {
  display: flex;
  flex-direction: column;

  gap: var(--space-2);

  padding-top: var(--space-2);
  margin-top: var(--space-2);

  border-top: 1px solid var(--border);
}

/* ---------- Position ---------- */

.item-grid {
  display: grid;

  grid-template-columns:
        repeat(2, minmax(0, 1fr));

  gap: var(--space-2);
}

/* ---------- Rotation ---------- */

.rotation-field {
  display: flex;
  flex-direction: column;

  gap: var(--space-1);
}

.property-label {
  color: var(--text);

  font-size: var(--font-xs);
}

/* ---------- Overflow ---------- */

.warning {
  margin-top: var(--space-2);

  color: var(--danger);

  font-size: var(--font-xs);
}
</style>
