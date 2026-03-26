package main

import (
	"fmt"

	"be/database"
	"be/models"
)

func main() {
	database.Connect()

	database.DB.AutoMigrate(&models.Product{})

	// Seed data
	database.DB.Create(&models.Product{Brand: "Toyota", Type: "SUV", Stock: 5, Price: 250000000, Description: "Toyota Fortuner"})
	database.DB.Create(&models.Product{Brand: "Daihatsu", Type: "Sedan", Stock: 3, Price: 150000000, Description: "Daihatsu Xenia"})
	database.DB.Create(&models.Product{Brand: "Honda", Type: "Hatchback", Stock: 7, Price: 180000000, Description: "Honda Jazz"})

	fmt.Println("Migration and seeding completed")
}
