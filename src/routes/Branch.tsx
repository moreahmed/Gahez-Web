import BranchStatus from "../features/restaurant/BranchStatus";
import RestaurantMenu from "../features/restaurant/RestaurantMenu";

export default function BranchPage() {
  return (
    <div className="min-h-screen bg-bg-secondary p-3">
      <div className="max-w-6xl mx-auto space-y-8">

        {/* Branch Status Section */}
        <div>
          <BranchStatus />
        </div>

        {/* Restaurant Menu Section */}
        <div>
          <RestaurantMenu />
        </div>
      </div>
    </div>
  );
}