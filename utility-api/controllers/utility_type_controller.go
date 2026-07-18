package controllers

import (
	"context"
	"github.com/gin-gonic/gin"
	"github.com/ireallywantthatname/utility/initializers"
	"github.com/ireallywantthatname/utility/models"
	"gorm.io/gorm"
	"net/http"
)

func UtilityTypeCreate(c *gin.Context) {
	var utilityType models.UtilityType
	if err := c.ShouldBind(&utilityType); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	ctx := context.Background()
	if err := gorm.G[models.UtilityType](initializers.DB).Create(ctx, &utilityType); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	c.JSON(http.StatusOK, gin.H{"Success": "Utility type created Successfully."})
}

func UtilityTypeIndex(c *gin.Context) {

	ctx := context.Background()
	result, err := gorm.G[models.UtilityType](initializers.DB).Find(ctx)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	} else {
		c.JSON(http.StatusOK, result)
	}

}

func UtilityTypeShow(c *gin.Context) {
	id := c.Params.ByName("id")
	ctx := context.Background()
	result, err := gorm.G[models.UtilityType](initializers.DB).Where("id = ?", id).First(ctx)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	} else {
		c.JSON(http.StatusOK, result)
	}
}

func UtilityTypeUpdate(c *gin.Context) {
	var utilityType models.UtilityType
	if err := c.ShouldBind(&utilityType); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	id := c.Params.ByName("id")
	ctx := context.Background()
	result, err := gorm.G[models.UtilityType](initializers.DB).Where("id = ?", id).Updates(ctx, models.UtilityType{Code: utilityType.Code, Name: utilityType.Name, UnitOfMeasure: utilityType.UnitOfMeasure, Description: utilityType.Description})
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	} else {
		c.JSON(http.StatusOK, result)
	}
}

func UtilityTypeDelete(c *gin.Context) {
	id := c.Params.ByName("id")
	ctx := context.Background()
	result, err := gorm.G[models.UtilityType](initializers.DB).Where("id = ?", id).Delete(ctx)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	} else {
		c.JSON(http.StatusOK, result)
	}
}
