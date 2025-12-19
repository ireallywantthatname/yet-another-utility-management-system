package models

import (
	"gorm.io/gorm"
)


type Customer struct {
	gorm.Model
	CustomerType   string `gorm:"not null"`
	Name           string `gorm:"not null"`
	Identification string `gorm:"unique;not null"`
	Phone          string `gorm:"unique;not null"`
	Email          string `gorm:"unique;not null"`
	Address        string `gorm:"not null"`
	City           string `gorm:"not null"`
	Province       string `gorm:"not null"`
	PostalCode     string `gorm:"not null"`
	Status         string `gorm:"not null"`
}
