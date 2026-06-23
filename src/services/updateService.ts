export interface UpdateItem {
  id: string;
  title: string;
  category: 'Event' | 'Thought' | 'News';
  date: string;
  content: string;
  imageUrl?: string;
}

const STORAGE_KEY = 'sarfaraz_updates';

// Firebase-ready service layer
export const updateService = {
  // Simulate fetching from a database
  getUpdates: async (): Promise<UpdateItem[]> => {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      if (data) {
        return JSON.parse(data);
      }
      return [];
    } catch (error) {
      console.error("Error fetching updates:", error);
      return [];
    }
  },

  // Simulate adding to a database
  addUpdate: async (update: Omit<UpdateItem, 'id'>): Promise<UpdateItem> => {
    try {
      const newUpdate: UpdateItem = {
        ...update,
        id: Date.now().toString() + Math.random().toString(36).substring(2, 9)
      };
      
      const currentUpdates = await updateService.getUpdates();
      const updatedList = [newUpdate, ...currentUpdates];
      
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedList));
      return newUpdate;
    } catch (error) {
      console.error("Error adding update:", error);
      throw error;
    }
  },

  // Simulate deleting from a database
  deleteUpdate: async (id: string): Promise<void> => {
    try {
      const currentUpdates = await updateService.getUpdates();
      const updatedList = currentUpdates.filter(update => update.id !== id);
      
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedList));
    } catch (error) {
      console.error("Error deleting update:", error);
      throw error;
    }
  }
};
