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
  users,
} = await import("./drizzle/schema.ts");
const { eq } = await import("drizzle-orm");

console.log("🔍 التحقق من التنظيف...\n");

const tables = [
  { name: "treasuryRecords", table: treasuryRecords },
  { name: "treasuryAccounts", table: treasuryAccounts },
  { name: "accountTransactions", table: accountTransactions },
  { name: "unifiedTransactions", table: unifiedTransactions },
  { name: "dailyOperations", table: dailyOperations },
  { name: "customers", table: customers },
  { name: "expenses", table: expenses },
  { name: "salaries", table: salaries },
];

for (const { name, table } of tables) {
  const count = await db.select().from(table);
  console.log(`${count.length === 0 ? "✅" : "❌"} ${name}: ${count.length} سجل`);
}

// التحقق من اسم المدير
const manager = await db.select().from(users).where(eq(users.openId, "Fxch96oDDNQHudnjcy9Xiq"));
if (manager.length > 0) {
  console.log(`\n👤 اسم المدير: ${manager[0].name}`);
} else {
  console.log("\n❌ لم يتم العثور على المدير");
}

process.exit(0);
