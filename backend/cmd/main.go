package main

import (
	"log"
	"os"

	"clinic-saas-backend/config"
	"clinic-saas-backend/routes"
	"github.com/joho/godotenv"
)

func main() {
	if err := godotenv.Load(); err != nil {
		log.Println("No .env file found, using system environment variables")
	}

	config.ConnectDatabase()

	router := routes.SetupRouter()

	port := os.Getenv("PORT")
	if port == "" {
		port = "8082"
	}

	log.Fatal(router.Run(":" + port))
}
