import api from "../../utils/api";
import ICustomizationCategory from "./models/CustomizationCategory";

export default class CustomizationService {


    static async getItemCustomizations(itemId: string) : Promise<ICustomizationCategory[]> {
        const res = await api.get(`Customization/item/${itemId}/customizations`);
        return res.data;
    }

}
