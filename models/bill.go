package models

import (
	"time"

	"gorm.io/gorm"
)

type Bill struct {
	gorm.Model
	BillNumber          string     `gorm:"not null; unique" json:"bill_number"`
	BillingPeriod       string     `gorm:"not null" json:"billing_period"`
	BillDate            time.Time  `gorm:"not null" json:"billing_date"`
	DueDate             time.Time  `gorm:"not null" json:"due_date"`
	TotalConsumption    uint16     `gorm:"not null" json:"total_consumption"`
	TotalAmount         uint16     `gorm:"not null" json:"total_amount"`
	TaxAmount           uint16     `gorm:"not null" json:"tax_amount"`
	SubsidyAmount       uint16     `gorm:"not null" json:"subsidy_amount"`
	NetAmount           uint16     `gorm:"not null" json:"net_amount"`
	AmountPaid          uint16     `gorm:"not null" json:"amount_paid"`
	OutstandingAmount   uint16     `gorm:"not null" json:"outstanding_amount"`
	Status              Status     `gorm:"not null" json:"status"`
	ServiceConnectionId uint       `gorm:"not null" json:"service_connection_id"`
	GeneratedBy         uint       `gorm:"not null" json:"generated_by"`
	BillItem            []BillItem `json:"bill_item,omitempty"`
	Payment             []Payment  `json:"payment,omitempty"`
}
