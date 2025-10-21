import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";

export async function middleware(req) {

  const protectedRoutes = ["/profile", "/posts"];
  const pathname = req.nextUrl.pathname;


  const isProtected = protectedRoutes.some((route) =>
    pathname.startsWith(route)
  );
  if (!isProtected) return NextResponse.next();


  const token =
    req.cookies.get("token")?.value ||
    req.headers.get("authorization")?.split(" ")[1];

  if (!token) {

    return NextResponse.redirect(new URL("/login", req.url));
  }

  try {
  
    const decoded = jwt.verify(token, process.env.JWT_SECRET);


    const requestHeaders = new Headers(req.headers);
    requestHeaders.set("x-user-id", decoded.id);
    requestHeaders.set("x-user-email", decoded.email);

    return NextResponse.next({ request: { headers: requestHeaders } });
  } catch (err) {
 
    const res = NextResponse.redirect(new URL("/login", req.url));
    res.cookies.delete("token");
    return res;
  }
}


export const config = {
  matcher: ["/profile/:path*", "/posts/:path*"],
};
