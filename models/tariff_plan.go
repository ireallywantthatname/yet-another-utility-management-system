package models

import (
	"time"

	"gorm.io/gorm"
)

type TariffPlan struct {
	gorm.Model
	Name               string           `gorm:"not null; unique" json:"name"`
	CustomerType       CustomerType     `gorm:"not null" json:"customer_type"`
	EffectiveFrom      time.Time        `gorm:"not null" json:"effective_from"`
	EffectiveTo        time.Time        `gorm:"not null" json:"effective_to"`
	Status             Status           `gorm:"not null" json:"status"`
	FixedMonthlyCharge uint16           `gorm:"not null" json:"fixed_monthly_charge"`
	UtilityTypeId      uint             `gorm:"not null" json:"utility_type_id"`
	TariffSlab         []TariffSlab     `json:"tariff_slab,omitempty"`
	CustomerTariff     []CustomerTariff `json:"customer_tariff,omitempty"`
}
