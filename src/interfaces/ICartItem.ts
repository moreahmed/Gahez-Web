import IMenuItem from "./IMenuItem";

export default class CartItem {
    itemId: string;
    item: IMenuItem;
    comment: string;
    quantity: number;

    constructor(itemId: string, item: IMenuItem, comment: string, quantity: number) {
        this.itemId = itemId;
        this.item = item;
        this.comment = comment;
        this.quantity = quantity;
    }
}