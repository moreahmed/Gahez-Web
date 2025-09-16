export default interface IMenuItem {
    id: string;
    name: string;
    description: string;
    price: number;
    category: string;
    subCategory?: string;
    imageUrl: string;
    tags?: string;
    image?: string;
    isAvailable: boolean;
}