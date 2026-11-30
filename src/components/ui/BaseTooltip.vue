<script setup lang="ts">
import { computed, ref } from 'vue'

withDefaults(
    defineProps<{
      id: string
      text: string
      placement?: 'top' | 'bottom' | 'left' | 'right'
      disabled?: boolean
    }>(),
    {
      placement: 'top',
      disabled: false
    }
)

const onClick = () => {
  dismissed.value = true
  focused.value = false
}

const hovered = ref(false)
const focused = ref(false)
const dismissed = ref(false)

const visible = computed(() =>
    (hovered.value || focused.value) &&
    !dismissed.value
)

const onPointerEnter = () => {
  if (!hovered.value && !focused.value) {
    dismissed.value = false
  }

  hovered.value = true
}

const onPointerLeave = () => {
  hovered.value = false
}

const onFocusIn = (event: FocusEvent) => {
  const target = event.target

  if (
      !(target instanceof HTMLElement) ||
      !target.matches(':focus-visible')
  ) return

  dismissed.value = false
  focused.value = true
}

const onFocusOut = (event: FocusEvent) => {
  const container = event.currentTarget as HTMLElement
  const next = event.relatedTarget

  if (next instanceof Node && container.contains(next)) {
    return
  }

  focused.value = false
}

const onEscape = (event: KeyboardEvent) => {
  if (!visible.value) return

  event.stopPropagation()

  dismissed.value = true
}
</script>

<template>
    <span
        class="tooltip-wrapper"
        @pointerenter="onPointerEnter"
        @pointerleave="onPointerLeave"
        @focusin="onFocusIn"
        @focusout="onFocusOut"
        @keydown.esc="onEscape"
        @click.capture="onClick"
    >
        <slot
            :describedBy="disabled ? undefined : id"
        />

        <span
            v-show="visible && !disabled"
            :id="id"
            class="tooltip-position"
            :class="placement"
            role="tooltip"
        >
            <span class="tooltip-content">
                {{ text }}
            </span>
        </span>
    </span>
</template>

<style scoped>
.tooltip-wrapper {
  position: relative;

  display: inline-flex;

  align-items: center;
  justify-content: center;

  min-width: 0;
}

.tooltip-position {
  position: absolute;

  z-index: 100;

  width: max-content;
  max-width: 240px;
}

.tooltip-content {
  display: block;

  padding: 6px 9px;

  background: var(--surface, #0d1014);
  color: var(--text-h);

  border: 1px solid var(--border);
  border-radius: var(--radius-sm);

  font-family: var(--sans);
  font-size: var(--font-xs, 11px);
  font-weight: 400;

  line-height: 1.4;

  text-align: center;
  overflow-wrap: anywhere;

  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

/* ---------- Positions ---------- */

.tooltip-position.top {
  bottom: 100%;
  left: 50%;

  padding-bottom: 6px;

  transform: translateX(-50%);
}

.tooltip-position.bottom {
  top: 100%;
  left: 50%;

  padding-top: 6px;

  transform: translateX(-50%);
}

.tooltip-position.left {
  right: 100%;
  top: 50%;

  padding-right: 6px;

  transform: translateY(-50%);
}

.tooltip-position.right {
  left: 100%;
  top: 50%;

  padding-left: 6px;

  transform: translateY(-50%);
}
</style>