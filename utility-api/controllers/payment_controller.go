package controllers

import (
	"context"
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/ireallywantthatname/utility/initializers"
	"github.com/ireallywantthatname/utility/models"
	"gorm.io/gorm"
)

func PaymentCreate(c *gin.Context) {
	var payment models.Payment
	if err := c.ShouldBind(&payment); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	ctx := context.Background()
	if err := gorm.G[models.Payment](initializers.DB).Create(ctx, &payment); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	c.JSON(http.StatusOK, gin.H{"Success": "Payment created Successfully."})
}

func PaymentIndex(c *gin.Context) {

	ctx := context.Background()
	result, err := gorm.G[models.Payment](initializers.DB).Find(ctx)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	} else {
		c.JSON(http.StatusOK, result)
	}

}

func PaymentShow(c *gin.Context) {
	id := c.Params.ByName("id")
	ctx := context.Background()
	result, err := gorm.G[models.Payment](initializers.DB).Where("id = ?", id).First(ctx)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	} else {
		c.JSON(http.StatusOK, result)
	}
}

func PaymentUpdate(c *gin.Context) {
	var payment models.Payment
	if err := c.ShouldBind(&payment); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	id := c.Params.ByName("id")
	ctx := context.Background()
	result, err := gorm.G[models.Payment](initializers.DB).Where("id = ?", id).Updates(ctx, models.Payment{PaymentDate: payment.PaymentDate, Amount: payment.Amount, PaymentMethod: payment.PaymentMethod, ReferenceNumber: payment.ReferenceNumber, BillId: payment.BillId, RecievedBy: payment.RecievedBy})
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	} else {
		c.JSON(http.StatusOK, result)
	}
}

func PaymentDelete(c *gin.Context) {
	id := c.Params.ByName("id")
	ctx := context.Background()
	result, err := gorm.G[models.Payment](initializers.DB).Where("id = ?", id).Delete(ctx)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	} else {
		c.JSON(http.StatusOK, result)
	}
}
