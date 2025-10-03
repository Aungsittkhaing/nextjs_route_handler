
type UserV1 = {
    id: number;
    email: string;
    fullName: string;
    createdAt: string;
}
export async function GET() {
    // redirect('/api/v2/users');
    const users: UserV1[] = [
        {
            id: 1,
            email: "johndoe@gmail.com",
            fullName: "John Doe",
            createdAt: "2021-01-01"
        },
        {
            id: 2,
            email: "jonnydepp@gmail.com",
            fullName: "Jonny Depp",
            createdAt: "2021-02-03"
        },
        {
            id: 3,
            email: "carlsagan@gmail.com",
            fullName: "Carl Sagan",
            createdAt: "2021-03-05"
        },
    ]

    return Response.json({ users, message: "Users Lists", status: 200 });
}