<script setup lang="ts">
import {
  BaseButton,
  BaseIcon
} from '../../ui'

import type { IconName } from '../../ui'
import type { LabelElementType } from '../../../types/label'

/* ---------- Props ---------- */

withDefaults(
    defineProps<{
      disabled?: boolean
      canAddText?: boolean
    }>(),
    {
      disabled: false,
      canAddText: true
    }
)

/* ---------- Events ---------- */

type InsertTool = LabelElementType | 'icon'

const emit = defineEmits<{
  insert: [type: InsertTool]
}>()

/* ---------- Toolbar configuration ---------- */

interface ToolbarTool {
  type: InsertTool
  label: string
  icon: IconName
  available: boolean
}

interface ToolbarGroup {
  id: string
  label: string
  tools: ToolbarTool[]
}

const groups: ToolbarGroup[] = [
  {
    id: 'content',
    label: 'Content',
    tools: [
      {
        type: 'text',
        label: 'Text',
        icon: 'text',
        available: true
      },
      {
        type: 'image',
        label: 'Image',
        icon: 'image',
        available: false
      },
      {
        type: 'icon',
        label: 'Icons',
        icon: 'symbol',
        available: false
      }
    ]
  },
  {
    id: 'codes',
    label: 'Codes',
    tools: [
      {
        type: 'barcode',
        label: 'Barcode',
        icon: 'barcode',
        available: false
      },
      {
        type: 'qr',
        label: 'QR',
        icon: 'qr',
        available: false
      },
      {
        type: 'datamatrix',
        label: 'Data Matrix',
        icon: 'datamatrix',
        available: false
      }
    ]
  },
  {
    id: 'shapes',
    label: 'Shapes',
    tools: [
      {
        type: 'rectangle',
        label: 'Rectangle',
        icon: 'rectangle',
        available: false
      },
      {
        type: 'circle',
        label: 'Circle',
        icon: 'circle',
        available: false
      },
      {
        type: 'line',
        label: 'Line',
        icon: 'line',
        available: false
      }
    ]
  }
]
</script>

<template>
  <section
      class="element-toolbar"
      aria-label="Insert label elements"
  >

    <div
        v-for="group in groups"
        :key="group.id"
        class="toolbar-group"
        role="group"
        :aria-label="group.label"
    >

      <div class="toolbar-actions">

        <BaseButton
            v-for="tool in group.tools"
            :key="tool.type"
            type="button"
            variant="ghost"
            class="toolbar-button"
            :disabled="
                disabled ||
                !tool.available ||
                (tool.type === 'text' && !canAddText)
            "
            :title="
                tool.available
                    ? `Insert ${tool.label}`
                    : `${tool.label} — Coming soon`
            "
            :aria-label="`Insert ${tool.label}`"
            @click="emit('insert', tool.type)"
        >

          <BaseIcon
              :name="tool.icon"
              :size="20"
          />

          <span class="tool-label">
            {{ tool.label }}
          </span>

        </BaseButton>

      </div>

      <span class="group-label">
        {{ group.label }}
      </span>

    </div>

  </section>
</template>

<style scoped>
/* ---------- Toolbar ---------- */

.element-toolbar {
  display: flex;
  align-items: stretch;

  gap: var(--space-2);

  min-width: 0;

  padding: var(--space-2);

  overflow-x: auto;

  background: var(--bg);

  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
}

/* ---------- Groups ---------- */

.toolbar-group {
  display: flex;
  flex-direction: column;
  justify-content: space-between;

  flex-shrink: 0;

  gap: var(--space-1);

  padding-inline: var(--space-2);

  border-right: 1px solid var(--border);
}

.toolbar-group:last-child {
  border-right: 0;
}

.toolbar-actions {
  display: flex;
  align-items: center;

  gap: var(--space-1);
}

/* ---------- Tool button ---------- */

.toolbar-button.btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  gap: 5px;

  min-width: 52px;
  height: 48px;

  padding: 6px;

  color: var(--text-h);

  border: 1px solid transparent;
  border-radius: var(--radius-sm);

  background: transparent;
}

.toolbar-button.btn:hover:not(:disabled) {
  color: var(--accent);

  background: var(--accent-bg);
  border-color: var(--accent-border);
}

.toolbar-button.btn:disabled {
  opacity: 0.35;

  cursor: not-allowed;
}

/* ---------- Labels ---------- */

.tool-label {
  font-size: var(--font-xs);

  white-space: nowrap;
}

.group-label {
  color: var(--text-muted);

  font-size: var(--font-xs);

  text-align: center;

  user-select: none;
}
</style>