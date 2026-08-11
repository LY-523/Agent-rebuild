<script setup lang="ts">
import MessageCard from './MessageCard.vue';
import type { ChatMessage } from '../types/chat.ts';

defineProps<{
  messages: ChatMessage[];
}>();
</script>

<template>
  <div>
    <MessageCard
      v-for="message in messages"
      :key="message.id"
      :message="message"
    />
  </div>
</template>