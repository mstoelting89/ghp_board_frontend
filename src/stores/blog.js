import { defineStore } from 'pinia';
import blogService from '@/service/blogService';

export const useBlogStore = defineStore('blog', {
    state: () => ({
        blogPosts: [],
    }),
    actions: {
        async loadBlogPosts() {
            this.blogPosts = await blogService.getBlogPosts();
        },
    },
});
