<script setup lang="ts">
import type { ChatMessage } from '../types/chat';

defineProps<{
  message: ChatMessage;
}>();
</script>

<template>
  <div>
    <p>
      <strong>{{ message.role }}：</strong>
      {{ message.content }}
    </p>
  </div>
</template>