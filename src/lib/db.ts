export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  password: string; // Empty string for OAuth users
  createdAt: Date;
}

// In-memory storage (for development only)
let users: User[] = [];

export async function createUser(userData: {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}) {
  const newUser: User = {
    id: crypto.randomUUID(),
    firstName: userData.firstName,
    lastName: userData.lastName,
    email: userData.email,
    password: userData.password,
    createdAt: new Date(),
  };
  
  users.push(newUser);
  return newUser;
}

export async function getUserByEmail(email: string) {
  return users.find(user => user.email === email);
}

export async function getUserById(id: string) {
  return users.find(user => user.id === id);
}

// Add OAuth user helper function
export async function createOAuthUser(userData: {
  firstName: string;
  lastName: string;
  email: string;
}) {
  const newUser: User = {
    id: crypto.randomUUID(),
    firstName: userData.firstName,
    lastName: userData.lastName,
    email: userData.email,
    password: '', // OAuth users don't have passwords
    createdAt: new Date(),
  };
  
  users.push(newUser);
  return newUser;
}