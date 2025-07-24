export default interface IBranchInfo {
    branchId: string;
    branchAddress: string;
    branchPhoneNumber: string;
    restaurantId: string;
    restaurantName: string;
    minWaitingTime: number;
    maxWaitingTime: number;
    freeTables: number;
    totalTables: number;
    ordersInQueue: number;
}