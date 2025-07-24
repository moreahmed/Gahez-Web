import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import IMenuItem from "../../interfaces/IMenuItem";
import api from "../../utils/api";
import FileService from "../../services/fileService";
import { Icon } from "@iconify/react";

export default function ItemPreview(){
    
    const { itemId } = useParams<{ itemId: string }>();
    const [item, setItem] = useState<IMenuItem | null>(null);

    useEffect(() => {
        const fetchItem = async () => {
            const response = await api.get(`/Item/${itemId}`);
            if (response.status !== 200) {
                console.error("Failed to fetch item");
                return;
            }

            // Extract image presigned URL
            const image = await FileService.getPresignedUrl(response.data.imageUrl);

            setItem({ ...response.data, image });
        };

        fetchItem();
    }, [itemId]);

    return (

        <div className=" p-6 ">
            {item ? (
                <div >
                    <h2 className="text-2xl font-bold mb-4 text-color-primary font-heading">{item.name}</h2>
                    <img src={item.image} alt={item.name} className="w-full h-64 object-cover rounded-lg mb-4" />
                    <p className="text-text-secondary mb-4">{item.description}</p>
                    <p className="text-lg font-semibold text-color-primary">Price: ${item.price.toFixed(2)}</p>
                    <p className="text-sm text-text-secondary mt-2">Category: {item.category}</p>
                    <p className="text-sm text-text-secondary mt-2">Preparation Time: {item.preparationTime} minutes</p>
                </div>
            ) : (
                <div className="text-center text-text-secondary">
                    <p>Loading item details...</p>
                </div>
            )}

            <button className="bg-primary w-full mt-4 px-4 py-2 bg-color-primary text-text-white rounded-sm flex items-center justify-center hover:bg-color-primary-hover transition-all duration-200 gap-2">
                <p >Add to Cart</p>
                <Icon icon="mynaui:cart-solid"/>
            </button>
        </div>

    )
}