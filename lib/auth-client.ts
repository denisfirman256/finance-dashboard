import { createAuthClient } from "better-auth/react";

export const authClient = createAuthClient({
    baseURL: process.env.NEXT_PUBLIC_BETTER_AUTH_URL || "http://localhost:3000",
});

export const {
    signIn,
    signUp,
    useSession,
    getSession,
} = authClient;

// Custom signOut function that clears localStorage
export const signOut = async () => {
    try {
        // Clear user data from localStorage
        localStorage.removeItem("user");
        
        // Call the original signOut from better-auth
        await authClient.signOut();
        
        // Redirect to home page
        window.location.href = "/";
    } catch (error) {
        console.error("Sign out error:", error);
        // Even if there's an error, clear localStorage and redirect
        localStorage.removeItem("user");
        window.location.href = "/";
    }
};
