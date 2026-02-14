// Configuration for the Children's Literacy Newsletter Generation System

const CONFIG = {
  // API Configuration
  api: {
    baseUrl: 'https://api.kie.ai/api/v1/jobs',
    createTaskEndpoint: '/createTask',
    queryTaskEndpoint: '/recordInfo',
    model: 'nano-banana-pro',
    // Image settings for A4 vertical layout
    aspectRatio: '3:4',
    resolution: '2K',
    outputFormat: 'png'
  },

  // Polling Configuration
  polling: {
    interval: 2000,    // Poll every 2 seconds
    maxAttempts: 150,   // Maximum attempts (2s * 150 = 5 minutes)
    timeout: 300000     // 5 minutes total timeout
  },

  // UI Configuration
  ui: {
    maxPromptPreviewLength: 500  // Truncate prompt preview for display
  }
};
