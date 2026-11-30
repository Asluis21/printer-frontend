<script setup lang="ts">
import {
  BaseNumberInput,
  BaseIconButton
} from '../ui'

defineOptions({
  inheritAttrs: false
})

const props = withDefaults(
    defineProps<{
      modelValue: number
      min?: number
      max?: number
      step?: number
      disabled?: boolean
      readonly?: boolean
      invalid?: boolean
      label?: string
      enforceBounds?: boolean
      integer?: boolean
    }>(),
    {
      step: 1,
      disabled: false,
      readonly: false,
      invalid: false,
      label: 'Value'
    }
)

const emit = defineEmits<{
  'update:modelValue': [value: number]
}>()

const updateValue = (value: number) => {
  if (
      props.disabled ||
      props.readonly ||
      !Number.isFinite(value)
  ) return

  emit('update:modelValue', value)
}

const changeValue = (direction: -1 | 1) => {
  if (props.disabled || props.readonly) return

  const step =
      Number.isFinite(props.step) && props.step > 0
          ? props.step
          : 1

  const current = Number.isFinite(props.modelValue)
      ? props.modelValue
      : props.min ?? 0

  let next = current + direction * step

  if (props.min !== undefined) {
    next = Math.max(props.min, next)
  }

  if (props.max !== undefined) {
    next = Math.min(props.max, next)
  }

  next = Number(next.toFixed(10))

  updateValue(next)
}
</script>

<template>
  <div class="number-stepper">

    <BaseIconButton
        icon="minus"
        variant="secondary"
        :label="`Decrease ${label}`"
        :disabled="
                disabled ||
                readonly ||
                (min !== undefined && modelValue <= min)
            "
        @click="changeValue(-1)"
    />

    <BaseNumberInput
        v-bind="$attrs"
        class="stepper-input"
        :model-value="modelValue"
        :min="min"
        :max="max"
        :step="step"
        :disabled="disabled"
        :readonly="readonly"
        :invalid="invalid"
        :enforce-bounds="enforceBounds"
        :integer="integer"
        @update:model-value="updateValue"
    />

    <BaseIconButton
        icon="plus"
        variant="secondary"
        :label="`Increase ${label}`"
        :disabled="
                disabled ||
                readonly ||
                (max !== undefined && modelValue >= max)
            "
        @click="changeValue(1)"
    />

  </div>
</template>

<style scoped>
.number-stepper {
  display: flex;
  align-items: center;

  gap: 4px;

  width: 100%;
  min-width: 0;
}

.stepper-input {
  flex: 1;

  width: 0;
  min-width: 0;

  text-align: center;

  appearance: textfield;
  -moz-appearance: textfield;
}

.stepper-input::-webkit-inner-spin-button,
.stepper-input::-webkit-outer-spin-button {
  margin: 0;

  -webkit-appearance: none;
}
</style>