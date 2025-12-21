package models

import (
	"time"

	"gorm.io/gorm"
)

type ServiceConnection struct {
	gorm.Model
	ConnectionNumber string           `gorm:"unique;not null" json:"connection_number"`
	SupplyAddress    string           `gorm:"not null" json:"supply_address"`
	City             string           `gorm:"not null" json:"city"`
	Prvoince         string           `gorm:"not null" json:"province"`
	PostalCode       string           `gorm:"not null" json:"postal_code"`
	Status           Status           `gorm:"not null" json:"status"`
	StartDate        time.Time        `gorm:"not null" json:"start_date"`
	EndDate          time.Time        `json:"end_date"`
	UtilityTypeID    uint             `gorm:"not null" json:"utility_type_id"`
	CustomerID       uint             `gorm:"not null" json:"customer_id"`
	Meter            []Meter          `json:"meter,omitempty"`
	CustomerTariff   []CustomerTariff `json:"customer_tariff,omitempty"`
	Bill             []Bill           `json:"bill,omitempty"`
}
