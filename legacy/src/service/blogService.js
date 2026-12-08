import { loadJson } from './loadJson';

export default {
    getBlogPosts() {
        return loadJson('data/blog.json');
    }
}
