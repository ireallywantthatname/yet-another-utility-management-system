package controllers

import (
	"context"
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/ireallywantthatname/utility/initializers"
	"github.com/ireallywantthatname/utility/models"
	"gorm.io/gorm"
)

func MeterReadingCreate(c *gin.Context) {
	var meterReading models.MeterReading
	if err := c.ShouldBind(&meterReading); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	ctx := context.Background()
	if err := gorm.G[models.MeterReading](initializers.DB).Create(ctx, &meterReading); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	c.JSON(http.StatusOK, gin.H{"Success": "Meter Reading created Successfully."})
}

func MeterReadingIndex(c *gin.Context) {

	ctx := context.Background()
	result, err := gorm.G[models.MeterReading](initializers.DB).Find(ctx)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	} else {
		c.JSON(http.StatusOK, result)
	}

}

func MeterReadingShow(c *gin.Context) {
	id := c.Params.ByName("id")
	ctx := context.Background()
	result, err := gorm.G[models.MeterReading](initializers.DB).Where("id = ?", id).First(ctx)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	} else {
		c.JSON(http.StatusOK, result)
	}
}

func MeterReadingUpdate(c *gin.Context) {
	var meterReading models.MeterReading
	if err := c.ShouldBind(&meterReading); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	id := c.Params.ByName("id")
	ctx := context.Background()
	result, err := gorm.G[models.MeterReading](initializers.DB).Where("id = ?", id).Updates(ctx, models.MeterReading{ReadingDate: meterReading.ReadingDate, CurrentReading: meterReading.CurrentReading, PreviousReading: meterReading.PreviousReading, Consumption: meterReading.Consumption, ReadingPeriod: meterReading.ReadingPeriod, Status: meterReading.Status, Remarks: meterReading.Remarks, MeterId: meterReading.MeterId, RecordedBy: meterReading.RecordedBy})
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	} else {
		c.JSON(http.StatusOK, result)
	}
}

func MeterReadingDelete(c *gin.Context) {
	id := c.Params.ByName("id")
	ctx := context.Background()
	result, err := gorm.G[models.MeterReading](initializers.DB).Where("id = ?", id).Delete(ctx)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	} else {
		c.JSON(http.StatusOK, result)
	}
}
