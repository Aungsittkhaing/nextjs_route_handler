import { cookies, headers } from "next/headers";
import { type NextRequest } from "next/server";

export async function GET(request: NextRequest) {
    // let requestHeader = new Headers(request.headers);
    // console.log(requestHeader);

    const headerLists = await headers();
    console.log(headerLists.get("Authorization"));


    const theme = request.cookies.get("theme");
    console.log(theme);

    const cookieStore = await cookies();
    cookieStore.set("resultPerPage", "20");
    console.log(cookieStore.get("resultPerPage"));


    return new Response("<h1>Profile Page</h1>", {
        headers: {
            "Content-Type": "text/html",
            "Set-Cookie": "theme=dark"
        }
    });
}