import { useRouteError, Link } from "react-router-dom";

const Error = () => {
    const err = useRouteError();
    console.error(err);

    return (
        <div className="error-container">
            <div className="error-card">
                <div className="error-emoji">🍕💔</div>
                <h1>Oops! Something went wrong</h1>
                <p className="error-msg-tag">We couldn't serve this page to you.</p>
                <div className="error-details">
                    <code>{err.status} {err.statusText}</code>
                    {err.message && <p className="error-message-desc">{err.message}</p>}
                </div>
                <Link to="/" className="error-home-btn">
                    🏠 Return to Home Page
                </Link>
            </div>
        </div>
    );
};

export default Error;