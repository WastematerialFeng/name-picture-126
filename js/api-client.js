// Nano Banana Pro API 客户端
class ApiClient {
    constructor() {
        this.baseUrl = 'https://api.kie.ai/api/v1/jobs';
        this.apiKey = null;
        this.maxRetries = 3;
        this.retryDelay = 2000; // 2秒
    }

    // 设置API密钥
    setApiKey(apiKey) {
        this.apiKey = apiKey;
        // 保存到localStorage
        if (apiKey) {
            localStorage.setItem('nano_banana_api_key', apiKey);
        } else {
            localStorage.removeItem('nano_banana_api_key');
        }
    }

    // 从localStorage获取API密钥
    loadApiKey() {
        const savedKey = localStorage.getItem('nano_banana_api_key');
        if (savedKey) {
            this.apiKey = savedKey;
            return savedKey;
        }
        return null;
    }

    // 创建生成任务
    async createTask(prompt, options = {}) {
        if (!this.apiKey) {
            throw new Error('API密钥未设置');
        }

        const parameters = {
            model: "nano-banana-pro",
            input: {
                prompt: prompt,
                image_input: options.image_input || [],
                aspect_ratio: options.aspect_ratio || "3:4",
                resolution: options.resolution || "2K",
                output_format: options.output_format || "png"
            },
            callBackUrl: options.callBackUrl || null
        };

        try {
            const response = await axios.post(`${this.baseUrl}/createTask`, parameters, {
                headers: {
                    'Authorization': `Bearer ${this.apiKey}`,
                    'Content-Type': 'application/json'
                }
            });

            if (response.data.code !== 200) {
                throw new Error(response.data.msg || '创建任务失败');
            }

            return response.data.data.taskId;
        } catch (error) {
            if (error.response) {
                // API返回了错误
                const statusCode = error.response.status;
                let errorMessage = 'API请求失败';

                switch (statusCode) {
                    case 400:
                        errorMessage = '请求参数错误';
                        break;
                    case 401:
                        errorMessage = 'API密钥无效，请检查您的密钥';
                        break;
                    case 402:
                        errorMessage = '账户余额不足';
                        break;
                    case 404:
                        errorMessage = 'API地址不存在';
                        break;
                    case 422:
                        errorMessage = '参数验证失败';
                        break;
                    case 429:
                        errorMessage = '请求过于频繁，请稍后再试';
                        break;
                    case 500:
                        errorMessage = '服务器内部错误';
                        break;
                    default:
                        errorMessage = `请求失败 (${statusCode})`;
                }

                throw new Error(errorMessage);
            } else if (error.request) {
                // 网络错误
                throw new Error('网络连接失败，请检查您的网络');
            } else {
                // 其他错误
                throw error;
            }
        }
    }

    // 查询任务状态
    async queryTask(taskId) {
        if (!this.apiKey) {
            throw new Error('API密钥未设置');
        }

        try {
            const response = await axios.get(`${this.baseUrl}/recordInfo`, {
                params: { taskId: taskId },
                headers: {
                    'Authorization': `Bearer ${this.apiKey}`
                }
            });

            if (response.data.code !== 200) {
                throw new Error(response.data.msg || '查询任务失败');
            }

            return response.data.data;
        } catch (error) {
            if (error.response) {
                const statusCode = error.response.status;
                let errorMessage = '查询任务失败';

                if (statusCode === 401) {
                    errorMessage = 'API密钥无效';
                } else if (statusCode === 404) {
                    errorMessage = '任务不存在';
                }

                throw new Error(errorMessage);
            } else {
                throw error;
            }
        }
    }

    // 轮询任务直到完成
    async pollTaskUntilComplete(taskId, onProgress = null, maxPolls = 60) {
        let polls = 0;
        let lastState = null;

        while (polls < maxPolls) {
            try {
                const taskInfo = await this.queryTask(taskId);
                const currentState = taskInfo.state;

                // 如果状态有变化，调用进度回调
                if (onProgress && currentState !== lastState) {
                    onProgress(currentState, taskInfo);
                    lastState = currentState;
                }

                // 检查任务是否完成
                if (currentState === 'success') {
                    // 解析结果
                    const resultJson = JSON.parse(taskInfo.resultJson);
                    return {
                        success: true,
                        imageUrl: resultJson.resultUrls[0],
                        taskInfo: taskInfo
                    };
                } else if (currentState === 'fail') {
                    return {
                        success: false,
                        error: taskInfo.failMsg || '任务执行失败',
                        taskInfo: taskInfo
                    };
                }

                // 等待后继续轮询
                await new Promise(resolve => setTimeout(resolve, this.retryDelay));
                polls++;
            } catch (error) {
                console.error('轮询任务时出错:', error);
                // 如果是网络错误，继续重试
                if (polls < this.maxRetries) {
                    await new Promise(resolve => setTimeout(resolve, this.retryDelay));
                    polls++;
                    continue;
                }
                throw error;
            }
        }

        throw new Error('任务超时，请稍后手动查询结果');
    }

    // 完整的生成流程
    async generateImage(prompt, options = {}) {
        const onProgress = options.onProgress || null;

        try {
            // 第一步：创建任务
            if (onProgress) onProgress('creating', '正在创建生成任务...');
            const taskId = await this.createTask(prompt, options);

            // 第二步：轮询任务
            if (onProgress) onProgress('polling', '正在生成图片，请稍候...');
            const result = await this.pollTaskUntilComplete(taskId, (state, taskInfo) => {
                if (onProgress) {
                    let message = '正在处理...';
                    if (state === 'waiting') {
                        message = '任务排队中，请耐心等待...';
                    } else if (state === 'running') {
                        message = '正在生成图片，请稍候...';
                    }
                    onProgress('polling', message);
                }
            });

            return result;
        } catch (error) {
            console.error('生成图片失败:', error);
            throw error;
        }
    }

    // 验证API密钥是否有效
    async validateApiKey(apiKey) {
        try {
            // 创建一个简单的测试任务来验证密钥
            const testPrompt = "Test image generation";
            const taskId = await this.createTask(testPrompt, {}, apiKey);

            // 立即查询任务状态（如果成功说明密钥有效）
            await this.queryTask(taskId);

            return { valid: true };
        } catch (error) {
            return {
                valid: false,
                error: error.message || 'API密钥无效'
            };
        }
    }
}

// 创建全局实例
window.apiClient = new ApiClient();

// 页面加载时自动加载保存的API密钥
document.addEventListener('DOMContentLoaded', () => {
    const savedKey = window.apiClient.loadApiKey();
    if (savedKey) {
        const apiKeyInput = document.getElementById('apiKey');
        if (apiKeyInput) {
            apiKeyInput.value = savedKey;
            apiKeyInput.dispatchEvent(new Event('input'));
        }
    }
});