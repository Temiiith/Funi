import { FileText, FileImage, Presentation, Link as LinkIcon, FileType } from "lucide-react";

export function FileIcon({ type, className = "h-4 w-4" }: { type: string; className?: string }) {
  switch (type) {
    case "pdf":
      return <FileText className={className} />;
    case "docx":
      return <FileType className={className} />;
    case "pptx":
      return <Presentation className={className} />;
    case "image":
      return <FileImage className={className} />;
    case "url":
      return <LinkIcon className={className} />;
    default:
      return <FileText className={className} />;
  }
}
