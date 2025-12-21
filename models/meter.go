package models

import (
	"database/sql/driver"
	"fmt"
	"time"

	"gorm.io/gorm"
)

type MeterType string

const (
	MAIN MeterType = "MAIN"
	SUB  MeterType = "SUB"
)

func (m *MeterType) Scan(value interface{}) error {
	bytes, ok := value.([]byte)
	if !ok {
		str, ok := value.(string)
		if !ok {
			return fmt.Errorf("database returned something that isn't bytes or string: %v", value)
		}
		bytes = []byte(str)
	}
	*m = MeterType(string(bytes))
	return nil
}

func (m MeterType) Value() (driver.Value, error) {
	switch m {
	case MAIN, SUB:
		return string(m), nil
	}
	return nil, fmt.Errorf("Not a valid Meter Type.")
}

type Meter struct {
	gorm.Model
	MeterNumber         string         `gorm:"unique; not null" json:"meter_number"`
	MeterType           MeterType      `gorm:"not null" json:"meter_type"`
	InstallationDate    time.Time      `gorm:"not null" json:"installation_date"`
	Status              Status         `gorm:"not null" json:"status"`
	ServiceConnectionID uint           `gorm:"not null" json:"service_connection_id"`
	MeterReading        []MeterReading `json:"meter_reading,omitempty"`
}
