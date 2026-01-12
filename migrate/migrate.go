package main

import (
	"github.com/ireallywantthatname/utility/initializers"
	"github.com/ireallywantthatname/utility/models"
)

func init() {
	initializers.LoadEnvVariables()
	initializers.ConnectToDb()
}

func main() {
	initializers.DB.AutoMigrate(&models.UtilityType{})
	initializers.DB.AutoMigrate(&models.User{})
	initializers.DB.AutoMigrate(&models.Customer{})
	initializers.DB.AutoMigrate(&models.ServiceConnection{})
	initializers.DB.AutoMigrate(&models.Meter{})
	initializers.DB.AutoMigrate(&models.TariffPlan{})
	initializers.DB.AutoMigrate(&models.TariffSlab{})
	initializers.DB.AutoMigrate(&models.Subsidy{})
	initializers.DB.AutoMigrate(&models.CustomerTariff{})
	initializers.DB.AutoMigrate(&models.MeterReading{})
	initializers.DB.AutoMigrate(&models.Bill{})
	initializers.DB.AutoMigrate(&models.BillItem{})
	initializers.DB.AutoMigrate(&models.Payment{})
	initializers.DB.AutoMigrate(&models.Complaint{})
}
