package utils

import (
	"time"

	"clinic-saas-backend/config"
	"clinic-saas-backend/models"
)

func SeedTenantData(tenantID uint) error {
	var existingPatients int64
	if err := config.DB.Model(&models.Patient{}).Where("tenant_id = ?", tenantID).Count(&existingPatients).Error; err != nil {
		return err
	}
	if existingPatients > 0 {
		return nil
	}

	now := time.Now()
	patients := []models.Patient{
		{TenantID: tenantID, FullName: "Ananya Rao", Age: 29, Gender: "Female", Phone: "9876543210", Department: "Cardiology", LastVisitAt: now.AddDate(0, 0, -1)},
		{TenantID: tenantID, FullName: "Rahul Menon", Age: 41, Gender: "Male", Phone: "9876501234", Department: "Radiology", LastVisitAt: now.AddDate(0, 0, -2)},
		{TenantID: tenantID, FullName: "Meera Iyer", Age: 35, Gender: "Female", Phone: "9988776655", Department: "Pediatrics", LastVisitAt: now.AddDate(0, 0, -3)},
	}

	if err := config.DB.Create(&patients).Error; err != nil {
		return err
	}

	appointments := []models.Appointment{
		{TenantID: tenantID, PatientID: patients[0].ID, DoctorName: "Dr. Kiran", Department: "Cardiology", Status: "confirmed", ScheduledFor: now.Add(4 * time.Hour), ConsultFee: 1200},
		{TenantID: tenantID, PatientID: patients[1].ID, DoctorName: "Dr. Nisha", Department: "Radiology", Status: "scheduled", ScheduledFor: now.Add(8 * time.Hour), ConsultFee: 950},
		{TenantID: tenantID, PatientID: patients[2].ID, DoctorName: "Dr. Joseph", Department: "Pediatrics", Status: "completed", ScheduledFor: now.AddDate(0, 0, -1), ConsultFee: 1100},
	}

	return config.DB.Create(&appointments).Error
}
