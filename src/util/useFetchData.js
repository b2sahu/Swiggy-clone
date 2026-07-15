import { useEffect, useState } from "react";
import { MENU_API } from "../util/contain";


const useFetchData = (resId) => {

    const [resMenu, setResMenu] = useState(null);

    useEffect(() => {
        fetchManu();
    }, [resId]);

    const fetchManu = async () => {
        // Fallback to default restaurant ID if no resId is provided
        const restaurantId = resId;
        const dynamicMenuApi = MENU_API + restaurantId;

        try {
            const data = await fetch(dynamicMenuApi);
            const json = await data.json();
            setResMenu(json.data);
        } catch (error) {
            console.error("Error fetching menu:", error);
        }


    };
    return resMenu;
}
export default useFetchData;