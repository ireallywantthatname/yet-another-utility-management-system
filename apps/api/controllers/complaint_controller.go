package controllers

import (
	"context"
	"fmt"
	"net/http"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/ireallywantthatname/utility/initializers"
	"github.com/ireallywantthatname/utility/models"
	"gorm.io/gorm"
)

// generateComplaintNumber generates a unique complaint number
func generateComplaintNumber() string {
	timestamp := time.Now().Format("20060102150405")
	return fmt.Sprintf("CMP-%s", timestamp)
}

// ComplaintCreate creates a new complaint
func ComplaintCreate(c *gin.Context) {
	var complaint models.Complaint
	if err := c.ShouldBind(&complaint); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	complaint.ComplaintNumber = generateComplaintNumber()
	complaint.Status = models.COMPLAINT_OPEN
	if complaint.Priority == "" {
		complaint.Priority = models.PRIORITY_MEDIUM
	}

	ctx := context.Background()
	if err := gorm.G[models.Complaint](initializers.DB).Create(ctx, &complaint); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	c.JSON(http.StatusOK, complaint)
}

// ComplaintIndex returns all complaints
func ComplaintIndex(c *gin.Context) {
	ctx := context.Background()
	result, err := gorm.G[models.Complaint](initializers.DB).Order("created_at DESC").Find(ctx)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	c.JSON(http.StatusOK, result)
}

// ComplaintShow returns a specific complaint
func ComplaintShow(c *gin.Context) {
	id := c.Params.ByName("id")
	ctx := context.Background()
	result, err := gorm.G[models.Complaint](initializers.DB).Where("id = ?", id).First(ctx)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	c.JSON(http.StatusOK, result)
}

// ComplaintUpdate updates a complaint
func ComplaintUpdate(c *gin.Context) {
	var complaint models.Complaint
	if err := c.ShouldBind(&complaint); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	id := c.Params.ByName("id")
	ctx := context.Background()

	if complaint.Status == models.COMPLAINT_RESOLVED {
		now := time.Now()
		complaint.ResolvedAt = &now
	}

	result, err := gorm.G[models.Complaint](initializers.DB).Where("id = ?", id).Updates(ctx, models.Complaint{
		Subject:             complaint.Subject,
		Description:         complaint.Description,
		Category:            complaint.Category,
		Priority:            complaint.Priority,
		Status:              complaint.Status,
		Resolution:          complaint.Resolution,
		ResolvedAt:          complaint.ResolvedAt,
		ServiceConnectionID: complaint.ServiceConnectionID,
		AssignedTo:          complaint.AssignedTo,
	})
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	c.JSON(http.StatusOK, result)
}

// ComplaintDelete deletes a complaint
func ComplaintDelete(c *gin.Context) {
	id := c.Params.ByName("id")
	ctx := context.Background()
	result, err := gorm.G[models.Complaint](initializers.DB).Where("id = ?", id).Delete(ctx)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	c.JSON(http.StatusOK, result)
}

// ComplaintsByCustomer returns complaints for a specific customer
func ComplaintsByCustomer(c *gin.Context) {
	customerID := c.Params.ByName("customer_id")
	ctx := context.Background()
	result, err := gorm.G[models.Complaint](initializers.DB).Where("customer_id = ?", customerID).Order("created_at DESC").Find(ctx)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	c.JSON(http.StatusOK, result)
}

// ComplaintStats returns statistics about complaints
func ComplaintStats(c *gin.Context) {
	ctx := c.Request.Context()

	type Stats struct {
		TotalComplaints    int64 `json:"total_complaints"`
		OpenComplaints     int64 `json:"open_complaints"`
		InProgress         int64 `json:"in_progress"`
		ResolvedComplaints int64 `json:"resolved_complaints"`
		ClosedComplaints   int64 `json:"closed_complaints"`
		HighPriority       int64 `json:"high_priority"`
		UrgentPriority     int64 `json:"urgent_priority"`
	}

	var stats Stats

	initializers.DB.WithContext(ctx).Model(&models.Complaint{}).Count(&stats.TotalComplaints)
	initializers.DB.WithContext(ctx).Model(&models.Complaint{}).Where("status = ?", models.COMPLAINT_OPEN).Count(&stats.OpenComplaints)
	initializers.DB.WithContext(ctx).Model(&models.Complaint{}).Where("status = ?", models.COMPLAINT_IN_PROGRESS).Count(&stats.InProgress)
	initializers.DB.WithContext(ctx).Model(&models.Complaint{}).Where("status = ?", models.COMPLAINT_RESOLVED).Count(&stats.ResolvedComplaints)
	initializers.DB.WithContext(ctx).Model(&models.Complaint{}).Where("status = ?", models.COMPLAINT_CLOSED).Count(&stats.ClosedComplaints)
	initializers.DB.WithContext(ctx).Model(&models.Complaint{}).Where("priority = ?", models.PRIORITY_HIGH).Count(&stats.HighPriority)
	initializers.DB.WithContext(ctx).Model(&models.Complaint{}).Where("priority = ?", models.PRIORITY_URGENT).Count(&stats.UrgentPriority)

	c.JSON(http.StatusOK, stats)
}

// AssignComplaint assigns a complaint to a user
func AssignComplaint(c *gin.Context) {
	id := c.Params.ByName("id")

	type AssignRequest struct {
		AssignedTo uint `json:"assigned_to" binding:"required"`
	}

	var req AssignRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	ctx := context.Background()
	result, err := gorm.G[models.Complaint](initializers.DB).Where("id = ?", id).Updates(ctx, models.Complaint{
		AssignedTo: &req.AssignedTo,
		Status:     models.COMPLAINT_IN_PROGRESS,
	})
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	c.JSON(http.StatusOK, result)
}

// ResolveComplaint resolves a complaint with a resolution message
func ResolveComplaint(c *gin.Context) {
	id := c.Params.ByName("id")

	type ResolveRequest struct {
		Resolution string `json:"resolution" binding:"required"`
	}

	var req ResolveRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	now := time.Now()
	ctx := context.Background()
	result, err := gorm.G[models.Complaint](initializers.DB).Where("id = ?", id).Updates(ctx, models.Complaint{
		Resolution: req.Resolution,
		Status:     models.COMPLAINT_RESOLVED,
		ResolvedAt: &now,
	})
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	c.JSON(http.StatusOK, result)
}
