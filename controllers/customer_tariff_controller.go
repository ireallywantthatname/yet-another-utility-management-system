package controllers

import (
	"context"
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/ireallywantthatname/utility/initializers"
	"github.com/ireallywantthatname/utility/models"
	"gorm.io/gorm"
)

func CustomerTariffCreate(c *gin.Context) {
	var customertariff models.CustomerTariff
	if err := c.ShouldBind(&customertariff); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	ctx := context.Background()
	if err := gorm.G[models.CustomerTariff](initializers.DB).Create(ctx, &customertariff); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	c.JSON(http.StatusOK, gin.H{"Success": "Customer Tariff created Successfully."})
}

func CustomerTariffIndex(c *gin.Context) {

	ctx := context.Background()
	result, err := gorm.G[models.CustomerTariff](initializers.DB).Find(ctx)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	} else {
		c.JSON(http.StatusOK, result)
	}

}

func CustomerTariffShow(c *gin.Context) {
	id := c.Params.ByName("id")
	ctx := context.Background()
	result, err := gorm.G[models.CustomerTariff](initializers.DB).Where("id = ?", id).First(ctx)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	} else {
		c.JSON(http.StatusOK, result)
	}
}

func CustomerTariffUpdate(c *gin.Context) {
	var customertariff models.CustomerTariff
	if err := c.ShouldBind(&customertariff); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	id := c.Params.ByName("id")
	ctx := context.Background()
	result, err := gorm.G[models.CustomerTariff](initializers.DB).Where("id = ?", id).Updates(ctx, models.CustomerTariff{AssignedFrom: customertariff.AssignedFrom, AssignedTo: customertariff.AssignedTo, ServiceConnectionId: customertariff.ServiceConnectionId, TariffPlanID: customertariff.TariffPlanID, SubsidyId: customertariff.SubsidyId})
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	} else {
		c.JSON(http.StatusOK, result)
	}
}

func CustomerTariffDelete(c *gin.Context) {
	id := c.Params.ByName("id")
	ctx := context.Background()
	result, err := gorm.G[models.CustomerTariff](initializers.DB).Where("id = ?", id).Delete(ctx)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	} else {
		c.JSON(http.StatusOK, result)
	}
}
