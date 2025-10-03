'use server';

/**
 * @fileOverview A trivia AI agent for the Iron Man universe.
 *
 * - answerTrivia - A function that handles the trivia answering process.
 * - AnswerTriviaInput - The input type for the answerTrivia function.
 * - AnswerTriviaOutput - The return type for the answerTrivia function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnswerTriviaInputSchema = z.object({
  question: z.string().describe('The trivia question about the Iron Man universe.'),
});
export type AnswerTriviaInput = z.infer<typeof AnswerTriviaInputSchema>;

const RelevantInformationSchema = z.object({
  information: z.string().describe('Relevant information to answer the trivia question.')
});

const AnswerTriviaOutputSchema = z.object({
  answer: z.string().describe('The answer to the trivia question.'),
  reasoning: z.string().describe('The reasoning behind the answer.'),
});
export type AnswerTriviaOutput = z.infer<typeof AnswerTriviaOutputSchema>;

export async function answerTrivia(input: AnswerTriviaInput): Promise<AnswerTriviaOutput> {
  return answerTriviaFlow(input);
}

const getRelevantInformation = ai.defineTool({
  name: 'getRelevantInformation',
  description: 'Retrieves relevant information from the Iron Man encyclopedia to help answer the trivia question.',
  inputSchema: z.object({
    query: z.string().describe('The search query to find relevant information.'),
  }),
  outputSchema: z.string(),
}, async (input) => {
  // In a real implementation, this would call a search service or database
  // to retrieve relevant information based on the query.
  // For this example, we'll just return a placeholder.
  return `This is placeholder information for the query: ${input.query}`;
});

const triviaPrompt = ai.definePrompt({
  name: 'triviaPrompt',
  input: {schema: AnswerTriviaInputSchema},
  output: {schema: AnswerTriviaOutputSchema},
  tools: [getRelevantInformation],
  prompt: `You are an AI expert on the Iron Man universe. A user will ask a question, and your goal is to provide an accurate and reasoned answer.

  First, use the getRelevantInformation tool to gather information that might be helpful in answering the question. Then, use this information to formulate your answer and explain your reasoning.

  Question: {{{question}}}

  Answer: {answer}
  Reasoning: {reasoning}`,
});

const answerTriviaFlow = ai.defineFlow(
  {
    name: 'answerTriviaFlow',
    inputSchema: AnswerTriviaInputSchema,
    outputSchema: AnswerTriviaOutputSchema,
  },
  async input => {
    const {output} = await triviaPrompt(input);
    return output!;
  }
);
