package com.example.demo.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.stereotype.Service;

import java.util.concurrent.TimeUnit;

@Service
public class RedisService {
    
    @Autowired
    private RedisTemplate<String, String> redisTemplate;
    
    private static final long DEBOUNCE_TIME = 1000; // 1 second
    
    /**
     * 检查是否可以进行点赞操作（防抖）
     * @param postId 帖子ID
     * @param userId 用户ID（这里简化处理，实际应该从认证中获取）
     * @return 是否可以点赞
     */
    public boolean canLike(String postId, String userId) {
        String key = "like:" + postId + ":" + userId;
        Boolean exists = redisTemplate.hasKey(key);
        if (exists != null && exists) {
            return false;
        }
        // 设置防抖时间
        redisTemplate.opsForValue().set(key, "1", DEBOUNCE_TIME, TimeUnit.MILLISECONDS);
        return true;
    }
    
    /**
     * 增加帖子的点赞数（使用 Redis 进行计数）
     * @param postId 帖子ID
     * @return 最新的点赞数
     */
    public long incrementLikeCount(String postId) {
        String key = "post:likes:" + postId;
        return redisTemplate.opsForValue().increment(key);
    }
    
    /**
     * 获取帖子的点赞数
     * @param postId 帖子ID
     * @return 点赞数
     */
    public long getLikeCount(String postId) {
        String key = "post:likes:" + postId;
        String value = redisTemplate.opsForValue().get(key);
        return value != null ? Long.parseLong(value) : 0;
    }
}
