package main

import (
	"fmt"

	"be/database"
	"be/router"
)

func main() {
	database.Connect()

	r := router.SetupRouter()
	r.Run(":8080")

	fmt.Println("Server running on port 8080")
}
