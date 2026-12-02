
export type User = {
    id: string;
    name: string;
    email: string;
};

type StoredUser = User & {
    password: string;
};

const USERS_KEY = 'dppe_users';
const CURRENT_USER_KEY = 'dppe_current_user';

// Get all registered users
function getAllUsers(): StoredUser[] {
    const users = localStorage.getItem(USERS_KEY);

    return users ? JSON.parse(users) : [];
}

// Register a new account
export function registerUser(
    name: string,
    email: string,
    password: string,
): { success: boolean; message: string } {
    const users = getAllUsers();

    const existingUser = users.find(
        (user) => user.email.toLowerCase() === email.toLowerCase(),
    );

    if (existingUser) {
        return {
            success: false,
            message: 'This email is already registered.',
        };
    }

    const newUser: StoredUser = {
        id: Date.now().toString(),
        name,
        email: email.toLowerCase(),
        password,
    };

    users.push(newUser);

    localStorage.setItem(USERS_KEY, JSON.stringify(users));

    return {
        success: true,
        message: 'Account created successfully!',
    };
}

// Login an existing user
export function loginUser(
    email: string,
    password: string,
): User | null {
    const users = getAllUsers();

    const user = users.find(
        (item) =>
            item.email.toLowerCase() === email.toLowerCase() &&
            item.password === password,
    );

    if (!user) {
        return null;
    }

    const currentUser: User = {
        id: user.id,
        name: user.name,
        email: user.email,
    };

    localStorage.setItem(
        CURRENT_USER_KEY,
        JSON.stringify(currentUser),
    );

    return currentUser;
}

// Get currently logged-in user
export function getCurrentUser(): User | null {
    const user = localStorage.getItem(CURRENT_USER_KEY);

    return user ? JSON.parse(user) : null;
}

// Logout current user
export function logoutUser(): void {
    localStorage.removeItem(CURRENT_USER_KEY);
}
