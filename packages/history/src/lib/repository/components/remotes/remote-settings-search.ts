import type { WorkspaceSettingsSearchEntry } from "@lapismd/design-core/workspace/settings";
import {
  remoteTargetLabel,
  type RemoteAuthentication,
  type RemoteTarget,
  type RemotesSettingsState,
} from "../../controllers/remotes-settings.js";

const names = {
  name: "Remote name",
  branch: "Remote branch",
  url: "Remote URL",
  bookmark: "Local bookmark to publish",
  authentication: "Authentication",
  credential: "Saved credential",
} as const;

type RemoteField = keyof typeof names;

export const REMOTE_CREDENTIALS_SETTING = "repository-history.remotes.credentials";

export function remoteFieldId(target: RemoteTarget, field: RemoteField): string {
  return `repository-history.remotes.${target}.${field}`;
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
    return fields.map((field) => ({
      id: remoteFieldId(target, field),
      title: names[field],
      path: [...remotes, remoteTargetLabel(target)],
    }));
  });
  return [
    ...entries,
    {
      id: REMOTE_CREDENTIALS_SETTING,
      title: "Credentials",
      description: "Manage saved credentials, forge accounts and access tokens.",
      path: remotes,
    },
  ];
}
