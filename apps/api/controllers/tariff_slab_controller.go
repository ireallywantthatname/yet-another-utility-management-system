package controllers

import (
	"context"
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/ireallywantthatname/utility/initializers"
	"github.com/ireallywantthatname/utility/models"
	"gorm.io/gorm"
)

func TariffSlabCreate(c *gin.Context) {
	var tariffSlab models.TariffSlab
	if err := c.ShouldBind(&tariffSlab); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	ctx := context.Background()
	if err := gorm.G[models.TariffSlab](initializers.DB).Create(ctx, &tariffSlab); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	c.JSON(http.StatusOK, gin.H{"Success": "Tariff Slab created Successfully."})
}

func TariffSlabIndex(c *gin.Context) {

	ctx := context.Background()
	result, err := gorm.G[models.TariffSlab](initializers.DB).Find(ctx)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	} else {
		c.JSON(http.StatusOK, result)
	}

}

func TariffSlabShow(c *gin.Context) {
	id := c.Params.ByName("id")
	ctx := context.Background()
	result, err := gorm.G[models.TariffSlab](initializers.DB).Where("id = ?", id).First(ctx)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	} else {
		c.JSON(http.StatusOK, result)
	}
}

func TariffSlabUpdate(c *gin.Context) {
	var tariffSlab models.TariffSlab
	if err := c.ShouldBind(&tariffSlab); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	id := c.Params.ByName("id")
	ctx := context.Background()
	result, err := gorm.G[models.TariffSlab](initializers.DB).Where("id = ?", id).Updates(ctx, models.TariffSlab{RangeStart: tariffSlab.RangeEnd, RangeEnd: tariffSlab.RangeEnd, RatePerUnit: tariffSlab.RatePerUnit, Currency: tariffSlab.Currency, UtilityTypeID: tariffSlab.UtilityTypeID})
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	} else {
		c.JSON(http.StatusOK, result)
	}
}

func TariffSlabDelete(c *gin.Context) {
	id := c.Params.ByName("id")
	ctx := context.Background()
	result, err := gorm.G[models.TariffSlab](initializers.DB).Where("id = ?", id).Delete(ctx)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	} else {
		c.JSON(http.StatusOK, result)
	}
}
