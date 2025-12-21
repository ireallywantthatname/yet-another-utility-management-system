package models

import "gorm.io/gorm"

type UtilityType struct {
	gorm.Model
	Code              string              `gorm:"unique;not null" json:"code"`
	Name              string              `gorm:"not null" json:"name"`
	UnitOfMeasure     string              `gorm:"not null" json:"unit_of_measure"`
	Description       string              `json:"description"`
	ServiceConnection []ServiceConnection `json:"service_connection,omitempty"`
	TariffPlan        []TariffPlan        `json:"tariff_plan,omitempty"`
	TariffSlab        []TariffSlab        `json:"tariff_slab,omitempty"`
	Subsidy           []Subsidy           `json:"subsidy,omitempty"`
}
