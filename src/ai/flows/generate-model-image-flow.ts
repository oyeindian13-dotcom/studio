'use server';
/**
 * @fileOverview An AI flow for generating images of models.
 *
 * - generateModelImage - A function that handles the image generation process.
 * - GenerateModelImageInput - The input type for the generateModelImage function.
 * - GenerateModelImageOutput - The return type for the generateModelImage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateModelImageInputSchema = z.object({
  prompt: z.string().describe('The user-provided prompt for image generation.'),
  gender: z.enum(['male', 'female']).describe('The gender of the model.'),
});
export type GenerateModelImageInput = z.infer<typeof GenerateModelImageInputSchema>;

const GenerateModelImageOutputSchema = z.object({
  imageUrl: z
    .string()
    .describe(
      "The generated image as a data URI. Format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type GenerateModelImageOutput = z.infer<
  typeof GenerateModelImageOutputSchema
>;

export async function generateModelImage(
  input: GenerateModelImageInput
): Promise<GenerateModelImageOutput> {
  return generateModelImageFlow(input);
}

const generateModelImageFlow = ai.defineFlow(
  {
    name: 'generateModelImageFlow',
    inputSchema: GenerateModelImageInputSchema,
    outputSchema: GenerateModelImageOutputSchema,
  },
  async ({prompt, gender}) => {
    const fullPrompt = `A professional, photorealistic, high-resolution photo of a floating ${gender} model, inspired by the prompt: "${prompt}". The model should be the central focus, against a clean, minimalist background.`;

    const {media} = await ai.generate({
      model: 'googleai/imagen-4.0-fast-generate-001',
      prompt: fullPrompt,
    });

    if (!media.url) {
      throw new Error('Image generation failed.');
    }

    return {
      imageUrl: media.url,
    };
  }
);
