import express from 'express';

const app = express();
const port = 8787;
app.use(express.json());
function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}
function sendSse(res,event, data) {
    res.write(`event: ${event}\n`);
    res.write(`data: ${JSON.stringify(data)}\n\n`);
}
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok' });
});
app.post('/api/chat/stream', async (req, res) => {
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');
    res.flushHeaders();
    const text=req.body?.content?.trim();
    if(!text) {
        sendSse(res, 'error', { message: '消息不能为空' });
        res.end();
        return;
    }
    const responseText = `服务器收到： ${text}`;
    for (const char of responseText) {
        await delay(1000);
        sendSse(res, 'token', { token: char });
    }
    sendSse(res, 'done', {});
    res.end();
})
app.listen(port, '127.0.0.1', () => {
    console.log(`Server running at http://127.0.0.1:${port}`);
});