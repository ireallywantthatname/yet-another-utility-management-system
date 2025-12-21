package main

import (
	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
	"github.com/ireallywantthatname/utility/controllers"
	"github.com/ireallywantthatname/utility/initializers"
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

	r.POST("/utility_type", controllers.UtilityTypeCreate)
	r.GET("/utility_type", controllers.UtilityTypeIndex)
	r.GET("/utility_type/:id", controllers.UtilityTypeShow)
	r.PUT("/utility_type/:id", controllers.UtilityTypeUpdate)
	r.DELETE("/utility_type/:id", controllers.UtilityTypeDelete)

	r.POST("/user", controllers.UserCreate)
	r.GET("/user", controllers.UserIndex)
	r.GET("/user/:id", controllers.UserShow)
	r.PUT("/user/:id", controllers.UserUpdate)
	r.DELETE("/user/:id", controllers.UserDelete)

	r.POST("/customer", controllers.CustomerCreate)
	r.GET("/customer", controllers.CustomerIndex)
	r.GET("/customer/:id", controllers.CustomerShow)
	r.PUT("/customer/:id", controllers.CustomerUpdate)
	r.DELETE("/customer/:id", controllers.CustomerDelete)

	r.POST("/service_connection", controllers.ServiceConnectionCreate)
	r.GET("/service_connection", controllers.ServiceConnectionIndex)
	r.GET("/service_connection/:id", controllers.ServiceConnectionShow)
	r.PUT("/service_connection/:id", controllers.ServiceConnectionUpdate)
	r.DELETE("/service_connection/:id", controllers.ServiceConnectionDelete)

	r.POST("/meter", controllers.MeterCreate)
	r.GET("/meter", controllers.MeterIndex)
	r.GET("/meter/:id", controllers.MeterShow)
	r.PUT("/meter/:id", controllers.MeterUpdate)
	r.DELETE("/meter/:id", controllers.MeterDelete)

	r.POST("/tariff_plan", controllers.TariffPlanCreate)
	r.GET("/tariff_plan", controllers.TariffPlanIndex)
	r.GET("/tariff_plan/:id", controllers.TariffPlanShow)
	r.PUT("/tariff_plan/:id", controllers.TariffPlanUpdate)
	r.DELETE("/tariff_plan/:id", controllers.TariffPlanDelete)

	r.POST("/tariff_slab", controllers.TariffSlabCreate)
	r.GET("/tariff_slab", controllers.TariffSlabIndex)
	r.GET("/tariff_slab/:id", controllers.TariffSlabShow)
	r.PUT("/tariff_slab/:id", controllers.TariffSlabUpdate)
	r.DELETE("/tariff_slab/:id", controllers.TariffSlabDelete)

	r.POST("/subsidy", controllers.SubsidyCreate)
	r.GET("/subsidy", controllers.SubsidyIndex)
	r.GET("/subsidy/:id", controllers.SubsidyShow)
	r.PUT("/subsidy/:id", controllers.SubsidyUpdate)
	r.DELETE("/subsidy/:id", controllers.SubsidyDelete)

	r.POST("/customer_tariff", controllers.CustomerTariffCreate)
	r.GET("/customer_tariff", controllers.CustomerTariffIndex)
	r.GET("/customer_tariff/:id", controllers.CustomerTariffShow)
	r.PUT("/customer_tariff/:id", controllers.CustomerTariffUpdate)
	r.DELETE("/customer_tariff/:id", controllers.CustomerTariffDelete)

	r.POST("/meter_reading", controllers.MeterReadingCreate)
	r.GET("/meter_reading", controllers.MeterReadingIndex)
	r.GET("/meter_reading/:id", controllers.MeterReadingShow)
	r.PUT("/meter_reading/:id", controllers.MeterReadingUpdate)
	r.DELETE("/meter_reading/:id", controllers.MeterReadingDelete)

	r.POST("/bill", controllers.BillCreate)
	r.GET("/bill", controllers.BillIndex)
	r.GET("/bill/:id", controllers.BillShow)
	r.PUT("/bill/:id", controllers.BillUpdate)
	r.DELETE("/bill/:id", controllers.BillDelete)

	r.POST("/bill_item", controllers.BillItemCreate)
	r.GET("/bill_item", controllers.BillItemIndex)
	r.GET("/bill_item/:id", controllers.BillItemShow)
	r.PUT("/bill_item/:id", controllers.BillItemUpdate)
	r.DELETE("/bill_item/:id", controllers.BillItemDelete)

	r.POST("/payment", controllers.PaymentCreate)
	r.GET("/payment", controllers.PaymentIndex)
	r.GET("/payment/:id", controllers.PaymentShow)
	r.PUT("/payment/:id", controllers.PaymentUpdate)
	r.DELETE("/payment/:id", controllers.PaymentDelete)

	r.POST("/signin", controllers.SignIn)
	r.POST("/validate", controllers.ValidateUser)

	r.Run()
}
