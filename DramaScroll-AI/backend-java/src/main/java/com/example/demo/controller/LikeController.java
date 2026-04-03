package com.example.demo.controller;

import com.example.demo.entity.Post;
import com.example.demo.repository.PostRepository;
import com.example.demo.service.RedisService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.scheduling.annotation.Async;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/likes")
public class LikeController {
    
    @Autowired
    private RedisService redisService;
    
    @Autowired
    private PostRepository postRepository;
    
    @PostMapping
    public ResponseEntity<?> likePost(@RequestBody Map<String, String> request) {
        String postId = request.get("postId");
        if (postId == null) {
            return ResponseEntity.badRequest().body("Post ID is required");
        }
        
        // 简化处理，使用固定的用户ID
        String userId = "user123";
        
        // 检查是否可以点赞（防抖）
        if (!redisService.canLike(postId, userId)) {
            return ResponseEntity.status(HttpStatus.TOO_MANY_REQUESTS).body("Please wait before liking again");
        }
        
        // 增加 Redis 中的点赞数
        long likeCount = redisService.incrementLikeCount(postId);
        
        // 异步更新数据库
        updatePostLikesAsync(postId, likeCount);
        
        return ResponseEntity.ok().body(Map.of("success", true, "likes", likeCount));
    }
    
    @Async
    void updatePostLikesAsync(String postId, long likeCount) {
        try {
            Optional<Post> postOptional = postRepository.findById(postId);
            if (postOptional.isPresent()) {
                Post post = postOptional.get();
                post.setLikes((int) likeCount);
                postRepository.save(post);
            } else {
                // 如果帖子不存在，创建一个新的帖子记录
                Post post = new Post();
                post.setId(postId);
                post.setLikes((int) likeCount);
                postRepository.save(post);
            }
        } catch (Exception e) {
            // 记录错误，但不影响响应
            e.printStackTrace();
        }
    }
}
