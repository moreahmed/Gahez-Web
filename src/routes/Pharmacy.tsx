import { useParams } from "react-router-dom";
import PharmacyMenu from "../features/pharmacy/PharmacyMenu";
import { useEffect } from "react";
import { useBranch } from "../features/pharmacy/PharmacyContext";
import HomeNavigationButton from "../components/HomeNavigationButton";
import PharmacyCartOverlay from "../features/cart/BranchCartOverlay";

export default function PharmacyPage() {

  const { pharmacyId } = useParams<{ pharmacyId: string }>();
  const { setSelectedBranchId } = useBranch();

  if (!pharmacyId) {
    return <div>Error: Pharmacy ID is missing.</div>;
  }

  useEffect(() => {
    setSelectedBranchId(pharmacyId);
  }, [pharmacyId]);

  return (
    <div className="min-h-screen bg-bg-secondary p-3">
      <div className="max-w-6xl mx-auto space-y-8">

        <HomeNavigationButton pos={{ x: 20, y: 20 }} />

        {/* Restaurant Menu Section */}
        <div>
          <PharmacyMenu />
        </div>

        <PharmacyCartOverlay/>
      </div>
    </div>
  );
}