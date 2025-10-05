// This file is kept for future extensibility if database persistence is needed
// Currently, the AI Voice Assistant uses localStorage for client-side data persistence

export interface IStorage {
  // Future database operations can be added here
}

export class MemStorage implements IStorage {
  constructor() {
    // Initialize storage if needed
  }
}

export const storage = new MemStorage();
