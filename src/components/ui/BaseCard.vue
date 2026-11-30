<script setup lang="ts">
withDefaults(
    defineProps<{
      as?: 'section' | 'div' | 'article'
      title?: string
      subtitle?: string
    }>(),
    {
      as: 'section',
      title: '',
      subtitle: ''
    }
)
</script>

<template>
  <component
      :is="as"
      class="card base-card"
  >
    <header
        v-if="title || subtitle || $slots.header"
        class="base-card-header"
    >
      <slot name="header">
        <div>
          <h2
              v-if="title"
              class="section-title"
          >
            {{ title }}
          </h2>

          <p
              v-if="subtitle"
              class="base-card-subtitle"
          >
            {{ subtitle }}
          </p>
        </div>

        <slot name="actions" />
      </slot>
    </header>

    <slot />

    <footer
        v-if="$slots.footer"
        class="base-card-footer"
    >
      <slot name="footer" />
    </footer>
  </component>
</template>

<style scoped>
.base-card-header {
  display: flex;

  align-items: center;
  justify-content: space-between;

  flex-wrap: wrap;

  gap: 8px;
}

.base-card-subtitle {
  margin-top: 4px;

  color: var(--text);

  font-size: var(--font-xs, 11px);
}

.base-card-footer {
  margin-top: 12px;
  padding-top: 12px;

  border-top: 1px solid var(--border);
}
</style>