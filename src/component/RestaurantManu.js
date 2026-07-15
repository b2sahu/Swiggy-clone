import useFetchData from "../util/useFetchData";
import { CDN_URL } from "../util/contain";
import { useParams } from "react-router-dom";
import Shimmer from "./Shimmer";

const RestaurantManu = () => {

    const { resId } = useParams();
    const resMenu = useFetchData(resId);

    if (!resMenu) {
        return <Shimmer />;
    }

    // Safely find restaurant info dynamically across different possible cards
    const resInfo = resMenu?.cards?.find(x => x?.card?.card?.info)?.card?.card?.info || {};
    const {
        name,
        city,

        cuisines,
        avgRating,
        costForTwoMessage,
        totalRatingsString
    } = resInfo;

    console.log(resInfo);

    // Safely find grouped card containing menu items dynamically
    const groupedCard = resMenu?.cards?.find(x => x?.groupedCard)?.groupedCard;
    const itemCards = groupedCard?.cardGroupMap?.REGULAR?.cards || [];
    console.log(groupedCard);


    return (
        <div className="manu-container">
            {/* Restaurant Info Header */}
            <div className="restaurant-header">
                <div className="header-text">
                    <h2 className="restaurant-name">{name}</h2>
                    <p className="restaurant-cuisines">{cuisines?.join(', ')}</p>
                    <p className="restaurant-location">{city} {costForTwoMessage && `• ${costForTwoMessage}`}</p>
                </div>
                {avgRating && (
                    <div className="header-rating-card">
                        <span className="rating-value">⭐ {avgRating}</span>
                        <span className="rating-count">{totalRatingsString || "100+ ratings"}</span>
                    </div>
                )}
            </div>

            <div className="menu-divider"></div>

            {/* Menu Items Categories */}
            <div className="item-list">
                {
                    itemCards.map((cardItems, index) => {
                        const category = cardItems?.card?.card;
                        // Only render categories that actually contain items
                        if (!category?.itemCards) return null;

                        return (
                            <div key={category?.title || index} className="menu-category">
                                <h3 className="category-title">
                                    {category?.title} <span>({category?.itemCards?.length})</span>
                                </h3>
                                <div className="category-items-container">
                                    {
                                        category?.itemCards?.map((item) => {
                                            const { id,
                                                name,
                                                price,
                                                finalPrice,
                                                imageId,
                                                defaultPrice,
                                                description
                                            } = item?.card?.info;

                                            // Determine correct pricing logic (prevent duplicating original price as crossed out)
                                            const activePrice = finalPrice ? (finalPrice / 100) : (price / 100 || defaultPrice / 100);
                                            const originalPrice = finalPrice ? (defaultPrice / 100 || price / 100) : null;

                                            return (
                                                <div key={id} className={`menu-item-card ${!imageId ? "no-image" : ""}`}>
                                                    <div className="item-details">
                                                        <h4 className="item-name">{name}</h4>
                                                        <div className="item-price-wrapper">
                                                            <span className="item-price">Rs. {activePrice}</span>
                                                            {originalPrice && originalPrice !== activePrice && (
                                                                <span className="item-price-original">Rs. {originalPrice}</span>
                                                            )}
                                                        </div>
                                                        <p className="item-description">{description || ""}</p>
                                                    </div>
                                                    {imageId && (
                                                        <div className="item-image-wrapper">
                                                            <img src={CDN_URL + imageId} alt={name} className="item-image" />
                                                            <button className="add-button">ADD</button>
                                                        </div>
                                                    )}
                                                </div>
                                            )
                                        })
                                    }
                                </div>
                            </div>
                        )
                    })
                }
            </div>
        </div>
    );
};

export default RestaurantManu;