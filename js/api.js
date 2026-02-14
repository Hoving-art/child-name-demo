// API module for the Children's Literacy Newsletter Generation System

/**
 * Create a generation task
 * @param {string} apiKey - API key for authentication
 * @param {string} prompt - The prompt for image generation
 * @returns {Promise<Object>} Response data with taskId
 */
async function createTask(apiKey, prompt) {
  const url = `${CONFIG.api.baseUrl}${CONFIG.api.createTaskEndpoint}`;

  const requestBody = {
    model: CONFIG.api.model,
    input: {
      prompt: prompt,
      aspect_ratio: CONFIG.api.aspectRatio,
      resolution: CONFIG.api.resolution,
      output_format: CONFIG.api.outputFormat
    }
  };

  console.log('Creating task with request:', JSON.stringify(requestBody, null, 2));

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify(requestBody)
    });

    console.log('Create task response status:', response.status);

    const data = await response.json();

    console.log('Create task response data:', JSON.stringify(data, null, 2));

    if (data.code !== 200) {
      throw new Error(`API Error (${data.code}): ${data.msg || 'Unknown error'}`);
    }

    if (!data.data || !data.data.taskId) {
      throw new Error('API returned invalid response: missing taskId');
    }

    console.log('Task created successfully:', data.data.taskId);
    return data.data.taskId;
  } catch (error) {
    console.error('Error creating task:', error);
    throw error;
  }
}

/**
 * Query task status
 * @param {string} apiKey - API key for authentication
 * @param {string} taskId - Task ID to query
 * @returns {Promise<Object>} Task status data
 */
async function queryTaskStatus(apiKey, taskId) {
  const url = `${CONFIG.api.baseUrl}${CONFIG.api.queryTaskEndpoint}?taskId=${taskId}`;

  try {
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${apiKey}`
      }
    });

    const data = await response.json();

    if (data.code !== 200) {
      throw new Error(`API Error (${data.code}): ${data.msg || 'Unknown error'}`);
    }

    return data.data;
  } catch (error) {
    console.error('Error querying task status:', error);
    throw error;
  }
}

/**
 * Extract image URLs from task result
 * @param {Object} taskData - Task data from queryTaskStatus
 * @returns {Array<string>} Array of image URLs
 */
function extractImageUrls(taskData) {
  if (!taskData.resultJson) {
    return [];
  }

  try {
    const resultJson = JSON.parse(taskData.resultJson);
    return resultJson.resultUrls || [];
  } catch (error) {
    console.error('Error parsing resultJson:', error);
    return [];
  }
}

/**
 * Poll task status until completion
 * @param {string} apiKey - API key for authentication
 * @param {string} taskId - Task ID to poll
 * @param {Function} onProgress - Callback function for progress updates (status, attempt)
 * @returns {Promise<Object>} Final task data with image URLs
 */
async function pollTaskStatus(apiKey, taskId, onProgress = null) {
  const startTime = Date.now();
  let attempts = 0;

  return new Promise((resolve, reject) => {
    const poll = async () => {
      try {
        attempts++;

        const taskData = await queryTaskStatus(apiKey, taskId);
        const elapsedTime = Date.now() - startTime;

        console.log(`Poll attempt ${attempts}: state=${taskData.state}, taskId=${taskId}`);

        // Report progress
        if (onProgress) {
          onProgress({
            status: taskData.state,
            attempt: attempts,
            elapsedTime: elapsedTime,
            taskData: taskData
          });
        }

        // Check if task is complete
        if (taskData.state === 'success') {
          const imageUrls = extractImageUrls(taskData);
          console.log('Task completed successfully');
          resolve({
            state: 'success',
            taskId: taskId,
            imageUrls: imageUrls,
            taskData: taskData
          });
          return;
        }

        // Check if task failed
        if (taskData.state === 'fail') {
          console.error('Task failed:', {
            failCode: taskData.failCode,
            failMsg: taskData.failMsg,
            param: taskData.param
          });
          reject(new Error(`生成失败: ${taskData.failMsg || 'Unknown error'} (错误码: ${taskData.failCode || '未知'})`));
          return;
        }

        // Check for timeout
        if (elapsedTime >= CONFIG.polling.timeout || attempts >= CONFIG.polling.maxAttempts) {
          reject(new Error('任务超时，请稍后重试'));
          return;
        }

        // Continue polling
        setTimeout(poll, CONFIG.polling.interval);

      } catch (error) {
        console.error('Poll error:', error);
        reject(error);
      }
    };

    // Start polling
    poll();
  });
}

/**
 * Generate image with automatic polling
 * @param {string} apiKey - API key for authentication
 * @param {string} prompt - The prompt for image generation
 * @param {Function} onProgress - Callback function for progress updates
 * @returns {Promise<Object>} Result with image URLs
 */
async function generateImage(apiKey, prompt, onProgress = null) {
  try {
    // Validate API key
    if (!apiKey || apiKey.trim().length === 0) {
      throw new Error('API Key 不能为空');
    }

    // Validate prompt
    if (!prompt || prompt.trim().length === 0) {
      throw new Error('提示词不能为空');
    }

    if (prompt.length > 20000) {
      throw new Error('提示词超过最大长度限制 (20000字符)');
    }

    // Report creating task
    if (onProgress) {
      onProgress({ status: 'creating', message: '创建任务中...' });
    }

    // Create task
    const taskId = await createTask(apiKey, prompt);

    if (!taskId || taskId.trim().length === 0) {
      throw new Error('API返回的任务ID为空，请检查API Key是否有效');
    }

    // Report polling started
    if (onProgress) {
      onProgress({ status: 'polling', message: '生成图片中...', taskId: taskId });
    }

    // Poll until complete
    const result = await pollTaskStatus(apiKey, taskId, onProgress);

    return result;

  } catch (error) {
    console.error('Error generating image:', error);

    // Provide more helpful error messages
    if (error.message.includes('401')) {
      throw new Error('API Key 无效或已过期，请检查您的 API Key');
    } else if (error.message.includes('402')) {
      throw new Error('账户余额不足，请充值后重试');
    } else if (error.message.includes('429')) {
      throw new Error('请求过于频繁，请稍后重试');
    } else if (error.message.includes('422')) {
      throw new Error('参数验证失败，请检查输入内容');
    } else if (error.message.includes('500')) {
      throw new Error('服务器内部错误，请稍后重试');
    }

    throw error;
  }
}

/**
 * Download image from URL (handles CORS issues)
 * @param {string} url - Image URL
 * @param {string} filename - Filename to save as
 * @returns {Promise<{success: boolean, message: string}>}
 */
async function downloadImage(url, filename) {
  try {
    // Try to fetch the image as blob (may fail due to CORS)
    const response = await fetch(url, {
      mode: 'cors',
      credentials: 'omit'
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const blob = await response.blob();

    // Create download link
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = filename;
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();

    // Clean up
    setTimeout(() => {
      document.body.removeChild(link);
      URL.revokeObjectURL(link.href);
    }, 100);

    return { success: true, message: '下载成功！' };

  } catch (error) {
    console.error('Error downloading image:', error);

    // Fallback: Open in new tab with instruction
    const message = '由于跨域限制，无法直接下载。请在打开的新标签页中右键点击图片，选择"图片另存为"来保存。';

    // Open image in new tab
    const newWindow = window.open(url, '_blank');
    if (!newWindow) {
      throw new Error('无法打开新标签页，请允许弹窗');
    }

    return { success: false, message: message, url: url };
  }
}
