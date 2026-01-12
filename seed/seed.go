package main

import (
	"fmt"
	"time"

	"github.com/ireallywantthatname/utility/initializers"
	"github.com/ireallywantthatname/utility/models"
)

func init() {
	initializers.LoadEnvVariables()
	initializers.ConnectToDb()
}

func main() {
	fmt.Println("Starting Sri Lankan database seeding...")

	seedUtilityTypes()
	seedUsers()
	seedCustomers()
	seedServiceConnections()
	seedMeters()
	seedTariffPlans()
	seedTariffSlabs()
	seedSubsidies()
	seedCustomerTariffs()
	// seedMeterReadings()
	// seedBills()
	// seedBillItems()
	// seedPayments()

	fmt.Println("Database seeding completed successfully!")
}

func seedUtilityTypes() {
	fmt.Println("Seeding utility types...")
	utilityTypes := []models.UtilityType{
		{Code: "CEBE", Name: "CEB Electricity", UnitOfMeasure: "kWh", Description: "National grid electricity - Ceylon Electricity Board"},
		{Code: "LECO", Name: "LECO Electricity", UnitOfMeasure: "kWh", Description: "Lanka Electricity Company supply"},
		{Code: "WATR", Name: "NWSDB Water", UnitOfMeasure: "m3", Description: "National Water Supply and Drainage Board"},
		{Code: "LPGS", Name: "Piped Gas", UnitOfMeasure: "kg", Description: "Laugfs/Litro central gas supply"},
		{Code: "MUNW", Name: "Municipal Waste", UnitOfMeasure: "Pickups", Description: "Municipal Council garbage collection"},
		{Code: "SOLN", Name: "Solar Net-Metering", UnitOfMeasure: "kWh", Description: "On-grid solar feedback system"},
		{Code: "SEWR", Name: "CMC Sewerage", UnitOfMeasure: "m3", Description: "Colombo Municipal Council drainage"},
		{Code: "TELE", Name: "SLT Fibre", UnitOfMeasure: "GB", Description: "Sri Lanka Telecom broadband services"},
		{Code: "INDG", Name: "Industrial Gas", UnitOfMeasure: "m3", Description: "Industrial grade gas supply"},
		{Code: "DSTR", Name: "District Cooling", UnitOfMeasure: "TonHr", Description: "Port City district cooling"},
	}

	for _, ut := range utilityTypes {
		initializers.DB.Create(&ut)
	}
	fmt.Println("✓ Utility types seeded")
}

func seedUsers() {
	fmt.Println("Seeding users...")
	users := []models.User{
		{Username: "nuwan_admin", Password: "hashed_password_1", FullName: "Nuwan Gunawardena", Role: models.ADMIN, Email: "nuwan.g@ceb.lk", Status: models.ACTIVE},
		{Username: "dilshan_admin", Password: "hashed_password_2", FullName: "Dilshan Perera", Role: models.ADMIN, Email: "dilshan.p@ceb.lk", Status: models.ACTIVE},
		{Username: "kasun_reader", Password: "hashed_password_3", FullName: "Kasun Rajapakse", Role: models.READER, Email: "kasun.r@ceb.lk", Status: models.ACTIVE},
		{Username: "malani_reader", Password: "hashed_password_4", FullName: "Malani Silva", Role: models.READER, Email: "malani.s@ceb.lk", Status: models.ACTIVE},
		{Username: "sanduni_cashier", Password: "hashed_password_5", FullName: "Sanduni Fernando", Role: models.CASHIER, Email: "sanduni.f@ceb.lk", Status: models.ACTIVE},
		{Username: "tharindu_cashier", Password: "hashed_password_6", FullName: "Tharindu Mendis", Role: models.CASHIER, Email: "tharindu.m@ceb.lk", Status: models.ACTIVE},
		{Username: "anura_mgr", Password: "hashed_password_7", FullName: "Anura Kumara", Role: models.MANAGER, Email: "anura.k@ceb.lk", Status: models.ACTIVE},
		{Username: "paba_mgr", Password: "hashed_password_8", FullName: "Paba Pathirana", Role: models.MANAGER, Email: "paba.p@ceb.lk", Status: models.ACTIVE},
		{Username: "ruwan_reader", Password: "hashed_password_9", FullName: "Ruwan Jayakody", Role: models.READER, Email: "ruwan.j@ceb.lk", Status: models.INACTIVE},
		{Username: "ishara_cashier", Password: "hashed_password_10", FullName: "Ishara Madushanka", Role: models.CASHIER, Email: "ishara.m@ceb.lk", Status: models.INACTIVE},
	}

	for _, u := range users {
		initializers.DB.Create(&u)
	}
	fmt.Println("✓ Users seeded")
}

func seedCustomers() {
	fmt.Println("Seeding customers...")
	customers := []models.Customer{
		{CustomerType: models.DOMESTIC, Name: "Sunimal Jayasuriya", Identification: "198203401254", Phone: "+94771234567", Email: "sunimal.j@gmail.com", Address: "No 45, Galle Road", City: "Dehiwala", Province: "Western", PostalCode: "10350", Status: models.ACTIVE},
		{CustomerType: models.DOMESTIC, Name: "Pathum Nissanka", Identification: "981240567V", Phone: "+94712345678", Email: "pathum.n@yahoo.com", Address: "12/A, Kandy Road", City: "Kiribathgoda", Province: "Western", PostalCode: "11600", Status: models.ACTIVE},
		{CustomerType: models.BUSINESS, Name: "Dilmah Tea Exports", Identification: "PV-102938", Phone: "+94112555666", Email: "logistics@dilmahtea.com", Address: "111, Negombo Road", City: "Peliyagoda", Province: "Western", PostalCode: "11830", Status: models.ACTIVE},
		{CustomerType: models.BUSINESS, Name: "Keells Super - Liberty", Identification: "PV-002931", Phone: "+94112333444", Email: "liberty@keells.lk", Address: "Liberty Plaza, R.A. De Mel Mawatha", City: "Colombo 03", Province: "Western", PostalCode: "00300", Status: models.ACTIVE},
		{CustomerType: models.GOVERNMENT, Name: "Ministry of Health", Identification: "GOV-MOH-001", Phone: "+94112694033", Email: "info@health.gov.lk", Address: "385, Rev. Baddegama Wimalawansa Thero Mawatha", City: "Colombo 10", Province: "Western", PostalCode: "01000", Status: models.ACTIVE},
		{CustomerType: models.GOVERNMENT, Name: "Kandy Municipal Council", Identification: "GOV-KMC-002", Phone: "+94812222222", Email: "contact@kandy.mc.gov.lk", Address: "Town Hall", City: "Kandy", Province: "Central", PostalCode: "20000", Status: models.ACTIVE},
		{CustomerType: models.RELIGIOUS, Name: "Gangaramaya Temple", Identification: "REL-COL-001", Phone: "+94112327727", Email: "temple@gangaramaya.lk", Address: "61, Sri Jinarathana Road", City: "Colombo 02", Province: "Western", PostalCode: "00200", Status: models.ACTIVE},
		{CustomerType: models.RELIGIOUS, Name: "St. Anthony's Shrine", Identification: "REL-COL-002", Phone: "+94112434547", Email: "shrine@stanthonys.lk", Address: "Kochchikade", City: "Colombo 13", Province: "Western", PostalCode: "01300", Status: models.ACTIVE},
		{CustomerType: models.DOMESTIC, Name: "Lasith Malinga", Identification: "831200456V", Phone: "+94701234567", Email: "slinga@gmail.com", Address: "Beach Road", City: "Rathgama", Province: "Southern", PostalCode: "80250", Status: models.INACTIVE},
		{CustomerType: models.BUSINESS, Name: "Galle Face Hotel", Identification: "PV-000001", Phone: "+94112541010", Email: "info@gallefacehotel.lk", Address: "2, Galle Road", City: "Colombo 03", Province: "Western", PostalCode: "00300", Status: models.DISCONNECTED},
	}

	for _, c := range customers {
		initializers.DB.Create(&c)
	}
	fmt.Println("✓ Customers seeded")
}

func seedServiceConnections() {
	fmt.Println("Seeding service connections...")
	serviceConnections := []models.ServiceConnection{
		{ConnectionNumber: "CEB-10023456", SupplyAddress: "No 45, Galle Road", City: "Dehiwala", Prvoince: "Western", PostalCode: "10350", Status: models.ACTIVE, StartDate: time.Date(2023, 1, 1, 0, 0, 0, 0, time.UTC), UtilityTypeID: 1, CustomerID: 1},
		{ConnectionNumber: "CEB-88021455", SupplyAddress: "12/A, Kandy Road", City: "Kiribathgoda", Prvoince: "Western", PostalCode: "11600", Status: models.ACTIVE, StartDate: time.Date(2023, 6, 15, 0, 0, 0, 0, time.UTC), UtilityTypeID: 1, CustomerID: 2},
		{ConnectionNumber: "CEB-BUS-99021", SupplyAddress: "111, Negombo Road", City: "Peliyagoda", Prvoince: "Western", PostalCode: "11830", Status: models.ACTIVE, StartDate: time.Date(2022, 1, 10, 0, 0, 0, 0, time.UTC), UtilityTypeID: 1, CustomerID: 3},
		{ConnectionNumber: "WTR-COL-55012", SupplyAddress: "Liberty Plaza", City: "Colombo 03", Prvoince: "Western", PostalCode: "00300", Status: models.ACTIVE, StartDate: time.Date(2023, 3, 1, 0, 0, 0, 0, time.UTC), UtilityTypeID: 3, CustomerID: 4},
		{ConnectionNumber: "CEB-GOV-00122", SupplyAddress: "385, Rev. Baddegama Mawatha", City: "Colombo 10", Prvoince: "Western", PostalCode: "01000", Status: models.ACTIVE, StartDate: time.Date(2021, 1, 1, 0, 0, 0, 0, time.UTC), UtilityTypeID: 1, CustomerID: 5},
		{ConnectionNumber: "WTR-KND-88021", SupplyAddress: "Town Hall", City: "Kandy", Prvoince: "Central", PostalCode: "20000", Status: models.ACTIVE, StartDate: time.Date(2023, 2, 1, 0, 0, 0, 0, time.UTC), UtilityTypeID: 3, CustomerID: 6},
		{ConnectionNumber: "CEB-REL-77102", SupplyAddress: "61, Sri Jinarathana Road", City: "Colombo 02", Prvoince: "Western", PostalCode: "00200", Status: models.ACTIVE, StartDate: time.Date(2020, 5, 1, 0, 0, 0, 0, time.UTC), UtilityTypeID: 1, CustomerID: 7},
		{ConnectionNumber: "GAS-REL-33011", SupplyAddress: "Kochchikade", City: "Colombo 13", Prvoince: "Western", PostalCode: "01300", Status: models.ACTIVE, StartDate: time.Date(2023, 8, 1, 0, 0, 0, 0, time.UTC), UtilityTypeID: 4, CustomerID: 8},
		{ConnectionNumber: "CEB-83110229", SupplyAddress: "Beach Road", City: "Rathgama", Prvoince: "Southern", PostalCode: "80250", Status: models.INACTIVE, StartDate: time.Date(2023, 1, 1, 0, 0, 0, 0, time.UTC), EndDate: time.Date(2024, 1, 1, 0, 0, 0, 0, time.UTC), UtilityTypeID: 1, CustomerID: 9},
		{ConnectionNumber: "CEB-BUS-00001", SupplyAddress: "2, Galle Road", City: "Colombo 03", Prvoince: "Western", PostalCode: "00300", Status: models.DISCONNECTED, StartDate: time.Date(2020, 1, 1, 0, 0, 0, 0, time.UTC), EndDate: time.Date(2024, 10, 1, 0, 0, 0, 0, time.UTC), UtilityTypeID: 1, CustomerID: 10},
	}

	for _, sc := range serviceConnections {
		initializers.DB.Create(&sc)
	}
	fmt.Println("✓ Service connections seeded")
}

func seedMeters() {
	fmt.Println("Seeding meters...")
	meters := []models.Meter{
		{MeterNumber: "CEB-MTR-1001", MeterType: models.MAIN, InstallationDate: time.Date(2023, 1, 1, 0, 0, 0, 0, time.UTC), Status: models.ACTIVE, ServiceConnectionID: 1},
		{MeterNumber: "CEB-MTR-1002", MeterType: models.MAIN, InstallationDate: time.Date(2023, 6, 15, 0, 0, 0, 0, time.UTC), Status: models.ACTIVE, ServiceConnectionID: 2},
		{MeterNumber: "CEB-MTR-BUS-1", MeterType: models.MAIN, InstallationDate: time.Date(2022, 1, 10, 0, 0, 0, 0, time.UTC), Status: models.ACTIVE, ServiceConnectionID: 3},
		{MeterNumber: "CEB-MTR-BUS-1-S", MeterType: models.SUB, InstallationDate: time.Date(2022, 2, 1, 0, 0, 0, 0, time.UTC), Status: models.ACTIVE, ServiceConnectionID: 3},
		{MeterNumber: "WTR-MTR-5001", MeterType: models.MAIN, InstallationDate: time.Date(2023, 3, 1, 0, 0, 0, 0, time.UTC), Status: models.ACTIVE, ServiceConnectionID: 4},
		{MeterNumber: "CEB-MTR-GOV-1", MeterType: models.MAIN, InstallationDate: time.Date(2021, 1, 1, 0, 0, 0, 0, time.UTC), Status: models.ACTIVE, ServiceConnectionID: 5},
		{MeterNumber: "WTR-MTR-8002", MeterType: models.MAIN, InstallationDate: time.Date(2023, 2, 1, 0, 0, 0, 0, time.UTC), Status: models.ACTIVE, ServiceConnectionID: 6},
		{MeterNumber: "CEB-MTR-REL-1", MeterType: models.MAIN, InstallationDate: time.Date(2020, 5, 1, 0, 0, 0, 0, time.UTC), Status: models.ACTIVE, ServiceConnectionID: 7},
		{MeterNumber: "GAS-MTR-3001", MeterType: models.MAIN, InstallationDate: time.Date(2023, 8, 1, 0, 0, 0, 0, time.UTC), Status: models.ACTIVE, ServiceConnectionID: 8},
		{MeterNumber: "CEB-MTR-OLD-9", MeterType: models.MAIN, InstallationDate: time.Date(2023, 1, 1, 0, 0, 0, 0, time.UTC), Status: models.INACTIVE, ServiceConnectionID: 9},
	}

	for _, m := range meters {
		initializers.DB.Create(&m)
	}
	fmt.Println("✓ Meters seeded")
}

func seedTariffPlans() {
	fmt.Println("Seeding tariff plans...")
	tariffPlans := []models.TariffPlan{
		{Name: "Domestic Basic (30-day)", CustomerType: models.DOMESTIC, EffectiveFrom: time.Date(2024, 1, 1, 0, 0, 0, 0, time.UTC), EffectiveTo: time.Date(2025, 12, 31, 0, 0, 0, 0, time.UTC), Status: models.ACTIVE, FixedMonthlyCharge: 400, UtilityTypeId: 1},
		{Name: "Domestic Premium (Time of Use)", CustomerType: models.DOMESTIC, EffectiveFrom: time.Date(2024, 1, 1, 0, 0, 0, 0, time.UTC), EffectiveTo: time.Date(2025, 12, 31, 0, 0, 0, 0, time.UTC), Status: models.ACTIVE, FixedMonthlyCharge: 1500, UtilityTypeId: 1},
		{Name: "Industrial GP-1", CustomerType: models.BUSINESS, EffectiveFrom: time.Date(2024, 1, 1, 0, 0, 0, 0, time.UTC), EffectiveTo: time.Date(2025, 12, 31, 0, 0, 0, 0, time.UTC), Status: models.ACTIVE, FixedMonthlyCharge: 3000, UtilityTypeId: 1},
		{Name: "Hotel Category H-1", CustomerType: models.BUSINESS, EffectiveFrom: time.Date(2024, 1, 1, 0, 0, 0, 0, time.UTC), EffectiveTo: time.Date(2025, 12, 31, 0, 0, 0, 0, time.UTC), Status: models.ACTIVE, FixedMonthlyCharge: 5000, UtilityTypeId: 1},
		{Name: "Government Building Rate", CustomerType: models.GOVERNMENT, EffectiveFrom: time.Date(2024, 1, 1, 0, 0, 0, 0, time.UTC), EffectiveTo: time.Date(2025, 12, 31, 0, 0, 0, 0, time.UTC), Status: models.ACTIVE, FixedMonthlyCharge: 2000, UtilityTypeId: 1},
		{Name: "Religious Institutions Rate", CustomerType: models.RELIGIOUS, EffectiveFrom: time.Date(2024, 1, 1, 0, 0, 0, 0, time.UTC), EffectiveTo: time.Date(2025, 12, 31, 0, 0, 0, 0, time.UTC), Status: models.ACTIVE, FixedMonthlyCharge: 250, UtilityTypeId: 1},
		{Name: "NWSDB Domestic (Standard)", CustomerType: models.DOMESTIC, EffectiveFrom: time.Date(2024, 1, 1, 0, 0, 0, 0, time.UTC), EffectiveTo: time.Date(2025, 12, 31, 0, 0, 0, 0, time.UTC), Status: models.ACTIVE, FixedMonthlyCharge: 300, UtilityTypeId: 3},
		{Name: "NWSDB Commercial", CustomerType: models.BUSINESS, EffectiveFrom: time.Date(2024, 1, 1, 0, 0, 0, 0, time.UTC), EffectiveTo: time.Date(2025, 12, 31, 0, 0, 0, 0, time.UTC), Status: models.ACTIVE, FixedMonthlyCharge: 1000, UtilityTypeId: 3},
		{Name: "Domestic LP Gas Flat Rate", CustomerType: models.DOMESTIC, EffectiveFrom: time.Date(2024, 1, 1, 0, 0, 0, 0, time.UTC), EffectiveTo: time.Date(2025, 12, 31, 0, 0, 0, 0, time.UTC), Status: models.ACTIVE, FixedMonthlyCharge: 500, UtilityTypeId: 4},
		{Name: "Commercial LP Gas Rate", CustomerType: models.BUSINESS, EffectiveFrom: time.Date(2024, 1, 1, 0, 0, 0, 0, time.UTC), EffectiveTo: time.Date(2025, 12, 31, 0, 0, 0, 0, time.UTC), Status: models.ACTIVE, FixedMonthlyCharge: 1500, UtilityTypeId: 4},
	}

	for _, tp := range tariffPlans {
		initializers.DB.Create(&tp)
	}
	fmt.Println("✓ Tariff plans seeded")
}

func seedTariffSlabs() {
	fmt.Println("Seeding tariff slabs...")
	tariffSlabs := []models.TariffSlab{
		{RangeStart: 0, RangeEnd: 30, RatePerUnit: 8, Currency: "LKR", TariffPlanID: 1, UtilityTypeID: 1},
		{RangeStart: 31, RangeEnd: 60, RatePerUnit: 20, Currency: "LKR", TariffPlanID: 1, UtilityTypeID: 1},
		{RangeStart: 61, RangeEnd: 90, RatePerUnit: 30, Currency: "LKR", TariffPlanID: 1, UtilityTypeID: 1},
		{RangeStart: 91, RangeEnd: 180, RatePerUnit: 50, Currency: "LKR", TariffPlanID: 1, UtilityTypeID: 1},
		{RangeStart: 0, RangeEnd: 100, RatePerUnit: 25, Currency: "LKR", TariffPlanID: 3, UtilityTypeID: 1},
		{RangeStart: 101, RangeEnd: 500, RatePerUnit: 40, Currency: "LKR", TariffPlanID: 3, UtilityTypeID: 1},
		{RangeStart: 0, RangeEnd: 10, RatePerUnit: 40, Currency: "LKR", TariffPlanID: 7, UtilityTypeID: 3},
		{RangeStart: 11, RangeEnd: 20, RatePerUnit: 80, Currency: "LKR", TariffPlanID: 7, UtilityTypeID: 3},
		{RangeStart: 0, RangeEnd: 10, RatePerUnit: 200, Currency: "LKR", TariffPlanID: 9, UtilityTypeID: 4},
		{RangeStart: 11, RangeEnd: 50, RatePerUnit: 350, Currency: "LKR", TariffPlanID: 9, UtilityTypeID: 4},
	}

	for _, ts := range tariffSlabs {
		initializers.DB.Create(&ts)
	}
	fmt.Println("✓ Tariff slabs seeded")
}

func seedSubsidies() {
	fmt.Println("Seeding subsidies...")
	subsidies := []models.Subsidy{
		{Name: "Samurdhi Beneficiary Discount", Description: "Support for low income households", DiscountPrecent: 50, EffectiveFrom: time.Date(2024, 1, 1, 0, 0, 0, 0, time.UTC), EffectiveTo: time.Date(2025, 12, 31, 0, 0, 0, 0, time.UTC), Status: models.ACTIVE, UtilityTypeID: 1},
		{Name: "Senior Citizen Concession", Description: "Discount for seniors over age 70", DiscountPrecent: 15, EffectiveFrom: time.Date(2024, 1, 1, 0, 0, 0, 0, time.UTC), EffectiveTo: time.Date(2025, 12, 31, 0, 0, 0, 0, time.UTC), Status: models.ACTIVE, UtilityTypeID: 1},
		{Name: "Daham Pasala/Religious Subsidy", Description: "Special rate for registered religious places", DiscountPrecent: 30, EffectiveFrom: time.Date(2024, 1, 1, 0, 0, 0, 0, time.UTC), EffectiveTo: time.Date(2025, 12, 31, 0, 0, 0, 0, time.UTC), Status: models.ACTIVE, UtilityTypeID: 1},
		{Name: "Net-Metering Bonus", Description: "Incentive for solar energy contributors", DiscountPrecent: 10, EffectiveFrom: time.Date(2024, 1, 1, 0, 0, 0, 0, time.UTC), EffectiveTo: time.Date(2025, 12, 31, 0, 0, 0, 0, time.UTC), Status: models.ACTIVE, UtilityTypeID: 1},
		{Name: "NWSDB Low Consumption Rebate", Description: "Rebate for households using under 5m3", DiscountPrecent: 20, EffectiveFrom: time.Date(2024, 1, 1, 0, 0, 0, 0, time.UTC), EffectiveTo: time.Date(2025, 12, 31, 0, 0, 0, 0, time.UTC), Status: models.ACTIVE, UtilityTypeID: 3},
		{Name: "Rainwater Harvesting Incentive", Description: "Water bill credit for harvesting setups", DiscountPrecent: 5, EffectiveFrom: time.Date(2024, 1, 1, 0, 0, 0, 0, time.UTC), EffectiveTo: time.Date(2025, 12, 31, 0, 0, 0, 0, time.UTC), Status: models.ACTIVE, UtilityTypeID: 3},
		{Name: "Winter Relief (N/A SL)", Description: "Legacy field for seasonal support", DiscountPrecent: 0, EffectiveFrom: time.Date(2024, 11, 1, 0, 0, 0, 0, time.UTC), EffectiveTo: time.Date(2025, 3, 31, 0, 0, 0, 0, time.UTC), Status: models.INACTIVE, UtilityTypeID: 4},
		{Name: "SME Support Program", Description: "Support for local small manufacturing", DiscountPrecent: 10, EffectiveFrom: time.Date(2024, 1, 1, 0, 0, 0, 0, time.UTC), EffectiveTo: time.Date(2025, 12, 31, 0, 0, 0, 0, time.UTC), Status: models.ACTIVE, UtilityTypeID: 1},
		{Name: "Green Building Certification", Description: "Subsidy for LEED certified buildings", DiscountPrecent: 12, EffectiveFrom: time.Date(2024, 1, 1, 0, 0, 0, 0, time.UTC), EffectiveTo: time.Date(2025, 12, 31, 0, 0, 0, 0, time.UTC), Status: models.ACTIVE, UtilityTypeID: 1},
		{Name: "Differently-Abled Support", Description: "Accessibility support program", DiscountPrecent: 25, EffectiveFrom: time.Date(2024, 1, 1, 0, 0, 0, 0, time.UTC), EffectiveTo: time.Date(2025, 12, 31, 0, 0, 0, 0, time.UTC), Status: models.ACTIVE, UtilityTypeID: 1},
	}

	for _, s := range subsidies {
		initializers.DB.Create(&s)
	}
	fmt.Println("✓ Subsidies seeded")
}

func seedCustomerTariffs() {
	fmt.Println("Seeding customer tariffs...")
	customerTariffs := []models.CustomerTariff{
		{AssignedFrom: time.Date(2023, 1, 1, 0, 0, 0, 0, time.UTC), AssignedTo: time.Date(2025, 12, 31, 0, 0, 0, 0, time.UTC), ServiceConnectionId: 1, TariffPlanID: 1, SubsidyId: 1},
		{AssignedFrom: time.Date(2023, 6, 15, 0, 0, 0, 0, time.UTC), AssignedTo: time.Date(2025, 12, 31, 0, 0, 0, 0, time.UTC), ServiceConnectionId: 2, TariffPlanID: 1, SubsidyId: 2},
		{AssignedFrom: time.Date(2022, 1, 10, 0, 0, 0, 0, time.UTC), AssignedTo: time.Date(2025, 12, 31, 0, 0, 0, 0, time.UTC), ServiceConnectionId: 3, TariffPlanID: 3, SubsidyId: 8},
		{AssignedFrom: time.Date(2023, 3, 1, 0, 0, 0, 0, time.UTC), AssignedTo: time.Date(2025, 12, 31, 0, 0, 0, 0, time.UTC), ServiceConnectionId: 4, TariffPlanID: 8, SubsidyId: 5},
		{AssignedFrom: time.Date(2021, 1, 1, 0, 0, 0, 0, time.UTC), AssignedTo: time.Date(2025, 12, 31, 0, 0, 0, 0, time.UTC), ServiceConnectionId: 5, TariffPlanID: 5, SubsidyId: 9},
		{AssignedFrom: time.Date(2023, 2, 1, 0, 0, 0, 0, time.UTC), AssignedTo: time.Date(2025, 12, 31, 0, 0, 0, 0, time.UTC), ServiceConnectionId: 6, TariffPlanID: 7, SubsidyId: 5},
		{AssignedFrom: time.Date(2020, 5, 1, 0, 0, 0, 0, time.UTC), AssignedTo: time.Date(2025, 12, 31, 0, 0, 0, 0, time.UTC), ServiceConnectionId: 7, TariffPlanID: 6, SubsidyId: 3},
		{AssignedFrom: time.Date(2023, 8, 1, 0, 0, 0, 0, time.UTC), AssignedTo: time.Date(2025, 12, 31, 0, 0, 0, 0, time.UTC), ServiceConnectionId: 8, TariffPlanID: 9, SubsidyId: 7},
		{AssignedFrom: time.Date(2023, 1, 1, 0, 0, 0, 0, time.UTC), AssignedTo: time.Date(2024, 1, 1, 0, 0, 0, 0, time.UTC), ServiceConnectionId: 9, TariffPlanID: 1, SubsidyId: 1},
		{AssignedFrom: time.Date(2020, 1, 1, 0, 0, 0, 0, time.UTC), AssignedTo: time.Date(2024, 10, 1, 0, 0, 0, 0, time.UTC), ServiceConnectionId: 10, TariffPlanID: 3, SubsidyId: 8},
	}

	for _, ct := range customerTariffs {
		initializers.DB.Create(&ct)
	}
	fmt.Println("✓ Customer tariffs seeded")
}

func seedMeterReadings() {
	fmt.Println("Seeding meter readings...")
	meterReadings := []models.MeterReading{
		{ReadingDate: time.Date(2024, 9, 1, 10, 0, 0, 0, time.UTC), CurrentReading: 1500, PreviousReading: 1350, Consumption: 150, ReadingPeriod: "2024-08", Status: models.ACTIVE, Remarks: "Routine reading", MeterId: 1, RecordedBy: 3},
		{ReadingDate: time.Date(2024, 10, 1, 10, 0, 0, 0, time.UTC), CurrentReading: 1660, PreviousReading: 1500, Consumption: 160, ReadingPeriod: "2024-09", Status: models.ACTIVE, Remarks: "Normal usage", MeterId: 1, RecordedBy: 3},
		{ReadingDate: time.Date(2024, 11, 1, 10, 0, 0, 0, time.UTC), CurrentReading: 1830, PreviousReading: 1660, Consumption: 170, ReadingPeriod: "2024-10", Status: models.ACTIVE, Remarks: "Meter accessible", MeterId: 1, RecordedBy: 4},
		{ReadingDate: time.Date(2024, 10, 1, 11, 0, 0, 0, time.UTC), CurrentReading: 200, PreviousReading: 0, Consumption: 200, ReadingPeriod: "2024-09", Status: models.ACTIVE, Remarks: "New connection initial", MeterId: 2, RecordedBy: 3},
		{ReadingDate: time.Date(2024, 11, 1, 11, 0, 0, 0, time.UTC), CurrentReading: 420, PreviousReading: 200, Consumption: 220, ReadingPeriod: "2024-10", Status: models.ACTIVE, Remarks: "Verified reading", MeterId: 2, RecordedBy: 4},
		{ReadingDate: time.Date(2024, 9, 1, 9, 0, 0, 0, time.UTC), CurrentReading: 15000, PreviousReading: 13500, Consumption: 1500, ReadingPeriod: "2024-08", Status: models.ACTIVE, Remarks: "Industrial reading", MeterId: 3, RecordedBy: 3},
		{ReadingDate: time.Date(2024, 10, 1, 9, 0, 0, 0, time.UTC), CurrentReading: 16700, PreviousReading: 15000, Consumption: 1700, ReadingPeriod: "2024-09", Status: models.ACTIVE, Remarks: "Heavy load confirmed", MeterId: 3, RecordedBy: 3},
		{ReadingDate: time.Date(2024, 11, 1, 14, 0, 0, 0, time.UTC), CurrentReading: 2500, PreviousReading: 0, Consumption: 2500, ReadingPeriod: "2024-10", Status: models.ACTIVE, Remarks: "Bulk water supply", MeterId: 5, RecordedBy: 4},
		{ReadingDate: time.Date(2024, 9, 1, 15, 0, 0, 0, time.UTC), CurrentReading: 8000, PreviousReading: 7200, Consumption: 800, ReadingPeriod: "2024-08", Status: models.ACTIVE, Remarks: "Ministry building", MeterId: 6, RecordedBy: 3},
		{ReadingDate: time.Date(2024, 10, 1, 15, 0, 0, 0, time.UTC), CurrentReading: 8850, PreviousReading: 8000, Consumption: 850, ReadingPeriod: "2024-09", Status: models.ACTIVE, Remarks: "Verified by manager", MeterId: 6, RecordedBy: 4},
	}

	for _, mr := range meterReadings {
		initializers.DB.Create(&mr)
	}
	fmt.Println("✓ Meter readings seeded")
}

func seedBills() {
	fmt.Println("Seeding bills...")
	bills := []models.Bill{
		{BillNumber: "CEB/2024/09/0001", BillingPeriod: "2024-08", BillDate: time.Date(2024, 9, 5, 0, 0, 0, 0, time.UTC), DueDate: time.Date(2024, 9, 25, 0, 0, 0, 0, time.UTC), TotalConsumption: 150, TotalAmount: 6500, TaxAmount: 650, SubsidyAmount: 1500, NetAmount: 5650, AmountPaid: 5650, OutstandingAmount: 0, Status: models.ACTIVE, ServiceConnectionId: 1, GeneratedBy: 1},
		{BillNumber: "CEB/2024/10/0002", BillingPeriod: "2024-09", BillDate: time.Date(2024, 10, 5, 0, 0, 0, 0, time.UTC), DueDate: time.Date(2024, 10, 25, 0, 0, 0, 0, time.UTC), TotalConsumption: 160, TotalAmount: 7200, TaxAmount: 720, SubsidyAmount: 1600, NetAmount: 6320, AmountPaid: 6320, OutstandingAmount: 0, Status: models.ACTIVE, ServiceConnectionId: 1, GeneratedBy: 1},
		{BillNumber: "CEB/2024/11/0003", BillingPeriod: "2024-10", BillDate: time.Date(2024, 11, 5, 0, 0, 0, 0, time.UTC), DueDate: time.Date(2024, 11, 25, 0, 0, 0, 0, time.UTC), TotalConsumption: 170, TotalAmount: 8000, TaxAmount: 800, SubsidyAmount: 1800, NetAmount: 7000, AmountPaid: 0, OutstandingAmount: 7000, Status: models.ACTIVE, ServiceConnectionId: 1, GeneratedBy: 2},
		{BillNumber: "CEB/2024/10/0004", BillingPeriod: "2024-09", BillDate: time.Date(2024, 10, 5, 0, 0, 0, 0, time.UTC), DueDate: time.Date(2024, 10, 25, 0, 0, 0, 0, time.UTC), TotalConsumption: 200, TotalAmount: 9500, TaxAmount: 950, SubsidyAmount: 1425, NetAmount: 9025, AmountPaid: 9025, OutstandingAmount: 0, Status: models.ACTIVE, ServiceConnectionId: 2, GeneratedBy: 1},
		{BillNumber: "CEB/2024/11/0005", BillingPeriod: "2024-10", BillDate: time.Date(2024, 11, 5, 0, 0, 0, 0, time.UTC), DueDate: time.Date(2024, 11, 25, 0, 0, 0, 0, time.UTC), TotalConsumption: 220, TotalAmount: 11000, TaxAmount: 1100, SubsidyAmount: 1650, NetAmount: 10450, AmountPaid: 5000, OutstandingAmount: 5450, Status: models.ACTIVE, ServiceConnectionId: 2, GeneratedBy: 2},
		{BillNumber: "CEB/BUS/2024/09/001", BillingPeriod: "2024-08", BillDate: time.Date(2024, 9, 5, 0, 0, 0, 0, time.UTC), DueDate: time.Date(2024, 9, 25, 0, 0, 0, 0, time.UTC), TotalConsumption: 1500, TotalAmount: 8500, TaxAmount: 8500, SubsidyAmount: 8500, NetAmount: 8500, AmountPaid: 8500, OutstandingAmount: 0, Status: models.ACTIVE, ServiceConnectionId: 3, GeneratedBy: 1},
		{BillNumber: "CEB/BUS/2024/10/002", BillingPeriod: "2024-09", BillDate: time.Date(2024, 10, 5, 0, 0, 0, 0, time.UTC), DueDate: time.Date(2024, 10, 25, 0, 0, 0, 0, time.UTC), TotalConsumption: 1700, TotalAmount: 9800, TaxAmount: 9800, SubsidyAmount: 9800, NetAmount: 9800, AmountPaid: 9800, OutstandingAmount: 0, Status: models.ACTIVE, ServiceConnectionId: 3, GeneratedBy: 1},
		{BillNumber: "WTR/COL/2024/11/001", BillingPeriod: "2024-10", BillDate: time.Date(2024, 11, 5, 0, 0, 0, 0, time.UTC), DueDate: time.Date(2024, 11, 25, 0, 0, 0, 0, time.UTC), TotalConsumption: 2500, TotalAmount: 45000, TaxAmount: 4500, SubsidyAmount: 9000, NetAmount: 40500, AmountPaid: 0, OutstandingAmount: 40500, Status: models.ACTIVE, ServiceConnectionId: 4, GeneratedBy: 2},
		{BillNumber: "CEB/GOV/2024/09/001", BillingPeriod: "2024-08", BillDate: time.Date(2024, 9, 5, 0, 0, 0, 0, time.UTC), DueDate: time.Date(2024, 9, 25, 0, 0, 0, 0, time.UTC), TotalConsumption: 800, TotalAmount: 48000, TaxAmount: 4800, SubsidyAmount: 5760, NetAmount: 47040, AmountPaid: 47040, OutstandingAmount: 0, Status: models.ACTIVE, ServiceConnectionId: 5, GeneratedBy: 1},
		{BillNumber: "CEB/GOV/2024/10/002", BillingPeriod: "2024-09", BillDate: time.Date(2024, 10, 5, 0, 0, 0, 0, time.UTC), DueDate: time.Date(2024, 10, 25, 0, 0, 0, 0, time.UTC), TotalConsumption: 850, TotalAmount: 51000, TaxAmount: 5100, SubsidyAmount: 6120, NetAmount: 49980, AmountPaid: 49980, OutstandingAmount: 0, Status: models.ACTIVE, ServiceConnectionId: 5, GeneratedBy: 2},
	}

	for _, b := range bills {
		initializers.DB.Create(&b)
	}
	fmt.Println("✓ Bills seeded")
}

func seedBillItems() {
	fmt.Println("Seeding bill items...")
	billItems := []models.BillItem{
		{ConsumptionUnits: 30, RatePerUnit: 8, Amount: 240, Description: "First Block: 0-30 kWh", BillId: 1, MeterReadingId: 1, TariffSlabId: 1},
		{ConsumptionUnits: 30, RatePerUnit: 20, Amount: 600, Description: "Second Block: 31-60 kWh", BillId: 1, MeterReadingId: 1, TariffSlabId: 2},
		{ConsumptionUnits: 30, RatePerUnit: 30, Amount: 900, Description: "Third Block: 61-90 kWh", BillId: 1, MeterReadingId: 1, TariffSlabId: 3},
		{ConsumptionUnits: 30, RatePerUnit: 8, Amount: 240, Description: "First Block: 0-30 kWh", BillId: 2, MeterReadingId: 2, TariffSlabId: 1},
		{ConsumptionUnits: 30, RatePerUnit: 20, Amount: 600, Description: "Second Block: 31-60 kWh", BillId: 2, MeterReadingId: 2, TariffSlabId: 2},
		{ConsumptionUnits: 100, RatePerUnit: 30, Amount: 3000, Description: "Standard Block: 61-160 kWh", BillId: 2, MeterReadingId: 2, TariffSlabId: 3},
		{ConsumptionUnits: 100, RatePerUnit: 25, Amount: 2500, Description: "Commercial Tier 1: 0-100 kWh", BillId: 6, MeterReadingId: 6, TariffSlabId: 5},
		{ConsumptionUnits: 400, RatePerUnit: 40, Amount: 16000, Description: "Commercial Tier 2: 101-500 kWh", BillId: 6, MeterReadingId: 6, TariffSlabId: 6},
		{ConsumptionUnits: 10, RatePerUnit: 40, Amount: 400, Description: "Water Block 1: 0-10 m3", BillId: 8, MeterReadingId: 8, TariffSlabId: 7},
		{ConsumptionUnits: 10, RatePerUnit: 80, Amount: 800, Description: "Water Block 2: 11-20 m3", BillId: 8, MeterReadingId: 8, TariffSlabId: 8},
	}

	for _, bi := range billItems {
		initializers.DB.Create(&bi)
	}
	fmt.Println("✓ Bill items seeded")
}

func seedPayments() {
	fmt.Println("Seeding payments...")
	payments := []models.Payment{
		{PaymentDate: time.Date(2024, 9, 18, 10, 30, 0, 0, time.UTC), Amount: 5650, PaymentMethod: models.CASH, ReferenceNumber: "PAY/COL/001", BillId: 1, RecievedBy: 5},
		{PaymentDate: time.Date(2024, 10, 18, 11, 0, 0, 0, time.UTC), Amount: 6320, PaymentMethod: models.CARD, ReferenceNumber: "PAY/KELLS/992", BillId: 2, RecievedBy: 5},
		{PaymentDate: time.Date(2024, 10, 15, 14, 0, 0, 0, time.UTC), Amount: 9025, PaymentMethod: models.ONLINE, ReferenceNumber: "APP/SLT/202", BillId: 4, RecievedBy: 6},
		{PaymentDate: time.Date(2024, 11, 10, 9, 30, 0, 0, time.UTC), Amount: 5000, PaymentMethod: models.CASH, ReferenceNumber: "PAY/POST/112", BillId: 5, RecievedBy: 5},
		{PaymentDate: time.Date(2024, 9, 19, 10, 0, 0, 0, time.UTC), Amount: 8500, PaymentMethod: models.ONLINE, ReferenceNumber: "BANK/COM/001", BillId: 6, RecievedBy: 6},
		{PaymentDate: time.Date(2024, 10, 19, 15, 30, 0, 0, time.UTC), Amount: 9800, PaymentMethod: models.ONLINE, ReferenceNumber: "BANK/HNB/505", BillId: 7, RecievedBy: 5},
		{PaymentDate: time.Date(2024, 9, 17, 11, 30, 0, 0, time.UTC), Amount: 47040, PaymentMethod: models.CARD, ReferenceNumber: "PAY/CARG/881", BillId: 9, RecievedBy: 5},
		{PaymentDate: time.Date(2024, 10, 17, 13, 0, 0, 0, time.UTC), Amount: 49980, PaymentMethod: models.CARD, ReferenceNumber: "PAY/CARG/223", BillId: 10, RecievedBy: 6},
		{PaymentDate: time.Date(2024, 11, 15, 10, 0, 0, 0, time.UTC), Amount: 1000, PaymentMethod: models.CASH, ReferenceNumber: "PAY/CEB/CTR/1", BillId: 3, RecievedBy: 5},
		{PaymentDate: time.Date(2024, 11, 16, 14, 30, 0, 0, time.UTC), Amount: 2000, PaymentMethod: models.ONLINE, ReferenceNumber: "APP/FRIMI/09", BillId: 8, RecievedBy: 6},
	}

	for _, p := range payments {
		initializers.DB.Create(&p)
	}
	fmt.Println("✓ Payments seeded")
}
