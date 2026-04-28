package models

import "time"

type Appointment struct {
	ID            uint      `gorm:"primaryKey" json:"id"`
	TenantID      uint      `gorm:"not null;index" json:"tenant_id"`
	PatientID     uint      `gorm:"not null;index" json:"patient_id"`
	Patient       Patient   `gorm:"foreignKey:PatientID" json:"patient"`
	DoctorName    string    `gorm:"size:120;not null" json:"doctorName"`
	Department    string    `gorm:"size:80" json:"department"`
	Status        string    `gorm:"size:30;default:scheduled" json:"status"`
	ScheduledFor  time.Time `json:"scheduledFor"`
	ConsultFee    float64   `json:"consultFee"`
	CreatedAt     time.Time `json:"created_at"`
	UpdatedAt     time.Time `json:"updated_at"`
}
