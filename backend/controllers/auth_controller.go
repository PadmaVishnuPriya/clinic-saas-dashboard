package controllers

import (
	"net/http"
	"strings"

	"clinic-saas-backend/config"
	"clinic-saas-backend/models"
	"clinic-saas-backend/utils"
	"github.com/gin-gonic/gin"
	"gorm.io/gorm"
)

type registerRequest struct {
	ClinicName string `json:"clinicName" binding:"required"`
	FullName   string `json:"fullName" binding:"required"`
	Email      string `json:"email" binding:"required,email"`
	Password   string `json:"password" binding:"required,min=6"`
	Plan       string `json:"plan"`
}

type loginRequest struct {
	Email    string `json:"email" binding:"required,email"`
	Password string `json:"password" binding:"required"`
}

func Register(c *gin.Context) {
	var payload registerRequest
	if err := c.ShouldBindJSON(&payload); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"message": "Invalid request payload", "error": err.Error()})
		return
	}

	email := strings.ToLower(strings.TrimSpace(payload.Email))
	var existingUser models.User
	if err := config.DB.Where("email = ?", email).First(&existingUser).Error; err == nil {
		c.JSON(http.StatusConflict, gin.H{"message": "User already exists"})
		return
	}

	slug := utils.GenerateSlug(payload.ClinicName)
	counter := 1
	originalSlug := slug

	for {
		var existingTenant models.Tenant
		err := config.DB.Where("slug = ?", slug).First(&existingTenant).Error
		if err == gorm.ErrRecordNotFound {
			break
		}
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"message": "Failed to validate tenant slug"})
			return
		}

		counter++
		slug = originalSlug + "-" + utils.Itoa(counter)
	}

	hashedPassword, err := utils.HashPassword(payload.Password)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"message": "Failed to secure password"})
		return
	}

	plan := strings.TrimSpace(strings.ToLower(payload.Plan))
	if plan == "" {
		plan = "starter"
	}

	tenant := models.Tenant{
		Name: payload.ClinicName,
		Slug: slug,
		Plan: plan,
	}

	if err := config.DB.Create(&tenant).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"message": "Failed to create tenant", "error": err.Error()})
		return
	}

	user := models.User{
		TenantID: tenant.ID,
		Name:     payload.FullName,
		Email:    email,
		Password: hashedPassword,
		Role:     "owner",
	}

	if err := config.DB.Create(&user).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"message": "Failed to create user", "error": err.Error()})
		return
	}

	if err := utils.SeedTenantData(tenant.ID); err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"message": "Tenant created but sample data seed failed", "error": err.Error()})
		return
	}

	token, err := utils.GenerateJWT(user.ID, tenant.ID, user.Role)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"message": "Failed to generate token"})
		return
	}

	c.JSON(http.StatusCreated, gin.H{
		"message": "Tenant registered successfully",
		"token":   token,
		"user": gin.H{
			"id":       user.ID,
			"fullName": user.Name,
			"email":    user.Email,
			"role":     user.Role,
		},
		"tenant": gin.H{
			"id":   tenant.ID,
			"name": tenant.Name,
			"slug": tenant.Slug,
			"plan": tenant.Plan,
		},
	})
}

func Login(c *gin.Context) {
	var payload loginRequest
	if err := c.ShouldBindJSON(&payload); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"message": "Invalid request payload", "error": err.Error()})
		return
	}

	var user models.User
	if err := config.DB.Where("email = ?", strings.ToLower(strings.TrimSpace(payload.Email))).First(&user).Error; err != nil {
		c.JSON(http.StatusUnauthorized, gin.H{"message": "Invalid email or password"})
		return
	}

	if !utils.CheckPassword(payload.Password, user.Password) {
		c.JSON(http.StatusUnauthorized, gin.H{"message": "Invalid email or password"})
		return
	}

	var tenant models.Tenant
	if err := config.DB.First(&tenant, user.TenantID).Error; err != nil {
		c.JSON(http.StatusUnauthorized, gin.H{"message": "Tenant not found"})
		return
	}

	token, err := utils.GenerateJWT(user.ID, tenant.ID, user.Role)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"message": "Failed to generate token"})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"message": "Login successful",
		"token":   token,
		"user": gin.H{
			"id":       user.ID,
			"fullName": user.Name,
			"email":    user.Email,
			"role":     user.Role,
		},
		"tenant": gin.H{
			"id":   tenant.ID,
			"name": tenant.Name,
			"slug": tenant.Slug,
			"plan": tenant.Plan,
		},
	})
}
