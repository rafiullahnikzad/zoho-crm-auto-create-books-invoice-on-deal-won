# 📑 zoho-crm-auto-create-books-invoice-on-deal-won

> **Zoho CRM + Zoho Books Deluge Integration** — Auto-create a Zoho Books invoice when a CRM Deal is marked Closed Won.

![Integration](https://img.shields.io/badge/Integration-CRM%20↔%20Books-4f46e5?style=flat-square)
![Trigger](https://img.shields.io/badge/Trigger-Deal%20Closed%20Won-059669?style=flat-square)

## ❓ Problem
Finance manually creates invoices after sales notifies them. Hours or days of delay. Cash flow suffers.

## ✅ What It Does
On Deal Closed Won:
1. Reads Deal name, amount, account, close date
2. Creates a **draft invoice in Zoho Books** via API
3. Logs the **Invoice ID** as a Note on the CRM Deal

## ⚙️ Setup
1. Create a **Connection** in CRM: Setup → Developer Space → Connections → Zoho Books
2. Name the connection: `zoho_books_connection`
3. Argument: `deal_id` + `org_id` (your Zoho Books Org ID)

## 👨‍💻 Author
**Rafiullah Nikzad** | Senior Zoho Developer @ CloudZ Technologies  
🌐 [rafiullahnikzad.netlify.app](https://rafiullahnikzad.netlify.app)
