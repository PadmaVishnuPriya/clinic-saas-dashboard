package models

import "time"

type Patient struct {
	ID          uint      `gorm:"primaryKey" json:"id"`
	TenantID    uint      `gorm:"not null;index" json:"tenant_id"`
	FullName    string    `gorm:"size:150;not null" json:"fullName"`
	Age         int       `json:"age"`
	Gender      string    `gorm:"size:20" json:"gender"`
	Phone       string    `gorm:"size:40" json:"phone"`
	Department  string    `gorm:"size:80" json:"department"`
	LastVisitAt time.Time `json:"lastVisitAt"`
	CreatedAt   time.Time `json:"created_at"`
	UpdatedAt   time.Time `json:"updated_at"`
}
