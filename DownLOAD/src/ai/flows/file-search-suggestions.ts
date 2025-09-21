'use server';

/**
 * @fileOverview A file search and suggestion AI agent.
 *
 * - fileSearchSuggestions - A function that handles the file search and suggestion process.
 * - FileSearchSuggestionsInput - The input type for the fileSearchSuggestions function.
 * - FileSearchSuggestionsOutput - The return type for the fileSearchSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const FileSearchSuggestionsInputSchema = z.object({
  query: z.string().describe('The user query to search files.'),
  fileNames: z.array(z.string()).describe('The list of available file names to search through.'),
});
export type FileSearchSuggestionsInput = z.infer<typeof FileSearchSuggestionsInputSchema>;

const FileSearchSuggestionsOutputSchema = z.object({
  results: z
    .array(z.string())
    .describe(
      'The list of relevant file names based on the user query, including AI-powered suggestions.'
    ),
});
export type FileSearchSuggestionsOutput = z.infer<typeof FileSearchSuggestionsOutputSchema>;

export async function fileSearchSuggestions(input: FileSearchSuggestionsInput): Promise<FileSearchSuggestionsOutput> {
  return fileSearchSuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'fileSearchSuggestionsPrompt',
  input: {schema: FileSearchSuggestionsInputSchema},
  output: {schema: FileSearchSuggestionsOutputSchema},
  prompt: `You are an AI assistant that helps users find files based on their queries.

You are given a list of file names and a user query.
Your goal is to return a list of file names that are relevant to the user query.
Consider that the file may contain information that is not present in the file name.

For example, if the file name is "invoice-123.pdf" and the user query is "Acme Corp", you should return "invoice-123.pdf" if the file contains an invoice for Acme Corp.

Filenames: {{{fileNames}}}
User Query: {{{query}}}
`,
});

const fileSearchSuggestionsFlow = ai.defineFlow(
  {
    name: 'fileSearchSuggestionsFlow',
    inputSchema: FileSearchSuggestionsInputSchema,
    outputSchema: FileSearchSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
