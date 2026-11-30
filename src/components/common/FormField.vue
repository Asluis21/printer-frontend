<script setup lang="ts">
import { computed } from 'vue'
import { BaseLabel } from '../ui'

const props = withDefaults(
    defineProps<{
      inputId: string
      label: string
      hint?: string
      error?: string
      required?: boolean
      disabled?: boolean
    }>(),
    {
      hint: '',
      error: '',
      required: false,
      disabled: false
    }
)

const describedBy = computed(() => {
  const ids: string[] = []

  if (props.hint) {
    ids.push(`${props.inputId}-hint`)
  }

  if (props.error) {
    ids.push(`${props.inputId}-error`)
  }

  return ids.join(' ') || undefined
})
</script>

<template>
  <div class="form-field">

    <div class="field-heading">

      <BaseLabel
          :for="inputId"
          :required="required"
          :disabled="disabled"
      >
        {{ label }}
      </BaseLabel>

      <slot name="meta" />

    </div>

    <slot
        :inputId="inputId"
        :describedBy="describedBy"
        :invalid="Boolean(error)"
    />

    <p
        v-if="hint"
        :id="`${inputId}-hint`"
        class="field-hint"
    >
      {{ hint }}
    </p>

    <p
        v-if="error"
        :id="`${inputId}-error`"
        class="field-error"
        role="alert"
    >
      {{ error }}
    </p>

  </div>
</template>

<style scoped>
.form-field {
  display: flex;
  flex-direction: column;

  gap: 4px;

  min-width: 0;
}

.field-heading {
  display: flex;

  align-items: center;
  justify-content: space-between;

  gap: 8px;
}

.field-hint,
.field-error {
  margin: 0;

  font-size: var(--font-xs, 11px);
  line-height: 1.4;
}

.field-hint {
  color: var(--muted);
}

.field-error {
  color: var(--danger);
}
</style>