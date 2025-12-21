package models

import (
	"database/sql/driver"
	"fmt"

	"gorm.io/gorm"
)

type Role string

const (
	ADMIN   Role = "ADMIN"
	READER  Role = "READER"
	CASHIER Role = "CASHIER"
	MANAGER Role = "MANAGER"
)

func (r *Role) Scan(value interface{}) error {
	bytes, ok := value.([]byte)
	if !ok {
		str, ok := value.(string)
		if !ok {
			return fmt.Errorf("database returned something that isn't bytes or string: %v", value)
		}
		bytes = []byte(str)
	}
	*r = Role(string(bytes))
	return nil
}

func (r Role) Value() (driver.Value, error) {
	switch r {
	case ADMIN, READER, CASHIER, MANAGER:
		return string(r), nil
	}
	return nil, fmt.Errorf("Not a valid Role.")
}

type Status string

const (
	ACTIVE       Status = "ACTIVE"
	INACTIVE     Status = "INACTIVE"
	DISCONNECTED Status = "DISCONNECTED"
)

func (s *Status) Scan(value interface{}) error {
	bytes, ok := value.([]byte)
	if !ok {
		str, ok := value.(string)
		if !ok {
			return fmt.Errorf("database returned something that isn't bytes or string: %v", value)
		}
		bytes = []byte(str)
	}
	*s = Status(string(bytes))
	return nil
}

func (s Status) Value() (driver.Value, error) {
	switch s {
	case ACTIVE, INACTIVE, DISCONNECTED:
		return string(s), nil
	}
	return nil, fmt.Errorf("Not a valid Status.")
}

type User struct {
	gorm.Model
	Username     string         `gorm:"not null; unique" json:"username"`
	Password     string         `gorm:"not null" json:"password,omitempty"`
	FullName     string         `json:"full_name"`
	Role         Role           `json:"role"`
	Email        string         `gorm:"not null; unique" json:"email"`
	Status       Status         `gorm:"not null" json:"status"`
	MeterReading []MeterReading `json:"meter_reading,omitempty"`
	Bill         []Bill         `json:"bill,omitempty"`
	Payment      []Payment      `json:"payment,omitempty"`
}
