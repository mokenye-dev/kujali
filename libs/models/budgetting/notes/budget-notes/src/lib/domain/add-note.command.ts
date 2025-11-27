
/**
 * This class defines the data required to add a note to a specific budget.
 */
export class AddNoteToBudgetCommand {
  constructor(
    public readonly budgetId: string, // Unique identifier of the target budget
    public readonly content: string,  // The text of the note
    public readonly authorId: string, // Identifier of the user creating the note
  ) {}
}


export interface AddNoteToBudgetResult {
    noteId: string;
}