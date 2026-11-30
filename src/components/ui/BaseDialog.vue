<script setup lang="ts">
import {
  ref,
  watch,
  onMounted
} from 'vue'

import BaseIconButton from './BaseIconButton.vue'

type DialogSize =
    | 'sm'
    | 'md'
    | 'lg'
    | 'xl'

const props = withDefaults(
    defineProps<{
      modelValue: boolean
      title: string
      subtitle?: string
      size?: DialogSize
      closable?: boolean
    }>(),
    {
      subtitle: '',
      size: 'md',
      closable: true
    }
)

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
}>()

const dialogEl = ref<HTMLDialogElement | null>(null)

/* ---------- Synchronize native dialog ---------- */

const syncDialog = () => {
  const dialog = dialogEl.value

  if (!dialog) return

  if (props.modelValue && !dialog.open) {
    dialog.showModal()
  }

  if (!props.modelValue && dialog.open) {
    dialog.close()
  }
}

/* ---------- Close request ---------- */

const requestClose = () => {
  if (!props.closable) return

  emit('update:modelValue', false)
}

/* ---------- Native close event ---------- */

const onNativeClose = () => {
  if (
      props.modelValue &&
      !dialogEl.value?.open
  ) {
    emit('update:modelValue', false)
  }
}

/* ---------- Lifecycle ---------- */

onMounted(syncDialog)

watch(
    () => props.modelValue,
    syncDialog,
    {
      flush: 'post'
    }
)
</script>

<template>
  <Teleport to="body">

    <dialog
        ref="dialogEl"
        class="base-dialog"
        :class="size"
        :aria-label="title"
        @cancel.prevent="requestClose"
        @close="onNativeClose"
    >

      <!-- Header -->

      <header class="dialog-header">

        <div class="dialog-heading">

          <h2 class="dialog-title">
            {{ title }}
          </h2>

          <p
              v-if="subtitle"
              class="dialog-subtitle"
          >
            {{ subtitle }}
          </p>

        </div>

        <BaseIconButton
            v-if="closable"
            icon="close"
            label="Close dialog"
            size="sm"
            @click="requestClose"
        />

      </header>

      <!-- Content -->

      <div class="dialog-content">

        <slot />

      </div>

      <!-- Footer -->

      <footer
          v-if="$slots.footer"
          class="dialog-footer"
      >

        <slot
            name="footer"
            :close="requestClose"
        />

      </footer>

    </dialog>

  </Teleport>
</template>

<style scoped>
.base-dialog {
  position: fixed;

  inset: 0;

  margin: auto;
  padding: 0;

  width: calc(100% - 32px);

  max-height: 85vh;
  max-height: 85dvh;

  box-sizing: border-box;

  overflow: hidden;

  background: var(--panel-bg, #191d24);
  color: var(--text-h);

  border: 1px solid var(--border);
  border-radius: 6px;

  font-family: var(--sans);

  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.4);
}

.base-dialog[open] {
  display: flex;

  flex-direction: column;
}

/* ---------- Sizes ---------- */

.base-dialog.sm {
  max-width: 360px;
}

.base-dialog.md {
  max-width: 520px;
}

.base-dialog.lg {
  max-width: 760px;
}

.base-dialog.xl {
  max-width: 1080px;
}

/* ---------- Backdrop ---------- */

.base-dialog::backdrop {
  background: rgba(0, 0, 0, 0.55);
}

/* ---------- Header ---------- */

.dialog-header {
  display: flex;

  align-items: flex-start;
  justify-content: space-between;

  flex-shrink: 0;

  gap: 12px;

  padding: 14px 16px;

  background: var(--header-bg, #161a20);

  border-bottom: 1px solid var(--border);
}

.dialog-heading {
  min-width: 0;
}

.dialog-title {
  margin: 0;

  font-size: var(--font-lg, 14px);
  font-weight: 500;

  color: var(--text-h);
}

.dialog-subtitle {
  margin: 4px 0 0;

  color: var(--text);

  font-size: var(--font-sm, 12px);
}

/* ---------- Content ---------- */

.dialog-content {
  flex: 1;

  min-height: 0;

  overflow: auto;

  padding: 16px;
}

/* ---------- Footer ---------- */

.dialog-footer {
  display: flex;

  align-items: center;
  justify-content: flex-end;

  flex-shrink: 0;

  flex-wrap: wrap;

  gap: 8px;

  padding: 12px 16px;

  border-top: 1px solid var(--border);
}
</style>