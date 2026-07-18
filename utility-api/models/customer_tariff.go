package models

import (
	"time"

	"gorm.io/gorm"
)

type CustomerTariff struct {
	gorm.Model
	AssignedFrom        time.Time `gorm:"not null" json:"assigned_from"`
	AssignedTo          time.Time `gorm:"not null" json:"assigned_to"`
	ServiceConnectionId uint      `gorm:"not null" json:"service_connection_id"`
	TariffPlanID        uint      `gorm:"not null" json:"tariff_plan_id"`
	SubsidyId           uint      `gorm:"not null" json:"subsidy_id"`
}
