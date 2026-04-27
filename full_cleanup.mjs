import { getDb } from "./server/db.ts";

const db = await getDb();
if (!db) {
  console.log("❌ Database not available");
  process.exit(1);
}

const {
  treasuryRecords,
  treasuryAccounts,
  accountTransactions,
  unifiedTransactions,
  dailyOperations,
  customers,
  expenses,
  salaries,
  custodyRecords,
  capitalRecords,
  partnerRecords,
} = await import("./drizzle/schema.ts");

console.log("🧹 بدء التنظيف الكامل للنظام...\n");

// حذف جميع البيانات من جميع الجداول
const tables = [
  { name: "treasuryRecords", table: treasuryRecords },
  { name: "treasuryAccounts", table: treasuryAccounts },
  { name: "accountTransactions", table: accountTransactions },
  { name: "unifiedTransactions", table: unifiedTransactions },
  { name: "dailyOperations", table: dailyOperations },
  { name: "customers", table: customers },
  { name: "expenses", table: expenses },
  { name: "salaries", table: salaries },
  { name: "custodyRecords", table: custodyRecords },
  { name: "capitalRecords", table: capitalRecords },
  { name: "partnerRecords", table: partnerRecords },
];

for (const { name, table } of tables) {
  try {
    await db.delete(table);
    const count = await db.select().from(table);
    console.log(`✅ ${name}: تم الحذف (${count.length} سجل متبقي)`);
  } catch (error) {
    console.log(`❌ ${name}: خطأ في الحذف - ${error.message}`);
  }
}

console.log("\n✅ تم التنظيف الكامل للنظام!");

process.exit(0);
