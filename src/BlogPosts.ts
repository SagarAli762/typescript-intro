type BlogPosts = {
  title: string;
  content: string;
  author: string;
  published: boolean;
  publishedDate?: string;
};
const myPosts: BlogPosts = {
  title: "Learn typescript",
  content: "TypeScript is a superset of Javascript that adds static typing",
  author: " Sagar Ali",
  published: true,
  publishedDate: "2026-06-26",
};
function printPosts(posts: BlogPosts): void {
  console.log(`Title ${posts.title}`);
  console.log(`Content ${posts.content}`);
  console.log(`Author ${posts.author}`);
  console.log(`Published ${posts.published}`);
  if (posts.publishedDate) {
    console.log(`Published Date ${posts.publishedDate}`);
  }
}
printPosts(myPosts);
