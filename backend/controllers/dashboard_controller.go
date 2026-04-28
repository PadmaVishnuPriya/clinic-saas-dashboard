package controllers

import (
	"net/http"
	"time"

	"clinic-saas-backend/config"
	"clinic-saas-backend/models"
	"clinic-saas-backend/utils"
	"github.com/gin-gonic/gin"
)

func GetDashboardOverview(c *gin.Context) {
	tenantID := c.GetUint("tenantID")

	var tenant models.Tenant
	if err := config.DB.First(&tenant, tenantID).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"message": "Tenant not found"})
		return
	}

	var userCount int64
	var patientCount int64
	var appointmentCount int64
	var monthlyRevenue float64

	config.DB.Model(&models.User{}).Where("tenant_id = ?", tenantID).Count(&userCount)
	config.DB.Model(&models.Patient{}).Where("tenant_id = ?", tenantID).Count(&patientCount)
	config.DB.Model(&models.Appointment{}).Where("tenant_id = ?", tenantID).Count(&appointmentCount)
	config.DB.Model(&models.Appointment{}).
		Where("tenant_id = ? AND scheduled_for >= ?", tenantID, time.Now().AddDate(0, -1, 0)).
		Select("COALESCE(SUM(consult_fee), 0)").
		Scan(&monthlyRevenue)

	var recentAppointments []models.Appointment
	config.DB.Preload("Patient").
		Where("tenant_id = ?", tenantID).
		Order("scheduled_for desc").
		Limit(3).
		Find(&recentAppointments)

	utilizationMap := map[string]int{
		"starter":    42,
		"pro":        73,
		"enterprise": 88,
	}

	utilization := utilizationMap[tenant.Plan]
	if utilization == 0 {
		utilization = 55
	}

	c.JSON(http.StatusOK, gin.H{
		"tenant": gin.H{
			"id":   tenant.ID,
			"name": tenant.Name,
			"slug": tenant.Slug,
			"plan": tenant.Plan,
		},
		"metrics": []gin.H{
			{"label": "Active Users", "value": userCount, "change": "+4%"},
			{"label": "Patients", "value": patientCount, "change": "+9%"},
			{"label": "Appointments", "value": appointmentCount, "change": "+8%"},
			{"label": "Monthly Revenue", "value": "$" + utils.Itoa(int(monthlyRevenue)), "change": "+19%"},
			{"label": "Plan Utilization", "value": utils.Itoa(utilization) + "%", "change": "+6%"},
		},
		"monthlyVisits": []gin.H{
			{"name": "Jan", "visits": 320, "revenue": 18000},
			{"name": "Feb", "visits": 410, "revenue": 22500},
			{"name": "Mar", "visits": 460, "revenue": 26800},
			{"name": "Apr", "visits": 520, "revenue": 30400},
			{"name": "May", "visits": 610, "revenue": 34800},
			{"name": "Jun", "visits": 680, "revenue": 40100},
		},
		"departmentUsage": []gin.H{
			{"name": "Cardiology", "patients": 124},
			{"name": "Radiology", "patients": 92},
			{"name": "Pediatrics", "patients": 156},
			{"name": "Orthopedics", "patients": 74},
		},
		"recentTenants": []gin.H{
			{"clinic": tenant.Name, "region": "Chennai", "plan": utils.TitleCase(tenant.Plan), "status": "Active"},
			{"clinic": "NorthCare Hospital", "region": "Bengaluru", "plan": "Enterprise", "status": "Trial"},
			{"clinic": "WellSpring Center", "region": "Hyderabad", "plan": "Starter", "status": "Active"},
		},
		"recentAppointments": recentAppointments,
	})
}
