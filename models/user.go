package models

import "gorm.io/gorm"

type User struct {
	gorm.Model
	Username string
	Password string
	FullName string
	Role     string
	Email    string `gorm:"unique"`
	Status   string
}
