import {handlers} from "../../../../lib/auth";



// Destructure the GET and POST properties from the 'handlers' object
// and export them directly from this file.
// This makes them available as named exports for the Next.js App Router.
// Next.js will use these exports to handle HTTP GET and POST requests for this route.
export const { GET, POST } = handlers;