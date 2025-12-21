import { Activity } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function DashboardPage() {
  return (
    <div className="w-full">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold">Dashboard Overview</h1>
      </div>

      <div className="mt-8">
        <h2 className="font-semibold text-lg mb-4">Key Metrics</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-5">
          <Card className="hover:shadow-md transition-shadow duration-300 cursor-pointer">
            <CardContent className="flex flex-col items-center justify-center gap-3 p-5"></CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow duration-300 cursor-pointer">
            <CardContent className="flex flex-col items-center justify-center gap-3 p-5"></CardContent>
          </Card>
        </div>

        <div className="mt-8">
          <h2 className="text-lg font-semibold flex items-center gap-1 mb-4">
            <Activity className="h-5 w-5" />
            Recent Activity
          </h2>

          <Card>
            <CardContent className="p-0"></CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
