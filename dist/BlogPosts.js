"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const myPosts = {
    title: "Learn typescript",
    content: "TypeScript is a superset of Javascript that adds static typing",
    author: " Sagar Ali",
    published: true,
    publishedDate: "2026-06-26",
};
function printPosts(posts) {
    console.log(`Title ${posts.title}`);
    console.log(`Content ${posts.content}`);
    console.log(`Author ${posts.author}`);
    console.log(`Published ${posts.published}`);
    if (posts.publishedDate) {
        console.log(`Published Date ${posts.publishedDate}`);
    }
}
printPosts(myPosts);
//# sourceMappingURL=BlogPosts.js.map