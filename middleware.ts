import { NextResponse } from "next/server";

export function middleware(request: Request) {
  console.log("Middleware Running");
  return NextResponse.next();
}