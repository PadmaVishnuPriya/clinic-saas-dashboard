package routes

import (
	"clinic-saas-backend/controllers"
	"clinic-saas-backend/middleware"
	"github.com/gin-gonic/gin"
)

func SetupRouter() *gin.Engine {
	router := gin.Default()
	router.Use(middleware.CORSMiddleware())

	router.GET("/health", func(c *gin.Context) {
		c.JSON(200, gin.H{"message": "Backend is running"})
	})

	api := router.Group("/api")
	{
		auth := api.Group("/auth")
		{
			auth.POST("/register", controllers.Register)
			auth.POST("/login", controllers.Login)
		}

		protected := api.Group("/")
		protected.Use(middleware.AuthMiddleware())
		{
			protected.GET("/dashboard/overview", controllers.GetDashboardOverview)
			protected.GET("/billing/summary", controllers.GetBillingSummary)
			protected.GET("/patients", controllers.ListPatients)
			protected.POST("/patients", controllers.CreatePatient)
			protected.GET("/appointments", controllers.ListAppointments)
			protected.POST("/appointments", controllers.CreateAppointment)
		}
	}

	return router
}
