import { useEffect } from 'react';
import { Download, X } from 'lucide-react';
import type { BundledPdfDocument } from '../types/portfolio';
import {
  getSafeDownloadFileName,
  getSafeLocalAssetUrl,
} from '../utils/security';

interface FilePreviewModalProps {
  document: BundledPdfDocument | null;
  onClose: () => void;
}

export function FilePreviewModal({ document, onClose }: FilePreviewModalProps) {
  useEffect(() => {
    if (!document) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [document, onClose]);

  if (!document) return null;

  const safeUrl = getSafeLocalAssetUrl(document.url);
  const safeFileName = getSafeDownloadFileName(document.fileName);

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-[#14191C]/70 p-4 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="preview-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="flex h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-[#DAE0E2] bg-white shadow-2xl"
      >
        <div className="flex items-center justify-between gap-4 border-b border-[#DAE0E2] px-5 py-3.5">
          <div className="min-w-0">
            <h2
              id="preview-modal-title"
              className="truncate font-display text-lg font-semibold text-[#14191C]"
            >
              {document.title}
            </h2>
            <p className="truncate text-xs text-[#505B61] tabular-nums">
              {document.pageCount} trang
              <span className="mx-1.5" aria-hidden="true">
                ·
              </span>
              {document.sizeLabel}
              <span className="mx-1.5" aria-hidden="true">
                ·
              </span>
              {document.submittedDate}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {safeUrl && (
              <a
                href={safeUrl}
                download={safeFileName}
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#DAE0E2] bg-white px-3 py-1.5 text-xs font-medium text-[#14191C] hover:bg-[#ECEFF0] whitespace-nowrap"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Tải PDF</span>
              </a>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Đóng trình xem PDF"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#DAE0E2] text-[#505B61] hover:bg-[#ECEFF0] hover:text-[#14191C] cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="flex-1 bg-[#ECEFF0]">
          {safeUrl ? (
            <object
              data={`${safeUrl}#view=FitH`}
              type="application/pdf"
              aria-label={document.title}
              className="h-full w-full bg-white"
            >
              <div className="flex h-full flex-col items-center justify-center p-8 text-center">
                <p className="font-display text-xl font-semibold text-[#14191C]">
                  Trình duyệt đang tắt xem PDF trực tiếp
                </p>
                <p className="mt-2 max-w-md text-sm text-[#505B61]">
                  Nhấn nút bên dưới để tải tệp gốc về máy và mở đọc đầy đủ{' '}
                  {document.pageCount} trang ({document.sizeLabel}).
                </p>
                <a
                  href={safeUrl}
                  download={safeFileName}
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#1E40AF] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#173493]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Tải xuống {safeFileName}</span>
                </a>
              </div>
            </object>
          ) : (
            <div className="flex h-full items-center justify-center p-8 text-sm text-[#505B61]">
              Không thể mở tệp PDF vì đường dẫn không hợp lệ.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
