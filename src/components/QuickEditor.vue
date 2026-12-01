<script setup lang="ts">
import { nextTick, ref, watch } from 'vue'
import BarcodeProperties
  from './printer/properties/BarcodeProperties.vue'

/* ---------- Services ---------- */

import { FONTS } from '../services/printerService'

/* ---------- Types ---------- */

import type { PrintEditor } from '../composables/usePrintEditor'

/* ---------- Components ---------- */

import {
  BaseButton,
  BaseInput,
  BaseTextarea,
  BaseSelect,
  BaseBadge
} from './ui'

import {
  FormField,
  NumberStepper
} from './common'

import ElementGeometryFields
  from './printer/properties/ElementGeometryFields.vue'

/* ---------- Props ---------- */

const props = defineProps<{
  editor: PrintEditor
}>()

/* ---------- Shared editor state ---------- */

const {
  elements,
  selected,
  selectedElement,
  selectedItems,
  selectedIds,
  selectedIndex,
  canAddElement,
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
    ref<InstanceType<typeof BaseTextarea> | null>(null)

/* ---------- Add text ---------- */

const handleAdd = async () => {
  if (
      loading.value ||
      !canAddElement.value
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
      selectedItems.value.length !== selectedIds.value.length ||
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
        :disabled="loading || !canAddElement"
        @click="handleAdd"
    >
      + Add text
    </BaseButton>

    <!-- Single text selection -->

    <template
        v-if="
          selectedIds.length === 1 &&
          selected
        "
    >

      <!-- Text content -->

      <div class="tool-group">

        <FormField
            input-id="quick-text-content"
            label="Text content"
            :disabled="loading || selected.locked"
        >

          <template #meta>
            <span class="field-meta">
              Text {{ selectedIndex + 1 }}
            </span>
          </template>

          <BaseTextarea
              id="quick-text-content"
              ref="textInput"
              v-model="selected.text"
              placeholder="Enter text"
              :disabled="loading || selected.locked"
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
            :disabled="loading || selected.locked"
        >

          <BaseSelect
              id="quick-font-family"
              v-model="selected.font"
              :options="FONTS"
              :disabled="loading || selected.locked"
          />

        </FormField>

        <FormField
            input-id="quick-font-size"
            label="Font size (pt)"
            :disabled="loading || selected.locked"
        >

          <NumberStepper
              id="quick-font-size"
              v-model="selected.fontSize"
              :min="4"
              :max="200"
              :step="1"
              :disabled="loading || selected.locked"
              label="font size"
              enforce-bounds
              integer
              required
          />

        </FormField>

      </div>

      <!-- Shared geometry -->

      <ElementGeometryFields
          :element="selected"
          :max-x="maxX"
          :max-y="maxY"
          :disabled="loading"
      />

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
            elements.length <= 1
          "
          @click="removeItem(selected.id)"
      >
        Remove text
      </BaseButton>

    </template>

    <!-- Generic element selection -->

    <template
        v-else-if="
          selectedIds.length === 1 &&
          selectedElement
        "
    >

      <!-- Element information -->

      <div class="tool-group">

        <h3>Element properties</h3>

        <p class="hint">
          Type: {{ selectedElement.type }}
        </p>

      </div>

      <BarcodeProperties
          v-if="selectedElement.type === 'barcode'"
          :element="selectedElement"
          :disabled="loading"
      />

      <!-- Shared geometry -->

      <ElementGeometryFields
          :element="selectedElement"
          :max-x="maxX"
          :max-y="maxY"
          :disabled="loading"
      />

      <!-- Overflow warning -->

      <p
          v-if="overflows(selectedElement.id)"
          class="warning"
      >
        This element may extend outside the label.
      </p>

      <!-- Remove element -->

      <BaseButton
          variant="danger"
          class="remove-button full-width"
          :disabled="
            loading ||
            elements.length <= 1
          "
          @click="removeItem(selectedElement.id)"
      >
        Remove element
      </BaseButton>

    </template>

    <!-- Multiple text selection -->

    <template
        v-else-if="
          selectedIds.length > 1 &&
          selectedItems.length === selectedIds.length
        "
    >

      <div class="tool-group">

        <h3>Multiple selection</h3>

        <p class="hint">
          Update the content of all
          {{ selectedItems.length }} selected texts.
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

    <!-- Mixed element selection -->

    <div
        v-else-if="selectedIds.length > 1"
        class="tool-group"
    >

      <h3>Multiple selection</h3>

      <p class="hint">
        {{ selectedIds.length }} elements selected.
      </p>

      <p class="hint">
        Shared properties are not available
        for this selection yet.
      </p>

    </div>

    <!-- Empty selection -->

    <div
        v-else
        class="empty-selection"
    >

      <span class="empty-icon">
        T
      </span>

      <strong>
        No element selected
      </strong>

      <p class="hint">
        Select an element on the label to edit its properties.
        Hold Cmd or Ctrl to select multiple elements.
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