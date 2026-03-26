package models

import "gorm.io/gorm"

type Product struct {
	gorm.Model
	Brand       string  `json:"brand"`
	Type        string  `json:"type"`
	Stock       int     `json:"stock"`
	Price       float64 `json:"price"`
	Description string  `json:"description"`
}
