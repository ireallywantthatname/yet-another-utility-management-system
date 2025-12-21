package controllers

import (
	"context"
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/ireallywantthatname/utility/initializers"
	"github.com/ireallywantthatname/utility/models"
	"gorm.io/gorm"
)

func BillCreate(c *gin.Context) {
	var bill models.Bill
	if err := c.ShouldBind(&bill); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	ctx := context.Background()
	if err := gorm.G[models.Bill](initializers.DB).Create(ctx, &bill); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	c.JSON(http.StatusOK, gin.H{"Success": "Bill created Successfully."})
}

func BillIndex(c *gin.Context) {

	ctx := context.Background()
	result, err := gorm.G[models.Bill](initializers.DB).Find(ctx)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	} else {
		c.JSON(http.StatusOK, result)
	}

}

func BillShow(c *gin.Context) {
	id := c.Params.ByName("id")
	ctx := context.Background()
	result, err := gorm.G[models.Bill](initializers.DB).Where("id = ?", id).First(ctx)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	} else {
		c.JSON(http.StatusOK, result)
	}
}

func BillUpdate(c *gin.Context) {
	var bill models.Bill
	if err := c.ShouldBind(&bill); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	id := c.Params.ByName("id")
	ctx := context.Background()
	result, err := gorm.G[models.Bill](initializers.DB).Where("id = ?", id).Updates(ctx, models.Bill{BillNumber: bill.BillNumber, BillingPeriod: bill.BillingPeriod, BillDate: bill.BillDate, DueDate: bill.DueDate, TotalConsumption: bill.TotalConsumption, TotalAmount: bill.TotalAmount, TaxAmount: bill.TaxAmount, SubsidyAmount: bill.SubsidyAmount, NetAmount: bill.NetAmount, AmountPaid: bill.AmountPaid, OutstandingAmount: bill.OutstandingAmount, Status: bill.Status, ServiceConnectionId: bill.ServiceConnectionId, GeneratedBy: bill.GeneratedBy})
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	} else {
		c.JSON(http.StatusOK, result)
	}
}

func BillDelete(c *gin.Context) {
	id := c.Params.ByName("id")
	ctx := context.Background()
	result, err := gorm.G[models.Bill](initializers.DB).Where("id = ?", id).Delete(ctx)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	} else {
		c.JSON(http.StatusOK, result)
	}
}
