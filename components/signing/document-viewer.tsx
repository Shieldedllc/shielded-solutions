interface DocumentViewerProps {
  contentHtml?: string | null;
  filePath?: string | null;
}

export function DocumentViewer({ contentHtml, filePath }: DocumentViewerProps) {
  if (contentHtml) {
    return (
      <div
        className="prose prose-sm max-w-none rounded-lg border border-gray-200 bg-white p-6 sm:p-8"
        dangerouslySetInnerHTML={{ __html: contentHtml }}
      />
    );
  }

  if (filePath) {
    return (
      <iframe
        src={filePath}
        className="h-[600px] w-full rounded-lg border border-gray-200"
        title="Document"
      />
    );
  }

  return (
    <div className="rounded-lg border border-gray-200 bg-gray-50 p-8 text-center text-sm text-gray-500">
      No document content available.
    </div>
  );
}
