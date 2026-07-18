package controllers

import (
	"context"
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/ireallywantthatname/utility/initializers"
	"github.com/ireallywantthatname/utility/models"
	"gorm.io/gorm"
)

func BillItemCreate(c *gin.Context) {
	var billItem models.BillItem
	if err := c.ShouldBind(&billItem); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	ctx := context.Background()
	if err := gorm.G[models.BillItem](initializers.DB).Create(ctx, &billItem); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	c.JSON(http.StatusOK, gin.H{"Success": "Bill Item created Successfully."})
}

func BillItemIndex(c *gin.Context) {

	ctx := context.Background()
	result, err := gorm.G[models.BillItem](initializers.DB).Find(ctx)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	} else {
		c.JSON(http.StatusOK, result)
	}

}

func BillItemShow(c *gin.Context) {
	id := c.Params.ByName("id")
	ctx := context.Background()
	result, err := gorm.G[models.BillItem](initializers.DB).Where("id = ?", id).First(ctx)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	} else {
		c.JSON(http.StatusOK, result)
	}
}

func BillItemUpdate(c *gin.Context) {
	var billItem models.BillItem
	if err := c.ShouldBind(&billItem); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	id := c.Params.ByName("id")
	ctx := context.Background()
	result, err := gorm.G[models.BillItem](initializers.DB).Where("id = ?", id).Updates(ctx, models.BillItem{ConsumptionUnits: billItem.ConsumptionUnits, RatePerUnit: billItem.RatePerUnit, Amount: billItem.Amount, Description: billItem.Description, BillId: billItem.BillId, MeterReadingId: billItem.MeterReadingId, TariffSlabId: billItem.TariffSlabId})
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	} else {
		c.JSON(http.StatusOK, result)
	}
}

func BillItemDelete(c *gin.Context) {
	id := c.Params.ByName("id")
	ctx := context.Background()
	result, err := gorm.G[models.BillItem](initializers.DB).Where("id = ?", id).Delete(ctx)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	} else {
		c.JSON(http.StatusOK, result)
	}
}
