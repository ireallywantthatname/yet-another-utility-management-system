package main

import (
	"github.com/gin-gonic/gin"
	"github.com/ireallywantthatname/utility/controllers"
	"github.com/ireallywantthatname/utility/initializers"
)

func init() {
	initializers.LoadEnvVariables()
	initializers.ConnectToDb()
}

func main() {
	r := gin.Default()

	r.POST("/utility_type", controllers.UtilityTypeCreate)
	r.GET("/utility_type", controllers.UtilityTypeIndex)
	r.GET("/utility_type/:id", controllers.UtilityTypeShow)
	r.PUT("/utility_type/:id", controllers.UtilityTypeUpdate)
	r.DELETE("/utility_type/:id", controllers.UtilityTypeDelete)

	r.POST("/create_user", controllers.CreateUser)
	r.Run()
}
