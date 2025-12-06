// 词汇库加载器
class VocabularyLoader {
    constructor() {
        this.vocabularies = {};
        this.loaded = false;
    }

    // 加载所有词汇库
    async loadAll() {
        try {
            // 直接使用内嵌的词汇数据，避免CORS问题
            this.vocabularies = this.getEmbeddedVocabulary();
            this.loaded = true;
            console.log('所有词汇库加载完成');
            return true;
        } catch (error) {
            console.error('加载词汇库失败:', error);
            return false;
        }
    }

    // 内嵌的词汇数据
    getEmbeddedVocabulary() {
        return {
            supermart: {
                "scene": "超市",
                "scene_en": "supermarket",
                "categories": {
                    "核心角色与设施": [
                        {"word": "收银员", "pinyin": "shōu yín yuán"},
                        {"word": "货架", "pinyin": "huò jià"},
                        {"word": "购物车", "pinyin": "gòu wù chē"},
                        {"word": "收银台", "pinyin": "shōu yín tái"},
                        {"word": "入口", "pinyin": "rù kǒu"}
                    ],
                    "常见物品/工具": [
                        {"word": "苹果", "pinyin": "píng guǒ"},
                        {"word": "牛奶", "pinyin": "niú nǎi"},
                        {"word": "面包", "pinyin": "miàn bāo"},
                        {"word": "香蕉", "pinyin": "xiāng jiāo"},
                        {"word": "鸡蛋", "pinyin": "jī dàn"},
                        {"word": "米饭", "pinyin": "mǐ fàn"},
                        {"word": "饼干", "pinyin": "bǐng gān"},
                        {"word": "橙汁", "pinyin": "chéng zhī"}
                    ],
                    "环境与装饰": [
                        {"word": "出口", "pinyin": "chū kǒu"},
                        {"word": "灯", "pinyin": "dēng"},
                        {"word": "墙", "pinyin": "qiáng"},
                        {"word": "价签", "pinyin": "jià qiān"},
                        {"word": "地板", "pinyin": "dì bǎn"}
                    ]
                }
            },
            hospital: {
                "scene": "医院",
                "scene_en": "hospital",
                "categories": {
                    "核心角色与设施": [
                        {"word": "医生", "pinyin": "yī shēng"},
                        {"word": "护士", "pinyin": "hù shi"},
                        {"word": "病床", "pinyin": "bìng chuáng"},
                        {"word": "手术室", "pinyin": "shǒu shù shì"},
                        {"word": "挂号处", "pinyin": "guà hào chù"}
                    ],
                    "常见物品/工具": [
                        {"word": "听诊器", "pinyin": "tīng zhěn qì"},
                        {"word": "体温计", "pinyin": "tǐ wēn jì"},
                        {"word": "针筒", "pinyin": "zhēn tǒng"},
                        {"word": "药片", "pinyin": "yào piàn"},
                        {"word": "绷带", "pinyin": "bēng dài"},
                        {"word": "口罩", "pinyin": "kǒu zhào"},
                        {"word": "血压计", "pinyin": "xuè yā jì"},
                        {"word": "病历卡", "pinyin": "bìng lì kǎ"}
                    ],
                    "环境与装饰": [
                        {"word": "病房", "pinyin": "bìng fáng"},
                        {"word": "走廊", "pinyin": "zǒu láng"},
                        {"word": "窗户", "pinyin": "chuāng hu"},
                        {"word": "指示牌", "pinyin": "zhǐ shì pái"},
                        {"word": "候诊区", "pinyin": "hòu zhěn qū"}
                    ]
                }
            },
            park: {
                "scene": "公园",
                "scene_en": "park",
                "categories": {
                    "核心角色与设施": [
                        {"word": "长椅", "pinyin": "cháng yǐ"},
                        {"word": "滑梯", "pinyin": "huá tī"},
                        {"word": "秋千", "pinyin": "qiū qiān"},
                        {"word": "喷泉", "pinyin": "pēn quán"},
                        {"word": "凉亭", "pinyin": "liáng tíng"}
                    ],
                    "常见物品/工具": [
                        {"word": "花朵", "pinyin": "huā duǒ"},
                        {"word": "小草", "pinyin": "xiǎo cǎo"},
                        {"word": "蝴蝶", "pinyin": "hú dié"},
                        {"word": "小鸟", "pinyin": "xiǎo niǎo"},
                        {"word": "气球", "pinyin": "qì qiú"},
                        {"word": "风筝", "pinyin": "fēng zhēng"},
                        {"word": "皮球", "pinyin": "pí qiú"},
                        {"word": "书本", "pinyin": "shū běn"}
                    ],
                    "环境与装饰": [
                        {"word": "小路", "pinyin": "xiǎo lù"},
                        {"word": "池塘", "pinyin": "chí táng"},
                        {"word": "假山", "pinyin": "jiǎ shān"},
                        {"word": "路灯", "pinyin": "lù dēng"},
                        {"word": "垃圾桶", "pinyin": "lā jī tǒng"}
                    ]
                }
            },
            school: {
                "scene": "学校",
                "scene_en": "school",
                "categories": {
                    "核心角色与设施": [
                        {"word": "老师", "pinyin": "lǎo shī"},
                        {"word": "黑板", "pinyin": "hēi bǎn"},
                        {"word": "课桌", "pinyin": "kè zhuō"},
                        {"word": "讲台", "pinyin": "jiǎng tái"},
                        {"word": "操场", "pinyin": "cāo chǎng"}
                    ],
                    "常见物品/工具": [
                        {"word": "书包", "pinyin": "shū bāo"},
                        {"word": "铅笔", "pinyin": "qiān bǐ"},
                        {"word": "橡皮", "pinyin": "xiàng pí"},
                        {"word": "书本", "pinyin": "shū běn"},
                        {"word": "尺子", "pinyin": "chǐ zi"},
                        {"word": "地球仪", "pinyin": "dì qiú yí"},
                        {"word": "粉笔", "pinyin": "fěn bǐ"},
                        {"word": "文具盒", "pinyin": "wén jù hé"}
                    ],
                    "环境与装饰": [
                        {"word": "教室", "pinyin": "jiào shì"},
                        {"word": "走廊", "pinyin": "zǒu láng"},
                        {"word": "图书馆", "pinyin": "tú shū guǎn"},
                        {"word": "校门", "pinyin": "xiào mén"},
                        {"word": "宣传栏", "pinyin": "xuān chuán lán"}
                    ]
                }
            },
            zoo: {
                "scene": "动物园",
                "scene_en": "zoo",
                "categories": {
                    "核心角色与设施": [
                        {"word": "笼子", "pinyin": "lóng zi"},
                        {"word": "围栏", "pinyin": "wéi lán"},
                        {"word": "导游牌", "pinyin": "dǎo yóu pái"},
                        {"word": "喂食区", "pinyin": "wèi shí qū"},
                        {"word": "售票处", "pinyin": "shòu piào chù"}
                    ],
                    "常见物品/工具": [
                        {"word": "猴子", "pinyin": "hóu zi"},
                        {"word": "大象", "pinyin": "dà xiàng"},
                        {"word": "老虎", "pinyin": "lǎo hǔ"},
                        {"word": "熊猫", "pinyin": "xióng māo"},
                        {"word": "长颈鹿", "pinyin": "cháng jǐng lù"},
                        {"word": "企鹅", "pinyin": "qǐ é"},
                        {"word": "香蕉", "pinyin": "xiāng jiāo"},
                        {"word": "竹子", "pinyin": "zhú zi"}
                    ],
                    "环境与装饰": [
                        {"word": "假山", "pinyin": "jiǎ shān"},
                        {"word": "水池", "pinyin": "shuǐ chí"},
                        {"word": "草坪", "pinyin": "cǎo píng"},
                        {"word": "小路", "pinyin": "xiǎo lù"},
                        {"word": "休息区", "pinyin": "xiū xī qū"}
                    ]
                }
            },
            custom: {
                "scene": "自定义",
                "scene_en": "custom",
                "categories": {
                    "核心角色与设施": [
                        {"word": "主人公", "pinyin": "zhǔ rén gōng"},
                        {"word": "建筑", "pinyin": "jiàn zhù"},
                        {"word": "设施", "pinyin": "shè shī"},
                        {"word": "场所", "pinyin": "chǎng suǒ"},
                        {"word": "区域", "pinyin": "qū yù"}
                    ],
                    "常见物品/工具": [
                        {"word": "物品", "pinyin": "wù pǐn"},
                        {"word": "工具", "pinyin": "gōng jù"},
                        {"word": "设备", "pinyin": "shè bèi"},
                        {"word": "材料", "pinyin": "cái liào"},
                        {"word": "产品", "pinyin": "chǎn pǐn"},
                        {"word": "玩具", "pinyin": "wán jù"},
                        {"word": "食品", "pinyin": "shí pǐn"},
                        {"word": "装饰", "pinyin": "zhuāng shì"}
                    ],
                    "环境与装饰": [
                        {"word": "环境", "pinyin": "huán jìng"},
                        {"word": "背景", "pinyin": "bèi jǐng"},
                        {"word": "装饰", "pinyin": "zhuāng shì"},
                        {"word": "标识", "pinyin": "biāo shí"},
                        {"word": "元素", "pinyin": "yuán sù"}
                    ]
                }
            }
        };
    }

    // 获取指定场景的词汇
    getVocabulary(scene) {
        if (!this.loaded) {
            console.warn('词汇库尚未加载');
            return null;
        }

        // 尝试英文匹配
        let vocab = this.vocabularies[scene.toLowerCase()];

        // 如果英文没找到，尝试中文匹配
        if (!vocab) {
            for (let key in this.vocabularies) {
                if (this.vocabularies[key].scene === scene) {
                    vocab = this.vocabularies[key];
                    break;
                }
            }
        }

        // 如果还没找到，使用自定义词汇库
        if (!vocab) {
            vocab = this.vocabularies['custom'];
        }

        return vocab;
    }

    // 获取所有可用场景
    getAvailableScenes() {
        if (!this.loaded) {
            return [];
        }

        return Object.keys(this.vocabularies).map(key => ({
            key: key,
            name: this.vocabularies[key].scene,
            nameEn: this.vocabularies[key].scene_en
        }));
    }

    // 格式化词汇为提示词格式
    formatVocabularyForPrompt(vocabulary) {
        if (!vocabulary) return '';

        const categories = vocabulary.categories;
        let formattedText = '';

        // 格式化核心角色与设施
        if (categories['核心角色与设施']) {
            const items = categories['核心角色与设施']
                .map(item => `${item.pinyin} ${item.word}`)
                .join(', ');
            formattedText += `{{核心角色与设施: ${items}}}\n`;
        }

        // 格式化常见物品/工具
        if (categories['常见物品/工具']) {
            const items = categories['常见物品/工具']
                .map(item => `${item.pinyin} ${item.word}`)
                .join(', ');
            formattedText += `{{常见物品/工具: ${items}}}\n`;
        }

        // 格式化环境与装饰
        if (categories['环境与装饰']) {
            const items = categories['环境与装饰']
                .map(item => `${item.pinyin} ${item.word}`)
                .join(', ');
            formattedText += `{{环境与装饰: ${items}}}\n`;
        }

        return formattedText;
    }

    // 获取平铺格式的词汇列表
    getFlatVocabularyList(vocabulary) {
        if (!vocabulary) return [];

        const allWords = [];

        for (let category in vocabulary.categories) {
            vocabulary.categories[category].forEach(item => {
                allWords.push({
                    word: item.word,
                    pinyin: item.pinyin,
                    category: category
                });
            });
        }

        return allWords;
    }
}

// 创建全局实例
window.vocabularyLoader = new VocabularyLoader();