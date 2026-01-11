package models

import (
	"time"

	"gorm.io/gorm"
)

type MeterReading struct {
	gorm.Model
	ReadingDate     time.Time  `gorm:"not null" json:"reading_date"`
	CurrentReading  uint16     `gorm:"not null" json:"current_reading"`
	PreviousReading uint16     `gorm:"not null" json:"previous_reading"`
	Consumption     uint16     `gorm:"not null" json:"consumption"`
	ReadingPeriod   string     `gorm:"not null" json:"reading_period"`
	Status          Status     `gorm:"not null" json:"status"`
	Remarks         string     `gorm:"not null" json:"remarks"`
	MeterId         uint       `gorm:"not null" json:"meter_id"`
	RecordedBy      uint       `gorm:"not null" json:"recorded_by"`
	BillItem        []BillItem `json:"bill_item,omitempty"`
}
