package controllers

import (
	"context"
	"fmt"
	"math"
	"net/http"
	"sort"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/ireallywantthatname/utility/initializers"
	"github.com/ireallywantthatname/utility/models"
	"gorm.io/gorm"
)

// GenerateBillRequest represents the request to generate a bill
type GenerateBillRequest struct {
	MeterReadingID uint    `json:"meter_reading_id" binding:"required"`
	TaxRate        float64 `json:"tax_rate"` // Tax rate as percentage (e.g., 8 for 8%)
	DueDays        int     `json:"due_days"` // Number of days until due date
}

// GenerateBillResponse represents the generated bill response
type GenerateBillResponse struct {
	Bill      models.Bill       `json:"bill"`
	BillItems []models.BillItem `json:"bill_items"`
}

// BillGenerate generates a bill from a meter reading
func BillGenerate(c *gin.Context) {
	var req GenerateBillRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	// Get current user ID from context
	userID, exists := c.Get("userID")
	if !exists {
		c.JSON(http.StatusUnauthorized, gin.H{"error": "User not authenticated"})
		return
	}

	// Default values
	if req.TaxRate == 0 {
		req.TaxRate = 8.0 // 8% default tax
	}
	if req.DueDays == 0 {
		req.DueDays = 14 // 14 days default due period
	}

	// 1. Get the meter reading
	var meterReading models.MeterReading
	if err := initializers.DB.First(&meterReading, req.MeterReadingID).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Meter reading not found"})
		return
	}

	// Check if meter reading already has a bill item (already billed)
	var existingBillItem models.BillItem
	if err := initializers.DB.Where("meter_reading_id = ?", req.MeterReadingID).First(&existingBillItem).Error; err == nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "This meter reading has already been billed"})
		return
	}

	// 2. Get the meter and its service connection
	var meter models.Meter
	if err := initializers.DB.First(&meter, meterReading.MeterId).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Meter not found"})
		return
	}

	// 3. Get the service connection
	var serviceConnection models.ServiceConnection
	if err := initializers.DB.First(&serviceConnection, meter.ServiceConnectionID).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Service connection not found"})
		return
	}

	// 4. Get the active customer tariff for this service connection
	now := time.Now()
	var customerTariff models.CustomerTariff
	if err := initializers.DB.Where(
		"service_connection_id = ? AND assigned_from <= ? AND assigned_to >= ?",
		serviceConnection.ID, now, now,
	).First(&customerTariff).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "No active tariff plan found for this service connection"})
		return
	}

	// 5. Get the tariff plan with its slabs
	var tariffPlan models.TariffPlan
	if err := initializers.DB.Preload("TariffSlab", func(db *gorm.DB) *gorm.DB {
		return db.Order("range_start ASC")
	}).First(&tariffPlan, customerTariff.TariffPlanID).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Tariff plan not found"})
		return
	}

	// 6. Get the subsidy if applicable
	var subsidy models.Subsidy
	var subsidyPercent float64 = 0
	if customerTariff.SubsidyId > 0 {
		if err := initializers.DB.Where(
			"id = ? AND status = ? AND effective_from <= ? AND effective_to >= ?",
			customerTariff.SubsidyId, models.ACTIVE, now, now,
		).First(&subsidy).Error; err == nil {
			subsidyPercent = float64(subsidy.DiscountPrecent)
		}
	}

	// 7. Calculate bill amounts using tiered tariff slabs
	consumption := float64(meterReading.Consumption)
	billItems := calculateBillItems(consumption, tariffPlan.TariffSlab, req.MeterReadingID)

	// Calculate totals
	var totalAmount float64 = float64(tariffPlan.FixedMonthlyCharge) // Start with fixed charge
	for _, item := range billItems {
		totalAmount += item.Amount
	}

	// Apply tax
	taxAmount := totalAmount * (req.TaxRate / 100)

	// Apply subsidy
	subsidyAmount := totalAmount * (subsidyPercent / 100)

	// Calculate net amount
	netAmount := totalAmount + taxAmount - subsidyAmount

	// 8. Generate bill number
	billNumber := generateBillNumber(serviceConnection.ConnectionNumber)

	// 9. Create the bill
	bill := models.Bill{
		BillNumber:          billNumber,
		BillingPeriod:       meterReading.ReadingPeriod,
		BillDate:            time.Now(),
		DueDate:             time.Now().AddDate(0, 0, req.DueDays),
		TotalConsumption:    consumption,
		TotalAmount:         math.Round(totalAmount*100) / 100,
		TaxAmount:           math.Round(taxAmount*100) / 100,
		SubsidyAmount:       math.Round(subsidyAmount*100) / 100,
		NetAmount:           math.Round(netAmount*100) / 100,
		AmountPaid:          0,
		OutstandingAmount:   math.Round(netAmount*100) / 100,
		Status:              models.ACTIVE,
		ServiceConnectionId: serviceConnection.ID,
		GeneratedBy:         userID.(uint),
	}

	// Start transaction
	tx := initializers.DB.Begin()

	if err := tx.Create(&bill).Error; err != nil {
		tx.Rollback()
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to create bill"})
		return
	}

	// 10. Create bill items
	var createdBillItems []models.BillItem
	for _, item := range billItems {
		item.BillId = bill.ID
		if err := tx.Create(&item).Error; err != nil {
			tx.Rollback()
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to create bill items"})
			return
		}
		createdBillItems = append(createdBillItems, item)
	}

	// 11. Update meter reading status to indicate it's been billed
	if err := tx.Model(&meterReading).Update("status", models.INACTIVE).Error; err != nil {
		tx.Rollback()
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to update meter reading status"})
		return
	}

	tx.Commit()

	c.JSON(http.StatusOK, GenerateBillResponse{
		Bill:      bill,
		BillItems: createdBillItems,
	})
}

// calculateBillItems calculates bill items based on tiered tariff slabs
func calculateBillItems(consumption float64, slabs []models.TariffSlab, meterReadingID uint) []models.BillItem {
	var billItems []models.BillItem

	// Sort slabs by range_start
	sort.Slice(slabs, func(i, j int) bool {
		return slabs[i].RangeStart < slabs[j].RangeStart
	})

	remainingConsumption := consumption

	for _, slab := range slabs {
		if remainingConsumption <= 0 {
			break
		}

		// Calculate units in this slab
		slabRange := slab.RangeEnd - slab.RangeStart
		unitsInSlab := math.Min(remainingConsumption, slabRange)

		// Only if consumption falls into this slab
		if consumption > slab.RangeStart {
			actualUnits := math.Min(unitsInSlab, consumption-slab.RangeStart)
			if actualUnits > 0 && actualUnits <= slabRange {
				amount := actualUnits * slab.RatePerUnit

				billItem := models.BillItem{
					ConsumptionUnits: actualUnits,
					RatePerUnit:      slab.RatePerUnit,
					Amount:           math.Round(amount*100) / 100,
					Description:      fmt.Sprintf("Units %.0f-%.0f @ %.2f per unit", slab.RangeStart, slab.RangeEnd, slab.RatePerUnit),
					MeterReadingId:   meterReadingID,
					TariffSlabId:     slab.ID,
				}
				billItems = append(billItems, billItem)
			}
		}

		remainingConsumption -= slabRange
	}

	return billItems
}

// generateBillNumber generates a unique bill number
func generateBillNumber(connectionNumber string) string {
	timestamp := time.Now().Format("20060102150405")
	return fmt.Sprintf("BILL-%s-%s", connectionNumber, timestamp)
}

// GetUnbilledMeterReadings returns meter readings that haven't been billed yet
func GetUnbilledMeterReadings(c *gin.Context) {
	var meterReadings []models.MeterReading

	// Get meter readings that don't have associated bill items
	subQuery := initializers.DB.Table("bill_items").Select("meter_reading_id")

	if err := initializers.DB.Where("id NOT IN (?) AND status = ?", subQuery, models.ACTIVE).
		Find(&meterReadings).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to fetch unbilled meter readings"})
		return
	}

	c.JSON(http.StatusOK, meterReadings)
}

func BillIndex(c *gin.Context) {

	ctx := context.Background()
	result, err := gorm.G[models.Bill](initializers.DB).Find(ctx)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	} else {
		c.JSON(http.StatusOK, result)
	}

}

func BillShow(c *gin.Context) {
	id := c.Params.ByName("id")
	ctx := context.Background()
	result, err := gorm.G[models.Bill](initializers.DB).Where("id = ?", id).First(ctx)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	} else {
		c.JSON(http.StatusOK, result)
	}
}

func BillUpdate(c *gin.Context) {
	var bill models.Bill
	if err := c.ShouldBind(&bill); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	id := c.Params.ByName("id")
	ctx := context.Background()
	result, err := gorm.G[models.Bill](initializers.DB).Where("id = ?", id).Updates(ctx, models.Bill{BillNumber: bill.BillNumber, BillingPeriod: bill.BillingPeriod, BillDate: bill.BillDate, DueDate: bill.DueDate, TotalConsumption: bill.TotalConsumption, TotalAmount: bill.TotalAmount, TaxAmount: bill.TaxAmount, SubsidyAmount: bill.SubsidyAmount, NetAmount: bill.NetAmount, AmountPaid: bill.AmountPaid, OutstandingAmount: bill.OutstandingAmount, Status: bill.Status, ServiceConnectionId: bill.ServiceConnectionId, GeneratedBy: bill.GeneratedBy})
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	} else {
		c.JSON(http.StatusOK, result)
	}
}

func BillDelete(c *gin.Context) {
	id := c.Params.ByName("id")
	ctx := context.Background()
	result, err := gorm.G[models.Bill](initializers.DB).Where("id = ?", id).Delete(ctx)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	} else {
		c.JSON(http.StatusOK, result)
	}
}
