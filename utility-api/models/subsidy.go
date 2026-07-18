package models

import (
	"time"

	"gorm.io/gorm"
)

type Subsidy struct {
	gorm.Model
	Name            string           `gorm:"not null; unique" json:"name"`
	Description     string           `gorm:"not null" json:"description"`
	DiscountPrecent uint             `gorm:"not null" json:"discount_precent"`
	EffectiveFrom   time.Time        `gorm:"not null" json:"effective_from"`
	EffectiveTo     time.Time        `gorm:"not null" json:"effective_to"`
	Status          Status           `gorm:"not null" json:"status"`
	UtilityTypeID   uint             `gorm:"not null" json:"utility_type_id"`
	CustomerTariff  []CustomerTariff `json:"customer_tariff,omitempty"`
}
