import { AddNoteToBudgetCommand, AddNoteToBudgetResult } from './add-note.command'; 
// Note: We MUST import the Result interface now

// --- INTERFACE AND BASE CLASS DEFINITIONS ---

type BudgetNoteRepository = {
    addNote: (budgetId: string, content: string, authorId: string) => Promise<string>;
}

export type HandlerToolkit = {
    getRepository: (name: 'BudgetNote') => BudgetNoteRepository
}

/**
 * Simulated Abstract Base Class as required by the prompt's structure.
 */
abstract class FunctionHandler<TCommand, TResult> {
    // The execute method is abstract and requires the handler to implement it.
    abstract execute(command: TCommand, toolkit: HandlerToolkit): Promise<TResult>;
}

// --------------------------------------------------------

// THE FINAL CLASS DEFINITION: Using extends as required
export class AddNoteToBudgetHandler
  extends FunctionHandler<AddNoteToBudgetCommand, AddNoteToBudgetResult> { 
  // ^^^ This is the fix ^^^

  public async execute(
    command: AddNoteToBudgetCommand,
    toolkit: HandlerToolkit
  ): Promise<AddNoteToBudgetResult> { // Note: Return type is AddNoteToBudgetResult
      
    // 1. Basic Validation
    if (!command.content || command.content.trim() === '') {
      throw new Error('Note content cannot be empty: Validation failed.');
    }
    if (!command.budgetId) {
      throw new Error('Target Budget ID is required: Validation failed.');
    }

    // 2. Access the repository service and perform operation
    const budgetNoteRepository = toolkit.getRepository('BudgetNote');
    const noteId = await budgetNoteRepository.addNote(
      command.budgetId,
      command.content,
      command.authorId
    );
      
    // 3. Return the expected result
    return { noteId };
  }
}