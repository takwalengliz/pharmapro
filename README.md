     # PharmaPro System
     A professional pharmacy management system built with React.js, Laravel, and MySQL.

     ## Installation
     1. Clone: `git clone https://github.com/takwalengliz/pharmapro.git`
     2. Backend: `cd backend && composer install && php artisan migrate`
     3. Frontend: `cd frontend && npm install && npm run dev`
     4. Setup MySQL: Create database `pharmapro` in phpMyAdmin.

     ## API Docs
     See `/docs` (Swagger, to be added).

     ## Actors
     - Admin: Manage users, pharmacies.
     - Pharmacist: Validate prescriptions.
     - Preparer: Prepare orders.
     - Supplier: Manage orders.
     - Patient: Submit prescriptions.
     - Accountant: Handle invoices.
