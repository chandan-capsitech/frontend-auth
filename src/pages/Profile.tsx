import { useEffect, useState } from "react";
import { getProfile, updateProfile, uploadProfilePic } from "../api/user";
import Navbar from "../components/Navbar";
import toast from "react-hot-toast";

const Profile = () => {
    const [profile, setProfile] = useState<any>(null);
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");

    useEffect(() => {
        const fetchProfile = async () => {
            const data = await getProfile();
            setProfile(data.result);
            setUsername(data.result.username);
            setEmail(data.result.email);
        };
        fetchProfile();
    }, []);

    const handleUpdate = async () => {
        await updateProfile({ username, email });
        toast.success("Profile updated");
    };

    const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            const res = await uploadProfilePic(e.target.files[0]);
            setProfile({ ...profile, profilePic: res.result });
        }
    };

    if (!profile) return <div>Loading...</div>;

    return (
        <>
            <Navbar />
            <div className="max-w-md mx-auto mt-10 space-y-4">
                {profile.profilePic ? (
                    <img
                        src={profile.profilePic}
                        alt="Profile"
                        className="w-32 h-32 rounded-full mx-auto"
                    />
                ) : (
                    <div className="w-32 h-32 rounded-full bg-gray-200 mx-auto" />
                )}
                <input type="file" onChange={handleUpload} />
                <div>
                    <input
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        className="border p-2 w-full"
                        placeholder="Username"
                    />
                </div>
                <div>
                    <input
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="border p-2 w-full"
                        placeholder="Email"
                    />
                </div>
                <button
                    onClick={handleUpdate}
                    className="bg-blue-600 text-white px-4 py-2 rounded w-full"
                >
                    Update Profile
                </button>
            </div>
        </>
    );
};

export default Profile;