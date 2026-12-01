import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import api from "../services/api";

function Sidebar({ onNavigate }) {
    const location = useLocation();

    const [user, setUser] = useState(null);

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const response = await api.get("/auth/me");
                setUser(response.data);
            } catch (error) {
                console.error("Failed to fetch current user:", error);
            }
        };

        fetchUser();
    }, []);

    const isActive = (path) => location.pathname === path;

    const handleLogout = () => {
        localStorage.removeItem("token");
        window.location.href = "/login";
    };

    return (
        <aside className="sidebar">
            <div className="brand">
                <div className="brand-icon">
                    <svg
                            viewBox="0 0 64 44"
                            aria-hidden="true"
                        >
                            <path
                                d="M4 22
                                C15 7, 28 3, 32 3
                                C36 3, 49 7, 60 22
                                C49 37, 36 41, 32 41
                                C28 41, 15 37, 4 22Z"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.2"
                            />

                            <rect
                                x="23"
                                y="21"
                                width="4"
                                height="9"
                                rx="1"
                                fill="currentColor"
                            />

                            <rect
                                x="30"
                                y="16"
                                width="4"
                                height="14"
                                rx="1"
                                fill="currentColor"
                            />

                            <rect
                                x="37"
                                y="11"
                                width="4"
                                height="19"
                                rx="1"
                                fill="currentColor"
                            />
                        </svg>
                </div>

                <div>
                    <div className="brand-name">SpendWise</div>
                    <div className="brand-tagline">
                        Your money. Your picture.
                    </div>
                </div>
            </div>

            <nav className="nav">
                <Link
                    className={`nav-item ${isActive("/") ? "active" : ""}`}
                    to="/"
                    onClick={onNavigate}
                >
                    <span className="nav-icon">▣</span>
                    Dashboard
                </Link>

                <Link
                    className={`nav-item ${
                        isActive("/expenses") ? "active" : ""
                    }`}
                    to="/expenses"
                    onClick={onNavigate}
                >
                    <span className="nav-icon">▱</span>
                    Expenses
                </Link>

                <Link
                    className={`nav-item ${
                        isActive("/budgets") ? "active" : ""
                    }`}
                    to="/budgets"
                    onClick={onNavigate}
                >
                    <span className="nav-icon">◷</span>
                    Budgets
                </Link>

                <Link
                    className={`nav-item ${
                        isActive("/analytics") ? "active" : ""
                    }`}
                    to="/analytics"
                    onClick={onNavigate}
                >
                    <span className="nav-icon">⌁</span>
                    Analytics
                </Link>

                <Link
                    className={`nav-item ${
                        isActive("/settings") ? "active" : ""
                    }`}
                    to="/settings"
                    onClick={onNavigate}
                >
                    <span className="nav-icon">⚙</span>
                    Settings
                </Link>
            </nav>

            <div className="sidebar-bottom">
                <div className="user-card">
                    <div className="user-info">
                        <div className="avatar">
                            {user?.name
                                ? user.name
                                    .split(" ")
                                    .map((part) => part[0])
                                    .join("")
                                    .slice(0, 2)
                                    .toUpperCase()
                                : "U"}
                        </div>

                        <div>
                            <div className="user-name">
                                {user?.name || "User"}
                            </div>

                            <div className="user-email">
                                {user?.email || ""}
                            </div>
                        </div>
                    </div>

                    <button
                        className="logout-button"
                        onClick={handleLogout}
                    >
                        Logout
                    </button>
                </div>
            </div>
        </aside>
    );
}

export default Sidebar;