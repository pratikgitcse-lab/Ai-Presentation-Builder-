import { getAuth } from "@/actions/user";
import { redirect } from "next/navigation";

const AuthCallbackPage = async () => {
    const auth = await getAuth();

    if (auth.status === "success") {
        redirect("/dashboard");
    }

    redirect("/sign-in");
};

export default AuthCallbackPage;
