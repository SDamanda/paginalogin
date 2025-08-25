import { NextResponse, NextRequest } from "next/server";

const privatePaths = ['/private/dashboard', '/private/settings'];

export function middleware (request: NextRequest){
    const { pathname } = request.nextUrl;

    if (privatePaths.some(path => pathname.startsWith(path))){
        const token = request.cookies.get('token');
        if (!token) {
            return NextResponse.redirect(new URL('/puclic/login', request.url));
        }
    }
    return NextResponse.next();
}
export const config= {
    matcher : ['/private:path*']
};






