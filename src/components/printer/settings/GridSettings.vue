
<script setup lang="ts">
import type { PrintEditor } from '../../../composables/usePrintEditor'

import {
  MAX_ITEMS
} from '../../../services/printerService'

import {
  BaseButton,
  BaseNumberInput,
  BaseIcon
} from '../../ui'

import {
  FormField
} from '../../common'

const props = defineProps<{
  editor: PrintEditor
}>()

const emit = defineEmits<{
  apply: []
}>()

const {
  grid,
  gridCount,
  loading
} = props.editor

const MIN_GRID_SIZE = 1
const MAX_GRID_SIZE = 10

const applyGrid = () => {
  if (loading.value) return

  emit('apply')
}
</script>

<template>
  <section class="grid-settings">

    <!-- Header -->

    <div class="settings-header">

      <h2 class="section-title">
        Grid settings
      </h2>

      <p class="hint">
        Automatically distribute texts
        across the label.
      </p>

    </div>

    <!-- Dimensions -->

    <div class="grid-dimensions">

      <FormField
          input-id="grid-cols"
          label="Columns"
          :disabled="loading"
      >
        <BaseNumberInput
            id="grid-cols"
            v-model="grid.cols"
            :min="MIN_GRID_SIZE"
            :max="MAX_GRID_SIZE"
            :step="1"
            :disabled="loading"
            enforce-bounds
            integer
            required
        />
      </FormField>

      <FormField
          input-id="grid-rows"
          label="Rows"
          :disabled="loading"
      >
        <BaseNumberInput
            id="grid-rows"
            v-model="grid.rows"
            :min="MIN_GRID_SIZE"
            :max="MAX_GRID_SIZE"
            :step="1"
            :disabled="loading"
            enforce-bounds
            integer
            required
        />
      </FormField>

    </div>

    <!-- Grid summary -->

    <div class="grid-summary">

      <strong class="grid-count">
        {{ gridCount }}
      </strong>

      <span class="grid-description">
                Text elements
            </span>

    </div>

    <!-- Apply grid -->

    <BaseButton
        variant="primary"
        class="full-width"
        :disabled="loading"
        @click="applyGrid"
    >
      <template #prefix>
        <BaseIcon name="grid" />
      </template>

      Fill label
    </BaseButton>

    <!-- Information -->

    <p class="hint">
      Distributes texts evenly across the label,
      preserving existing content in order.
    </p>

    <p class="hint">
      Maximum {{ MAX_ITEMS }} text elements.
    </p>

  </section>
</template>

<style scoped>
/* ---------- Layout ---------- */

.grid-settings {
  display: flex;
  flex-direction: column;

  gap: var(--panel-gap);

  min-width: 0;
}

/* ---------- Header ---------- */

.settings-header {
  display: flex;
  flex-direction: column;

  gap: var(--space-1);
}

.settings-header .section-title {
  margin: 0;
}

/* ---------- Dimensions ---------- */

.grid-dimensions {
  display: grid;

  grid-template-columns:
        repeat(2, minmax(0, 1fr));

  gap: var(--space-2);
}

/* ---------- Summary ---------- */

.grid-summary {
  display: flex;
  flex-direction: column;

  align-items: center;
  justify-content: center;

  gap: var(--space-1);

  padding: var(--space-4);

  background: var(--workspace);

  border: 1px solid var(--border);
  border-radius: var(--radius);
}

.grid-count {
  color: var(--accent);

  font-size: 28px;
  font-weight: 600;

  font-variant-numeric: tabular-nums;
}

.grid-description {
  color: var(--text);

  font-size: var(--font-sm);
}
</style>
