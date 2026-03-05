// ============================================================
// ZOHO CRM — DELUGE SCRIPT
// Title   : Auto-Create Zoho Books Invoice When Deal is Closed Won
// Trigger : Workflow Rule → On Edit (Deals) — Stage = Closed Won
// Author  : Rafiullah Nikzad | CloudZ Technologies
// ============================================================
//
// PROBLEM THIS SOLVES:
// Finance teams manually create invoices in Zoho Books after
// being notified by sales that a deal closed. This causes
// delays of hours or days. Cash flow suffers.
//
// SOLUTION:
// The moment a deal is marked Closed Won in CRM, this script
// automatically creates a draft invoice in Zoho Books with
// the deal details, account info, and amount.
// ============================================================

void createBooksInvoiceOnDealWon(string deal_id, string org_id)
{
    deal       = zoho.crm.getRecordById("Deals", deal_id.toLong());
    dealName   = deal.get("Deal_Name");
    amount     = deal.get("Amount").toDecimal();
    closeDate  = deal.get("Closing_Date").toString("yyyy-MM-dd");
    accountObj = deal.get("Account_Name");

    if (accountObj == null) { info "No account on deal."; return; }

    accountName = accountObj.get("name");
    accountId   = accountObj.get("id");

    // Fetch contact email for invoice
    account    = zoho.crm.getRecordById("Accounts", accountId.toLong());
    accountEmail = account.get("Email") != null ? account.get("Email") : "";

    // Build line items
    lineItems = list();
    lineItem  = map();
    lineItem.put("name",        dealName);
    lineItem.put("description", "As per deal: " + dealName);
    lineItem.put("rate",        amount);
    lineItem.put("quantity",    1);
    lineItems.add(lineItem);

    // Build invoice payload for Zoho Books API
    invoiceData = map();
    invoiceData.put("customer_name", accountName);
    invoiceData.put("date",          closeDate);
    invoiceData.put("due_date",      zoho.currentdate.addDay(30).toString("yyyy-MM-dd"));
    invoiceData.put("line_items",    lineItems);
    invoiceData.put("notes",         "Auto-generated from Zoho CRM Deal ID: " + deal_id);
    invoiceData.put("terms",         "Net 30");

    // POST to Zoho Books API
    url = "https://www.zohoapis.com/books/v3/invoices?organization_id=" + org_id;

    response = invokeurl
    [
        url: url
        type: POST
        parameters: invoiceData.toString()
        connection: "zoho_books_connection"  // Set up in CRM Connections
    ];

    info "Books Invoice created for deal: " + dealName;
    info "Response: " + response;

    // Add note to CRM Deal
    invoiceId = response.get("invoice").get("invoice_id");
    noteData = map();
    noteData.put("Note_Title",   "Invoice Created in Zoho Books");
    noteData.put("Note_Content", "Invoice ID: " + invoiceId + "\nAmount: $" + amount);
    noteData.put("Parent_Id",    deal_id);
    noteData.put("se_module",    "Deals");
    zoho.crm.createRecord("Notes", noteData);
}
