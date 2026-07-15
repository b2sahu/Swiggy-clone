import React from "react";
import { CDN_URL } from "../util/contain";
const RestaurantCard = (props) => {

    const style = {
        backgroundColor: "#f0f0f0"
    };

    const { resData } = props;
    const {
        name,
        costForTwo,
        cloudinaryImageId,
        cuisines,
        sla,
        avgRatingString,
        totalRatingsString
    } = resData?.info;

    console.log(resData?.info.avgRatingString)

    return (
        <div className="res-card" style={style}>
            <img
                className="res-logo"
                alt="food-logo"
                src={CDN_URL + cloudinaryImageId}
            />
            <h3>{name}</h3>
            <h4>Rs. {costForTwo}</h4>
            <h4>{cuisines.join(', ')}</h4>
            <h4>{avgRatingString}</h4>
            <h4>{totalRatingsString} Star</h4>
            <h4>{sla.slaString} </h4>
        </div>
    )
};
export default RestaurantCard;