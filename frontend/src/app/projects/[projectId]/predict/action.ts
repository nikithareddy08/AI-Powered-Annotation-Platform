"use server";

export async function predictImage(formData: FormData) {
  const file = formData.get("file") as File;

  if (!file) {
    throw new Error("No file uploaded");
  }

  const apiFormData = new FormData();
  apiFormData.append("file", file);

  const response = await fetch("http://127.0.0.1:8000/predict", {
    method: "POST",
    body: apiFormData,
  });

  if (!response.ok) {
    throw new Error("Prediction failed");
  }

  return await response.json();
}