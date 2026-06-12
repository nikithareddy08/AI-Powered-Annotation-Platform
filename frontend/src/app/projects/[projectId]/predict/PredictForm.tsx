"use client";

import { useState } from "react";
import { predictImage } from "./action";

type Prediction = {
  class_id: number;
  confidence: number;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
};

export default function PredictForm() {
  const [predictions, setPredictions] = useState<Prediction[]>([]);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(formData: FormData) {
    setLoading(true);

    const result = await predictImage(formData);

    setPredictions(result.predictions || []);
    setLoading(false);
  }

  return (
    <div>
      <form action={handleSubmit} className="mt-6 space-y-4">
        <input
          type="file"
          name="file"
          accept="image/*"
          className="block text-zinc-950"
          required
        />

        <button className="rounded-lg bg-black px-5 py-3 text-white">
          {loading ? "Predicting..." : "Run Prediction"}
        </button>
      </form>

      <div className="mt-6">
        <h2 className="text-xl font-bold text-zinc-950">Prediction Result</h2>

        {predictions.length === 0 ? (
          <p className="mt-2 text-gray-600">No predictions yet.</p>
        ) : (
          <div className="mt-4 space-y-2">
            {predictions.map((prediction, index) => (
              <div
                key={index}
                className="rounded border p-3 text-zinc-950"
              >
                <p>Class ID: {prediction.class_id}</p>
                <p>Confidence: {(prediction.confidence * 100).toFixed(2)}%</p>
                <p>
                  Box: x1={prediction.x1.toFixed(2)}, y1=
                  {prediction.y1.toFixed(2)}, x2={prediction.x2.toFixed(2)},
                  y2={prediction.y2.toFixed(2)}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}