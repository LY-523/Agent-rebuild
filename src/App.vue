<script setup lang="ts">
import { useChatStore } from './store/chat';
import ComposerPanel from './components/ComposerPanel.vue';
import ChatPanel from './components/ChatPanel.vue';

const chatStore = useChatStore();
</script>

<template>
  <ChatPanel :messages="chatStore.messages" />
  <ComposerPanel @send="chatStore.sendMessage" :disabled="chatStore.isResponding" />
</template>
