package controllers

import (
	"net/http"
	"strings"

	"clinic-saas-backend/config"
	"clinic-saas-backend/models"
	"github.com/gin-gonic/gin"
)

func GetBillingSummary(c *gin.Context) {
	tenantID := c.GetUint("tenantID")

	var tenant models.Tenant
	if err := config.DB.First(&tenant, tenantID).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"message": "Tenant not found"})
		return
	}

	planKey := strings.TrimSpace(strings.ToLower(tenant.Plan))
	if planKey == "" {
		planKey = "starter"
	}

	var plan gin.H
	var usage []gin.H
	var invoices []gin.H
	var recommendation gin.H

	switch planKey {
	case "pro":
		plan = gin.H{
			"name":        "Pro Annual",
			"description": "Built for growing clinics that need advanced analytics, higher limits, and priority support.",
			"price":       "$799 / month",
			"support":     "Priority support",
			"features": []string{
				"Up to 75 admin users",
				"Up to 10,000 appointments per month",
				"100 GB storage",
				"Department-wise analytics",
				"Report exports",
			},
		}
		usage = []gin.H{
			{"label": "Appointments", "value": "6,482 / 10,000", "percent": 64},
			{"label": "Admin Users", "value": "18 / 75", "percent": 24},
			{"label": "Storage", "value": "48 GB / 100 GB", "percent": 48},
		}
		invoices = []gin.H{
			{"month": "April 2026", "amount": "$799", "status": "Paid"},
			{"month": "March 2026", "amount": "$799", "status": "Paid"},
			{"month": "February 2026", "amount": "$799", "status": "Paid"},
		}
		recommendation = gin.H{
			"title":       "You are on the growth plan",
			"description": "Pro already includes advanced reporting and department insights. Upgrade only if you need multi-location scale.",
			"cta":         "Consider Enterprise for hospital groups",
		}
	case "enterprise":
		plan = gin.H{
			"name":        "Enterprise Annual",
			"description": "Designed for hospitals and multi-branch healthcare groups needing scale, governance, and custom workflows.",
			"price":       "$1499 / month",
			"support":     "Dedicated success manager",
			"features": []string{
				"Unlimited admin users",
				"Unlimited appointments",
				"500 GB+ storage",
				"Multi-branch support",
				"Custom integrations",
				"Audit-ready reporting",
			},
		}
		usage = []gin.H{
			{"label": "Appointments", "value": "12,840 / Unlimited", "percent": 0},
			{"label": "Admin Users", "value": "86 / Unlimited", "percent": 0},
			{"label": "Storage", "value": "126 GB / 500 GB+", "percent": 25},
		}
		invoices = []gin.H{
			{"month": "April 2026", "amount": "$1499", "status": "Paid"},
			{"month": "March 2026", "amount": "$1499", "status": "Paid"},
			{"month": "February 2026", "amount": "$1499", "status": "Paid"},
		}
		recommendation = gin.H{
			"title":       "Top-tier plan active",
			"description": "Enterprise unlocks the highest limits, onboarding help, and multi-location readiness.",
			"cta":         "No upgrade needed",
		}
	default:
		plan = gin.H{
			"name":        "Starter Annual",
			"description": "Ideal for single-location clinics that need core patient management, scheduling, and billing visibility.",
			"price":       "$399 / month",
			"support":     "Email support",
			"features": []string{
				"Up to 25 admin users",
				"Up to 2,000 appointments per month",
				"10 GB storage",
				"Basic dashboard analytics",
				"Patient and appointment management",
			},
		}
		usage = []gin.H{
			{"label": "Appointments", "value": "1,482 / 2,000", "percent": 74},
			{"label": "Admin Users", "value": "12 / 25", "percent": 48},
			{"label": "Storage", "value": "6 GB / 10 GB", "percent": 60},
		}
		invoices = []gin.H{
			{"month": "April 2026", "amount": "$399", "status": "Paid"},
			{"month": "March 2026", "amount": "$399", "status": "Paid"},
			{"month": "February 2026", "amount": "$399", "status": "Paid"},
		}
		recommendation = gin.H{
			"title":       "Upgrade recommended soon",
			"description": "Starter is good for small clinics, but you are approaching your monthly appointment capacity.",
			"cta":         "Upgrade to Pro for advanced analytics and higher limits",
		}
	}

	c.JSON(http.StatusOK, gin.H{
		"plan":           plan,
		"usage":          usage,
		"invoices":       invoices,
		"recommendation": recommendation,
	})
}
