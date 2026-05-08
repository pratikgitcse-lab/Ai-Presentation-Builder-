import { client } from "@/lib/prisma";
import { currentUser } from "@clerk/nextjs/server";

export const getAuth = async () => {
    try {
        const user = await currentUser();
        if (!user) {
            return { status: "error", message: "User not authenticated" };
        }

        const userExists = await client.user.findUnique({
            where: {
                clerkId: user.id,
            },
            include: {
                purchasedProjects: {
                    select: {
                        id: true,
                    },
                },
            },
        });

        if (userExists) {
            return { status: "success", data: userExists };
        }

        const newUser = await client.user.create({
            data: {
                clerkId: user.id,
                name: `${user.firstName ?? ""} ${user.lastName ?? ""}`.trim(),
                email: user.emailAddresses[0].emailAddress,
                profileImage: user.imageUrl,
            },
        });

        return { status: "success", data: newUser };
    } catch (error) {
        console.log("Error fetching user:", error);
        return { status: "error", message: "Error fetching user" };
    }
};
