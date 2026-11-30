
<script setup lang="ts">
import { nextTick } from 'vue'

import type { PrintEditor } from '../../../composables/usePrintEditor'
import { MAX_ITEMS } from '../../../services/printerService'

import {
  BaseButton,
  BaseIcon
} from '../../ui'

import TextItemCard from './TextItemCard.vue'

const props = defineProps<{
  editor: PrintEditor
}>()

const {
  items,
  selectedId,
  selectedIds,
  loading,
  maxX,
  maxY,
  toMm,
  isSelected,
  selectItem,
  addItem,
  removeItem,
  overflows
} = props.editor

/* ---------- Selection ---------- */

const isExpanded = (id: number) =>
    selectedIds.value.length === 1 &&
    selectedId.value === id

/* ---------- Add text ---------- */

const handleAdd = async () => {
  if (
      loading.value ||
      items.value.length >= MAX_ITEMS
  ) return

  addItem()

  await nextTick()

  document
      .getElementById(`item-text-${selectedId.value}`)
      ?.focus()
}
</script>

<template>
  <section class="text-settings">

    <!-- Header -->

    <div class="section-head">

      <h2 class="section-title">
        Text elements
      </h2>

      <span class="count">
                {{ items.length }} / {{ MAX_ITEMS }}
            </span>

    </div>

    <!-- Add text -->

    <BaseButton
        variant="ghost"
        class="full-width add-button"
        :disabled="
                loading ||
                items.length >= MAX_ITEMS
            "
        @click="handleAdd"
    >
      <template #prefix>
        <BaseIcon
            name="plus"
            :size="14"
        />
      </template>

      Add text

    </BaseButton>

    <!-- Text elements -->

    <ol class="items">

      <TextItemCard
          v-for="(item, index) in items"
          :key="item.id"
          :item="item"
          :index="index"
          :selected="isSelected(item.id)"
          :expanded="isExpanded(item.id)"
          :max-x="maxX"
          :max-y="maxY"
          :position-mm="
                    `${toMm(item.x)} × ${toMm(item.y)} mm`
                "
          :overflow="overflows(item.id)"
          :disabled="loading"
          :removable="items.length > 1"
          @select="selectItem(item.id, $event)"
          @remove="removeItem(item.id)"
      />

    </ol>

    <!-- Multiple selection -->

    <p
        v-if="selectedIds.length > 1"
        class="hint selection-hint"
    >
      {{ selectedIds.length }} texts selected.
      Close Text settings to edit them together.
    </p>

  </section>
</template>

<style scoped>
/* ---------- Layout ---------- */

.text-settings {
  display: flex;
  flex-direction: column;

  gap: var(--panel-gap);

  min-width: 0;
}

/* ---------- Header ---------- */

.section-head {
  display: flex;

  align-items: center;
  justify-content: space-between;

  gap: var(--space-2);
}

.section-title {
  margin: 0;
}

.count {
  color: var(--text);

  font-family: var(--mono);
  font-size: var(--font-xs);
}

/* ---------- Add text ---------- */

.add-button.btn {
  border-style: dashed;

  color: var(--accent);
}

/* ---------- Items ---------- */

.items {
  display: flex;
  flex-direction: column;

  list-style: none;

  margin: 0;
  padding: 0;

  gap: var(--space-1);
}

/* ---------- Multiple selection ---------- */

.selection-hint {
  padding: var(--space-2);

  background: var(--accent-bg);

  border-radius: var(--radius-sm);
}
</style>
