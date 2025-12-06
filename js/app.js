// 主应用逻辑
class NewspaperApp {
    constructor() {
        this.isGenerating = false;
        this.generationHistory = this.loadHistory();
        this.currentScene = '';
        this.init();
    }

    // 初始化应用
    async init() {
        // 加载词汇库
        console.log('正在加载词汇库...');
        const loaded = await window.vocabularyLoader.loadAll();
        if (!loaded) {
            this.showError('加载词汇库失败，请刷新页面重试');
            return;
        }

        // 绑定事件
        this.bindEvents();

        // 显示生成历史
        this.displayHistory();

        console.log('应用初始化完成');
    }

    // 绑定事件
    bindEvents() {
        // API密钥相关
        const apiKeyInput = document.getElementById('apiKey');
        const toggleApiKeyBtn = document.getElementById('toggleApiKey');
        const clearApiKeyBtn = document.getElementById('clearApiKey');

        apiKeyInput.addEventListener('input', (e) => this.handleApiKeyInput(e));
        toggleApiKeyBtn.addEventListener('click', () => this.toggleApiKeyVisibility());
        clearApiKeyBtn.addEventListener('click', () => this.clearApiKey());

        // 场景选择按钮
        document.querySelectorAll('.scene-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.selectScene(e));
        });

        // 表单提交
        const form = document.getElementById('newspaperForm');
        form.addEventListener('submit', (e) => this.handleFormSubmit(e));

        // 下载按钮
        const downloadBtn = document.getElementById('downloadBtn');
        downloadBtn.addEventListener('click', () => this.downloadImage());

        // 重新生成按钮
        const newGenerateBtn = document.getElementById('newGenerateBtn');
        newGenerateBtn.addEventListener('click', () => this.resetToGenerate());
    }

    // 处理API密钥输入
    handleApiKeyInput(e) {
        const apiKey = e.target.value.trim();
        const statusEl = document.getElementById('apiKeyStatus');

        if (apiKey.length > 0) {
            if (apiKey.length < 10) {
                statusEl.textContent = 'API密钥格式不正确';
                statusEl.style.color = 'var(--danger-color)';
            } else {
                window.apiClient.setApiKey(apiKey);
                statusEl.textContent = 'API密钥已设置';
                statusEl.style.color = 'var(--success-color)';
            }
        } else {
            window.apiClient.setApiKey(null);
            statusEl.textContent = '';
        }
    }

    // 切换API密钥可见性
    toggleApiKeyVisibility() {
        const apiKeyInput = document.getElementById('apiKey');
        const toggleBtn = document.getElementById('toggleApiKey');
        const icon = toggleBtn.querySelector('i');

        if (apiKeyInput.type === 'password') {
            apiKeyInput.type = 'text';
            icon.className = 'fas fa-eye-slash';
        } else {
            apiKeyInput.type = 'password';
            icon.className = 'fas fa-eye';
        }
    }

    // 清除API密钥
    clearApiKey() {
        const apiKeyInput = document.getElementById('apiKey');
        const statusEl = document.getElementById('apiKeyStatus');

        apiKeyInput.value = '';
        window.apiClient.setApiKey(null);
        statusEl.textContent = 'API密钥已清除';
        statusEl.style.color = 'var(--warning-color)';
    }

    // 选择场景
    selectScene(e) {
        const btn = e.currentTarget;
        const scene = btn.dataset.scene;

        // 更新按钮状态
        document.querySelectorAll('.scene-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        // 更新输入框
        const sceneInput = document.getElementById('scene');
        sceneInput.value = scene;

        this.currentScene = scene;
    }

    // 处理表单提交
    async handleFormSubmit(e) {
        e.preventDefault();

        if (this.isGenerating) {
            return;
        }

        // 获取表单数据
        const apiKey = document.getElementById('apiKey').value.trim();
        const scene = document.getElementById('scene').value.trim();
        const title = document.getElementById('title').value.trim();

        // 验证输入
        if (!apiKey) {
            this.showError('请输入API密钥');
            return;
        }

        if (!scene) {
            this.showError('请选择或输入主题场景');
            return;
        }

        if (!title) {
            this.showError('请输入小报标题');
            return;
        }

        // 开始生成
        this.generateNewspaper(apiKey, scene, title);
    }

    // 生成小报
    async generateNewspaper(apiKey, scene, title) {
        this.isGenerating = true;
        this.updateUIForGenerating(true);

        try {
            // 设置API密钥
            window.apiClient.setApiKey(apiKey);

            // 获取词汇库
            const vocabulary = window.vocabularyLoader.getVocabulary(scene);
            if (!vocabulary) {
                throw new Error('无法加载场景词汇库');
            }

            // 生成提示词
            const prompt = window.promptGenerator.generatePrompt(scene, title, vocabulary);
            console.log('生成的提示词:', prompt);

            // 调用API生成图片
            const options = {
                aspect_ratio: "3:4",
                resolution: "2K",
                output_format: "png",
                onProgress: (state, message) => {
                    if (state === 'creating') {
                        this.updateLoadingMessage('正在创建生成任务...');
                    } else if (state === 'polling') {
                        this.updateLoadingMessage(message);
                    }
                }
            };

            const result = await window.apiClient.generateImage(prompt, options);

            if (result.success) {
                // 生成成功
                this.displayResult(result.imageUrl, scene, title);
                this.addToHistory(result.imageUrl, scene, title);
            } else {
                // 生成失败
                throw new Error(result.error || '生成失败');
            }
        } catch (error) {
            console.error('生成小报失败:', error);
            this.showError(error.message || '生成小报时发生错误');
        } finally {
            this.isGenerating = false;
            this.updateUIForGenerating(false);
        }
    }

    // 更新生成中的UI状态
    updateUIForGenerating(isGenerating) {
        const generateBtn = document.getElementById('generateBtn');
        const loadingCard = document.getElementById('loadingCard');
        const resultCard = document.getElementById('resultCard');
        const form = document.getElementById('newspaperForm');

        if (isGenerating) {
            generateBtn.disabled = true;
            generateBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>生成中...';
            loadingCard.style.display = 'block';
            resultCard.style.display = 'none';
            form.style.opacity = '0.5';
            form.style.pointerEvents = 'none';
        } else {
            generateBtn.disabled = false;
            generateBtn.innerHTML = '<i class="fas fa-magic me-2"></i>生成识字小报';
            loadingCard.style.display = 'none';
            form.style.opacity = '1';
            form.style.pointerEvents = 'auto';
        }
    }

    // 更新加载消息
    updateLoadingMessage(message) {
        const loadingCard = document.querySelector('#loadingCard h5');
        if (loadingCard) {
            loadingCard.textContent = message;
        }
    }

    // 显示生成结果
    displayResult(imageUrl, scene, title) {
        const resultCard = document.getElementById('resultCard');
        const resultContainer = document.getElementById('resultContainer');

        // 创建图片元素
        const img = document.createElement('img');
        img.src = imageUrl;
        img.alt = `${title} - ${scene}`;
        img.className = 'img-fluid';

        // 清空并添加内容
        resultContainer.innerHTML = '';
        resultContainer.appendChild(img);

        // 保存当前图片URL供下载使用
        this.currentImageUrl = imageUrl;

        // 显示结果卡片
        resultCard.style.display = 'block';

        // 滚动到结果区域
        resultCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    // 下载图片
    downloadImage() {
        if (!this.currentImageUrl) {
            this.showError('没有可下载的图片');
            return;
        }

        // 创建下载链接
        const link = document.createElement('a');
        link.href = this.currentImageUrl;
        link.download = `识字小报_${new Date().getTime()}.png`;
        link.target = '_blank';

        // 触发下载
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }

    // 重置到生成界面
    resetToGenerate() {
        const resultCard = document.getElementById('resultCard');
        resultCard.style.display = 'none';

        // 清空标题输入
        document.getElementById('title').value = '';

        // 滚动到顶部
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // 添加到历史记录
    addToHistory(imageUrl, scene, title) {
        const historyItem = {
            id: Date.now(),
            imageUrl: imageUrl,
            scene: scene,
            title: title,
            timestamp: new Date().toISOString()
        };

        this.generationHistory.unshift(historyItem);

        // 最多保留10条历史
        if (this.generationHistory.length > 10) {
            this.generationHistory = this.generationHistory.slice(0, 10);
        }

        // 保存到localStorage
        this.saveHistory();

        // 更新显示
        this.displayHistory();
    }

    // 显示历史记录
    displayHistory() {
        const historyContainer = document.getElementById('historyContainer');

        if (this.generationHistory.length === 0) {
            historyContainer.innerHTML = '<p class="text-muted mb-0">暂无生成历史</p>';
            return;
        }

        historyContainer.innerHTML = '';

        this.generationHistory.forEach(item => {
            const historyEl = document.createElement('div');
            historyEl.className = 'history-item d-flex align-items-center gap-3';
            historyEl.innerHTML = `
                <img src="${item.imageUrl}" alt="${item.title}">
                <div class="history-item-content">
                    <div class="history-item-title">${item.title}</div>
                    <div class="history-item-meta">
                        场景：${item.scene} | ${this.formatDate(item.timestamp)}
                    </div>
                </div>
            `;

            // 点击查看历史记录
            historyEl.addEventListener('click', () => {
                this.displayResult(item.imageUrl, item.scene, item.title);
            });

            historyContainer.appendChild(historyEl);
        });
    }

    // 格式化日期
    formatDate(timestamp) {
        const date = new Date(timestamp);
        const now = new Date();
        const diff = now - date;

        if (diff < 60000) {
            return '刚刚';
        } else if (diff < 3600000) {
            return `${Math.floor(diff / 60000)} 分钟前`;
        } else if (diff < 86400000) {
            return `${Math.floor(diff / 3600000)} 小时前`;
        } else {
            return date.toLocaleDateString('zh-CN');
        }
    }

    // 保存历史记录到localStorage
    saveHistory() {
        localStorage.setItem('newspaper_history', JSON.stringify(this.generationHistory));
    }

    // 从localStorage加载历史记录
    loadHistory() {
        const saved = localStorage.getItem('newspaper_history');
        try {
            return saved ? JSON.parse(saved) : [];
        } catch (e) {
            console.error('加载历史记录失败:', e);
            return [];
        }
    }

    // 显示错误消息
    showError(message) {
        // 创建错误提示
        const alert = document.createElement('div');
        alert.className = 'alert alert-danger alert-dismissible fade show position-fixed';
        alert.style.cssText = 'top: 20px; right: 20px; z-index: 9999; max-width: 400px;';
        alert.innerHTML = `
            <i class="fas fa-exclamation-circle me-2"></i>
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        `;

        // 添加到页面
        document.body.appendChild(alert);

        // 3秒后自动消失
        setTimeout(() => {
            if (alert.parentNode) {
                alert.remove();
            }
        }, 5000);
    }
}

// 页面加载完成后初始化应用
document.addEventListener('DOMContentLoaded', () => {
    window.newspaperApp = new NewspaperApp();
});