const express = require('express');
const cors = require('cors');
const { OpenAI } = require('openai');
const { v4: uuidv4 } = require('uuid');

const app = express();
const port = 3001;

// 配置 CORS
app.use(cors({
  origin: '*', // 线上部署时应该设置为具体的前端域名
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());

// 模拟 OpenAI 客户端（实际使用时需要配置 API 密钥）
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || 'sk-dummy-key', // 实际使用时替换为真实的 API 密钥
});

// 情绪类型
const emotions = ['exciting', 'surprising', 'heartwarming', 'shocking'];

// 生成抓马故事的函数
async function generateDramaStory() {
  try {
    const emotion = emotions[Math.floor(Math.random() * emotions.length)];
    
    const prompt = `生成一个简短的抓马故事，带有强烈的${emotion}情绪。故事要生动有趣，适合社交媒体分享。长度控制在100-150字之间。`;
    
    // 实际使用时，这里会调用 OpenAI API
    // 由于是模拟环境，我们返回一个示例故事
    const mockStories = {
      exciting: '刚刚在咖啡店遇到了我的偶像！他居然主动过来和我打招呼，还请我喝了一杯咖啡。我们聊了10分钟，他给了我很多鼓励的话，甚至还邀请我去看他的下一场演唱会。今天真是太激动了！',
      surprising: '今天收到了一个神秘包裹，打开一看是我去年丢失的钱包！里面的现金和证件都完好无损，还有一张纸条写着："找到它的时候觉得你一定很着急，希望能物归原主。" 这个世界还是有很多好人的。',
      heartwarming: '下班回家的路上，看到一个小男孩在路边哭，原来他和妈妈走散了。我陪他等了半小时，终于看到他妈妈焦急地找来。母子重逢的那一刻，小男孩扑进妈妈怀里，妈妈感激地握住我的手，那一刻我的心里特别温暖。',
      shocking: '今天在超市购物时，突然听到有人喊"抓小偷！" 我转头一看，一个男人正拿着偷来的东西往外跑。我毫不犹豫地追了上去，没想到居然追上了他，还把东西夺了回来。周围的人都为我鼓掌，我自己都不敢相信我能做到。'
    };
    
    // 模拟 API 调用延迟
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    return {
      id: uuidv4(),
      content: mockStories[emotion],
      emotion: emotion,
      likes: 0,
      timestamp: Date.now()
    };
  } catch (error) {
    console.error('Error generating drama story:', error);
    // 生成失败时返回默认故事
    return {
      id: uuidv4(),
      content: '今天发生了一件特别的事情，让我感触很深。生活中总是充满了意外和惊喜，我们要珍惜每一个瞬间。',
      emotion: 'heartwarming',
      likes: 0,
      timestamp: Date.now()
    };
  }
}

// SSE 端点，用于实时推送抓马故事
app.get('/api/drama/stream', (req, res) => {
  // 设置 SSE 响应头
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');
  res.setHeader('Access-Control-Allow-Origin', '*');

  // 每 5 秒推送一个新故事
  const intervalId = setInterval(async () => {
    try {
      const story = await generateDramaStory();
      res.write(`data: ${JSON.stringify(story)}

`);
    } catch (error) {
      console.error('Error in SSE stream:', error);
    }
  }, 5000);

  // 客户端断开连接时清理
  req.on('close', () => {
    clearInterval(intervalId);
    res.end();
  });
});

// 健康检查端点
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

// 启动服务器
app.listen(port, () => {
  console.log(`Node.js backend server running on port ${port}`);
});
