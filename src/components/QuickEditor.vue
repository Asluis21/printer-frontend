
<script setup lang="ts">
import { nextTick, ref, watch } from 'vue'

import { FONTS, MAX_ITEMS } from '../services/printerService'
import type { PrintEditor } from '../composables/usePrintEditor'

import {
  BaseButton,
  BaseInput,
  BaseNumberInput,
  BaseSelect,
  BaseBadge
} from './ui'

import {
  FormField,
  NumberStepper
} from './common'

import RotationSelector
  from './printer/properties/RotationSelector.vue'

const props = defineProps<{
  editor: PrintEditor
}>()

const {
  items,
  selected,
  selectedIds,
  selectedIndex,
  loading,
  maxX,
  maxY,
  overflows,
  addItem,
  removeItem,
  updateSelectedText
} = props.editor

/* ---------- Local state ---------- */

const bulkText = ref('')

const textInput =
    ref<InstanceType<typeof BaseInput> | null>(null)

/* ---------- Add text ---------- */

const handleAdd = async () => {
  if (
      loading.value ||
      items.value.length >= MAX_ITEMS
  ) return

  addItem()

  await nextTick()

  textInput.value?.focus()
}

/* ---------- Multiple selection ---------- */

const applyBulkText = () => {
  if (
      loading.value ||
      selectedIds.value.length < 2 ||
      !bulkText.value.trim()
  ) return

  updateSelectedText(bulkText.value)

  bulkText.value = ''
}

watch(selectedIds, () => {
  bulkText.value = ''
})
</script>

<template>
  <section class="quick-editor">

    <!-- Header -->

    <div class="quick-header">

      <h2 class="section-title">
        Quick edit
      </h2>

      <BaseBadge variant="accent">
        {{ selectedIds.length }} selected
      </BaseBadge>

    </div>

    <!-- Add text -->

    <BaseButton
        variant="ghost"
        class="full-width"
        :disabled="
                loading ||
                items.length >= MAX_ITEMS
            "
        @click="handleAdd"
    >
      + Add text
    </BaseButton>

    <!-- Single selection -->

    <template v-if="selectedIds.length === 1 && selected">

      <!-- Text content -->

      <div class="tool-group">

        <FormField
            input-id="quick-text-content"
            label="Text content"
            :disabled="loading"
        >
          <template #meta>
                        <span class="field-meta">
                            Text {{ selectedIndex + 1 }}
                        </span>
          </template>

          <BaseInput
              id="quick-text-content"
              ref="textInput"
              v-model="selected.text"
              placeholder="Enter text"
              :disabled="loading"
              required
          />
        </FormField>

      </div>

      <!-- Typography -->

      <div class="tool-group">

        <h3>Typography</h3>

        <FormField
            input-id="quick-font-family"
            label="Font family"
            :disabled="loading"
        >
          <BaseSelect
              id="quick-font-family"
              v-model="selected.font"
              :options="FONTS"
              :disabled="loading"
          />
        </FormField>

        <FormField
            input-id="quick-font-size"
            label="Font size (pt)"
            :disabled="loading"
        >
          <NumberStepper
              id="quick-font-size"
              v-model="selected.fontSize"
              :min="4"
              :max="200"
              :step="1"
              :disabled="loading"
              label="font size"
              enforce-bounds
              integer
              required
          />
        </FormField>

      </div>

      <!-- Position -->

      <div class="tool-group">

        <h3>Position</h3>

        <div class="position-grid">

          <FormField
              input-id="quick-position-x"
              label="X (dots)"
              :disabled="loading"
          >
            <BaseNumberInput
                id="quick-position-x"
                v-model="selected.x"
                :min="0"
                :max="maxX"
                :step="1"
                :disabled="loading"
                enforce-bounds
                integer
                required
            />
          </FormField>

          <FormField
              input-id="quick-position-y"
              label="Y (dots)"
              :disabled="loading"
          >
            <BaseNumberInput
                id="quick-position-y"
                v-model="selected.y"
                :min="0"
                :max="maxY"
                :step="1"
                :disabled="loading"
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
            v-model="selected.dir"
            :disabled="loading"
        />

      </div>

      <!-- Overflow warning -->

      <p
          v-if="overflows(selected.id)"
          class="warning"
      >
        This text may extend outside the label.
      </p>

      <!-- Remove text -->

      <BaseButton
          variant="danger"
          class="remove-button full-width"
          :disabled="
                    loading ||
                    items.length <= 1
                "
          @click="removeItem(selected.id)"
      >
        Remove text
      </BaseButton>

    </template>

    <!-- Multiple selection -->

    <template v-else-if="selectedIds.length > 1">

      <div class="tool-group">

        <h3>Multiple selection</h3>

        <p class="hint">
          Update the content of all
          {{ selectedIds.length }} selected texts.
        </p>

        <FormField
            input-id="quick-bulk-text"
            label="Shared text"
            :disabled="loading"
        >
          <BaseInput
              id="quick-bulk-text"
              v-model="bulkText"
              placeholder="Enter new text"
              :disabled="loading"
              @keydown.enter.stop.prevent="applyBulkText"
          />
        </FormField>

        <BaseButton
            variant="primary"
            class="full-width"
            :disabled="
                        loading ||
                        !bulkText.trim()
                    "
            @click="applyBulkText"
        >
          Apply to selected
        </BaseButton>

        <p class="hint">
          Font, size, position and rotation
          will be preserved.
        </p>

      </div>

    </template>

    <!-- Empty selection -->

    <div v-else class="empty-selection">

            <span class="empty-icon">
                T
            </span>

      <strong>
        No text selected
      </strong>

      <p class="hint">
        Select a text on the label to edit its properties.
        Hold Cmd or Ctrl to select multiple texts.
      </p>

    </div>

  </section>
</template>

<style scoped>
/* ---------- Layout ---------- */

.quick-editor {
  display: flex;
  flex-direction: column;

  gap: var(--panel-gap);

  min-width: 0;
}

/* ---------- Header ---------- */

.quick-header {
  display: flex;

  align-items: center;
  justify-content: space-between;

  flex-wrap: wrap;

  gap: var(--space-2);
}

.quick-header .section-title {
  margin: 0;
}

/* ---------- Groups ---------- */

.tool-group {
  gap: var(--space-2);

  padding-top: var(--space-2);
}

.field-meta {
  color: var(--accent);

  font-size: var(--font-xs);
}

/* ---------- Position ---------- */

.position-grid {
  display: grid;

  grid-template-columns:
        repeat(2, minmax(0, 1fr));

  gap: var(--space-2);
}

/* ---------- Remove action ---------- */

.remove-button {
  min-height: var(--control-height);

  color: var(--danger);

  background: transparent;

  border: 1px solid var(--border);
  border-radius: var(--radius-sm);

  font-size: var(--font-sm);
}

.remove-button:hover:not(:disabled) {
  background: var(--danger-bg);

  border-color: var(--danger);
}

.remove-button:disabled {
  opacity: 0.4;
}

/* ---------- Warning ---------- */

.warning {
  color: var(--danger);

  background: var(--danger-bg);

  padding: var(--space-2);

  border-radius: var(--radius-sm);

  font-size: var(--font-sm);
}

/* ---------- Empty selection ---------- */

.empty-selection {
  display: flex;
  flex-direction: column;

  align-items: center;

  text-align: center;

  gap: var(--space-2);
  padding: var(--space-4);
}

.empty-icon {
  display: grid;

  place-items: center;

  width: 36px;
  height: 36px;

  color: var(--accent);

  background: var(--accent-bg);

  border: 1px dashed var(--accent);
  border-radius: var(--radius);

  font-size: 18px;
}
</style>
