
const DEFAULT_TIMEOUT = 10000;  
const MAX_RETRIES = 3;  
const INITIAL_RETRY_DELAY = 1000;  
  
export class APIClient {  
    timeout: number;
    requestCache: Map<string, { data: any, expiry: number }>;
    cacheTTL: number;

    constructor(timeout = DEFAULT_TIMEOUT) {  
        this.timeout = timeout;  
        this.requestCache = new Map();  
        this.cacheTTL = 5 * 60 * 1000; // 5 minutes  
    }  
  
    /**  
     * Generate AI response with timeout and retry logic  
     */  
    async generateResponse(mbtiType: string, mbtiData: any) {  
        const cacheKey = `ai_response_${mbtiType}`;  
  
        // Check cache first  
        const cached = this.requestCache.get(cacheKey);  
        if (cached && Date.now() < cached.expiry) {  
            return cached.data;  
        }  
  
        // Build prompt  
        const prompt = this.buildPrompt(mbtiType, mbtiData);  
        return await this.generateResponseWithCustomPrompt(prompt, cacheKey);  
    }  
  
    /**  
     * Generate response with custom prompt  
     */  
    async generateResponseWithCustomPrompt(prompt: string, cacheKey: string | null = null): Promise<string> {  
        const encodedPrompt = encodeURIComponent(prompt);  
  
        // Retry with exponential backoff  
        for (let attempt = 0; attempt < MAX_RETRIES; attempt++) {  
            try {  
                const response = await this.fetchWithTimeout(  
                    `https://text.pollinations.ai/${encodedPrompt}?seed=${Math.random() * 10000}&temperature=0.7&max_tokens=2000`,  
                    this.timeout  
                );  
  
                const text = await response.text();  
  
                // Cache result  
                if (cacheKey) {  
                    this.requestCache.set(cacheKey, {  
                        data: text,
                        expiry: Date.now() + this.cacheTTL
                    });
                }
                
                return text;

            } catch (error) {
                console.warn(`Attempt ${attempt + 1} failed:`, error);
                if (attempt === MAX_RETRIES - 1) throw error;
                await new Promise(r => setTimeout(r, INITIAL_RETRY_DELAY * Math.pow(2, attempt)));
            }
        }
        throw new Error("Failed to generate response after max retries");
    }

    /**
     * Helper to build a prompt
     */
    buildPrompt(mbtiType: string, mbtiData: any): string {
        return `Analyze the MBTI type ${mbtiType}. 
        Context: ${JSON.stringify(mbtiData)}. 
        Provide a concise, insightful summary of their key strengths, weaknesses, and ideal relationship matches.`;
    }

    /**
     * Fetch with timeout
     */
    async fetchWithTimeout(url: string, timeout: number): Promise<Response> {
        const controller = new AbortController();
        const id = setTimeout(() => controller.abort(), timeout);
        
        try {
            const response = await fetch(url, { signal: controller.signal });
            clearTimeout(id);
            return response;
        } catch (error) {
            clearTimeout(id);
            throw error;
        }
    }
}

export const apiClient = new APIClient();
