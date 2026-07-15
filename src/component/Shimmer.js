import React from "react";

const Shimmer = () => {
    return (
        <div className="shimmer-container">
            {Array(15)
                .fill("")
                .map((_, index) => (
                    <div key={index} className="shimmer-card">
                        <div className="shimmer-img shimmer-animation"></div>
                        <div className="shimmer-title shimmer-animation"></div>
                        <div className="shimmer-tags shimmer-animation"></div>
                        <div className="shimmer-details">
                            <span className="shimmer-detail-item shimmer-animation"></span>
                            <span className="shimmer-detail-item shimmer-animation"></span>
                            <span className="shimmer-detail-item shimmer-animation"></span>
                        </div>
                    </div>
                ))}
        </div>
    );
};

export default Shimmer;
