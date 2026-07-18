"use client";

import { useState, useEffect } from "react";
import { toast } from "sonner";
import { Receipt, Loader2 } from "lucide-react";
import api from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

interface MeterReading {
    ID: number;
    current_reading: number;
    previous_reading: number;
    consumption: number;
    reading_period: string;
    meter_id: number;
    status: string;
}

interface GeneratedBill {
    bill: {
        ID: number;
        bill_number: string;
        billing_period: string;
        total_consumption: number;
        total_amount: number;
        tax_amount: number;
        subsidy_amount: number;
        net_amount: number;
        outstanding_amount: number;
    };
    bill_items: Array<{
        consumption_units: number;
        rate_per_unit: number;
        amount: number;
        description: string;
    }>;
}

interface GenerateBillDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onSuccess: () => void;
}

export function GenerateBillDialog({
    open,
    onOpenChange,
    onSuccess,
}: GenerateBillDialogProps) {
    const [meterReadings, setMeterReadings] = useState<MeterReading[]>([]);
    const [selectedReadingId, setSelectedReadingId] = useState<string>("");
    const [taxRate, setTaxRate] = useState("8");
    const [dueDays, setDueDays] = useState("14");
    const [isLoading, setIsLoading] = useState(false);
    const [isFetching, setIsFetching] = useState(false);
    const [generatedBill, setGeneratedBill] = useState<GeneratedBill | null>(null);

    useEffect(() => {
        if (open) {
            fetchUnbilledReadings();
            setGeneratedBill(null);
            setSelectedReadingId("");
        }
    }, [open]);

    const fetchUnbilledReadings = async () => {
        setIsFetching(true);
        try {
            const response = await api.get("/bill/unbilled-readings");
            setMeterReadings(response.data || []);
        } catch {
            toast.error("Failed to fetch unbilled meter readings");
        } finally {
            setIsFetching(false);
        }
    };

    const handleGenerate = async () => {
        if (!selectedReadingId) {
            toast.error("Please select a meter reading");
            return;
        }

        setIsLoading(true);
        try {
            const response = await api.post("/bill/generate", {
                meter_reading_id: parseInt(selectedReadingId),
                tax_rate: parseFloat(taxRate),
                due_days: parseInt(dueDays),
            });

            setGeneratedBill(response.data);
            toast.success("Bill generated successfully!");
            onSuccess();
        } catch (error: unknown) {
            const err = error as { response?: { data?: { error?: string } } };
            toast.error(err?.response?.data?.error || "Failed to generate bill");
        } finally {
            setIsLoading(false);
        }
    };

    const handleClose = () => {
        setGeneratedBill(null);
        setSelectedReadingId("");
        onOpenChange(false);
    };

    const selectedReading = meterReadings.find(
        (r) => r.ID.toString() === selectedReadingId
    );

    return (
        <Dialog open={open} onOpenChange={handleClose}>
            <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                        <Receipt className="h-5 w-5" />
                        Generate Bill
                    </DialogTitle>
                    <DialogDescription>
                        Generate a bill from an unbilled meter reading. The bill will be calculated using the applicable tariff plan and subsidies.
                    </DialogDescription>
                </DialogHeader>

                {generatedBill ? (
                    <div className="space-y-4">
                        <Card className="bg-green-50 dark:bg-green-950">
                            <CardHeader className="pb-2">
                                <CardTitle className="text-lg text-green-700 dark:text-green-300">
                                    Bill Generated Successfully!
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-2 text-sm">
                                <div className="flex justify-between">
                                    <span className="text-muted-foreground">Bill Number:</span>
                                    <span className="font-mono">{generatedBill.bill.bill_number}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-muted-foreground">Billing Period:</span>
                                    <span>{generatedBill.bill.billing_period}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-muted-foreground">Total Consumption:</span>
                                    <span>{generatedBill.bill.total_consumption} units</span>
                                </div>
                                <Separator />
                                <div className="flex justify-between">
                                    <span className="text-muted-foreground">Total Amount:</span>
                                    <span>LKR {generatedBill.bill.total_amount.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-muted-foreground">Tax Amount:</span>
                                    <span>LKR {generatedBill.bill.tax_amount.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-muted-foreground">Subsidy:</span>
                                    <span className="text-green-600">-LKR {generatedBill.bill.subsidy_amount.toLocaleString()}</span>
                                </div>
                                <Separator />
                                <div className="flex justify-between font-semibold text-base">
                                    <span>Net Amount:</span>
                                    <span>LKR {generatedBill.bill.net_amount.toLocaleString()}</span>
                                </div>
                            </CardContent>
                        </Card>

                        {generatedBill.bill_items && generatedBill.bill_items.length > 0 && (
                            <Card>
                                <CardHeader className="pb-2">
                                    <CardTitle className="text-sm">Bill Items</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-2 text-sm">
                                    {generatedBill.bill_items.map((item, idx) => (
                                        <div key={idx} className="flex justify-between text-muted-foreground">
                                            <span>{item.description}</span>
                                            <span>LKR {item.amount.toLocaleString()}</span>
                                        </div>
                                    ))}
                                </CardContent>
                            </Card>
                        )}

                        <DialogFooter>
                            <Button onClick={handleClose}>Close</Button>
                        </DialogFooter>
                    </div>
                ) : (
                    <>
                        <div className="space-y-4 py-4">
                            <div className="space-y-2">
                                <Label>Meter Reading</Label>
                                {isFetching ? (
                                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                        <Loader2 className="h-4 w-4 animate-spin" />
                                        Loading unbilled readings...
                                    </div>
                                ) : meterReadings.length === 0 ? (
                                    <p className="text-sm text-muted-foreground">
                                        No unbilled meter readings available.
                                    </p>
                                ) : (
                                    <Select
                                        value={selectedReadingId}
                                        onValueChange={setSelectedReadingId}
                                    >
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select a meter reading" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {meterReadings.map((reading) => (
                                                <SelectItem
                                                    key={reading.ID}
                                                    value={reading.ID.toString()}
                                                >
                                                    {reading.reading_period} - {reading.consumption} units (Meter #{reading.meter_id})
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                )}
                            </div>

                            {selectedReading && (
                                <Card>
                                    <CardHeader className="pb-2">
                                        <CardTitle className="text-sm">Reading Details</CardTitle>
                                    </CardHeader>
                                    <CardContent className="space-y-1 text-sm">
                                        <div className="flex justify-between">
                                            <span className="text-muted-foreground">Period:</span>
                                            <span>{selectedReading.reading_period}</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-muted-foreground">Previous Reading:</span>
                                            <span>{selectedReading.previous_reading}</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-muted-foreground">Current Reading:</span>
                                            <span>{selectedReading.current_reading}</span>
                                        </div>
                                        <div className="flex justify-between font-medium">
                                            <span>Consumption:</span>
                                            <span>{selectedReading.consumption} units</span>
                                        </div>
                                    </CardContent>
                                </Card>
                            )}

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="taxRate">Tax Rate (%)</Label>
                                    <Input
                                        id="taxRate"
                                        type="number"
                                        value={taxRate}
                                        onChange={(e) => setTaxRate(e.target.value)}
                                        min="0"
                                        max="100"
                                        step="0.5"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="dueDays">Due Days</Label>
                                    <Input
                                        id="dueDays"
                                        type="number"
                                        value={dueDays}
                                        onChange={(e) => setDueDays(e.target.value)}
                                        min="1"
                                        max="90"
                                    />
                                </div>
                            </div>
                        </div>

                        <DialogFooter>
                            <Button variant="outline" onClick={handleClose}>
                                Cancel
                            </Button>
                            <Button
                                onClick={handleGenerate}
                                disabled={isLoading || !selectedReadingId}
                            >
                                {isLoading ? (
                                    <>
                                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                        Generating...
                                    </>
                                ) : (
                                    "Generate Bill"
                                )}
                            </Button>
                        </DialogFooter>
                    </>
                )}
            </DialogContent>
        </Dialog>
    );
}
