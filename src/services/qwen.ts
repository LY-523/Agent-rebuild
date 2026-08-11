import type{BackendStreamEvent} from '../types/chat';
function parseSseBlock(block: string): BackendStreamEvent | null {
    const lines=block.split('\n');
    const eventline=lines.find(line=>line.startsWith('event:'));
    const dataline=lines.find(line=>line.startsWith('data:'));
    if(!eventline||!dataline){
        return null;
    }
    const eventType=eventline.slice(6).trim();
    const eventData=JSON.parse(dataline.slice(5).trim());
    if(eventType==='token'){
        return {
            type:'token',
            token:eventData.token
        };
    }
    if(eventType==='error'){
        return {
            type:'error',
            message:eventData.message
        };
    }
    if(eventType==='done'){
        return {
            type:'done'
        };
    }
    return null;
}
export async function* streamAgentChat(content: string) {
    const response = await fetch('/api/chat/stream', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ content })
    });
    if(!response.ok){
        throw new Error(`请求失败: ${response.status}`);
    }
    if (!response.body) {
        throw new Error('Response body is null');
    }
    const reader = response.body.getReader();
    const decoder = new TextDecoder('utf-8');
    let buffer = '';
    while (true) {
        const {done,value}=await reader.read();
        if(done){
            break;
        }
        buffer += decoder.decode(value, { stream: true });
        const blocks = buffer.split('\n\n');
        buffer = blocks.pop() || '';
        for (const block of blocks) {
            const event = parseSseBlock(block);
            if (event) {
                yield event;
            }
        }
    }
}