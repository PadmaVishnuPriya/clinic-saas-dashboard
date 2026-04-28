package controllers

import (
	"net/http"
	"time"

	"clinic-saas-backend/config"
	"clinic-saas-backend/models"
	"github.com/gin-gonic/gin"
)

type appointmentRequest struct {
	PatientID    uint    `json:"patientId" binding:"required"`
	DoctorName   string  `json:"doctorName" binding:"required"`
	Department   string  `json:"department"`
	Status       string  `json:"status"`
	ScheduledFor string  `json:"scheduledFor" binding:"required"`
	ConsultFee   float64 `json:"consultFee"`
}

func ListAppointments(c *gin.Context) {
	tenantID := c.GetUint("tenantID")

	var appointments []models.Appointment
	if err := config.DB.Preload("Patient").
		Where("tenant_id = ?", tenantID).
		Order("scheduled_for desc").
		Find(&appointments).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"message": "Failed to fetch appointments"})
		return
	}

	c.JSON(http.StatusOK, gin.H{"appointments": appointments})
}

func CreateAppointment(c *gin.Context) {
	tenantID := c.GetUint("tenantID")

	var payload appointmentRequest
	if err := c.ShouldBindJSON(&payload); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"message": "Invalid request payload", "error": err.Error()})
		return
	}

	var patient models.Patient
	if err := config.DB.Where("tenant_id = ? AND id = ?", tenantID, payload.PatientID).First(&patient).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"message": "Patient not found"})
		return
	}

	scheduledFor, err := time.Parse(time.RFC3339, payload.ScheduledFor)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"message": "scheduledFor must be an ISO datetime"})
		return
	}

	status := payload.Status
	if status == "" {
		status = "scheduled"
	}

	appointment := models.Appointment{
		TenantID:     tenantID,
		PatientID:    payload.PatientID,
		DoctorName:   payload.DoctorName,
		Department:   payload.Department,
		Status:       status,
		ScheduledFor: scheduledFor,
		ConsultFee:   payload.ConsultFee,
	}

	if err := config.DB.Create(&appointment).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"message": "Failed to create appointment"})
		return
	}

	if err := config.DB.Model(&patient).Update("last_visit_at", scheduledFor).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"message": "Appointment created but patient update failed"})
		return
	}

	config.DB.Preload("Patient").First(&appointment, appointment.ID)

	c.JSON(http.StatusCreated, gin.H{"message": "Appointment created successfully", "appointment": appointment})
}
