// 提示词生成器
class PromptGenerator {
    constructor() {
        this.template = `请生成一张儿童识字小报《{{主题/场景}}》，竖版 A4，学习小报版式，适合 5–9 岁孩子 认字与看图识物。

# 一、小报标题区（顶部）

**顶部居中大标题**：《{{标题}}》
* **风格**：十字小报 / 儿童学习报感
* **文本要求**：大字、醒目、卡通手写体、彩色描边
* **装饰**：周围添加与 {{主题/场景}} 相关的贴纸风装饰，颜色鲜艳

# 二、小报主体（中间主画面）

画面中心是一幅 **卡通插画风的「{{主题/场景}}」场景**：
* **整体气氛**：明亮、温暖、积极
* **构图**：物体边界清晰，方便对应文字，不要过于拥挤。

**场景分区与核心内容**
1.  **核心区域 A（主要对象）**：表现 {{主题/场景}} 的核心活动。
2.  **核心区域 B（配套设施）**：展示相关的工具或物品。
3.  **核心区域 C（环境背景）**：体现环境特征（如墙面、指示牌等）。

**主题人物**
* **角色**：1 位可爱卡通人物（职业/身份：与 {{主题/场景}} 匹配）。
* **动作**：正在进行与场景相关的自然互动。

# 三、必画物体与识字清单（Generated Content）

**请务必在画面中清晰绘制以下物体，并为其预留贴标签的位置：**

**1. 核心角色与设施：**
{{核心角色与设施}}

**2. 常见物品/工具：**
{{常见物品/工具}}

**3. 环境与装饰：**
{{环境与装饰}}

*(注意：画面中的物体数量不限于此，但以上列表必须作为重点描绘对象)*

# 四、识字标注规则

对上述清单中的物体，贴上中文识字标签：
* **格式**：两行制（第一行拼音带声调，第二行简体汉字）。
* **样式**：彩色小贴纸风格，白底黑字或深色字，清晰可读。
* **排版**：标签靠近对应的物体，不遮挡主体。

# 五、画风参数
* **风格**：儿童绘本风 + 识字小报风
* **色彩**：高饱和、明快、温暖 (High Saturation, Warm Tone)
* **质量**：8k resolution, high detail, vector illustration style, clean lines.`;
    }

    // 生成完整的提示词
    generatePrompt(scene, title, vocabulary) {
        let prompt = this.template;

        // 替换主题/场景
        prompt = prompt.replace(/{{主题\/场景}}/g, scene);

        // 替换标题
        prompt = prompt.replace(/{{标题}}/g, title);

        // 替换词汇列表
        if (vocabulary && vocabulary.categories) {
            // 替换核心角色与设施
            const coreItems = this.formatCategoryItems(vocabulary.categories['核心角色与设施']);
            prompt = prompt.replace(/{{核心角色与设施}}/, coreItems);

            // 替换常见物品/工具
            const commonItems = this.formatCategoryItems(vocabulary.categories['常见物品/工具']);
            prompt = prompt.replace(/{{常见物品\/工具}}/, commonItems);

            // 替换环境与装饰
            const envItems = this.formatCategoryItems(vocabulary.categories['环境与装饰']);
            prompt = prompt.replace(/{{环境与装饰}}/, envItems);
        } else {
            // 如果没有词汇库，使用默认占位符
            prompt = prompt.replace(/{{核心角色与设施}}/, '请根据场景自动生成');
            prompt = prompt.replace(/{{常见物品\/工具}}/, '请根据场景自动生成');
            prompt = prompt.replace(/{{环境与装饰}}/, '请根据场景自动生成');
        }

        return prompt;
    }

    // 格式化分类词汇
    formatCategoryItems(items) {
        if (!items || items.length === 0) {
            return '无';
        }

        return items.map(item => `${item.pinyin} ${item.word}`).join(', ');
    }

    // 获取提示词预览（只显示主要部分）
    getPromptPreview(scene, title, vocabulary) {
        const fullPrompt = this.generatePrompt(scene, title, vocabulary);

        // 只返回前500个字符作为预览
        const previewLength = 500;
        if (fullPrompt.length <= previewLength) {
            return fullPrompt;
        }

        return fullPrompt.substring(0, previewLength) + '...';
    }

    // 验证提示词是否有效
    validatePrompt(prompt) {
        if (!prompt || prompt.trim().length === 0) {
            return {
                valid: false,
                error: '提示词不能为空'
            };
        }

        if (prompt.length > 10000) {
            return {
                valid: false,
                error: '提示词过长，请控制在10000字符以内'
            };
        }

        // 检查是否包含必要的占位符
        if (!prompt.includes('{{标题}}')) {
            return {
                valid: false,
                error: '提示词模板格式错误：缺少标题占位符'
            };
        }

        return {
            valid: true,
            error: null
        };
    }

    // 获取适合API的参数
    getApiParameters(prompt) {
        return {
            prompt: prompt,
            image_input: [],
            aspect_ratio: "3:4",  // A4竖版比例
            resolution: "2K",      // 2K分辨率
            output_format: "png"   // PNG格式
        };
    }
}

// 创建全局实例
window.promptGenerator = new PromptGenerator();