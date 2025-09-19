/*
- This class is the AI Agent that will be used by browser instances to interact with the web
- It will be used to send messages to the web page and receive responses
- It will also be used to click on elements and navigate through the web page
- It will also be used to fill out forms and submit them
- It will also be used to take screenshots of the web page
- It will also be used to save the web page as a pdf
*/

const puppeteer = require('puppeteer');

class okecbotAI {
    constructor() {
        this.browser = null;
        this.page = null;
    }

    async gemini_textGeneration(prompt) {
        // TODO: Implement Gemini text generation
        throw new Error("Gemini text generation not implemented");
    }

    async claude_textGeneration(prompt) {
        // TODO: Implement Claude text generation  
        throw new Error("Claude text generation not implemented");
    }

    async deepseek_textGeneration(prompt) {
        // TODO: Implement Deepseek text generation
        throw new Error("Deepseek text generation not implemented");
    }

    async gemini_imageAnalysis(prompt) {
        // TODO: Implement Gemini image analysis
        throw new Error("Gemini image analysis not implemented"); 
    }

    async claude_imageAnalysis(prompt) {
        // TODO: Implement Claude image analysis
        throw new Error("Claude image analysis not implemented");
    }

    async deepseek_imageAnalysis(prompt) {
        // TODO: Implement Deepseek image analysis
        throw new Error("Deepseek image analysis not implemented");
    }
    
}



