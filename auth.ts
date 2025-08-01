import { signIn, signOut } from "next-auth/react";


// this function will be used to handle the login process
export const login = async () => {
    await signIn("github", {
        redirectTo: "/" // Redirect to home after login
    })
}
export const logout = async () => {
    await signOut( {
        redirectTo: "/auth/signin" // Redirect to sign-in page after logout
    })
}

