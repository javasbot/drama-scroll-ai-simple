import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';
import { v4 as uuidv4 } from 'https://esm.sh/uuid';

// 情绪类型
const emotions: string[] = ['exciting', 'surprising', 'heartwarming', 'shocking'];

// 生成抓马故事的函数
async function generateDramaStory() {
  try {
    const emotion = emotions[Math.floor(Math.random() * emotions.length)];
    
    // 实际使用时，这里会调用 OpenAI API
    // 由于是模拟环境，我们返回一个示例故事
    const mockStories: Record<string, string> = {
      exciting: '刚刚在咖啡店遇到了我的偶像！他居然主动过来和我打招呼，还请我喝了一杯咖啡。我们聊了10分钟，他给了我很多鼓励的话，甚至还邀请我去看他的下一场演唱会。今天真是太激动了！',
      surprising: '今天收到了一个神秘包裹，打开一看是我去年丢失的钱包！里面的现金和证件都完好无损，还有一张纸条写着："找到它的时候觉得你一定很着急，希望能物归原主。" 这个世界还是有很多好人的。',
      heartwarming: '下班回家的路上，看到一个小男孩在路边哭，原来他和妈妈走散了。我陪他等了半小时，终于看到他妈妈焦急地找来。母子重逢的那一刻，小男孩扑进妈妈怀里，妈妈感激地握住我的手，那一刻我的心里特别温暖。',
      shocking: '今天在超市购物时，突然听到有人喊"抓小偷！" 我转头一看，一个男人正拿着偷来的东西往外跑。我毫不犹豫地追了上去，没想到居然追上了他，还把东西夺了回来。周围的人都为我鼓掌，我自己都不敢相信我能做到。'
    };
    
    // 模拟 API 调用延迟
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const story = {
      id: uuidv4(),
      content: mockStories[emotion],
      emotion: emotion,
      likes: 0,
      timestamp: Date.now()
    };
    
    // 向 Pinecone 中添加故事向量（模拟）
    // await addStoryToPinecone(story);
    
    // 发送邮件通知（可选）
    // await sendStoryNotification(story);
    
    return story;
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

// 处理 SSE 请求
async function handleSSERequest(req: Request) {
  const encoder = new TextEncoder();
  
  return new Response(
    new ReadableStream({
      start(controller) {
        // 每 5 秒推送一个新故事
        const intervalId = setInterval(async () => {
          try {
            const story = await generateDramaStory();
            controller.enqueue(encoder.encode(`data: ${JSON.stringify(story)}

`));
          } catch (error) {
            console.error('Error in SSE stream:', error);
          }
        }, 5000);

        // 清理函数
        return () => {
          clearInterval(intervalId);
          controller.close();
        };
      }
    }),
    {
      headers: {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive',
        'Access-Control-Allow-Origin': '*'
      }
    }
  );
}

// 处理搜索请求
async function handleSearchRequest(req: Request) {
  try {
    const body = await req.json();
    const { query } = body;
    
    // 模拟搜索结果
    const mockResults = [
      {
        id: uuidv4(),
        score: 0.95,
        content: '刚刚在咖啡店遇到了我的偶像！他居然主动过来和我打招呼，还请我喝了一杯咖啡。我们聊了10分钟，他给了我很多鼓励的话，甚至还邀请我去看他的下一场演唱会。今天真是太激动了！',
        emotion: 'exciting',
        timestamp: Date.now()
      },
      {
        id: uuidv4(),
        score: 0.85,
        content: '今天收到了一个神秘包裹，打开一看是我去年丢失的钱包！里面的现金和证件都完好无损，还有一张纸条写着："找到它的时候觉得你一定很着急，希望能物归原主。" 这个世界还是有很多好人的。',
        emotion: 'surprising',
        timestamp: Date.now() - 3600000
      }
    ];
    
    return new Response(JSON.stringify({
      success: true,
      results: mockResults
    }), {
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*'
      }
    });
  } catch (error) {
    console.error('Error searching stories:', error);
    return new Response(JSON.stringify({ success: false, error: error.message }), {
      status: 500,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*'
      }
    });
  }
}

// 处理健康检查请求
function handleHealthRequest() {
  return new Response(JSON.stringify({ status: 'ok' }), {
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*'
    }
  });
}

// 处理 CORS 预检请求
function handleOptionsRequest() {
  return new Response(null, {
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization'
    }
  });
}

// 主请求处理函数
async function handler(req: Request) {
  const url = new URL(req.url);
  const path = url.pathname;
  const method = req.method;
  
  // 处理 CORS 预检请求
  if (method === 'OPTIONS') {
    return handleOptionsRequest();
  }
  
  // 处理不同的端点
  if (path === '/api/drama/stream' && method === 'GET') {
    return handleSSERequest(req);
  } else if (path === '/api/drama/search' && method === 'POST') {
    return handleSearchRequest(req);
  } else if (path === '/health' && method === 'GET') {
    return handleHealthRequest();
  } else {
    return new Response('Not Found', {
      status: 404,
      headers: {
        'Access-Control-Allow-Origin': '*'
      }
    });
  }
}

// 启动服务器
serve(handler);