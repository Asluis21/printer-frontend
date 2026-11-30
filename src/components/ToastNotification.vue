<script setup lang="ts">
import {
  ref,
  watch,
  onBeforeUnmount
} from 'vue'

type ToastStatus = {
  kind: 'success' | 'error'
  text: string
}

const props = defineProps<{
  status: ToastStatus | null
  loading: boolean
}>()

const notification = ref<ToastStatus | null>(null)

let timer: ReturnType<typeof setTimeout> | null = null

const DURATION = 5000

/* ---------- Timer ---------- */

const clearTimer = () => {
  if (timer !== null) {
    clearTimeout(timer)
    timer = null
  }
}

/* ---------- Close notification ---------- */

const close = () => {
  clearTimer()
  notification.value = null
}

/* ---------- Show notification ---------- */

const show = (status: ToastStatus) => {
  clearTimer()

  notification.value = {
    ...status
  }

  timer = setTimeout(() => {
    close()
  }, DURATION)
}

/* ---------- Watch print status ---------- */

watch(
    [
      () => props.status,
      () => props.loading
    ],
    ([status, loading]) => {
      if (loading || !status) {
        close()
        return
      }

      show(status)
    },
    {
      flush: 'post'
    }
)

/* ---------- Cleanup ---------- */

onBeforeUnmount(clearTimer)
</script>

<template>
  <Teleport to="body">

    <Transition name="toast">

      <div
          v-if="notification"
          class="toast-notification"
          :class="notification.kind"
          :role="
                    notification.kind === 'error'
                        ? 'alert'
                        : 'status'
                "
      >

        <!-- Success icon -->

        <svg
            v-if="notification.kind === 'success'"
            class="toast-icon"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
        >
          <circle cx="12" cy="12" r="10" />

          <path
              d="m7 12 3 3 7-7"
              fill="none"
              stroke="var(--toast-bg)"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
          />
        </svg>

        <!-- Error icon -->

        <svg
            v-else
            class="toast-icon"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
        >
          <circle cx="12" cy="12" r="10" />

          <path
              d="M12 7v6"
              stroke="var(--toast-bg)"
              stroke-width="2"
              stroke-linecap="round"
          />

          <circle
              cx="12"
              cy="16.5"
              r="1"
              fill="var(--toast-bg)"
          />
        </svg>

        <!-- Message -->

        <span class="toast-message">
                    {{ notification.text }}
                </span>

        <!-- Close button -->

        <button
            type="button"
            class="toast-close"
            aria-label="Close notification"
            @click="close"
        >
          <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.8"
              stroke-linecap="round"
              aria-hidden="true"
          >
            <path d="m6 6 12 12M18 6 6 18" />
          </svg>
        </button>

      </div>

    </Transition>

  </Teleport>
</template>

<style scoped>
.toast-notification {
  position: fixed;

  top: var(--toast-top);
  left: 50%;

  transform: translateX(-50%);

  z-index: 9999;

  display: flex;
  align-items: center;

  gap: var(--space-3);

  width: max-content;
  min-width: min(344px, calc(100vw - 24px));
  max-width: min(560px, calc(100vw - 24px));

  min-height: 48px;
  padding: var(--space-2) var(--space-3);

  background: var(--toast-bg);
  color: var(--toast-ink);

  border-radius: var(--radius-lg);

  font-family: var(--sans);
  font-size: var(--font-md);
  font-weight: var(--font-semibold);
}

/* ---------- Notification variants ---------- */

.toast-notification.success {
  --toast-bg: var(--toast-success);
}

.toast-notification.error {
  --toast-bg: var(--toast-error);
}

/* ---------- Icon ---------- */

.toast-icon {
  width: 22px;
  height: 22px;

  flex-shrink: 0;
}

/* ---------- Message ---------- */

.toast-message {
  flex: 1;
  overflow-wrap: anywhere;

  line-height: 1.4;
}

/* ---------- Close button ---------- */

.toast-close {
  display: grid;
  place-items: center;

  flex-shrink: 0;

  width: 26px;
  height: 26px;

  padding: 0;

  color: inherit;
  background: transparent;

  border: 0;
  border-radius: var(--radius-sm);
}

.toast-close svg {
  width: 17px;
  height: 17px;
}

.toast-close:hover {
  background: rgba(0, 0, 0, 0.10);
}

.toast-close:focus-visible {
  outline: 1px solid currentColor;
}

/* ---------- Animation ---------- */

.toast-enter-active,
.toast-leave-active {
  transition:
      opacity 0.18s ease,
      transform 0.18s ease;
}

.toast-enter-from,
.toast-leave-to {
  opacity: 0;

  transform:
      translate(-50%, -12px);
}

@media (prefers-reduced-motion: reduce) {
  .toast-enter-active,
  .toast-leave-active {
    transition: none;
  }
}
</style>