// ============ AI工具数据 ============
const tools = [
    // ── AI写作 ──
    { name: 'ChatGPT', desc: 'OpenAI 出品的全能AI助手，写作、编程、分析无所不能', icon: '💬', category: 'text', url: 'https://chatgpt.com', tags: ['热门', '付费'], hot: true },
    { name: 'Claude', desc: 'Anthropic 出品，擅长长文写作与深度分析，中文能力强', icon: '🧠', category: 'text', url: 'https://claude.ai', tags: ['热门', '付费'], hot: true },
    { name: 'Notion AI', desc: 'Notion内置AI，自动写周报、会议纪要、项目文档', icon: '📝', category: 'text', url: 'https://notion.so', tags: ['付费'] },
    { name: 'DeepSeek', desc: '国产开源大模型，1M超长上下文，免费好用性价比极高', icon: '🔍', category: 'text', url: 'https://chat.deepseek.com', tags: ['免费', '热门'], free: true, hot: true },
    { name: '通义千问', desc: '阿里达摩院出品，中文理解力强，写作翻译一把好手', icon: '☁️', category: 'text', url: 'https://tongyi.aliyun.com', tags: ['免费'], free: true },
    { name: 'Kimi', desc: '月之暗面出品，超长上下文，论文阅读和资料整理利器', icon: '🌙', category: 'text', url: 'https://kimi.moonshot.cn', tags: ['免费', '热门'], free: true, hot: true },
    { name: '文心一言', desc: '百度大语言模型，中文知识覆盖广', icon: '🎋', category: 'text', url: 'https://yiyan.baidu.com', tags: ['免费'], free: true },
    { name: '豆包', desc: '字节跳动出品，轻量好用，适合日常AI问答', icon: '🫘', category: 'text', url: 'https://www.doubao.com', tags: ['免费'], free: true },
    { name: '智谱清言', desc: '清华系大模型，中英双语能力强，API调用方便', icon: '🏫', category: 'text', url: 'https://chatglm.cn', tags: ['免费'], free: true },
    { name: 'Jasper AI', desc: '专业AI营销文案工具，适合电商和品牌文案', icon: '✍️', category: 'text', url: 'https://jasper.ai', tags: ['付费'] },
    { name: '讯飞星火', desc: '科大讯飞出品，语音识别和AI写作兼顾', icon: '🔥', category: 'text', url: 'https://xinghuo.xfyun.cn', tags: ['免费'], free: true },
    { name: '秘塔写作猫', desc: '专注中文写作辅助，纠错润色写作建议一条龙', icon: '🐱', category: 'text', url: 'https://xiezuocat.com', tags: ['免费'], free: true },

    // ── AI绘画 ──
    { name: '通义万相', desc: '阿里出品AI绘画工具，免费额度够用，中文理解好', icon: '🎨', category: 'image', url: 'https://tongyi.aliyun.com/wanxiang', tags: ['免费', '热门'], free: true, hot: true },
    { name: 'Midjourney', desc: 'AI绘画天花板，画质最好，适合专业创作', icon: '🖼️', category: 'image', url: 'https://midjourney.com', tags: ['热门', '付费'], hot: true },
    { name: 'Stable Diffusion', desc: '开源AI绘画，本地部署自由度高，生态丰富', icon: '🎯', category: 'image', url: 'https://stability.ai', tags: ['免费', '开源'], free: true },
    { name: 'DALL-E 3', desc: 'OpenAI出品，理解力强，与ChatGPT无缝集成', icon: '🪄', category: 'image', url: 'https://openai.com/dall-e-3', tags: ['付费'] },
    { name: 'LiblibAI', desc: '国内版Stable Diffusion，海量模型可直接使用', icon: '📸', category: 'image', url: 'https://www.liblib.ai', tags: ['免费'], free: true },
    { name: '即梦AI', desc: '字节跳动出品，操作简单上手快，适合新手', icon: '💭', category: 'image', url: 'https://jimeng.jianying.com', tags: ['免费'], free: true },
    { name: '文心一格', desc: '百度AI绘画工具，中文提示词友好', icon: '🖌️', category: 'image', url: 'https://yige.baidu.com', tags: ['免费'], free: true },
    { name: 'Leonardo AI', desc: '游戏美术风格AI绘画，适合游戏原画和角色设计', icon: '🎮', category: 'image', url: 'https://leonardo.ai', tags: ['免费'], free: true },
    { name: '可图Kolors', desc: '快手出品，中文支持好，生成速度很快', icon: '⚡', category: 'image', url: 'https://klingai.kuaishou.com', tags: ['免费'], free: true },
    { name: 'Canva AI', desc: 'Canva内置AI绘画，设计小白也能做专业海报', icon: '📐', category: 'image', url: 'https://canva.com', tags: ['免费'], free: true },

    // ── AI视频 ──
    { name: '剪映AI', desc: '字节出品，智能剪辑、自动字幕、一键成片', icon: '✂️', category: 'video', url: 'https://www.capcut.cn', tags: ['免费', '热门'], free: true, hot: true },
    { name: 'Sora', desc: 'OpenAI视频生成，文字直接生成高质量视频', icon: '🎬', category: 'video', url: 'https://sora.com', tags: ['热门', '付费'], hot: true },
    { name: 'Runway', desc: '专业AI视频编辑，动态追踪、绿幕、风格迁移', icon: '🎥', category: 'video', url: 'https://runwayml.com', tags: ['付费'] },
    { name: 'HeyGen', desc: 'AI数字人口播视频，一键生成逼真虚拟主播', icon: '🤖', category: 'video', url: 'https://heygen.com', tags: ['热门', '付费'], hot: true },
    { name: 'Pika', desc: 'AI视频生成新秀，操作简单效果惊艳', icon: '🐰', category: 'video', url: 'https://pika.art', tags: ['免费'] },
    { name: '可灵AI', desc: '快手出品AI视频工具，创意短视频AI化', icon: '🎞️', category: 'video', url: 'https://klingai.kuaishou.com', tags: ['免费'], free: true },
    { name: 'Descript', desc: 'AI视频剪辑+播客编辑，像编辑文档一样剪视频', icon: '📺', category: 'video', url: 'https://descript.com', tags: ['付费'] },
    { name: 'Synthesia', desc: 'AI虚拟人视频生成，适合企业培训和多语言视频', icon: '👤', category: 'video', url: 'https://synthesia.io', tags: ['付费'] },

    // ── AI办公 ──
    { name: '飞书智能伙伴', desc: '飞书内置AI，自动做会议纪要、智能日历管理', icon: '🧩', category: 'office', url: 'https://www.feishu.cn', tags: ['免费'], free: true },
    { name: '钉钉AI', desc: '钉钉内置AI助手，考勤审批自动处理', icon: '📌', category: 'office', url: 'https://www.dingtalk.com', tags: ['免费'], free: true },
    { name: 'Gamma', desc: 'AI自动生成PPT，输入主题一键产出精美演示文稿', icon: '📊', category: 'office', url: 'https://gamma.app', tags: ['免费', '热门'], free: true, hot: true },
    { name: 'Beautiful.ai', desc: '智能PPT设计，自动排版媲美设计师水平', icon: '✨', category: 'office', url: 'https://beautiful.ai', tags: ['付费'] },
    { name: 'Tome', desc: 'AI生成演示文稿和故事板，适合演讲和提案', icon: '📖', category: 'office', url: 'https://tome.app', tags: ['免费'], free: true },
    { name: 'Otter.ai', desc: 'AI会议录音转录+自动生成会议纪要', icon: '🎧', category: 'office', url: 'https://otter.ai', tags: ['免费'], free: true },
    { name: 'Mem AI', desc: 'AI笔记工具，自动整理知识库和搜索关联内容', icon: '🗂️', category: 'office', url: 'https://mem.ai', tags: ['付费'] },
    { name: 'WPS AI', desc: '金山办公AI，Word/Excel/PPT全系AI加持', icon: '📄', category: 'office', url: 'https://www.wps.cn', tags: ['免费'], free: true },

    // ── AI编程 ──
    { name: 'GitHub Copilot', desc: 'GitHub出品，代码自动补全和AI编程辅助', icon: '👨‍💻', category: 'code', url: 'https://github.com/features/copilot', tags: ['热门', '付费'], hot: true },
    { name: 'Cursor', desc: 'AI原生代码编辑器，对话式编程，效率翻倍', icon: '🖱️', category: 'code', url: 'https://cursor.sh', tags: ['热门', '免费', '付费'], free: true, hot: true },
    { name: 'Windsurf', desc: 'Codeium出品AI IDE，与Cursor竞争，免费额度高', icon: '🌊', category: 'code', url: 'https://codeium.com/windsurf', tags: ['热门', '免费'], free: true, hot: true },
    { name: '通义灵码', desc: '阿里通义代码助手，中文编程场景友好', icon: '☁️', category: 'code', url: 'https://tongyi.aliyun.com/lingma', tags: ['免费'], free: true },
    { name: 'Trae', desc: '字节跳动AI编程助手，适合前端和移动端开发', icon: '🔨', category: 'code', url: 'https://www.trae.ai', tags: ['免费'], free: true },
    { name: 'Bolt.new', desc: '浏览器内AI编程+部署，一句话创建Web应用', icon: '⚡', category: 'code', url: 'https://bolt.new', tags: ['热门', '免费'], free: true, hot: true },
    { name: 'Replit Agent', desc: '在线IDE内置AI Agent，自动理解需求并编码', icon: '🔄', category: 'code', url: 'https://replit.com', tags: ['免费', '付费'] },
    { name: 'v0.dev', desc: 'Vercel出品，AI生成前端UI组件和页面', icon: '🎨', category: 'code', url: 'https://v0.dev', tags: ['热门', '免费'], free: true, hot: true },

    // ── AI语音 ──
    { name: 'ElevenLabs', desc: '顶级AI语音合成，克隆人声、多语言配音', icon: '🗣️', category: 'voice', url: 'https://elevenlabs.io', tags: ['热门', '付费'], hot: true },
    { name: '讯飞配音', desc: '科大讯飞出品，中文语音合成效果最好', icon: '🎙️', category: 'voice', url: 'https://peiyin.xunfei.cn', tags: ['免费', '付费'] },
    { name: '剪映配音', desc: '剪映内置AI配音，多种人声可选，制作视频必备', icon: '🎤', category: 'voice', url: 'https://www.capcut.cn', tags: ['免费'], free: true },
    { name: 'Fish Audio', desc: '开源AI语音合成，支持声音克隆，效果惊艳', icon: '🐟', category: 'voice', url: 'https://fish.audio', tags: ['免费'], free: true },
    { name: 'Murf AI', desc: '专业AI配音，适合商业视频和培训课件', icon: '📣', category: 'voice', url: 'https://murf.ai', tags: ['付费'] },
    { name: '讯飞听见', desc: 'AI语音转文字，会议记录和采访转录利器', icon: '👂', category: 'voice', url: 'https://www.iflyrec.com', tags: ['免费', '付费'] },

    // ── AI智能体 ──
    { name: 'Coze', desc: '字节跳动AI智能体平台，零代码搭建AI机器人', icon: '🤖', category: 'agent', url: 'https://www.coze.com', tags: ['热门', '免费'], free: true, hot: true },
    { name: 'Dify', desc: '开源AI应用开发平台，搭建企业级AI工作流', icon: '⚙️', category: 'agent', url: 'https://dify.ai', tags: ['热门', '免费', '开源'], free: true, hot: true },
    { name: 'GPTs', desc: 'ChatGPT自定义GPT，创建专属AI助手', icon: '🧩', category: 'agent', url: 'https://chatgpt.com/gpts', tags: ['付费'] },
    { name: '扣子', desc: 'Coze国内版，无需科学上网即可搭建AI Bot', icon: '🔩', category: 'agent', url: 'https://www.coze.cn', tags: ['免费'], free: true },
    { name: '百度千帆', desc: '百度AI应用开发平台，一站式模型调用和部署', icon: '⛵', category: 'agent', url: 'https://qianfan.baidubce.com', tags: ['免费'], free: true },
    { name: '阿里百炼', desc: '阿里大模型平台，模型丰富API调用方便', icon: '🏗️', category: 'agent', url: 'https://bailian.aliyun.com', tags: ['免费'], free: true },
    { name: 'AutoGPT', desc: '自主AI Agent，给定目标自动拆解和执行任务', icon: '🚀', category: 'agent', url: 'https://agpt.co', tags: ['开源', '免费'], free: true },
    { name: 'Flowise', desc: '开源低代码AI工作流构建器，可视化搭建', icon: '📐', category: 'agent', url: 'https://flowiseai.com', tags: ['开源', '免费'], free: true },

    // ── AI聊天 ──
    { name: 'Character.AI', desc: '角色扮演AI聊天，可以和虚拟角色深度对话', icon: '🎭', category: 'chat', url: 'https://character.ai', tags: ['热门', '免费'], free: true, hot: true },
    { name: 'Gemini', desc: 'Google多模态AI模型，搜索能力一骑绝尘', icon: '🌐', category: 'chat', url: 'https://gemini.google.com', tags: ['免费', '热门'], free: true, hot: true },
    { name: 'Perplexity', desc: 'AI搜索引擎，联网查找+AI总结一步到位', icon: '🔎', category: 'chat', url: 'https://perplexity.ai', tags: ['热门', '免费'], free: true, hot: true },
    { name: 'Poe', desc: '聚合多个AI模型，一个平台用遍主流大模型', icon: '🏠', category: 'chat', url: 'https://poe.com', tags: ['免费'], free: true },
    { name: 'Grok', desc: 'xAI出品，马斯克家的AI，风格独树一帜', icon: '🤖', category: 'chat', url: 'https://x.ai', tags: ['付费'] },

    // ── AI设计 ──
    { name: 'Figma AI', desc: 'Figma内置AI，设计稿生成原型图自动布局', icon: '🎨', category: 'design', url: 'https://figma.com', tags: ['免费', '热门'], free: true, hot: true },
    { name: '即时设计AI', desc: '国产在线设计工具内置AI，替代Figma', icon: '🖼️', category: 'design', url: 'https://js.design', tags: ['免费'], free: true },
    { name: '稿定AI', desc: '新媒体配图AI工具，适合自媒体运营', icon: '📱', category: 'design', url: 'https://www.gaoding.com', tags: ['免费'], free: true },
    { name: 'MasterGo AI', desc: '蓝湖出品在线设计AI，界面设计利器', icon: '🎯', category: 'design', url: 'https://mastergo.com', tags: ['免费'], free: true },
    { name: '墨刀AI', desc: '万兴科技出品，AI原型设计和产品文档', icon: '🗺️', category: 'design', url: 'https://modao.cc', tags: ['免费'], free: true },
    { name: 'Uizard', desc: 'AI产品原型设计，手绘草图直接转数字化设计稿', icon: '✏️', category: 'design', url: 'https://uizard.io', tags: ['免费'], free: true },

    // ── AI数据 ──
    { name: 'ChatExcel', desc: '北大出品，用自然语言对话操作Excel表格', icon: '📊', category: 'data', url: 'https://chatexcel.com', tags: ['免费'], free: true },
    { name: 'Julius AI', desc: 'AI数据分析师，上传数据自动分析和可视化', icon: '📈', category: 'data', url: 'https://julius.ai', tags: ['免费'], free: true },
    { name: '通义数据', desc: '阿里云AI数据平台，数据分析和机器学习建模', icon: '☁️', category: 'data', url: 'https://data.aliyun.com', tags: ['付费'] },
    { name: 'Tableau AI', desc: 'Tableau内置AI，智能数据可视化和洞察', icon: '📉', category: 'data', url: 'https://tableau.com', tags: ['付费'] },

    // ── AI教育 ──
    { name: '学而思AI', desc: '学而思AI辅导，K12学科智能答疑和练习', icon: '📚', category: 'education', url: 'https://www.xueersi.com', tags: ['付费'] },
    { name: '作业帮AI', desc: '作业帮AI解题，拍照搜题和智能讲解', icon: '📖', category: 'education', url: 'https://www.zybang.com', tags: ['免费'], free: true },
    { name: 'Duolingo Max', desc: '多邻国AI增强版，沉浸式语言学习体验', icon: '🦉', category: 'education', url: 'https://duolingo.com', tags: ['免费', '付费'] },
    { name: '网易有道AI', desc: '有道AI翻译和学习工具，英语学习利器', icon: '📝', category: 'education', url: 'https://ai.youdao.com', tags: ['免费'], free: true },
    { name: 'Khan Academy AI', desc: '可汗学院AI导师，个性化数学和科学辅导', icon: '🏫', category: 'education', url: 'https://khanacademy.org', tags: ['免费'], free: true },
];

// ============ 状态 ============
let currentCategory = 'all';

// ============ 初始化 ============
function renderTools(filteredTools) {
    const grid = document.getElementById('toolGrid');
    const noResults = document.getElementById('noResults');
    const data = filteredTools || tools;

    if (data.length === 0) {
        grid.innerHTML = '';
        noResults.style.display = 'block';
        return;
    }
    noResults.style.display = 'none';

    grid.innerHTML = data.map(t => {
        const tagHTML = t.tags.map(tag => {
            let cls = 'tag';
            if (tag === '免费') cls += ' free';
            if (tag === '热门') cls += ' hot';
            return `<span class="${cls}">${tag}</span>`;
        }).join('');
        return `
            <div class="tool-card" onclick="window.open('${t.url}', '_blank')" title="点击访问 ${t.name}">
                <div class="tool-card-header">
                    <div class="tool-icon">${t.icon}</div>
                    <div class="tool-name">${t.name}</div>
                </div>
                <div class="tool-desc">${t.desc}</div>
                <div class="tool-footer">
                    <div class="tool-tags">${tagHTML}</div>
                    <span class="tool-link">访问 →</span>
                </div>
            </div>
        `;
    }).join('');
}

function selectCategory(cat, btn) {
    currentCategory = cat;
    document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const sectionTitle = document.getElementById('sectionTitle');
    if (cat === 'all') sectionTitle.textContent = '全部工具';
    else if (cat === 'free') sectionTitle.textContent = '免费工具';
    else sectionTitle.textContent = btn.textContent.trim();

    document.getElementById('searchInput').value = '';
    const filtered = cat === 'all' ? tools : cat === 'free' ? tools.filter(t => t.free) : tools.filter(t => t.category === cat);
    renderTools(filtered);
}

function filterTools() {
    const q = document.getElementById('searchInput').value.toLowerCase().trim();
    if (!q) {
        if (currentCategory === 'all') renderTools(tools);
        else if (currentCategory === 'free') renderTools(tools.filter(t => t.free));
        else renderTools(tools.filter(t => t.category === currentCategory));
        return;
    }
    let filtered = currentCategory === 'all' ? tools :
        currentCategory === 'free' ? tools.filter(t => t.free) :
        tools.filter(t => t.category === currentCategory);

    filtered = filtered.filter(t =>
        t.name.toLowerCase().includes(q) ||
        t.desc.toLowerCase().includes(q) ||
        t.tags.some(tag => tag.toLowerCase().includes(q))
    );
    renderTools(filtered);
    document.getElementById('sectionTitle').textContent = `搜索"${q}"`;
}

function handleSubmit(e) {
    e.preventDefault();
    alert('感谢提交！我们会尽快审核。');
    e.target.reset();
}

function scrollToSubmit() {
    document.getElementById('submit').scrollIntoView({ behavior: 'smooth' });
}

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Back to top button visibility
window.addEventListener('scroll', () => {
    const btn = document.querySelector('.back-to-top');
    if (window.scrollY > 400) btn.classList.add('visible');
    else btn.classList.remove('visible');
});

// ============ 初始渲染 ============
renderTools(tools);
