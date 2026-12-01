<script setup lang="ts">
import { computed } from 'vue'

import type { LabelElement } from '../../../types/label'

import { BaseNumberInput } from '../../ui'
import { FormField } from '../../common'

import RotationSelector from './RotationSelector.vue'

const props = withDefaults(
    defineProps<{
      element: LabelElement
      maxX: number
      maxY: number
      disabled?: boolean
    }>(),
    {
      disabled: false
    }
)

const isDisabled = computed(() =>
    props.disabled || props.element.locked
)
</script>

<template>
  <!-- Position -->

  <div class="tool-group">

    <h3>Position</h3>

    <div class="position-grid">

      <FormField
          input-id="quick-position-x"
          label="X (dots)"
          :disabled="isDisabled"
      >
        <BaseNumberInput
            id="quick-position-x"
            v-model="element.x"
            :min="0"
            :max="maxX"
            :step="1"
            :disabled="isDisabled"
            enforce-bounds
            integer
            required
        />
      </FormField>

      <FormField
          input-id="quick-position-y"
          label="Y (dots)"
          :disabled="isDisabled"
      >
        <BaseNumberInput
            id="quick-position-y"
            v-model="element.y"
            :min="0"
            :max="maxY"
            :step="1"
            :disabled="isDisabled"
            enforce-bounds
            integer
            required
        />
      </FormField>

    </div>

  </div>

  <!-- Rotation -->

  <div class="tool-group">

    <h3>Rotation</h3>

    <RotationSelector
        v-model="element.dir"
        :disabled="isDisabled"
    />

  </div>
</template>

<style scoped>
.tool-group {
  gap: var(--space-2);

  padding-top: var(--space-2);
}

.position-grid {
  display: grid;

  grid-template-columns:
      repeat(2, minmax(0, 1fr));

  gap: var(--space-2);
}
</style>