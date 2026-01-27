import type { User } from "@/types/user";

const API_URL = "https://jsonplaceholder.typicode.com/users";

interface FetchError extends Error {
  status?: number;
}

export async function getUserById(id: string): Promise<User | null> {
  try {
    const response = await fetch(`${API_URL}/${id}`, {
      next: { revalidate: 60 },
    });

    if (!response.ok) {
      if (response.status === 404) {
        return null;
      }
      const error: FetchError = new Error(
        `Failed to fetch user: ${response.status} ${response.statusText}`
      );
      error.status = response.status;
      throw error;
    }

    const user: User = await response.json();
    return user;
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
    throw new Error("An unexpected error occurred while fetching user");
  }
}

export async function getUsers(): Promise<User[]> {
  try {
    const response = await fetch(API_URL, {
      next: { revalidate: 60 }, // Revalidate every 60 seconds
    });

    if (!response.ok) {
      const error: FetchError = new Error(
        `Failed to fetch users: ${response.status} ${response.statusText}`
      );
      error.status = response.status;
      throw error;
    }

    const users: User[] = await response.json();

    if (!Array.isArray(users)) {
      throw new Error("Invalid response format: expected an array of users");
    }

    return users;
  } catch (error) {
    // Re-throw with more context if it's not already an Error
    if (error instanceof Error) {
      throw error;
    }
    throw new Error("An unexpected error occurred while fetching users");
  }
}
