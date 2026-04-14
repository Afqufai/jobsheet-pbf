import { NextResponse } from "next/server";
import { NextRequest } from "next/server";
import withAuth from "./middleware/withAuth";

export function mainMiddleware(request: NextRequest){
    return NextResponse.next()
}

export default withAuth(mainMiddleware, ["/produk", "/about", "/profile", "/admin", "/editor"])