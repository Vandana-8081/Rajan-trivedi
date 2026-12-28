import { NextRequest, NextResponse } from "next/server";

// ?lang=hi वाले URL पर server भी Hindi page बनाए, ताकि search engine उसे पढ़ सके
export function middleware(request: NextRequest) {
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-lang", request.nextUrl.searchParams.get("lang") === "hi" ? "hi" : "en");
  return NextResponse.next({ request: { headers: requestHeaders } });
}

export const config = { matcher: ["/((?!api|_next|.*\\..*).*)"] };
