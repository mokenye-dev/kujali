import { AddNoteToBudgetCommand, AddNoteToBudgetResult } from './add-note.command'; 

type BudgetNoteRepository = {
    addNote: (budgetId: string, content: string, authorId: string) => Promise<string>;
}

export type HandlerToolkit = {
    getRepository: (name: 'BudgetNote') => BudgetNoteRepository
}

abstract class FunctionHandler<TCommand, TResult> {
    abstract execute(command: TCommand, toolkit: HandlerToolkit): Promise<TResult>;
}

export class AddNoteToBudgetHandler
  extends FunctionHandler<AddNoteToBudgetCommand, AddNoteToBudgetResult> { 

  public async execute(
    command: AddNoteToBudgetCommand,
    toolkit: HandlerToolkit
  ): Promise<AddNoteToBudgetResult> {
      

    if (!command.content || command.content.trim() === '') {
      throw new Error('Note content cannot be empty: Validation failed.');
    }
    if (!command.budgetId) {
      throw new Error('Target Budget ID is required: Validation failed.');
    }

    const budgetNoteRepository = toolkit.getRepository('BudgetNote');
    const noteId = await budgetNoteRepository.addNote(
      command.budgetId,
      command.content,
      command.authorId
    );
      
    return { noteId };
  }
}