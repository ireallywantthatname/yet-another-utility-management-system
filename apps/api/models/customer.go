package models

import (
	"database/sql/driver"
	"fmt"

	"gorm.io/gorm"
)

type CustomerType string

const (
	DOMESTIC   CustomerType = "DOMESTIC"
	BUSINESS   CustomerType = "BUSINESS"
	GOVERNMENT CustomerType = "GOVERNMENT"
	RELIGIOUS  CustomerType = "RELIGIOUS"
)

func (c *CustomerType) Scan(value interface{}) error {
	bytes, ok := value.([]byte)
	if !ok {
		str, ok := value.(string)
		if !ok {
			return fmt.Errorf("database returned something that isn't bytes or string: %v", value)
		}
		bytes = []byte(str)
	}
	*c = CustomerType(string(bytes))
	return nil
}

func (c CustomerType) Value() (driver.Value, error) {
	switch c {
	case DOMESTIC, BUSINESS, GOVERNMENT, RELIGIOUS:
		return string(c), nil
	}
	return nil, fmt.Errorf("Not a valid Customer Type.")
}

type Customer struct {
	gorm.Model
	CustomerType      CustomerType        `gorm:"not null" json:"customer_type"`
	Name              string              `gorm:"not null" json:"name"`
	Identification    string              `gorm:"unique;not null" json:"identification"`
	Phone             string              `gorm:"unique;not null" json:"phone"`
	Email             string              `gorm:"unique;not null" json:"email"`
	Address           string              `gorm:"not null" json:"address"`
	City              string              `gorm:"not null" json:"city"`
	Province          string              `gorm:"not null" json:"province"`
	PostalCode        string              `gorm:"not null" json:"postal_code"`
	Status            Status              `gorm:"not null" json:"status"`
	ServiceConnection []ServiceConnection `json:"service_connection,omitempty"`
}
