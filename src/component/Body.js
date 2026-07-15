import RestaurantCard from "./RestaurantCard";
import { useState, useEffect } from "react";
import { swiggy_API } from "../util/contain";
import Shimmer from "./Shimmer";
import resList from "../util/mockData";
import { Link } from "react-router-dom";

const Body = () => {
    const [allRestaurants, setAllRestaurants] = useState([]);
    const [filteredRestaurants, setFilteredRestaurants] = useState([]);
    const [searchText, setSearchText] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchData();
    }, []);

    // Map mock data structure (data) to match Swiggy API structure (info)
    const mapMockData = (mockList) => {
        return mockList.map((res) => {
            if (res.info) return res;
            return {
                ...res,
                info: {
                    id: res.data?.id,
                    name: res.data?.name,
                    costForTwo: res.data?.costForTwoString || `₹${(res.data?.costForTwo || 0) / 100} FOR TWO`,
                    cloudinaryImageId: res.data?.cloudinaryImageId,
                    cuisines: res.data?.cuisines || [],
                    sla: {
                        slaString: res.data?.sla?.slaString || res.data?.slaString || `${res.data?.deliveryTime || 30} MINS`
                    },
                    avgRatingString: res.data?.avgRating || res.data?.avgRatingString || "3.8",
                    totalRatingsString: res.data?.totalRatingsString || `${res.data?.totalRatings || 100}+ ratings`
                }
            };
        });
    };

    const fetchData = async () => {
        try {
            setLoading(true);
            const data = await fetch(swiggy_API);
            if (!data.ok) throw new Error(`HTTP error! Status: ${data.status}`);

            const json = await data.json();
            // Try different possible JSON paths in Swiggy response
            const restaurants =
                json?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants ||
                json?.data?.cards[2]?.card?.card?.gridElements?.infoWithStyle?.restaurants ||
                json?.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle?.restaurants;

            if (restaurants && restaurants.length > 0) {
                setAllRestaurants(restaurants);
                setFilteredRestaurants(restaurants);
            } else {
                throw new Error("Empty restaurant list in Swiggy API response");
            }
        } catch (error) {
            console.warn("Swiggy API fetch failed, loading mock data fallback:", error);
            const fallbackMapped = mapMockData(resList);
            setAllRestaurants(fallbackMapped);
            setFilteredRestaurants(fallbackMapped);
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = () => {
        const filtered = allRestaurants.filter((res) =>
            res.info.name.toLowerCase().includes(searchText.toLowerCase())
        );
        setFilteredRestaurants(filtered);
    };

    const handleFilterTopRated = () => {
        const filteredList = allRestaurants.filter(
            (res) => parseFloat(res.info.avgRatingString || res.info.avgRating || 0) > 4
        );
        setFilteredRestaurants(filteredList);
    };

    const handleReset = () => {
        setSearchText("");
        setFilteredRestaurants(allRestaurants);
    };

    if (loading) {
        return <Shimmer />;
    }

    return (
        <div className="body">
            <div className="hero-banner">
                <div className="hero-content">
                    <h1>Craving something delicious?</h1>
                    <p>Find the best restaurants and street foods near you</p>
                    <div className="search-bar-container">
                        <input
                            type="text"
                            placeholder="Search for restaurants, cuisines..."
                            className="search-input"
                            value={searchText}
                            onChange={(e) => setSearchText(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === "Enter") handleSearch();
                            }}
                        />
                        <button className="search-btn" onClick={handleSearch}>
                            Search
                        </button>
                    </div>
                </div>
            </div>

            <div className="controls-container">
                <div className="filter-chips">
                    <button className="filter-btn primary-filter" onClick={handleFilterTopRated}>
                        ⭐ Top Rated (4.0+)
                    </button>
                    {(searchText || filteredRestaurants.length !== allRestaurants.length) && (
                        <button className="filter-btn reset-filter" onClick={handleReset}>
                            Reset Filters
                        </button>
                    )}
                </div>
                <div className="results-count">
                    Showing {filteredRestaurants.length} restaurants
                </div>
            </div>

            {filteredRestaurants.length === 0 ? (
                <div className="no-results-container">
                    <div className="no-results-emoji">🍽️</div>
                    <h3>No restaurants found matching your criteria</h3>
                    <p>Try searching for a different keyword or reset filters.</p>
                    <button className="reset-btn-large" onClick={handleReset}>
                        View All Restaurants
                    </button>
                </div>
            ) : (
                <div className="res-container">
                    {filteredRestaurants.map((restaurant) => (
                        <Link key={restaurant.info.id} to={"/restaurants/" + restaurant.info.id} className="res-card-link">
                            <RestaurantCard resData={restaurant} />
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Body;