package controllers

import (
	"net/http"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/ireallywantthatname/utility/initializers"
	"github.com/ireallywantthatname/utility/models"
)

// DashboardStats represents the main dashboard statistics
type DashboardStats struct {
	TotalRevenue          float64 `json:"total_revenue"`
	RevenueGrowth         float64 `json:"revenue_growth"`
	TotalCustomers        int64   `json:"total_customers"`
	CustomerGrowth        float64 `json:"customer_growth"`
	ActiveConnections     int64   `json:"active_connections"`
	ConnectionGrowth      float64 `json:"connection_growth"`
	TotalConsumption      float64 `json:"total_consumption"`
	ConsumptionGrowth     float64 `json:"consumption_growth"`
	PendingBills          int64   `json:"pending_bills"`
	OverdueBills          int64   `json:"overdue_bills"`
	TotalPaymentsToday    float64 `json:"total_payments_today"`
	UnbilledMeterReadings int64   `json:"unbilled_meter_readings"`
}

// MonthlyRevenue represents monthly revenue data
type MonthlyRevenue struct {
	Month       string  `json:"month"`
	Revenue     float64 `json:"revenue"`
	Payments    float64 `json:"payments"`
	Outstanding float64 `json:"outstanding"`
}

// ConsumptionByType represents consumption breakdown by utility type
type ConsumptionByType struct {
	UtilityType string  `json:"utility_type"`
	Consumption float64 `json:"consumption"`
	Revenue     float64 `json:"revenue"`
}

// CustomersByType represents customer breakdown by type
type CustomersByType struct {
	CustomerType string `json:"customer_type"`
	Count        int64  `json:"count"`
}

// RecentActivity represents recent system activity
type RecentActivity struct {
	Type        string    `json:"type"`
	Description string    `json:"description"`
	Amount      float64   `json:"amount,omitempty"`
	Timestamp   time.Time `json:"timestamp"`
}

// GetDashboardStats returns the main dashboard statistics
func GetDashboardStats(c *gin.Context) {
	ctx := c.Request.Context()
	var stats DashboardStats

	// Get current month start and end
	now := time.Now()
	currentMonthStart := time.Date(now.Year(), now.Month(), 1, 0, 0, 0, 0, time.Local)
	lastMonthStart := currentMonthStart.AddDate(0, -1, 0)
	lastMonthEnd := currentMonthStart.Add(-time.Nanosecond)

	// Total Revenue (from bills this month)
	var currentRevenue, lastRevenue float64
	initializers.DB.WithContext(ctx).Model(&models.Bill{}).
		Where("bill_date >= ?", currentMonthStart).
		Select("COALESCE(SUM(net_amount), 0)").
		Scan(&currentRevenue)

	initializers.DB.WithContext(ctx).Model(&models.Bill{}).
		Where("bill_date >= ? AND bill_date <= ?", lastMonthStart, lastMonthEnd).
		Select("COALESCE(SUM(net_amount), 0)").
		Scan(&lastRevenue)

	stats.TotalRevenue = currentRevenue
	if lastRevenue > 0 {
		stats.RevenueGrowth = ((currentRevenue - lastRevenue) / lastRevenue) * 100
	}

	// Total Customers
	var currentCustomers, lastMonthCustomers int64
	initializers.DB.WithContext(ctx).Model(&models.Customer{}).Count(&currentCustomers)
	initializers.DB.WithContext(ctx).Model(&models.Customer{}).
		Where("created_at < ?", currentMonthStart).Count(&lastMonthCustomers)

	stats.TotalCustomers = currentCustomers
	if lastMonthCustomers > 0 {
		stats.CustomerGrowth = ((float64(currentCustomers) - float64(lastMonthCustomers)) / float64(lastMonthCustomers)) * 100
	}

	// Active Connections
	var activeConnections, lastMonthActiveConnections int64
	initializers.DB.WithContext(ctx).Model(&models.ServiceConnection{}).
		Where("status = ?", models.ACTIVE).Count(&activeConnections)
	initializers.DB.WithContext(ctx).Model(&models.ServiceConnection{}).
		Where("status = ? AND created_at < ?", models.ACTIVE, currentMonthStart).Count(&lastMonthActiveConnections)

	stats.ActiveConnections = activeConnections
	if lastMonthActiveConnections > 0 {
		stats.ConnectionGrowth = ((float64(activeConnections) - float64(lastMonthActiveConnections)) / float64(lastMonthActiveConnections)) * 100
	}

	// Total Consumption this month
	var currentConsumption, lastConsumption float64
	initializers.DB.WithContext(ctx).Model(&models.Bill{}).
		Where("bill_date >= ?", currentMonthStart).
		Select("COALESCE(SUM(total_consumption), 0)").
		Scan(&currentConsumption)

	initializers.DB.WithContext(ctx).Model(&models.Bill{}).
		Where("bill_date >= ? AND bill_date <= ?", lastMonthStart, lastMonthEnd).
		Select("COALESCE(SUM(total_consumption), 0)").
		Scan(&lastConsumption)

	stats.TotalConsumption = currentConsumption
	if lastConsumption > 0 {
		stats.ConsumptionGrowth = ((currentConsumption - lastConsumption) / lastConsumption) * 100
	}

	// Pending Bills (where outstanding_amount > 0 and not overdue)
	initializers.DB.WithContext(ctx).Model(&models.Bill{}).
		Where("outstanding_amount > 0 AND due_date >= ?", now).Count(&stats.PendingBills)

	// Overdue Bills
	initializers.DB.WithContext(ctx).Model(&models.Bill{}).
		Where("outstanding_amount > 0 AND due_date < ?", now).Count(&stats.OverdueBills)

	// Total Payments Today
	todayStart := time.Date(now.Year(), now.Month(), now.Day(), 0, 0, 0, 0, time.Local)
	initializers.DB.WithContext(ctx).Model(&models.Payment{}).
		Where("payment_date >= ?", todayStart).
		Select("COALESCE(SUM(amount), 0)").
		Scan(&stats.TotalPaymentsToday)

	// Unbilled Meter Readings
	initializers.DB.WithContext(ctx).Model(&models.MeterReading{}).
		Where("id NOT IN (SELECT DISTINCT meter_reading_id FROM bill_items WHERE meter_reading_id IS NOT NULL)").
		Count(&stats.UnbilledMeterReadings)

	c.JSON(http.StatusOK, stats)
}

// GetMonthlyRevenue returns revenue data for the last 12 months
func GetMonthlyRevenue(c *gin.Context) {
	ctx := c.Request.Context()
	var result []MonthlyRevenue

	now := time.Now()
	for i := 11; i >= 0; i-- {
		monthStart := time.Date(now.Year(), now.Month()-time.Month(i), 1, 0, 0, 0, 0, time.Local)
		monthEnd := monthStart.AddDate(0, 1, 0).Add(-time.Nanosecond)

		var revenue, payments, outstanding float64

		// Total billed amount for the month
		initializers.DB.WithContext(ctx).Model(&models.Bill{}).
			Where("bill_date >= ? AND bill_date <= ?", monthStart, monthEnd).
			Select("COALESCE(SUM(net_amount), 0)").
			Scan(&revenue)

		// Total payments received for the month
		initializers.DB.WithContext(ctx).Model(&models.Payment{}).
			Where("payment_date >= ? AND payment_date <= ?", monthStart, monthEnd).
			Select("COALESCE(SUM(amount), 0)").
			Scan(&payments)

		// Outstanding for bills from this month
		initializers.DB.WithContext(ctx).Model(&models.Bill{}).
			Where("bill_date >= ? AND bill_date <= ?", monthStart, monthEnd).
			Select("COALESCE(SUM(outstanding_amount), 0)").
			Scan(&outstanding)

		result = append(result, MonthlyRevenue{
			Month:       monthStart.Format("Jan 2006"),
			Revenue:     revenue,
			Payments:    payments,
			Outstanding: outstanding,
		})
	}

	c.JSON(http.StatusOK, result)
}

// GetConsumptionByType returns consumption breakdown by utility type
func GetConsumptionByType(c *gin.Context) {
	ctx := c.Request.Context()

	type consumptionResult struct {
		UtilityTypeName string  `json:"utility_type_name"`
		Consumption     float64 `json:"consumption"`
		Revenue         float64 `json:"revenue"`
	}

	var results []consumptionResult

	// Get consumption grouped by utility type
	query := `
		SELECT 
			ut.name as utility_type_name,
			COALESCE(SUM(b.total_consumption), 0) as consumption,
			COALESCE(SUM(b.net_amount), 0) as revenue
		FROM bills b
		JOIN service_connections sc ON b.service_connection_id = sc.id
		JOIN utility_types ut ON sc.utility_type_id = ut.id
		WHERE b.deleted_at IS NULL
		GROUP BY ut.id, ut.name
	`

	initializers.DB.WithContext(ctx).Raw(query).Scan(&results)

	var response []ConsumptionByType
	for _, r := range results {
		response = append(response, ConsumptionByType{
			UtilityType: r.UtilityTypeName,
			Consumption: r.Consumption,
			Revenue:     r.Revenue,
		})
	}

	c.JSON(http.StatusOK, response)
}

// GetCustomersByType returns customer count breakdown by type
func GetCustomersByType(c *gin.Context) {
	ctx := c.Request.Context()

	type result struct {
		CustomerType string `json:"customer_type"`
		Count        int64  `json:"count"`
	}

	var results []result

	initializers.DB.WithContext(ctx).Model(&models.Customer{}).
		Select("customer_type, COUNT(*) as count").
		Group("customer_type").
		Scan(&results)

	var response []CustomersByType
	for _, r := range results {
		response = append(response, CustomersByType{
			CustomerType: r.CustomerType,
			Count:        r.Count,
		})
	}

	c.JSON(http.StatusOK, response)
}

// GetRecentActivity returns recent system activities
func GetRecentActivity(c *gin.Context) {
	ctx := c.Request.Context()
	var activities []RecentActivity

	// Recent payments
	var payments []models.Payment
	initializers.DB.WithContext(ctx).
		Order("payment_date desc").
		Limit(5).
		Find(&payments)

	for _, p := range payments {
		activities = append(activities, RecentActivity{
			Type:        "payment",
			Description: "Payment received - Ref: " + p.ReferenceNumber,
			Amount:      p.Amount,
			Timestamp:   p.PaymentDate,
		})
	}

	// Recent bills
	var bills []models.Bill
	initializers.DB.WithContext(ctx).
		Order("bill_date desc").
		Limit(5).
		Find(&bills)

	for _, b := range bills {
		activities = append(activities, RecentActivity{
			Type:        "bill",
			Description: "Bill generated - " + b.BillNumber,
			Amount:      b.NetAmount,
			Timestamp:   b.BillDate,
		})
	}

	// Recent customers
	var customers []models.Customer
	initializers.DB.WithContext(ctx).
		Order("created_at desc").
		Limit(5).
		Find(&customers)

	for _, c := range customers {
		activities = append(activities, RecentActivity{
			Type:        "customer",
			Description: "New customer registered - " + c.Name,
			Timestamp:   c.CreatedAt,
		})
	}

	// Sort by timestamp and limit to 10
	// Simple bubble sort for small list
	for i := 0; i < len(activities)-1; i++ {
		for j := 0; j < len(activities)-i-1; j++ {
			if activities[j].Timestamp.Before(activities[j+1].Timestamp) {
				activities[j], activities[j+1] = activities[j+1], activities[j]
			}
		}
	}

	if len(activities) > 10 {
		activities = activities[:10]
	}

	c.JSON(http.StatusOK, activities)
}

// GetDailyConsumption returns daily consumption data for the chart
func GetDailyConsumption(c *gin.Context) {
	ctx := c.Request.Context()

	type DailyData struct {
		Date        string  `json:"date"`
		Consumption float64 `json:"consumption"`
		Revenue     float64 `json:"revenue"`
	}

	var result []DailyData

	now := time.Now()
	// Get data for the last 90 days
	for i := 89; i >= 0; i-- {
		day := now.AddDate(0, 0, -i)
		dayStart := time.Date(day.Year(), day.Month(), day.Day(), 0, 0, 0, 0, time.Local)
		dayEnd := dayStart.AddDate(0, 0, 1).Add(-time.Nanosecond)

		var consumption, revenue float64

		initializers.DB.WithContext(ctx).Model(&models.MeterReading{}).
			Where("reading_date >= ? AND reading_date <= ?", dayStart, dayEnd).
			Select("COALESCE(SUM(consumption), 0)").
			Scan(&consumption)

		initializers.DB.WithContext(ctx).Model(&models.Payment{}).
			Where("payment_date >= ? AND payment_date <= ?", dayStart, dayEnd).
			Select("COALESCE(SUM(amount), 0)").
			Scan(&revenue)

		result = append(result, DailyData{
			Date:        dayStart.Format("2006-01-02"),
			Consumption: consumption,
			Revenue:     revenue,
		})
	}

	c.JSON(http.StatusOK, result)
}
