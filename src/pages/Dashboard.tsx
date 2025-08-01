import Navbar from "../components/Navbar";

const Dashboard = () => {
    return (
        <>
            <Navbar />
            <div className="max-w-5xl mx-auto mt-10 p-2">
                <h1 className="text-3xl font-bold mb-6">Dashboard</h1>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-white rounded shadow p-6">
                        <h2 className="text-xl font-semibold mb-2">Welcome</h2>
                        <p>This is your dashboard overview.</p>
                    </div>
                    <div className="bg-white rounded shadow p-6">
                        <h2 className="text-xl font-semibold mb-2">Statistics</h2>
                        <p>Feature widgets here later.</p>
                    </div>
                    <div className="bg-white rounded shadow p-6">
                        <h2 className="text-xl font-semibold mb-2">Notifications</h2>
                        <p>Upcoming features and notifications.</p>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Dashboard;