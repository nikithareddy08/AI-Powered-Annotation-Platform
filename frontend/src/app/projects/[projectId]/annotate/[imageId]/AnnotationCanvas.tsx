"use client";

import { useState, useEffect } from "react";
import { saveAnnotation } from "./action";

type Label = {
    id: string;
    name: string;
    classId: number;
};

type Box = {
    x: number;
    y: number;
    width: number;
    height: number;
};

type ExistingAnnotation = {
    id: string;
    x: number;
    y: number;
    width: number;
    height: number;
    labelName: string;
};

type Props = {
    projectId: string;
    imageId: string;
    imageUrl: string;
    labels: Label[];
    existingAnnotations: ExistingAnnotation[];
};



export default function AnnotationCanvas({
    projectId,
    imageId,
    imageUrl,
    labels,
    existingAnnotations,
}: Props) {
    const [selectedLabelId, setSelectedLabelId] = useState(labels[0]?.id || "");
    const [box, setBox] = useState<Box | null>(null);
    const [start, setStart] = useState<{ x: number; y: number } | null>(null);

    function getPoint(e: React.MouseEvent<HTMLDivElement>) {
        const rect = e.currentTarget.getBoundingClientRect();

        return {
            x: e.clientX - rect.left,
            y: e.clientY - rect.top,
        };
    }

    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) {
        return null;
    }

    function handleMouseDown(e: React.MouseEvent<HTMLDivElement>) {
        if (labels.length === 0) {
            alert("Please create labels before annotating.");
            return;
        }

        const point = getPoint(e);
        setStart(point);
        setBox({
            x: point.x,
            y: point.y,
            width: 0,
            height: 0,
        });
    }

    function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
        if (!start) return;

        const point = getPoint(e);

        setBox({
            x: Math.min(start.x, point.x),
            y: Math.min(start.y, point.y),
            width: Math.abs(point.x - start.x),
            height: Math.abs(point.y - start.y),
        });
    }

    function handleMouseUp() {
        setStart(null);
    }

    return (
        <div className="mt-6">
            <div className="mb-4">
                <label className="block text-sm font-medium text-zinc-950">
                    Select Label
                </label>

                <select
                    value={selectedLabelId}
                    onChange={(e) => setSelectedLabelId(e.target.value)}
                    className="mt-1 rounded border p-2 text-zinc-950"
                    disabled={labels.length === 0}
                >
                    {labels.length === 0 ? (
                        <option>No labels created</option>
                    ) : (
                        labels.map((label) => (
                            <option key={label.id} value={label.id}>
                                {label.classId} - {label.name}
                            </option>
                        ))
                    )}
                </select>
            </div>

            <div
                className="relative inline-block cursor-crosshair border bg-gray-50"
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
            >
                <img
                    src={imageUrl}
                    alt="annotation target"
                    className="max-h-[600px] max-w-full select-none"
                    draggable={false}
                />

                {existingAnnotations.map((annotation) => (
                    <div
                        key={annotation.id}
                        className="absolute border-2 border-green-600 bg-green-500/20"
                        style={{
                            left: annotation.x,
                            top: annotation.y,
                            width: annotation.width,
                            height: annotation.height,
                        }}
                    >
                        <span className="absolute -top-6 left-0 rounded bg-green-600 px-2 py-1 text-xs text-white">
                            {annotation.labelName}
                        </span>
                    </div>
                ))}

                {box && (
                    <div
                        className="absolute border-2 border-red-600 bg-red-500/20"
                        style={{
                            left: box.x,
                            top: box.y,
                            width: box.width,
                            height: box.height,
                        }}
                    />
                )}
            </div>

            {box && (
                <form action={saveAnnotation} className="mt-4 space-y-3">
                    <input type="hidden" name="projectId" value={projectId} />
                    <input type="hidden" name="imageId" value={imageId} />
                    <input type="hidden" name="labelId" value={selectedLabelId} />

                    <input type="hidden" name="x" value={box.x} />
                    <input type="hidden" name="y" value={box.y} />
                    <input type="hidden" name="width" value={box.width} />
                    <input type="hidden" name="height" value={box.height} />

                    <button className="rounded-lg bg-black px-5 py-3 text-white">
                        Save Annotation
                    </button>
                </form>
            )}
        </div>
    );
}