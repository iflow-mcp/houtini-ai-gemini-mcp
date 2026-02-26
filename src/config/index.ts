import { Config } from './types.js';
import * as dotenv from 'dotenv';

dotenv.config();

// Allow test mode for local testing without real API key
const isTestMode = process.env.MCP_TEST_MODE === 'true';

export const config: Config = {
  gemini: {
    apiKey: process.env.GEMINI_API_KEY || (isTestMode ? 'test-api-key-for-local-testing-only' : undefined),
    safetySettings: [
      {
        category: 'HARM_CATEGORY_HARASSMENT',
        threshold: 'BLOCK_MEDIUM_AND_ABOVE'
      },
      {
        category: 'HARM_CATEGORY_HATE_SPEECH',
        threshold: 'BLOCK_MEDIUM_AND_ABOVE'
      },
      {
        category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
        threshold: 'BLOCK_MEDIUM_AND_ABOVE'
      },
      {
        category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
        threshold: 'BLOCK_MEDIUM_AND_ABOVE'
      }
    ],
    defaultModel: 'gemini-3.1-pro-preview',               // chat / text
    defaultImageAnalysisModel: 'gemini-3.1-pro-preview', // analyze_image
    defaultImageDescribeModel: 'gemini-3.1-pro-preview', // describe_image
    defaultImageGenerationModel: 'gemini-3-pro-image-preview', // generate_image / edit_image
    maxTokens: 65536,
    temperature: 1.0,
    defaultGrounding: true,
    allowExperimentalModels: process.env.GEMINI_ALLOW_EXPERIMENTAL === 'true'
  },
  server: {
    name: 'gemini-mcp',
    version: '2.2.0',
    imageOutputDir: process.env.GEMINI_IMAGE_OUTPUT_DIR
  },
  logging: {
    level: process.env.LOG_LEVEL || 'info',
    format: 'combined'
  }
};

export function validateConfig(): void {
  // In test mode, allow dummy API key
  if (!config.gemini.apiKey) {
    throw new Error(
      'GEMINI_API_KEY environment variable not set. ' +
      'Please set your Gemini API key: export GEMINI_API_KEY=your-api-key-here'
    );
  }
}