package services

import (
	"be/models"
	"be/repository"
)

func GetProducts() ([]models.Product, error) {
	return repository.GetAllProducts()
}

func CreateProduct(product *models.Product) error {
	return repository.CreateProduct(product)
}

func GetProduct(id uint) (models.Product, error) {
	return repository.GetProductByID(id)
}

func UpdateProduct(product *models.Product) error {
	return repository.UpdateProduct(product)
}

func DeleteProduct(id uint) error {
	return repository.DeleteProduct(id)
}
