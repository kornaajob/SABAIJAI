'use server';

/**
 * @fileOverview A flow to scan a slip/receipt with AI to automatically fill in transaction details.
 *
 * - scanSlipOCR - A function that handles the slip scanning process.
 * - ScanSlipOCRInput - The input type for the scanSlipOCR function.
 * - ScanSlipOCROutput - The return type for the scanSlipOCR function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ScanSlipOCRInputSchema = z.object({
  slipDataUri: z
    .string()
    .describe(
      'A photo of a slip/receipt, as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.' 
    ),
});
export type ScanSlipOCRInput = z.infer<typeof ScanSlipOCRInputSchema>;

const ScanSlipOCROutputSchema = z.object({
  amount: z.number().optional().describe('The amount on the slip.'),
  date: z.string().optional().describe('The date on the slip (ISO format).'),
  merchant: z.string().optional().describe('The merchant on the slip.'),
});
export type ScanSlipOCROutput = z.infer<typeof ScanSlipOCROutputSchema>;

export async function scanSlipOCR(input: ScanSlipOCRInput): Promise<ScanSlipOCROutput> {
  return scanSlipOCRFlow(input);
}

const prompt = ai.definePrompt({
  name: 'scanSlipOCRPrompt',
  input: {schema: ScanSlipOCRInputSchema},
  output: {schema: ScanSlipOCROutputSchema},
  prompt: `You are an AI assistant that extracts information from a receipt image.

  Analyze the following receipt image and extract the amount, date, and merchant name.

  Receipt Image: {{media url=slipDataUri}}

  Return the data as a JSON object.
  If any of the fields cannot be determined return them as null.  Do not return any commentary in the JSON object.
  The date must be in ISO format.
  Ensure that the amount returned is a number.
  `,
});

const scanSlipOCRFlow = ai.defineFlow(
  {
    name: 'scanSlipOCRFlow',
    inputSchema: ScanSlipOCRInputSchema,
    outputSchema: ScanSlipOCROutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
