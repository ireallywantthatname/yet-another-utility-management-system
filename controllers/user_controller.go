package controllers

import (
	"context"
	"github.com/gin-gonic/gin"
	"github.com/ireallywantthatname/utility/initializers"
	"github.com/ireallywantthatname/utility/models"
	"golang.org/x/crypto/bcrypt"
	"gorm.io/gorm"
	"net/http"
)

func UserCreate(c *gin.Context) {
	var user models.User
	if err := c.ShouldBind(&user); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	hash, err := bcrypt.GenerateFromPassword([]byte(user.PasswordHash), 10)
	user.PasswordHash = string(hash)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	ctx := context.Background()
	if err = gorm.G[models.User](initializers.DB).Create(ctx, &user); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	c.JSON(http.StatusOK, gin.H{"Success": "User created Successfully."})
}

func UserIndex(c *gin.Context) {

	ctx := context.Background()
	result, err := gorm.G[models.User](initializers.DB).Find((ctx))
	if err != nil {
		c.JSON(http.StatusBadRequest, err.Error())
		return
	} else {
		c.JSON(http.StatusOK, result)
	}

}

func UserShow(c *gin.Context) {
	id := c.Params.ByName("id")
	ctx := context.Background()
	result, err := gorm.G[models.User](initializers.DB).Where("id = ?", id).First(ctx)
	if err != nil {
		c.JSON(http.StatusBadRequest, err.Error())
		return
	} else {
		c.JSON(http.StatusOK, result)
	}
}
func UserUpdate(c *gin.Context) {
	var user models.User
	if err := c.BindJSON(&user); err != nil {
		c.JSON(http.StatusBadRequest, err.Error())
		return
	}
	id := c.Params.ByName("id")
	ctx := context.Background()
	result, err := gorm.G[models.User](initializers.DB).Where("id = ?", id).Updates(ctx, models.User{Username: user.Username, PasswordHash: user.PasswordHash, FullName: user.FullName, Role: user.Role, Email: user.Email, Status: user.Status})
	if err != nil {
		c.JSON(http.StatusBadRequest, err.Error())
		return
	} else {
		c.JSON(http.StatusOK, result)
	}
}

func UserDelete(c *gin.Context) {
	id := c.Params.ByName("id")
	ctx := context.Background()
	result, err := gorm.G[models.User](initializers.DB).Where("id = ?", id).Delete(ctx)
	if err != nil {
		c.JSON(http.StatusBadRequest, err.Error())
		return
	} else {
		c.JSON(http.StatusBadRequest, result)
	}
}
