import { ref } from 'vue';
import { defineStore } from 'pinia';
import {streamAgentChat} from '../services/qwen';
import type { ChatMessage } from '../types/chat';

export const useChatStore = defineStore('chat', () => {
    const isResponding = ref(false);

    const messages = ref<ChatMessage[]>([
        {
            id: crypto.randomUUID(),
            role: 'assistant',
            content: '你好，我是 Yuan Agent。',
            status: 'done',
            createdAt: Date.now()
        }
    ]);

    async function sendMessage(text: string) {
        const content = text.trim();
        if (!content || isResponding.value) {
            return;
        }

        const userMessage: ChatMessage = {
            id: crypto.randomUUID(),
            role: 'user',
            content,
            status: 'done',
            createdAt: Date.now()
        };

        messages.value.push(userMessage);

        const assistantMessageDraft: ChatMessage = {
            id: crypto.randomUUID(),
            role: 'assistant',
            content: '',
            status: 'streaming',
            createdAt: Date.now()
        };

        messages.value.push(assistantMessageDraft);

        // 刚刚已经 push，因此最后一项一定是助手消息。
        // 从响应式数组中重新取出，确保修改能触发页面更新。
        const assistantMessage =
            messages.value[messages.value.length - 1]!;

        isResponding.value = true;

        try {
            for await (const event of streamAgentChat(content)) {
                if (event.type === 'token'&& event.token) {
                    assistantMessage.content += event.token;
                }
                if (event.type === 'error') {
                    throw new Error(event.message || '服务器返回错误');
                }
                if (event.type === 'done') {
                    break;
                }
            }

            assistantMessage.status = 'done';
        } catch (error) {
            console.error('生成回复失败：', error);

            assistantMessage.status = 'error';
            assistantMessage.content =
                error instanceof Error
                    ? error.message
                    : '请求失败';
        } finally {
            isResponding.value = false;
        }
    }

    return {
        messages,
        isResponding,
        sendMessage
    };
});