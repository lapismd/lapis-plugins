import "./styles.css";

export { default as manifest } from "../manifest.json";
export { COMMENTS_PLUGIN_ID } from "./lib/ids";
export { CommentsPlugin, default } from "./lib/comments-plugin";
export { default as ReviewDocument } from "./lib/ReviewDocument.svelte";
export { COMMENTS_REVIEW_VIEW, CommentsReviewView } from "./lib/views/review-view";
export * from "./lib/anchor";
export * from "./lib/comment-store";
export * from "./lib/project-markdown";
export * from "./lib/review-model";
