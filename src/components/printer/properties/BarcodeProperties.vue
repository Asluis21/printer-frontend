<script setup lang="ts">
import { computed } from 'vue'

import type { BarcodeElement } from '../../../types/label'

import {
  BaseInput,
  BaseNumberInput,
  BaseCheckbox,
  BaseSelect
} from '../../ui'

import { FormField } from '../../common'

import {
  createBarcodeLayout
} from '../../../utils/barcodeLayout'

/* ---------- Props ---------- */

const props = withDefaults(
    defineProps<{
      element: BarcodeElement
      disabled?: boolean
    }>(),
    {
      disabled: false
    }
)

const isDisabled = computed(() =>
    props.disabled || props.element.locked
)

const isValid = computed(() =>
    createBarcodeLayout(props.element) !== null
)

const formats = ['CODE128'] as const
</script>

<template>
  <div class="barcode-properties tool-group">

    <h3>Barcode properties</h3>

    <!-- Value -->

    <FormField
        input-id="barcode-value"
        label="Barcode value"
        :disabled="isDisabled"
    >
      <BaseInput
          id="barcode-value"
          v-model="element.value"
          placeholder="Enter barcode value"
          :disabled="isDisabled"
          :invalid="!isValid"
          required
      />
    </FormField>

    <p
        v-if="!isValid"
        class="warning"
    >
      Enter a valid barcode value.
    </p>

    <!-- Format -->

    <FormField
        input-id="barcode-format"
        label="Format"
        :disabled="isDisabled"
    >
      <BaseSelect
          id="barcode-format"
          :model-value="element.format"
          :options="formats"
          disabled
      />
    </FormField>

    <!-- Module width -->

    <FormField
        input-id="barcode-module-width"
        label="Module width (dots)"
        :disabled="isDisabled"
    >
      <BaseNumberInput
          id="barcode-module-width"
          v-model="element.moduleWidth"
          :min="1"
          :max="10"
          :step="1"
          :disabled="isDisabled"
          enforce-bounds
          integer
          required
      />
    </FormField>

    <!-- Height -->

    <FormField
        input-id="barcode-height"
        label="Height (dots)"
        :disabled="isDisabled"
    >
      <BaseNumberInput
          id="barcode-height"
          v-model="element.height"
          :min="10"
          :max="598"
          :step="1"
          :disabled="isDisabled"
          enforce-bounds
          integer
          required
      />
    </FormField>

    <!-- Human-readable value -->

    <BaseCheckbox
        v-model="element.showText"
        label="Show barcode value"
        :disabled="isDisabled"
    />

  </div>
</template>

<style scoped>
.barcode-properties {
  display: flex;
  flex-direction: column;

  gap: var(--space-2);

  padding-top: var(--space-2);
}

.warning {
  color: var(--danger);

  background: var(--danger-bg);

  padding: var(--space-2);

  border-radius: var(--radius-sm);

  font-size: var(--font-sm);
}
</style>