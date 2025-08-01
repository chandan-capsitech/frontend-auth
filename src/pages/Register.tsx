import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { register as registerApi } from "../api/auth";
import { Link,useNavigate } from "react-router-dom";
import { useEffect } from "react";
import toast from "react-hot-toast";

const schema = z.object({
    username: z.string().min(3),
    email: z.string().email(),
    password: z.string().min(6),
});

type FormData = z.infer<typeof schema>;

const Register = () => {
    const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
        resolver: zodResolver(schema),
    });
    const navigate = useNavigate();

    useEffect(() => {
        if (localStorage.getItem("token")) {
            navigate("/dashboard");
        }

    }, []);

    const onSubmit = async (data: FormData) => {
        try {
            await registerApi(data);
            toast.success("Registered successfully. Please login.");
            navigate("/login");
        } catch (err) {
            console.error(err);
            toast.error("Registration failed");
        }
    };

    return (
        <div className="max-w-md mx-auto mt-20 p-4 shadow-lg border rounded">
            <h2 className="text-2xl mb-4">Register</h2>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div>
                    <input {...register("username")} placeholder="Username" className="border p-2 w-full" />
                    {errors.username && <span className="text-red-500">{errors.username.message}</span>}
                </div>
                <div>
                    <input {...register("email")} placeholder="Email" className="border p-2 w-full" />
                    {errors.email && <span className="text-red-500">{errors.email.message}</span>}
                </div>
                <div>
                    <input {...register("password")} type="password" placeholder="Password" className="border p-2 w-full" />
                    {errors.password && <span className="text-red-500">{errors.password.message}</span>}
                </div>
                <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded">Register</button>
                <div className="flex gap-1">
                    <p>Already have an account?</p>
                    <Link to={"/login"} className="text-blue-500">login</Link>
                </div>
            </form>
        </div>
    );
};

export default Register;