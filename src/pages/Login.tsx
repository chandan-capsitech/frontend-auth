import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { login } from "../api/auth";
import { Link, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import toast from "react-hot-toast";

const schema = z.object({
    email: z.string().email(),
    password: z.string().min(6),
});

type FormData = z.infer<typeof schema>;

const Login = () => {
    const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
        resolver: zodResolver(schema),
    });
    const navigate = useNavigate();

    useEffect(() => {
        if (localStorage.getItem("token")) navigate("/dashboard");
    }, []);

    const onSubmit = async (data: FormData) => {
        try {
            const res = await login(data);
            console.log(res);
            localStorage.setItem("token", res.result);
            toast.success("Logged in");
            navigate("/dashboard");
        } catch (err) {
            console.error(err);
            toast.error("Invalid credentials");
        }
    };

    return (
        <div className="max-w-md mx-auto mt-20 p-4 shadow-lg border rounded">
            <h2 className="text-2xl mb-4">Login</h2>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div>
                    <input {...register("email")} placeholder="Email" className="border p-2 w-full" />
                    {errors.email && <span className="text-red-500">{errors.email.message}</span>}
                </div>
                <div>
                    <input {...register("password")} type="password" placeholder="Password" className="border p-2 w-full" />
                    {errors.password && <span className="text-red-500">{errors.password.message}</span>}
                </div>
                <button type="submit" className="bg-indigo-600 text-white px-4 py-2 rounded">Login</button>
                <div className="flex gap-1">
                    <p>Don't have an account?</p>
                    <Link to={"/register"} className="text-blue-500">register</Link>
                </div>
            </form>
        </div>
    );
};

export default Login;