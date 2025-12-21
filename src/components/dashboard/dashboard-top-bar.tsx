import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

export function DashboardTopBar() {
  return (
    <div className="fixed top-0 left-0 right-0 bg-secondary w-full h-17.5 flex items-center border-b shadow-sm border-gray-200 z-40">
      <div className="w-full flex items-center justify-between px-4">
        <div className="font-bold text-lg">
          Yet another utility management system
        </div>

        <div className="flex items-center gap-4">
          <Input
            type="search"
            placeholder="Search"
            className="hidden md:block w-64"
          />

          <Search className="h-5 w-5 block md:hidden cursor-pointer" />
        </div>
      </div>
    </div>
  );
}
