package models

import "gorm.io/gorm"

type BillItem struct {
	gorm.Model
	ConsumptionUnits float64 `gorm:"not null" json:"consumption_units"`
	RatePerUnit      float64 `gorm:"not null" json:"rate_per_unit"`
	Amount           float64 `gorm:"not null" json:"amount"`
	Description      string  `gorm:"not null" json:"description"`
	BillId           uint    `gorm:"not null" json:"bill_id"`
	MeterReadingId   uint    `gorm:"not null" json:"meter_reading_id"`
	TariffSlabId     uint    `gorm:"not null" json:"tariff_slab_id"`
}
