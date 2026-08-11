<script setup lang="ts">
import { ref } from 'vue';
const input = ref('');
const props = defineProps<{
  disabled: boolean;
}>();
const emit = defineEmits<{
  send:[text: string];
}>();

function submit() {
  const text = input.value.trim();
  if (text === ''|| props.disabled) return;
  emit('send', text);
  input.value = '';
}
</script>

<template>
  <div>
    <input
      type="text"
      v-model="input"
      @keyup.enter="submit"
      placeholder="Type a message..."
    />
    <button :disabled="!input.trim() || disabled" @click="submit">
      Send
    </button>
  </div>
</template>