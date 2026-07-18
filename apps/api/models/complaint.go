package models

import (
	"database/sql/driver"
	"fmt"
	"time"

	"gorm.io/gorm"
)

type ComplaintStatus string

const (
	COMPLAINT_OPEN        ComplaintStatus = "OPEN"
	COMPLAINT_IN_PROGRESS ComplaintStatus = "IN_PROGRESS"
	COMPLAINT_RESOLVED    ComplaintStatus = "RESOLVED"
	COMPLAINT_CLOSED      ComplaintStatus = "CLOSED"
)

func (cs *ComplaintStatus) Scan(value interface{}) error {
	bytes, ok := value.([]byte)
	if !ok {
		str, ok := value.(string)
		if !ok {
			return fmt.Errorf("database returned something that isn't bytes or string: %v", value)
		}
		bytes = []byte(str)
	}
	*cs = ComplaintStatus(string(bytes))
	return nil
}

func (cs ComplaintStatus) Value() (driver.Value, error) {
	switch cs {
	case COMPLAINT_OPEN, COMPLAINT_IN_PROGRESS, COMPLAINT_RESOLVED, COMPLAINT_CLOSED:
		return string(cs), nil
	}
	return nil, fmt.Errorf("Not a valid Complaint Status.")
}

type ComplaintPriority string

const (
	PRIORITY_LOW    ComplaintPriority = "LOW"
	PRIORITY_MEDIUM ComplaintPriority = "MEDIUM"
	PRIORITY_HIGH   ComplaintPriority = "HIGH"
	PRIORITY_URGENT ComplaintPriority = "URGENT"
)

func (cp *ComplaintPriority) Scan(value interface{}) error {
	bytes, ok := value.([]byte)
	if !ok {
		str, ok := value.(string)
		if !ok {
			return fmt.Errorf("database returned something that isn't bytes or string: %v", value)
		}
		bytes = []byte(str)
	}
	*cp = ComplaintPriority(string(bytes))
	return nil
}

func (cp ComplaintPriority) Value() (driver.Value, error) {
	switch cp {
	case PRIORITY_LOW, PRIORITY_MEDIUM, PRIORITY_HIGH, PRIORITY_URGENT:
		return string(cp), nil
	}
	return nil, fmt.Errorf("Not a valid Complaint Priority.")
}

type ComplaintCategory string

const (
	CATEGORY_BILLING    ComplaintCategory = "BILLING"
	CATEGORY_METER      ComplaintCategory = "METER"
	CATEGORY_SERVICE    ComplaintCategory = "SERVICE"
	CATEGORY_OUTAGE     ComplaintCategory = "OUTAGE"
	CATEGORY_QUALITY    ComplaintCategory = "QUALITY"
	CATEGORY_CONNECTION ComplaintCategory = "CONNECTION"
	CATEGORY_OTHER      ComplaintCategory = "OTHER"
)

func (cc *ComplaintCategory) Scan(value interface{}) error {
	bytes, ok := value.([]byte)
	if !ok {
		str, ok := value.(string)
		if !ok {
			return fmt.Errorf("database returned something that isn't bytes or string: %v", value)
		}
		bytes = []byte(str)
	}
	*cc = ComplaintCategory(string(bytes))
	return nil
}

func (cc ComplaintCategory) Value() (driver.Value, error) {
	switch cc {
	case CATEGORY_BILLING, CATEGORY_METER, CATEGORY_SERVICE, CATEGORY_OUTAGE, CATEGORY_QUALITY, CATEGORY_CONNECTION, CATEGORY_OTHER:
		return string(cc), nil
	}
	return nil, fmt.Errorf("Not a valid Complaint Category.")
}

type Complaint struct {
	gorm.Model
	ComplaintNumber     string            `gorm:"unique;not null" json:"complaint_number"`
	Subject             string            `gorm:"not null" json:"subject"`
	Description         string            `gorm:"not null" json:"description"`
	Category            ComplaintCategory `gorm:"not null" json:"category"`
	Priority            ComplaintPriority `gorm:"not null;default:MEDIUM" json:"priority"`
	Status              ComplaintStatus   `gorm:"not null;default:OPEN" json:"status"`
	Resolution          string            `json:"resolution"`
	ResolvedAt          *time.Time        `json:"resolved_at"`
	CustomerID          uint              `gorm:"not null" json:"customer_id"`
	ServiceConnectionID *uint             `json:"service_connection_id"`
	AssignedTo          *uint             `json:"assigned_to"`
}
