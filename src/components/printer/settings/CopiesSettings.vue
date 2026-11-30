
<script setup lang="ts">
import type { PrintEditor } from '../../../composables/usePrintEditor'
import { MAX_COPIES } from '../../../services/printerService'

import {
  FormField,
  NumberStepper
} from '../../common'

const props = defineProps<{
  editor: PrintEditor
}>()

const {
  copies,
  loading
} = props.editor
</script>

<template>
  <section class="copies-settings">

    <h2 class="section-title">
      Copies settings
    </h2>

    <p class="hint">
      Choose how many identical labels to print.
    </p>

    <FormField
        input-id="copies"
        label="Number of copies"
        :disabled="loading"
    >
      <NumberStepper
          id="copies"
          v-model="copies"
          :min="1"
          :max="MAX_COPIES"
          :step="1"
          :disabled="loading"
          label="copies"
          enforce-bounds
          integer
          required
      />
    </FormField>

    <p class="hint">
      Maximum {{ MAX_COPIES }} copies per print job.
    </p>

  </section>
</template>

<style scoped>
.copies-settings {
  display: flex;
  flex-direction: column;

  gap: var(--panel-gap);

  min-width: 0;
}

.section-title {
  margin: 0;
}
</style>
