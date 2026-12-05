import type { WorkspaceSettingsSearchEntry } from "@lapismd/design-core/workspace/settings";
import {
  remoteTargetLabel,
  type RemoteAuthentication,
  type RemoteTarget,
  type RemotesSettingsState,
} from "../../controllers/remotes-settings.js";

export const REMOTES_SETTINGS_DESCRIPTION =
  "Choose a remote for each repository. Connections are independent; saving a connection never transfers data.";

export const REMOTE_CONNECTION_FIELDS = {
  name: { title: "Remote name" },
  branch: { title: "Remote branch" },
  url: {
    title: "Remote URL",
    description: "HTTPS or SSH address. Keep passwords and tokens in credentials.",
  },
  bookmark: {
    title: "Local bookmark to publish",
    description:
      "Only the selected committed bookmark is published. Current file edits stay local.",
  },
  authentication: { title: "Authentication" },
  credential: {
    title: "Saved credential",
    description: "Manage accounts and access tokens in Credentials below.",
  },
} as const;

type RemoteField = keyof typeof REMOTE_CONNECTION_FIELDS;

export const REMOTE_CREDENTIALS_SETTING = "repository-history.remotes.credentials";

export function remoteTargetSettingId(target: RemoteTarget): string {
  return `repository-history.remotes.${target}`;
}

export function remoteFieldId(target: RemoteTarget, field: RemoteField): string {
  return `${remoteTargetSettingId(target)}.${field}`;
}

export function remoteTargetDescription(target: RemoteTarget): string {
  return target === "backup"
    ? "Publish recoverable vault checkpoints to a separate remote backup."
    : "Fetch and publish selected bookmarks from this vault’s Git-backed JJ repository.";
}

export function remoteCredentialStoreLocation(host: RemotesSettingsState["host"]): string {
  return host === "desktop"
    ? "this computer’s OS credential store"
    : "the server’s encrypted credential store";
}

export function remoteCredentialsDescription(host: RemotesSettingsState["host"]): string {
  return `Tokens are saved in ${remoteCredentialStoreLocation(host)}. They are never included in vault backups.`;
}

export function usesSavedCredential(authentication?: RemoteAuthentication): boolean {
  return authentication === "token" || authentication === "forge";
}

export function remoteSettingsSearchEntries(
  state: RemotesSettingsState | undefined,
): WorkspaceSettingsSearchEntry[] {
  if (!state) return [];
  const remotes = ["Remotes and credentials"];
  const entries = state.targets.flatMap(({ target, connection }) => {
    const fields: RemoteField[] = ["name", "branch", "url", "authentication"];
    if (target === "original") fields.push("bookmark");
    if (usesSavedCredential(connection?.authentication)) fields.push("credential");
    const title = remoteTargetLabel(target);
    return [
      {
        id: remoteTargetSettingId(target),
        title,
        description: remoteTargetDescription(target),
        path: remotes,
      },
      ...fields.map((field) => ({
        id: remoteFieldId(target, field),
        ...REMOTE_CONNECTION_FIELDS[field],
        path: [...remotes, title],
      })),
    ];
  });
  return [
    ...entries,
    {
      id: REMOTE_CREDENTIALS_SETTING,
      title: "Credentials",
      description: remoteCredentialsDescription(state.host),
      keywords: ["saved credentials", "forge accounts", "access tokens"],
      path: remotes,
    },
  ];
}
