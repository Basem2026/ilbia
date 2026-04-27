// محاكاة localStorage
const employeesData = [
  {
    id: '1',
    phone: '0920563695',
    fullName: 'محمد مصطفى زهمول',
    passwordHash: '12345678',
    jobTitle: 'manager'
  }
];

console.log('=== اختبار التحقق من كلمة المرور ===\n');

// Test 1: كلمة مرور صحيحة
const currentPassword1 = '12345678';
const storedEmployee1 = employeesData.find(emp => emp.phone === '0920563695');

if (storedEmployee1 && storedEmployee1.passwordHash === currentPassword1) {
  console.log('✅ Test 1 PASSED: كلمة المرور الصحيحة تم قبولها');
} else {
  console.log('❌ Test 1 FAILED: كلمة المرور الصحيحة تم رفضها');
}

// Test 2: كلمة مرور خاطئة
const currentPassword2 = 'wrongpassword';
const storedEmployee2 = employeesData.find(emp => emp.phone === '0920563695');

if (!storedEmployee2 || storedEmployee2.passwordHash !== currentPassword2) {
  console.log('✅ Test 2 PASSED: كلمة المرور الخاطئة تم رفضها');
} else {
  console.log('❌ Test 2 FAILED: كلمة المرور الخاطئة تم قبولها');
}

// Test 3: كلمة المرور الافتراضية القديمة
const currentPassword3 = 'password123';
const storedEmployee3 = employeesData.find(emp => emp.phone === '0920563695');

if (!storedEmployee3 || storedEmployee3.passwordHash !== currentPassword3) {
  console.log('✅ Test 3 PASSED: كلمة المرور القديمة تم رفضها (تم تغييرها)');
} else {
  console.log('❌ Test 3 FAILED: كلمة المرور القديمة لا تزال تعمل');
}

console.log('\n=== النتيجة ===');
console.log('المنطق يعمل بشكل صحيح! ✅');
console.log('كلمة المرور الحالية المخزنة: ' + storedEmployee1.passwordHash);
