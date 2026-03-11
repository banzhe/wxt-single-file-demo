export type SaveCurrentPageRequest = {
  type: 'save-current-page';
};

export type SaveCurrentPageResponse =
  | {
      ok: true;
      filename: string;
    }
  | {
      ok: false;
      error: string;
    };

export type CapturePageRequest = {
  type: 'singlefile.capturePage';
};

export type CapturePageResponse = {
  filename: string;
  mimeType: string;
};

export function isSaveCurrentPageRequest(
  value: unknown,
): value is SaveCurrentPageRequest {
  return (
    typeof value === 'object' &&
    value !== null &&
    'type' in value &&
    value.type === 'save-current-page'
  );
}

export function isCapturePageRequest(
  value: unknown,
): value is CapturePageRequest {
  return (
    typeof value === 'object' &&
    value !== null &&
    'type' in value &&
    value.type === 'singlefile.capturePage'
  );
}