package controllers

import (
	"context"
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/ireallywantthatname/utility/initializers"
	"github.com/ireallywantthatname/utility/models"
	"gorm.io/gorm"
)

func SubsidyCreate(c *gin.Context) {
	var subsidy models.Subsidy
	if err := c.ShouldBind(&subsidy); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	ctx := context.Background()
	if err := gorm.G[models.Subsidy](initializers.DB).Create(ctx, &subsidy); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	c.JSON(http.StatusOK, gin.H{"Success": "Subsidy created Successfully."})
}

func SubsidyIndex(c *gin.Context) {

	ctx := context.Background()
	result, err := gorm.G[models.Subsidy](initializers.DB).Find(ctx)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	} else {
		c.JSON(http.StatusOK, result)
	}

}

func SubsidyShow(c *gin.Context) {
	id := c.Params.ByName("id")
	ctx := context.Background()
	result, err := gorm.G[models.Subsidy](initializers.DB).Where("id = ?", id).First(ctx)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	} else {
		c.JSON(http.StatusOK, result)
	}
}

func SubsidyUpdate(c *gin.Context) {
	var subsidy models.Subsidy
	if err := c.ShouldBind(&subsidy); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	id := c.Params.ByName("id")
	ctx := context.Background()
	result, err := gorm.G[models.Subsidy](initializers.DB).Where("id = ?", id).Updates(ctx, models.Subsidy{Name: subsidy.Name, Description: subsidy.Description, DiscountPrecent: subsidy.DiscountPrecent, EffectiveFrom: subsidy.EffectiveFrom, EffectiveTo: subsidy.EffectiveTo, Status: subsidy.Status, UtilityTypeID: subsidy.UtilityTypeID})
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	} else {
		c.JSON(http.StatusOK, result)
	}
}

func SubsidyDelete(c *gin.Context) {
	id := c.Params.ByName("id")
	ctx := context.Background()
	result, err := gorm.G[models.Subsidy](initializers.DB).Where("id = ?", id).Delete(ctx)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	} else {
		c.JSON(http.StatusOK, result)
	}
}
