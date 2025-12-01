package models

import "gorm.io/gorm"

type UtilityType struct {
	gorm.Model
	Code          string
	Name          string
	UnitOfMeasure string
	Description   string
}
