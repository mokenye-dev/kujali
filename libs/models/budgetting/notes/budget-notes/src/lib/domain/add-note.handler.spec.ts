import { AddNoteToBudgetCommand } from './add-note.command';
import { AddNoteToBudgetHandler, HandlerToolkit } from './add-note.handler'; 

describe('AddNoteToBudgetHandler', () => {
  let mockAddNote: jest.Mock;
  let handler: AddNoteToBudgetHandler;

  const mockToolkit: HandlerToolkit = {
    getRepository: jest.fn().mockReturnValue({
      addNote: mockAddNote = jest.fn().mockResolvedValue('new-note-id-123') 
    }),
  };

  beforeEach(() => {
    jest.clearAllMocks(); 
    handler = new AddNoteToBudgetHandler();
  });
  it('should call the repository with the correct command data', async () => {
    const command = new AddNoteToBudgetCommand(
      'budget-123',
      'This is a note for the budget.',
      'user-456'
    );

    await handler.execute(command, mockToolkit);
    expect(mockToolkit.getRepository).toHaveBeenCalledWith('BudgetNote');
    expect(mockAddNote).toHaveBeenCalledTimes(1);
    expect(mockAddNote).toHaveBeenCalledWith(
      'budget-123',
      'This is a note for the budget.',
      'user-456'
    );
  });
  it('should throw an error and NOT call the repository if content is empty', async () => {
    const command = new AddNoteToBudgetCommand('budget-123', ' ', 'user-456');

    await expect(handler.execute(command, mockToolkit)).rejects.toThrow(
      'Note content cannot be empty: Validation failed.'
    );
    expect(mockAddNote).not.toHaveBeenCalled();
  });
  
  it('should throw an error if the budgetId is missing', async () => {
    const command = new AddNoteToBudgetCommand('', 'Some content', 'user-456');
    await expect(handler.execute(command, mockToolkit)).rejects.toThrow(
      'Target Budget ID is required: Validation failed.'
    );
    expect(mockAddNote).not.toHaveBeenCalled();
  });
});