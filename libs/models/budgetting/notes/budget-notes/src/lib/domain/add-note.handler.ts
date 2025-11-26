import { AddNoteToBudgetCommand } from './add-note.command';


type BudgetNoteRepository = {
    addNote: (budgetId: string, content: string, authorId: string) => Promise<string>;
}

export type HandlerToolkit = {
    getRepository: (name: 'BudgetNote') => BudgetNoteRepository
}


export interface ICommandHandler<TCommand> {
    execute(command: TCommand, toolkit: HandlerToolkit): Promise<void>; 
}

export class AddNoteToBudgetHandler
  implements ICommandHandler<AddNoteToBudgetCommand> {

  public async execute(
    command: AddNoteToBudgetCommand,
    toolkit: HandlerToolkit
  ): Promise<void> {
    if (!command.content || command.content.trim() === '') {
      throw new Error('Note content cannot be empty: Validation failed.');
    }
    if (!command.budgetId) {
      throw new Error('Target Budget ID is required: Validation failed.');
    }

    const budgetNoteRepository = toolkit.getRepository('BudgetNote');
    await budgetNoteRepository.addNote(
      command.budgetId,
      command.content,
      command.authorId
    );
  }
}