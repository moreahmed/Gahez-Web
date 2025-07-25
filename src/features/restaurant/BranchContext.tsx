import { createContext, useContext, useState } from "react";

export interface BranchContextType {
    selectedBranchId?: string;
    setSelectedBranchId: (branchId: string) => void;
}

const BranchContext = createContext<BranchContextType | undefined>(undefined);

export const BranchProvider = ({ children }: { children: React.ReactNode }) => {

    const [selectedBranchId, setSelectedBranchId] = useState<string | undefined>(undefined);

    const value = {
        selectedBranchId,
        setSelectedBranchId: (branchId: string) => setSelectedBranchId(branchId),
    };
    
    return (
        <BranchContext.Provider value={value}>
            {children}
        </BranchContext.Provider>
    );
}

export const useBranch = () => {
    const context = useContext(BranchContext);
    if (!context) {
        throw new Error("useBranch must be used within a BranchProvider");
    }
    return context;
}