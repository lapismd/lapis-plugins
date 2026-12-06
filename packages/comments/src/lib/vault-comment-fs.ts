import type { App } from "@lapis-notes/api";
import type { CommentFileSystem } from "./comment-store";

/** Adapts the vault adapter to the store's small file-system contract. */
export function vaultCommentFileSystem(app: App): CommentFileSystem {
  const adapter = app.vault.adapter;
  return {
    exists: (path) => adapter.exists(path),
    read: (path) => adapter.read(path),
    write: (path, data) => adapter.write(path, data),
    mkdir: async (path) => {
      if (await adapter.exists(path)) return;
      await adapter.mkdir(path, { recursive: true });
    },
    rename: (from, to) => adapter.rename(from, to),
    remove: (path) => adapter.remove(path),
  };
}
