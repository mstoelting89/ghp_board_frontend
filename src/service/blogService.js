import { loadJson, withBase } from './loadJson';

export default {
    async getBlogPosts() {
        const posts = await loadJson('data/blog.json');
        return posts.map((post) => ({
            ...post,
            blogImages: post.blogImages.map((image) => ({ ...image, url: withBase(image.url) })),
        }));
    }
}
