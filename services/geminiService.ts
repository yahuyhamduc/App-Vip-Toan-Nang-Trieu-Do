
import { GoogleGenAI, Modality } from "@google/genai";

const fileToBase64 = (file: File): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const result = reader.result as string;
      // remove the data:image/*;base64, prefix
      resolve(result.split(',')[1]);
    };
    reader.onerror = (error) => reject(error);
  });

export const generateImages = async (
  prompt: string,
  imageFiles: { file: File, mimeType: string }[],
  aspectRatioId: string = "3:4"
): Promise<string[]> => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable is not set.");
  }
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const imageParts = await Promise.all(
    imageFiles.map(async (img) => ({
      inlineData: {
        data: await fileToBase64(img.file),
        mimeType: img.mimeType,
      },
    }))
  );

  const contents = {
    parts: [
      ...imageParts,
      { text: prompt },
    ],
  };

  // Map 4:5 to 3:4 because Gemini API supports: "1:1", "3:4", "4:3", "9:16", "16:9"
  // 4:5 is not native, so we use the closest one (3:4)
  let safeAspectRatio = aspectRatioId;
  if (aspectRatioId === '4:5') {
    safeAspectRatio = '3:4';
  }

  const generateSingleImage = async () => {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: contents,
      config: {
        responseModalities: [Modality.IMAGE],
        imageConfig: {
          aspectRatio: safeAspectRatio as any
        }
      },
    });

    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
      }
    }
    throw new Error("No image data found in the API response.");
  };

  // Generate 2 images in parallel
  const imagePromises = [generateSingleImage(), generateSingleImage()];
  const results = await Promise.all(imagePromises);

  return results;
};
