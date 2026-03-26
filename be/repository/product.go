package repository

import (
	"be/database"
	"be/models"
)

func GetAllProducts() ([]models.Product, error) {
	var products []models.Product
	err := database.DB.Find(&products).Error
	return products, err
}

func CreateProduct(product *models.Product) error {
	return database.DB.Create(product).Error
}

func GetProductByID(id uint) (models.Product, error) {
	var product models.Product
	err := database.DB.First(&product, id).Error
	return product, err
}

func UpdateProduct(product *models.Product) error {
	return database.DB.Model(product).Select("Brand", "Type", "Stock", "Price", "Description").Updates(product).Error
}

func DeleteProduct(id uint) error {
	return database.DB.Delete(&models.Product{}, id).Error
}
