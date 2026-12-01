
<script setup lang="ts">
import { nextTick, onMounted, onUnmounted, ref } from 'vue'

import type { PrintEditor } from '../composables/usePrintEditor'
import type { ActiveEditorSection } from '../types/printer'

import QuickEditor from './QuickEditor.vue'

import GridSettings
  from './printer/settings/GridSettings.vue'

import CopiesSettings
  from './printer/settings/CopiesSettings.vue'

import TextSettings
  from './printer/settings/TextSettings.vue'

const props = defineProps<{
  editor: PrintEditor
}>()

const activeSection = defineModel<ActiveEditorSection>(
    'activeSection',
    { required: true }
)

const {
  items,
  loading,
  grid,
  gridCount,
  selectItem,
  fillGrid,
  onSubmit
} = props.editor

const formEl = ref<HTMLFormElement | null>(null)

/* ---------- Fill grid ---------- */

const handleFillGrid = () => {
  if (loading.value) return

  grid.cols = Math.min(
      10,
      Math.max(1, Math.round(Number(grid.cols)) || 1)
  )

  grid.rows = Math.min(
      10,
      Math.max(1, Math.round(Number(grid.rows)) || 1)
  )

  const removedTexts = items.value
      .slice(gridCount.value)
      .some(item => item.text.trim())

  if (
      removedTexts &&
      !window.confirm(
          'Some existing texts will be removed. Continue?'
      )
  ) return

  fillGrid()

  activeSection.value = 'text'
}

/* ---------- Keyboard shortcuts ---------- */

const onGlobalKeydown = (e: KeyboardEvent) => {
  if (
      e.key !== 'Enter' ||
      e.isComposing ||
      !(e.metaKey || e.ctrlKey)
  ) return

  e.preventDefault()

  if (e.repeat || loading.value) return

  formEl.value?.requestSubmit()
}

const onFormKeydown = (e: KeyboardEvent) => {
  if (
      e.key !== 'Enter' ||
      e.isComposing ||
      e.metaKey ||
      e.ctrlKey
  ) return

  // Avoid accidental printing while editing text.
  if (e.target instanceof HTMLInputElement) {
    e.preventDefault()
  }
}

onMounted(() => {
  window.addEventListener('keydown', onGlobalKeydown, true)
})

onUnmounted(() => {
  window.removeEventListener('keydown', onGlobalKeydown, true)
})

/* ---------- Validation of collapsed fields ---------- */

let handlingInvalid = false
let reportingInvalid = false

const onInvalid = async (event: Event) => {
  if (reportingInvalid) return

  event.preventDefault()

  if (handlingInvalid) return

  const field = event.target

  if (
      !(field instanceof HTMLInputElement) &&
      !(field instanceof HTMLSelectElement) &&
      !(field instanceof HTMLTextAreaElement)
  ) return

  handlingInvalid = true

  const section = field
      .closest<HTMLElement>('[data-section]')
      ?.dataset.section

  if (
      section === 'text' ||
      section === 'grid' ||
      section === 'copies'
  ) {
    activeSection.value = section
  }

  const itemId = field
      .closest<HTMLElement>('[data-item-id]')
      ?.dataset.itemId

  if (itemId !== undefined) {
    selectItem(Number(itemId))
  }

  await nextTick()

  try {
    reportingInvalid = true

    field.focus()
    field.reportValidity()
  } finally {
    reportingInvalid = false
    handlingInvalid = false
  }
}
</script>

<template>
  <form
      ref="formEl"
      class="card"
      @submit.prevent="onSubmit"
      @keydown="onFormKeydown"
      @invalid.capture="onInvalid"
  >

    <fieldset :disabled="loading">

      <!-- Quick edit -->

      <QuickEditor
          v-if="activeSection === null"
          :editor="editor"
      />

      <!-- Text settings -->

      <div
          v-show="activeSection === 'text'"
          data-section="text"
      >
        <TextSettings
            :editor="editor"
        />
      </div>

      <!-- Grid settings -->

      <div
          v-show="activeSection === 'grid'"
          data-section="grid"
      >
        <GridSettings
            :editor="editor"
            @apply="handleFillGrid"
        />
      </div>

      <!-- Copies settings -->

      <div
          v-show="activeSection === 'copies'"
          data-section="copies"
      >
        <CopiesSettings
            :editor="editor"
        />
      </div>

    </fieldset>

  </form>
</template>

<style scoped>
fieldset {
  border: 0;

  padding: 0;
  margin: 0;

  min-width: 0;
}
</style>
