import { NextResponse } from "next/server"

// This is a simple route handler that redirects to the home page
// The actual sign-out logic is handled client-side in the auth context
export async function POST(request: Request) {
  return NextResponse.redirect(new URL("/", request.url), {
    status: 302,
  })
}
