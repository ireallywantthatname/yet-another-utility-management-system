package controllers

import (
	"context"
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/ireallywantthatname/utility/initializers"
	"github.com/ireallywantthatname/utility/models"
	"gorm.io/gorm"
)

func ServiceConnectionCreate(c *gin.Context) {
	var serviceConnection models.ServiceConnection
	if err := c.ShouldBind(&serviceConnection); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	ctx := context.Background()
	if err := gorm.G[models.ServiceConnection](initializers.DB).Create(ctx, &serviceConnection); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	c.JSON(http.StatusOK, gin.H{"Success": "Service Connection created Successfully."})
}

func ServiceConnectionIndex(c *gin.Context) {

	ctx := context.Background()
	result, err := gorm.G[models.ServiceConnection](initializers.DB).Find(ctx)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	} else {
		c.JSON(http.StatusOK, result)
	}

}

func ServiceConnectionShow(c *gin.Context) {
	id := c.Params.ByName("id")
	ctx := context.Background()
	result, err := gorm.G[models.ServiceConnection](initializers.DB).Where("id = ?", id).First(ctx)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	} else {
		c.JSON(http.StatusOK, result)
	}
}

func ServiceConnectionUpdate(c *gin.Context) {
	var serviceConnection models.ServiceConnection
	if err := c.ShouldBind(&serviceConnection); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	id := c.Params.ByName("id")
	ctx := context.Background()
	result, err := gorm.G[models.ServiceConnection](initializers.DB).Where("id = ?", id).Updates(ctx, models.ServiceConnection{ConnectionNumber: serviceConnection.ConnectionNumber, SupplyAddress: serviceConnection.SupplyAddress, City: serviceConnection.City, Prvoince: serviceConnection.Prvoince, PostalCode: serviceConnection.PostalCode, Status: serviceConnection.Status, StartDate: serviceConnection.StartDate, EndDate: serviceConnection.EndDate, UtilityTypeID: serviceConnection.UtilityTypeID, CustomerID: serviceConnection.CustomerID})
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	} else {
		c.JSON(http.StatusOK, result)
	}
}

func ServiceConnectionDelete(c *gin.Context) {
	id := c.Params.ByName("id")
	ctx := context.Background()
	result, err := gorm.G[models.ServiceConnection](initializers.DB).Where("id = ?", id).Delete(ctx)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	} else {
		c.JSON(http.StatusOK, result)
	}
}
