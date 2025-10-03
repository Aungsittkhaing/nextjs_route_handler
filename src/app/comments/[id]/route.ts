
import { comments } from "../data";

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const comment = comments.find(comment => comment.id === parseInt(id));
    if (comment) {
        return Response.json(comment);
    }
    return new Response("Comment not found", { status: 404 });
}
export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const body = await request.json();
    const { text } = body;

    const index = comments.findIndex(comment => comment.id === parseInt(id));

    if (comments) {
        comments[index].text = text;
        return Response.json({ comments, status: 200, message: "Comment updated successfully" });
    }
    return new Response("Comment not found", { status: 404 });

}
export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const index = comments.findIndex(comment => comment.id === parseInt(id));
    const deleteComments = comments[index];
    comments.splice(index, 1);
    if (deleteComments) {
        return Response.json({ deleteComments, status: 200, message: "Comment deleted successfully" });
    }
    return new Response("Comment not found", { status: 404 });
}