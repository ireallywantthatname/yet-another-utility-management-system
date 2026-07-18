package main

import (
	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
	"github.com/ireallywantthatname/utility/controllers"
	"github.com/ireallywantthatname/utility/initializers"
	"github.com/ireallywantthatname/utility/models"
)

func init() {
	initializers.LoadEnvVariables()
	initializers.ConnectToDb()
}

func main() {
	r := gin.Default()

	config := cors.DefaultConfig()
	config.AllowOrigins = []string{"http://localhost:3000"}
	config.AllowMethods = []string{"GET", "POST", "PUT", "DELETE", "OPTIONS"}
	config.AllowHeaders = []string{"Content-Type", "Authorization"}
	config.AllowCredentials = true
	r.Use(cors.New(config))

	// Public auth routes
	r.POST("/signin", controllers.SignIn)

	// Protected routes - require authentication
	api := r.Group("/")
	api.Use(controllers.AuthMiddleware())
	{
		// Auth routes
		api.GET("auth/me", controllers.GetMe)

		// ===== ADMIN ROUTES =====
		// Customers - ADMIN only (creating, updating, deleting customer information)
		admin := api.Group("/")
		admin.Use(controllers.RoleMiddleware(models.ADMIN))
		{
			admin.POST("/customer", controllers.CustomerCreate)
			admin.PUT("/customer/:id", controllers.CustomerUpdate)
			admin.DELETE("/customer/:id", controllers.CustomerDelete)

			// Service Connections - ADMIN only
			admin.POST("/service_connection", controllers.ServiceConnectionCreate)
			admin.PUT("/service_connection/:id", controllers.ServiceConnectionUpdate)
			admin.DELETE("/service_connection/:id", controllers.ServiceConnectionDelete)

			// Utility Types - ADMIN only
			admin.POST("/utility_type", controllers.UtilityTypeCreate)
			admin.GET("/utility_type", controllers.UtilityTypeIndex)
			admin.GET("/utility_type/:id", controllers.UtilityTypeShow)
			admin.PUT("/utility_type/:id", controllers.UtilityTypeUpdate)
			admin.DELETE("/utility_type/:id", controllers.UtilityTypeDelete)

			// Tariff Plans - ADMIN only
			admin.POST("/tariff_plan", controllers.TariffPlanCreate)
			admin.GET("/tariff_plan", controllers.TariffPlanIndex)
			admin.GET("/tariff_plan/:id", controllers.TariffPlanShow)
			admin.PUT("/tariff_plan/:id", controllers.TariffPlanUpdate)
			admin.DELETE("/tariff_plan/:id", controllers.TariffPlanDelete)

			// Tariff Slabs - ADMIN only
			admin.POST("/tariff_slab", controllers.TariffSlabCreate)
			admin.GET("/tariff_slab", controllers.TariffSlabIndex)
			admin.GET("/tariff_slab/:id", controllers.TariffSlabShow)
			admin.PUT("/tariff_slab/:id", controllers.TariffSlabUpdate)
			admin.DELETE("/tariff_slab/:id", controllers.TariffSlabDelete)

			// Subsidies - ADMIN only
			admin.POST("/subsidy", controllers.SubsidyCreate)
			admin.GET("/subsidy", controllers.SubsidyIndex)
			admin.GET("/subsidy/:id", controllers.SubsidyShow)
			admin.PUT("/subsidy/:id", controllers.SubsidyUpdate)
			admin.DELETE("/subsidy/:id", controllers.SubsidyDelete)

			// Customer Tariffs - ADMIN only
			admin.POST("/customer_tariff", controllers.CustomerTariffCreate)
			admin.GET("/customer_tariff", controllers.CustomerTariffIndex)
			admin.GET("/customer_tariff/:id", controllers.CustomerTariffShow)
			admin.PUT("/customer_tariff/:id", controllers.CustomerTariffUpdate)
			admin.DELETE("/customer_tariff/:id", controllers.CustomerTariffDelete)

			// Meters - ADMIN can create, update, delete
			admin.POST("/meter", controllers.MeterCreate)
			admin.PUT("/meter/:id", controllers.MeterUpdate)
			admin.DELETE("/meter/:id", controllers.MeterDelete)

			// User Management - ADMIN only
			admin.POST("/user", controllers.UserCreate)
			admin.GET("/user", controllers.UserIndex)
			admin.GET("/user/:id", controllers.UserShow)
			admin.PUT("/user/:id", controllers.UserUpdate)
			admin.DELETE("/user/:id", controllers.UserDelete)

			// Complaints - ADMIN only for management
			admin.POST("/complaint", controllers.ComplaintCreate)
			admin.GET("/complaint", controllers.ComplaintIndex)
			admin.GET("/complaint/:id", controllers.ComplaintShow)
			admin.PUT("/complaint/:id", controllers.ComplaintUpdate)
			admin.DELETE("/complaint/:id", controllers.ComplaintDelete)
			admin.GET("/complaint/customer/:customer_id", controllers.ComplaintsByCustomer)
			admin.GET("/complaint/stats", controllers.ComplaintStats)
			admin.POST("/complaint/:id/assign", controllers.AssignComplaint)
			admin.POST("/complaint/:id/resolve", controllers.ResolveComplaint)
		}

		// ===== READER ROUTES =====
		// Meter Readings - READER only (entering monthly/periodic readings)
		reader := api.Group("/")
		reader.Use(controllers.RoleMiddleware(models.READER))
		{
			reader.POST("/meter_reading", controllers.MeterReadingCreate)
			reader.GET("/meter_reading", controllers.MeterReadingIndex)
			reader.GET("/meter_reading/:id", controllers.MeterReadingShow)
			reader.PUT("/meter_reading/:id", controllers.MeterReadingUpdate)
			reader.DELETE("/meter_reading/:id", controllers.MeterReadingDelete)
		}

		// ===== CASHIER ROUTES =====
		// Bills and Payments - CASHIER only (issuing bills, recording payments)
		cashier := api.Group("/")
		cashier.Use(controllers.RoleMiddleware(models.CASHIER))
		{
			// Bill generation
			cashier.POST("/bill/generate", controllers.BillGenerate)
			cashier.GET("/bill/unbilled-readings", controllers.GetUnbilledMeterReadings)

			cashier.GET("/bill", controllers.BillIndex)
			cashier.GET("/bill/:id", controllers.BillShow)
			cashier.PUT("/bill/:id", controllers.BillUpdate)
			cashier.DELETE("/bill/:id", controllers.BillDelete)

			cashier.POST("/bill_item", controllers.BillItemCreate)
			cashier.GET("/bill_item", controllers.BillItemIndex)
			cashier.GET("/bill_item/:id", controllers.BillItemShow)
			cashier.PUT("/bill_item/:id", controllers.BillItemUpdate)
			cashier.DELETE("/bill_item/:id", controllers.BillItemDelete)

			cashier.POST("/payment", controllers.PaymentCreate)
			cashier.GET("/payment", controllers.PaymentIndex)
			cashier.GET("/payment/:id", controllers.PaymentShow)
			cashier.PUT("/payment/:id", controllers.PaymentUpdate)
			cashier.DELETE("/payment/:id", controllers.PaymentDelete)
		}

		// ===== MANAGER ROUTES =====
		// Reports - MANAGER only (viewing all data for reports/analytics)
		manager := api.Group("/reports")
		manager.Use(controllers.RoleMiddleware(models.MANAGER))
		{
			manager.GET("/customers", controllers.CustomerIndex)
			manager.GET("/bills", controllers.BillIndex)
			manager.GET("/payments", controllers.PaymentIndex)
			manager.GET("/meter_readings", controllers.MeterReadingIndex)
			manager.GET("/service_connections", controllers.ServiceConnectionIndex)
		}

		// ===== ANALYTICS ROUTES =====
		// Dashboard analytics - accessible by all authenticated users
		analytics := api.Group("/analytics")
		{
			analytics.GET("/dashboard", controllers.GetDashboardStats)
			analytics.GET("/monthly-revenue", controllers.GetMonthlyRevenue)
			analytics.GET("/consumption-by-type", controllers.GetConsumptionByType)
			analytics.GET("/customers-by-type", controllers.GetCustomersByType)
			analytics.GET("/recent-activity", controllers.GetRecentActivity)
			analytics.GET("/daily-consumption", controllers.GetDailyConsumption)
		}

		// ===== SHARED ROUTES =====
		// Meters - read access for both ADMIN and READER
		meterRead := api.Group("/")
		meterRead.Use(controllers.RoleMiddleware(models.ADMIN, models.READER))
		{
			meterRead.GET("/meter", controllers.MeterIndex)
			meterRead.GET("/meter/:id", controllers.MeterShow)
		}

		// Meters - read access for both ADMIN and CASHIER
		service_connectionRead := api.Group("/")
		service_connectionRead.Use(controllers.RoleMiddleware(models.ADMIN, models.CASHIER))
		{
			service_connectionRead.GET("/service_connection", controllers.ServiceConnectionIndex)
			service_connectionRead.GET("/service_connection/:id", controllers.ServiceConnectionShow)
		}

		// Customers - read access for all roles
		customerRead := api.Group("/")
		customerRead.Use(controllers.RoleMiddleware(models.ADMIN, models.READER, models.CASHIER, models.MANAGER))
		{
			customerRead.GET("/customer", controllers.CustomerIndex)
			customerRead.GET("/customer/:id", controllers.CustomerShow)
		}

	}

	r.Run()
}
