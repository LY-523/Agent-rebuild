function delay(ms: number) {
    return new Promise(resolve => setTimeout(resolve, ms));
}
export async function* streamText(text: string) {
    for (const char of text) {
        await delay(100);
        yield char;
    }
}