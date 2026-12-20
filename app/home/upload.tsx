"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import { Icon } from "./ui";
function Preview({ file }: { file: File }) {
  const [src, set] = useState("");
  useEffect(() => {
    const url = URL.createObjectURL(file);
    set(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);
  return file.type === "application/pdf" ? (
    <span>PDF</span>
  ) : src ? (
    <Image width={68} height={58} src={src} alt="" unoptimized />
  ) : null;
}
export default function Upload({
  files,
  save,
  warn,
}: {
  files: File[];
  save: (files: File[]) => void;
  warn: (message: string) => void;
}) {
  return (
    <div className="col-span-full">
      <label>
        Optional · Up to 5 images or PDFs, 4 MB combined
        <input
          type="file"
          multiple
          accept="image/jpeg,image/png,image/webp,application/pdf"
          onChange={(e) => {
            const added = Array.from(e.target.files || []);
            e.target.value = "";
            if (
              files.length + added.length > 5 ||
              added.some(
                (f) =>
                  ![
                    "image/jpeg",
                    "image/png",
                    "image/webp",
                    "application/pdf",
                  ].includes(f.type) ||
                  [...files, ...added].reduce((n, item) => n + item.size, 0) >
                    4000000 ||
                  !f.size,
              )
            ) {
              warn(
                "Choose up to five JPG, PNG, WebP or PDF files, under 4 MB combined.",
              );
              return;
            }
            save([...files, ...added]);
            warn("");
          }}
        />
      </label>
      {files.map((file, i) => (
        <div className="attachment" key={i}>
          <Preview file={file} />
          <span>{file.name}</span>
          <button
            type="button"
            aria-label={"Remove " + file.name}
            onClick={() => {
              save(files.filter((_, j) => i !== j));
              warn("");
            }}
          >
            <Icon name="close" />
          </button>
        </div>
      ))}
    </div>
  );
}
