<script setup lang="ts">
import {
  computed,
  nextTick,
  ref,
  watch
} from 'vue'

/* ---------- Components ---------- */

import PageHeader from '../components/PageHeader.vue'
import PrintForm from '../components/PrintForm.vue'
import LabelPreview from '../components/LabelPreview.vue'
import PrintHistory from '../components/PrintHistory.vue'
import TextFormatting from '../components/TextFormatting.vue'
import ToastNotification from '../components/ToastNotification.vue'

import ElementToolbar
  from '../components/printer/toolbar/ElementToolbar.vue'

/* ---------- Composables ---------- */

import { usePrintEditor } from '../composables/usePrintEditor'

/* ---------- Types ---------- */

import type { LabelElementType } from '../types/label'
import type { ActiveEditorSection } from '../types/printer'

/* ---------- Shared editor state ---------- */

const editor = usePrintEditor()

const {
  history,
  loading,
  reuse,
  reset,
  elements,
  copies,
  selectedIds,
  selectedId,
  selectedElement,
  selectedElements,
  canAddElement,
  status,
  addItem,
  addBarcode
} = editor

/* ---------- Navigation ---------- */

const activeSection =
    ref<ActiveEditorSection>(null)

const formId = 'print-form'

const panelName = computed(() =>
    activeSection.value === null
        ? 'Quick edit'
        : ({
          text: 'Text settings',
          grid: 'Grid settings',
          copies: 'Copies settings'
        }[activeSection.value])
)

/* ---------- Formatting visibility ---------- */

const showTextFormatting = computed(() =>
    activeSection.value === null &&
    selectedElements.value.every(
        element => element.type === 'text'
    )
)

/* ---------- Element insertion ---------- */

/* ---------- Element insertion ---------- */

const handleInsertElement = async (
    type: LabelElementType | 'icon'
) => {
  if (
      loading.value ||
      !canAddElement.value
  ) return

  switch (type) {

    case 'text': {

      addItem()

      activeSection.value = 'text'

      await nextTick()

      document
          .getElementById(
              `item-text-${selectedId.value}`
          )
          ?.focus()

      break
    }

    case 'barcode': {

      addBarcode()

      activeSection.value = null

      await nextTick()

      document
          .getElementById('barcode-value')
          ?.focus()

      break
    }

    default:
      break
  }
}

/* ---------- Dynamic properties panel ---------- */

watch(
    () => selectedElement.value?.id,
    () => {
      const element = selectedElement.value

      if (
          element &&
          element.type !== 'text' &&
          activeSection.value === 'text'
      ) {
        activeSection.value = null
      }
    }
)
</script>

<template>
  <section class="studio">

    <!-- Application header -->

    <PageHeader
        v-model:active-section="activeSection"
        :loading="loading"
        :copies="copies"
        :form-id="formId"
        @clear="reset"
    />

    <!-- Notifications -->

    <ToastNotification
        :status="status"
        :loading="loading"
    />

    <!-- Main workspace -->

    <main class="workspace">

      <!-- Left configuration panel -->

      <aside
          class="configuration-panel"
          :aria-label="panelName"
      >

        <PrintForm
            :id="formId"
            :editor="editor"
            v-model:active-section="activeSection"
        />

        <TextFormatting
            v-if="showTextFormatting"
            :editor="editor"
        />

      </aside>

      <!-- Center preview panel -->

      <section
          class="preview-panel"
          aria-label="Label design workspace"
      >

        <ElementToolbar
            :disabled="loading"
            :can-add-text="canAddElement"
            @insert="handleInsertElement"
        />

        <LabelPreview
            :editor="editor"
        />

      </section>

      <!-- Right history panel -->

      <aside
          class="history-panel"
          aria-label="Print history"
      >

        <PrintHistory
            :history="history"
            :loading="loading"
            @reuse="reuse"
        />

      </aside>

    </main>

    <!-- Bottom status bar -->

    <footer class="status-bar">

      <!-- Element information -->

      <div class="status-group">

        <span>
          {{ elements.length }}
          {{ elements.length === 1 ? 'element' : 'elements' }}
        </span>

        <span class="selected-count">
          {{ selectedIds.length }} selected
        </span>

        <span
            v-if="
              selectedElement &&
              selectedIds.length === 1
            "
        >
          X: {{ selectedElement.x }} ·
          Y: {{ selectedElement.y }}
        </span>

      </div>

      <!-- Active panel -->

      <span>
        {{ panelName }}
      </span>

      <!-- Copies -->

      <span>
        {{ copies }}
        {{ copies === 1 ? 'copy' : 'copies' }}
      </span>

    </footer>

  </section>
</template>

<style scoped>
/* ---------- Application layout ---------- */

.studio {
  display: grid;

  grid-template-rows:
    auto
    minmax(0, 1fr)
    auto;

  height: 100dvh;

  min-width: 0;

  text-align: left;
}

/* ---------- Workspace ---------- */

.workspace {
  display: grid;

  grid-template-columns:
    minmax(250px, 1.05fr)
    minmax(0, 2.8fr)
    minmax(210px, 0.95fr);

  gap: var(--space-2);

  min-height: 0;

  padding: var(--space-2);
}

/* ---------- Independent panels ---------- */

.configuration-panel,
.preview-panel,
.history-panel {
  min-width: 0;

  min-height: 0;

  overflow: auto;

  scrollbar-width: thin;

  scrollbar-color: var(--border) transparent;
}

/* ---------- Panel layouts ---------- */

.configuration-panel,
.preview-panel {
  display: flex;
  flex-direction: column;

  gap: var(--space-2);
}

.configuration-panel > *,
.preview-panel > * {
  flex-shrink: 0;
}

/* ---------- Status bar ---------- */

.status-bar {
  display: flex;

  align-items: center;
  justify-content: space-between;

  flex-wrap: wrap;

  gap: 8px 18px;

  padding: 8px 16px;

  background: var(--bg);

  border-top: 1px solid var(--border);

  color: var(--text);

  font: 11px var(--mono);
}

.status-group {
  display: flex;

  align-items: center;

  flex-wrap: wrap;

  gap: 8px 16px;
}

.selected-count {
  color: var(--accent);
}

/* ---------- Tablet layout ---------- */

@media (max-width: 1100px) {
  .studio {
    height: auto;

    min-height: 100dvh;

    grid-template-rows:
      auto
      1fr
      auto;
  }

  .workspace {
    grid-template-columns:
      minmax(250px, 1fr)
      minmax(0, 2fr);

    align-items: start;
  }

  .history-panel {
    grid-column: 1 / -1;
  }
}

/* ---------- Mobile layout ---------- */

@media (max-width: 720px) {
  .workspace {
    grid-template-columns: minmax(0, 1fr);
  }

  .history-panel {
    grid-column: auto;
  }

  .preview-panel {
    grid-row: 1;
  }
}
</style>