"use client";

import { useState } from "react";
import {
  approveSelectedAnnotations,
  rejectSelectedAnnotations,
} from "./action";

type ReviewStatus = "PENDING" | "APPROVED" | "REJECTED";

type Annotation = {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  reviewStatus: ReviewStatus;
  label: {
    name: string;
  };
};

type Props = {
  projectId: string;
  imageId: string;
  imageUrl: string;
  annotations: Annotation[];
};

export default function ReviewAnnotationCanvas({
  projectId,
  imageId,
  imageUrl,
  annotations,
}: Props) {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  function toggleAnnotation(id: string) {
    setSelectedIds((prev) =>
      prev.includes(id)
        ? prev.filter((annotationId) => annotationId !== id)
        : [...prev, id]
    );
  }

  function boxColor(annotation: Annotation) {
    if (selectedIds.includes(annotation.id)) {
      return "border-blue-600 bg-blue-500/20";
    }

    if (annotation.reviewStatus === "APPROVED") {
      return "border-green-600 bg-green-500/20";
    }

    if (annotation.reviewStatus === "REJECTED") {
      return "border-red-600 bg-red-500/20";
    }

    return "border-yellow-500 bg-yellow-400/20";
  }

  return (
    <div className="mt-6 space-y-6">
      <div className="relative inline-block border bg-gray-50">
        <img
          src={imageUrl}
          alt="review target"
          className="max-h-[600px] max-w-full select-none"
          draggable={false}
        />

        {annotations.map((annotation) => (
          <div
            key={annotation.id}
            className={`absolute border-2 ${boxColor(annotation)}`}
            style={{
              left: annotation.x,
              top: annotation.y,
              width: annotation.width,
              height: annotation.height,
            }}
          >
            <span className="absolute -top-6 left-0 rounded bg-black px-2 py-1 text-xs text-white">
              {annotation.label.name}
            </span>
          </div>
        ))}
      </div>

      <form className="space-y-4">
        <input type="hidden" name="projectId" value={projectId} />
        <input type="hidden" name="imageId" value={imageId} />

        <div className="space-y-3">
          {annotations.map((annotation) => (
            <label
              key={annotation.id}
              className={`flex cursor-pointer items-center justify-between rounded border p-3 text-zinc-950 ${
                selectedIds.includes(annotation.id)
                  ? "border-blue-600 bg-blue-50"
                  : "bg-white"
              }`}
            >
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  name="annotationIds"
                  value={annotation.id}
                  checked={selectedIds.includes(annotation.id)}
                  onChange={() => toggleAnnotation(annotation.id)}
                />

                <div>
                  <p className="font-medium">Label: {annotation.label.name}</p>
                  <p className="text-sm text-gray-500">
                    Status: {annotation.reviewStatus}
                  </p>
                  <p className="text-sm text-gray-500">
                    x: {annotation.x.toFixed(2)}, y: {annotation.y.toFixed(2)}
                  </p>
                  <p className="text-sm text-gray-500">
                    width: {annotation.width.toFixed(2)}, height:{" "}
                    {annotation.height.toFixed(2)}
                  </p>
                </div>
              </div>
            </label>
          ))}
        </div>

        <div className="flex gap-3">
          <button
            formAction={approveSelectedAnnotations}
            className="rounded-lg bg-green-600 px-5 py-3 text-white"
          >
            Approve Selected
          </button>

          <button
            formAction={rejectSelectedAnnotations}
            className="rounded-lg bg-red-600 px-5 py-3 text-white"
          >
            Reject Selected
          </button>
        </div>
      </form>
    </div>
  );
}