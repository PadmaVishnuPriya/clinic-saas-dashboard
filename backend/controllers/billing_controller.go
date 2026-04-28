package controllers

import (
	"net/http"

	"clinic-saas-backend/config"
	"clinic-saas-backend/models"
	"clinic-saas-backend/utils"
	"github.com/gin-gonic/gin"
)

func GetBillingSummary(c *gin.Context) {
	tenantID := c.GetUint("tenantID")

	var tenant models.Tenant
	if err := config.DB.First(&tenant, tenantID).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"message": "Tenant not found"})
		return
	}

	planName := utils.TitleCase(tenant.Plan)
	if planName == "" {
		planName = "Starter"
	}

	c.JSON(http.StatusOK, gin.H{
		"plan": gin.H{
			"name":        planName + " Annual",
			"description": "Includes analytics, staff roles, usage reports, and billing visibility.",
			"price":       "$399 / month",
		},
		"usage": []gin.H{
			{"label": "Appointments", "value": "6,482 / 10,000"},
			{"label": "Admin Users", "value": "12 / 25"},
			{"label": "Storage", "value": "48 GB / 100 GB"},
		},
		"invoices": []gin.H{
			{"month": "April 2026", "amount": "$399", "status": "Paid"},
			{"month": "March 2026", "amount": "$399", "status": "Paid"},
			{"month": "February 2026", "amount": "$399", "status": "Paid"},
		},
	})
}
