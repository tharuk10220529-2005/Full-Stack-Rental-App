# Full-Stack-Rental-App
Prime Ridez — A modular vehicle rental management web app built with Node.js, Express, and vanilla HTML/CSS/JS, featuring role-based dashboards for admins and customers.

Folder Structure
```text
rental-app/
├── server.js
├── .env
├── .gitignore
├── package.json
├── shared/
│   ├── middleware/auth.js
│   ├── models/Counter.js
│   └── utils/{errors.js,idGenerator.js}
├── modules/
│   ├── users/{models/{User.js,Admin.js,Customer.js},user.controller.js,user.routes.js,userView.js}
│   ├── vehicles/{models/{Vehicle.js,Car.js,Van.js,Motorcycle.js},vehicle.controller.js,vehicle.routes.js,vehicleView.js}
│   ├── rentals/{Rental.js,rental.controller.js,rental.routes.js}
│   ├── payments/{Payment.js,payment.controller.js,payment.routes.js,paymentView.js}
│   ├── maintenance/{MaintenanceRecord.js,maintenance.controller.js,maintenance.routes.js}
│   ├── fines/{Fine.js,fine.controller.js,fine.routes.js,fineView.js}
│   └── reports/{report.controller.js,report.routes.js}
├── scripts/createAdmin.js
├── frontend/
│   ├── index.html
│   ├── shared/{css/style.css,js/{api.js,nav.js}}
│   └── modules/
│       ├── dashboard/dashboard.html
│       ├── users/{profile.html,users.html}
│       ├── vehicles/vehicles.html
│       ├── rentals/bookings.html
│       ├── payments/payments.html
│       ├── maintenance/maintenance.html
│       ├── fines/fines.html
│       └── reports/reports.html
└── data/vehicle-photos/
```
