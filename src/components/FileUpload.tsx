"use client";

import React, { useRef, useState } from "react";
import { Upload, FileText, X } from "lucide-react";

type Props = {
  files: File[];
  onChange: (files: File[]) => void;
  accept: string;
  multiple?: boolean;
  maxSizeMB: number;
  hint: string;
  dropText: string;
};

export default function FileUpload({
  files,
  onChange,
  accept,
  multiple = true,
  maxSizeMB,
  hint,
  dropText,
}: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState("");

  function addFiles(list: FileList | null) {
    if (!list || list.length === 0) return;
    setError("");
    const incoming = Array.from(list);
    const tooBig = incoming.find((f) => f.size > maxSizeMB * 1024 * 1024);
    if (tooBig) {
      setError(`"${tooBig.name}" is larger than ${maxSizeMB}MB. Please choose a smaller file.`);
      return;
    }
    onChange(multiple ? [...files, ...incoming] : [incoming[0]]);
  }

  return (
    <div>
      <div
        role="button"
        tabIndex={0}
        aria-label="Upload files: drag and drop, or click to browse"
        onClick={() => inputRef.current?.click()}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") inputRef.current?.click();
        }}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          addFiles(e.dataTransfer.files);
        }}
        className={`border-2 border-dashed rounded-2xl p-8 text-center transition-colors cursor-pointer group ${
          dragging
            ? "border-neon-lime bg-neon-lime/5"
            : "border-white/10 hover:border-neon-lime/30"
        }`}
      >
        <Upload
          className={`mx-auto mb-4 transition-colors ${
            dragging ? "text-neon-lime" : "text-white/20 group-hover:text-neon-lime"
          }`}
        />
        <p className="text-sm text-white/40">
          {dragging ? (
            <span className="text-neon-lime font-bold">Drop files here</span>
          ) : (
            <>
              {dropText} or <span className="text-neon-lime font-bold">click to browse</span>
            </>
          )}
        </p>
        <p className="text-[10px] text-white/20 mt-2">{hint}</p>
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          multiple={multiple}
          className="hidden"
          onChange={(e) => {
            addFiles(e.target.files);
            e.target.value = "";
          }}
        />
      </div>

      {error && <p className="text-xs text-red-400 mt-2">{error}</p>}

      {files.length > 0 && (
        <ul className="mt-3 space-y-2">
          {files.map((file, i) => (
            <li
              key={`${file.name}-${i}`}
              className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3"
            >
              <FileText className="h-4 w-4 shrink-0 text-neon-lime" />
              <span className="flex-1 truncate text-sm text-white/80">{file.name}</span>
              <span className="text-[10px] text-white/30">
                {(file.size / 1024 / 1024).toFixed(2)} MB
              </span>
              <button
                type="button"
                aria-label={`Remove ${file.name}`}
                onClick={() => onChange(files.filter((_, idx) => idx !== i))}
                className="text-white/40 transition-colors hover:text-red-400"
              >
                <X className="h-4 w-4" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
