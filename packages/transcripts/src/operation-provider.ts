import { parseTranscript } from "./lib/parse-transcript";

interface OperationContext {
  operation: "read" | "search";
  input: {
    offset?: number;
    limit?: number;
    speaker?: string;
    query?: string;
    start_seconds?: number;
    end_seconds?: number;
  };
  source: { path: string; version: string; text: string };
}

type DirectoryContext = {
  operation: "list";
  source: { files: { path: string; text: string }[] };
};

export function run(context: OperationContext | DirectoryContext) {
  if (context.operation === "list") {
    return {
      paths: context.source.files
        .filter((file) => parseTranscript(file.text).qualified)
        .map((file) => file.path),
    };
  }
  const { operation, input, source } = context;
  const parsed = parseTranscript(source.text);
  const query = input.query?.toLowerCase();
  const speaker = input.speaker?.toLowerCase();
  if (
    input.start_seconds !== undefined &&
    input.end_seconds !== undefined &&
    input.start_seconds > input.end_seconds
  ) {
    throw new Error("The end time precedes the start time");
  }
  const turns = !parsed.qualified
    ? []
    : parsed.turns.filter(
        (turn) =>
          operation === "read" ||
          ((!query || turn.body.toLowerCase().includes(query)) &&
            (!speaker || turn.speaker.toLowerCase() === speaker) &&
            turn.seconds >= (input.start_seconds ?? 0) &&
            turn.seconds <= (input.end_seconds ?? Infinity)),
      );
  const offset = input.offset ?? 0;
  const end = offset + (input.limit ?? 50);
  return {
    path: source.path,
    revision: source.version,
    qualified: parsed.qualified,
    timestamp_format: parsed.timestampFormat,
    turns: turns.slice(offset, end),
    next_offset: end < turns.length ? end : null,
  };
}
