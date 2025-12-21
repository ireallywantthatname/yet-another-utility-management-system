package models

import "gorm.io/gorm"

type TariffSlab struct {
	gorm.Model
	RangeStart    uint16     `gorm:"not null" json:"range_start"`
	RangeEnd      uint16     `gorm:"not null" json:"range_end"`
	RatePerUnit   uint16     `gorm:"not null" json:"rate_per_unit"`
	Currency      string     `gorm:"not null" json:"currency"`
	TariffPlanID  uint       `gorm:"not null" json:"tariff_plan_id"`
	UtilityTypeID uint       `gorm:"not null" json:"utility_type_id"`
	BillItem      []BillItem `json:"bill_item,omitempty"`
}
