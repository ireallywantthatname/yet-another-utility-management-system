package models

import (
	"database/sql/driver"
	"fmt"
	"time"

	"gorm.io/gorm"
)

type PaymentMethod string

const (
	CASH   PaymentMethod = "CASH"
	CARD   PaymentMethod = "CARD"
	ONLINE PaymentMethod = "ONLINE"
)

func (p *PaymentMethod) Scan(value interface{}) error {
	bytes, ok := value.([]byte)
	if !ok {
		str, ok := value.(string)
		if !ok {
			return fmt.Errorf("database returned something that isn't bytes or string: %v", value)
		}
		bytes = []byte(str)
	}
	*p = PaymentMethod(string(bytes))
	return nil
}

func (p PaymentMethod) Value() (driver.Value, error) {
	switch p {
	case CASH, CARD, ONLINE:
		return string(p), nil
	}
	return nil, fmt.Errorf("Not a valid Payment Method.")
}

type Payment struct {
	gorm.Model
	PaymentDate     time.Time     `gorm:"not null" json:"payment_date"`
	Amount          uint16        `gorm:"not null" json:"amount"`
	PaymentMethod   PaymentMethod `gorm:"not null" json:"payment_method"`
	ReferenceNumber string        `gorm:"not null; unique" json:"reference_number"`
	BillId          uint          `gorm:"not null" json:"bill_id"`
	RecievedBy      uint          `gorm:"not null" json:"recieved_by"`
}
