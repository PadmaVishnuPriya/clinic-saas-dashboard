package controllers

import (
	"net/http"
	"time"

	"clinic-saas-backend/config"
	"clinic-saas-backend/models"
	"github.com/gin-gonic/gin"
)

type patientRequest struct {
	FullName   string `json:"fullName" binding:"required"`
	Age        int    `json:"age"`
	Gender     string `json:"gender"`
	Phone      string `json:"phone"`
	Department string `json:"department"`
}

func ListPatients(c *gin.Context) {
	tenantID := c.GetUint("tenantID")

	var patients []models.Patient
	if err := config.DB.Where("tenant_id = ?", tenantID).
		Order("last_visit_at desc").
		Find(&patients).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"message": "Failed to fetch patients"})
		return
	}

	c.JSON(http.StatusOK, gin.H{"patients": patients})
}

func CreatePatient(c *gin.Context) {
	tenantID := c.GetUint("tenantID")

	var payload patientRequest
	if err := c.ShouldBindJSON(&payload); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"message": "Invalid request payload", "error": err.Error()})
		return
	}

	patient := models.Patient{
		TenantID:    tenantID,
		FullName:    payload.FullName,
		Age:         payload.Age,
		Gender:      payload.Gender,
		Phone:       payload.Phone,
		Department:  payload.Department,
		LastVisitAt: time.Now(),
	}

	if err := config.DB.Create(&patient).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"message": "Failed to create patient"})
		return
	}

	c.JSON(http.StatusCreated, gin.H{"message": "Patient created successfully", "patient": patient})
}
