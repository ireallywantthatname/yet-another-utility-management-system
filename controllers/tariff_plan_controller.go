package controllers

import (
	"context"
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/ireallywantthatname/utility/initializers"
	"github.com/ireallywantthatname/utility/models"
	"gorm.io/gorm"
)

func TariffPlanCreate(c *gin.Context) {
	var tariffPlan models.TariffPlan
	if err := c.ShouldBind(&tariffPlan); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	ctx := context.Background()
	if err := gorm.G[models.TariffPlan](initializers.DB).Create(ctx, &tariffPlan); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	c.JSON(http.StatusOK, gin.H{"Success": "Tariff Plan created Successfully."})
}

func TariffPlanIndex(c *gin.Context) {

	ctx := context.Background()
	result, err := gorm.G[models.TariffPlan](initializers.DB).Find(ctx)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	} else {
		c.JSON(http.StatusOK, result)
	}

}

func TariffPlanShow(c *gin.Context) {
	id := c.Params.ByName("id")
	ctx := context.Background()
	result, err := gorm.G[models.TariffPlan](initializers.DB).Where("id = ?", id).First(ctx)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	} else {
		c.JSON(http.StatusOK, result)
	}
}

func TariffPlanUpdate(c *gin.Context) {
	var tariffPlan models.TariffPlan
	if err := c.ShouldBind(&tariffPlan); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	id := c.Params.ByName("id")
	ctx := context.Background()
	result, err := gorm.G[models.TariffPlan](initializers.DB).Where("id = ?", id).Updates(ctx, models.TariffPlan{Name: tariffPlan.Name, CustomerType: tariffPlan.CustomerType, EffectiveFrom: tariffPlan.EffectiveFrom, EffectiveTo: tariffPlan.EffectiveTo, Status: tariffPlan.Status, FixedMonthlyCharge: tariffPlan.FixedMonthlyCharge, UtilityTypeId: tariffPlan.UtilityTypeId})
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	} else {
		c.JSON(http.StatusOK, result)
	}
}

func TariffPlanDelete(c *gin.Context) {
	id := c.Params.ByName("id")
	ctx := context.Background()
	result, err := gorm.G[models.TariffPlan](initializers.DB).Where("id = ?", id).Delete(ctx)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	} else {
		c.JSON(http.StatusOK, result)
	}
}
