import { addProduct } from "@/prisma-db";

export async function POST(request: Request) {
    const body = await request.json();
    const { title, price, description } = body;
    const products = await addProduct(title, parseInt(price), description);
    return new Response(JSON.stringify(products), {
        headers: {
            'Content-Type': 'application/json'
        }
    });
}